import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import { env } from "./config/env.js";
import routes from "./routes/index.js";
import { errorHandler } from "./shared/middleware/errorHandler.js";
import path from "path";
import { sanitizeInputs } from "./shared/middleware/sanitize.middleware.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.CORS_ORIGIN,
      credentials: true,
    }),
  );
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());

  app.use(sanitizeInputs);

  // Serve uploaded files (uploads folder) at /files
  app.use(
    `${env.API_PREFIX}/files`,
    express.static(path.join(process.cwd(), "uploads")),
  );

  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 100,
      standardHeaders: true,
      legacyHeaders: false,
    }),
  );

  app.use(env.API_PREFIX, routes);

  app.use(errorHandler);

  return app;
}
