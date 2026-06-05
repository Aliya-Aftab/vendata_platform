import { Response, Request, NextFunction } from "express";
import { verifyJwt } from "../lib/auth";
import { User } from "../models/User";

export type AuthedRequest = Request & {
  user?: { id: string; name: string; email: string; isCreator: boolean };
};

export async function requireAuth(
  req: AuthedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const cookieName = process.env.COOKIE_NAME;
    
    if (!cookieName) {
      console.error("[Vendata Auth] FATAL: COOKIE_NAME missing in environment.");
      return res.status(500).json({ ok: false, error: "Server configuration error." });
    }

    const token = req.cookies?.[cookieName];

    if (!token) {
      return res.status(401).json({
        ok: false,
        error: "Unauthorized: Authentication token is missing. Please log in.",
      });
    }

    const payload = verifyJwt(token);
    const user = await User.findById(payload.userId).lean();

    if (!user) {
      return res.status(401).json({
        ok: false,
        error: "Unauthorized: Invalid or expired session.",
      });
    }

    req.user = {
      id: String(user._id),
      name: user.name,
      email: user.email,
      isCreator: Boolean(user.isCreator),
    };

    next();
  } catch (err) {
    console.error("[Vendata Auth] Middleware verification failed:", err);
    res.status(401).json({
      ok: false,
      error: "Unauthorized: Session verification failed.",
    });
  }
}