import { NextFunction, Request, Response } from "express";
import env from "../config/env";

export interface HttpError extends Error {
  status?: number;
  type?: string;
}

export const notFoundHandler = (req: Request, res: Response): Response => {
  return res.status(404).json({
    status: 404,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

export const errorHandler = (
  err: HttpError,
  _req: Request,
  res: Response,
  _next: NextFunction
): Response => {
  if (err instanceof SyntaxError && err.type === "entity.parse.failed") {
    return res.status(400).json({
      status: 400,
      message: "Malformed JSON request payload.",
    });
  }

  const status = err.status || 500;
  const isServerError = status >= 500;

  if (isServerError) {
    console.error("[ServerError]", err);
  }

  const message =
    isServerError && env.nodeEnv === "production"
      ? "Internal Server Error"
      : err.message || "Internal Server Error";

  return res.status(status).json({ status, message });
};
