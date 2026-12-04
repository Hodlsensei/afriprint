import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import path from "node:path";
import { clientOrigins, env } from "./config/env";
import { errorHandler, notFound } from "./middleware/error";
import { adminRouter } from "./routes/admin";
import { authRouter } from "./routes/auth";
import { contactRouter, newsletterRouter } from "./routes/contact";
import { designsRouter } from "./routes/designs";
import { ordersRouter, trackingRouter } from "./routes/orders";
import { partnerRouter } from "./routes/partner";
import { paymentsRouter } from "./routes/payments";
import { productsRouter } from "./routes/products";
import { UPLOAD_DIR, uploadsRouter } from "./routes/uploads";
import { v1Router } from "./routes/v1";

export function createApp() {
  const app = express();
  app.set("trust proxy", env.TRUST_PROXY ? 1 : false);
  app.disable("x-powered-by");

  app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
  app.use(
    cors({
      origin: (origin, cb) => cb(null, !origin || clientOrigins.includes(origin)),
      allowedHeaders: ["Content-Type", "Authorization", "X-API-Key"],
      maxAge: 600,
    }),
  );
  if (env.NODE_ENV !== "test") app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));

  // Keep the raw body: payment webhooks are verified by HMAC over the exact bytes.
  app.use(
    express.json({
      limit: "3mb",
      verify: (req, _res, buf) => {
        (req as express.Request).rawBody = buf;
      },
    }),
  );

  app.use(rateLimit({ windowMs: 60 * 1000, limit: 300, standardHeaders: "draft-7", legacyHeaders: false }));

  // Uploaded files are served inert: no scripts (SVG), no MIME sniffing.
  app.use(
    "/uploads",
    express.static(UPLOAD_DIR, {
      index: false,
      dotfiles: "deny",
      setHeaders: (res) => {
        res.setHeader("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; sandbox");
        res.setHeader("X-Content-Type-Options", "nosniff");
      },
    }),
  );

  app.get("/health", (_req, res) => res.json({ ok: true }));

  // No-code admin panel (products, prices, orders, downloads) at /admin. Plain files, no build step.
  app.use(
    "/admin",
    (_req, res, next) => {
      res.setHeader(
        "Content-Security-Policy",
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self'; frame-ancestors 'none'",
      );
      res.setHeader("Cache-Control", "no-store");
      next();
    },
    express.static(path.resolve(__dirname, "../admin"), { index: "index.html", dotfiles: "deny" }),
  );

  app.use("/api/auth", authRouter);
  app.use("/api/products", productsRouter);
  app.use("/api/orders", ordersRouter);
  app.use("/api/tracking", trackingRouter);
  app.use("/api/payments", paymentsRouter);
  app.use("/api/designs", designsRouter);
  app.use("/api/uploads", uploadsRouter);
  app.use("/api/contact", contactRouter);
  app.use("/api/newsletter", newsletterRouter);
  app.use("/api/partner", partnerRouter);
  app.use("/api/admin", adminRouter);
  app.use("/v1", v1Router);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
