import { NextFunction, Request, Response } from "express";

export interface HttpError extends Error {
  status?: number;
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
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";
  return res.status(status).json({ status, message });
};
