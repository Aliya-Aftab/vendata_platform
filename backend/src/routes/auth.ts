import { Router } from "express";
import { User } from "../models/User";
import { hashPassword, signJwt, verifyPassword } from "../lib/auth";
import { AuthedRequest, requireAuth } from "../middleware/requireAuth";

export const authRouter = Router();

authRouter.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body ?? {};

    if (!name || !email || !password) {
      return res.status(400).json({
        ok: false,
        error: "Missing required fields: name, email, and password are required.",
      });
    }

    const exists = await User.findOne({
      email: String(email).toLowerCase(),
    }).lean();

    if (exists) {
      return res.status(409).json({ 
        ok: false,
        error: "Account with this email already exists.",
      });
    }

    const passwordHash = await hashPassword(String(password));

    const newlyCreatedUser = await User.create({
      name: String(name),
      email: String(email).toLowerCase(),
      passwordHash,
      isCreator: false,
    });

    console.log(`[Vendata Auth] New user registered: ${newlyCreatedUser._id}`);

    return res.status(201).json({ 
      ok: true,
      message: "Account created successfully.",
      user: {
        id: String(newlyCreatedUser._id),
        name: newlyCreatedUser.name,
        email: newlyCreatedUser.email,
        isCreator: newlyCreatedUser.isCreator,
      },
    });
  } catch (e) {
    console.error("[Vendata Auth] Registration error:", e);
    res.status(500).json({
      ok: false,
      error: "Internal server error during registration.",
    });
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body ?? {};

    if (!email || !password) {
      return res.status(400).json({
        ok: false,
        error: "Missing required fields: email and password are required.",
      });
    }

    const user = await User.findOne({
      email: String(email).toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({ 
        ok: false,
        error: "Invalid authentication credentials.",
      });
    }

    const okPassword = await verifyPassword(
      String(password),
      user.passwordHash
    );

    if (!okPassword) {
      return res.status(401).json({ 
        ok: false,
        error: "Invalid authentication credentials.",
      });
    }

    const token = signJwt({ userId: String(user._id) });

    if (!process.env.COOKIE_NAME) {
      console.error("[Vendata Auth] FATAL ERROR: COOKIE_NAME env variable is missing.");
      return res.status(500).json({ ok: false, error: "Server configuration error." });
    }

    res.cookie(process.env.COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production", 
    });

    console.log(`[Vendata Auth] User logged in: ${user._id}`);

    return res.json({
      ok: true,
      user: {
        id: String(user._id),
        name: user.name,
        email: user.email,
        isCreator: user.isCreator,
      },
    });
  } catch (e) {
    console.error("[Vendata Auth] Login error:", e);
    res.status(500).json({
      ok: false,
      error: "Internal server error during login.",
    });
  }
});

authRouter.post("/logout", async (req, res) => {
  try {
    if (!process.env.COOKIE_NAME) {
      return res.status(500).json({ ok: false, error: "Server configuration error." });
    }

    res.clearCookie(process.env.COOKIE_NAME, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });

    console.log(`[Vendata Auth] User logged out.`);

    return res.json({ ok: true, message: "Logged out successfully." });
  } catch (err) {
    console.error("[Vendata Auth] Logout error:", err);
    res.status(500).json({
      ok: false,
      error: "Internal server error during logout.",
    });
  }
});

// protected routes
authRouter.get("/me", requireAuth, async (req: AuthedRequest, res) => {
  try {
    return res.json({ ok: true, user: req.user });
  } catch (err) {
    console.error("[Vendata Auth] Session verification error:", err);
    res.status(500).json({
      ok: false,
      error: "Internal server error verifying session.",
    });
  }
});