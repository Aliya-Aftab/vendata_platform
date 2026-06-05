import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

// Route Imports
import { authRouter } from "./routes/auth";
import { creatorProductRouter } from "./routes/creatorProduct";
import { creatorImportRouter } from "./routes/creatorImport";
import { publicProductsRouter } from "./routes/publicProducts";
import { checkoutRouter } from "./routes/checkout";
import { creatorSalesRouter } from "./routes/creatorSales";
import { libraryRouter } from "./routes/library";
import { webhookRouter } from "./routes/webhook"; 

export function createApp() {
  const app = express();

  // 1.  Security Headers
  app.use(helmet());

  // 2. Cross-Origin Resource Sharing (CORS) Configuration
  app.use(
    cors({
      origin: process.env.FRONTEND_ORIGIN || "http://localhost:3000",
      credentials: true,
    })
  );

  // 3. Body Parsers (Required for reading incoming requests)
  app.use(express.json());
  app.use(cookieParser());

  // 4. Razorpay Webhook Endpoint 
  app.use("/api/webhooks", webhookRouter);

  // 5. Anti-Bot Rate Limiter
  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minute window
    max: 200, // Limit each IP to 200 requests per window
    message: { 
      ok: false, 
      error: "Too many requests from this device. Security throttling active." 
    },
    standardHeaders: true,
    legacyHeaders: false,
  });

  // Apply the rate limiter to all standard user facing API endpoints
  app.use("/api", apiLimiter);

  // Core Health Check
  app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "healthy", service: "Vendata API Core" });
  });

  // Main Core API Routes
  app.use("/api/auth", authRouter);
  app.use("/api/creator/products", creatorProductRouter);
  app.use("/api/creator/products", creatorImportRouter); 
  app.use("/api/creator/sales", creatorSalesRouter);
  app.use("/api/products", publicProductsRouter);
  app.use("/api/checkout", checkoutRouter);
  app.use("/api/library", libraryRouter);

  return app;
}