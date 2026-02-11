import { NextFunction, Request, Response } from "express";

interface RateLimitOptions {
  windowMs: number;
  maxRequests: number;
  message?: string;
}

interface Bucket {
  count: number;
  resetAt: number;
}

export const createRateLimiter = ({
  windowMs,
  maxRequests,
  message = "Too many requests. Please try again later.",
}: RateLimitOptions) => {
  const store = new Map<string, Bucket>();

  return (req: Request, res: Response, next: NextFunction): void => {
    const now = Date.now();
    const key = req.ip || req.socket.remoteAddress || "unknown";
    const current = store.get(key);

    if (!current || now >= current.resetAt) {
      store.set(key, { count: 1, resetAt: now + windowMs });
      if (store.size > 5000) {
        for (const [k, b] of store.entries()) {
          if (now >= b.resetAt) store.delete(k);
        }
      }
      next();
      return;
    }

    if (current.count >= maxRequests) {
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((current.resetAt - now) / 1000)
      );
      res.setHeader("Retry-After", String(retryAfterSeconds));
      res.status(429).json({ status: 429, message });
      return;
    }

    current.count += 1;
    next();
  };
};

export const authRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 20,
  message: "Too many authentication attempts. Please try again in 15 minutes.",
});

export const publicWriteRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 60,
  message: "Too many submissions. Please slow down and try again shortly.",
});
