import express, { Request, Response } from "express";
import cors from "cors";
import mongoose from "mongoose";
import env from "./config/env";
import requestLogger from "./middleware/logger";
import securityHeaders from "./middleware/securityHeaders";
import sanitizeRequest from "./middleware/sanitize";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";
import routes from "./routes";

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", 1);

app.use(securityHeaders);
app.use(express.json({ limit: "256kb" }));
app.use(
  cors({
    origin: env.corsOrigin === "*" ? true : env.corsOrigin.split(","),
    credentials: true,
  })
);
app.use(sanitizeRequest);
app.use(requestLogger);

app.get("/health", (_req: Request, res: Response) => {
  const states = ["disconnected", "connected", "connecting", "disconnecting"];
  res.status(200).json({
    status: "ok",
    message: "Health is okay.",
    database: states[mongoose.connection.readyState] || "unknown",
    uptime: Math.floor(process.uptime()),
  });
});

app.use(routes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
