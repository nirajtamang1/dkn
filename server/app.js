// server/src/app.js
import express from "express";
import cors from "cors";
import morgan from "morgan";
import path from "path";

import authRoutes from "./routes/auth.routes.js";
import assetRoutes from "./routes/assets.routes.js";
import searchRoutes from "./routes/search.routes.js";
import validationRoutes from "./routes/validation.routes.js";
import governanceRoutes from "./routes/governance.routes.js";
import trainingRoutes from "./routes/training.routes.js";
import orgRoutes from "./routes/org.routes.js";

import { notFound, errorHandler } from "./middleware/error.js";

export function createApp() {
  const app = express();

  app.use(
    cors({ origin: process.env.CLIENT_ORIGIN || true, credentials: true })
  );
  app.use(morgan("dev"));
  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: true }));

  app.use(
    "/uploads",
    express.static(path.resolve(process.env.UPLOAD_DIR || "uploads"))
  );

  app.get("/health", (req, res) => res.json({ ok: true }));

  app.use("/api/auth", authRoutes);
  app.use("/api/assets", assetRoutes);
  app.use("/api/search", searchRoutes);
  app.use("/api/validation", validationRoutes);
  app.use("/api/governance", governanceRoutes);
  app.use("/api/training", trainingRoutes);
  app.use("/api/setup", orgRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
