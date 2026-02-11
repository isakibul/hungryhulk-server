import "dotenv/config";

export interface EnvConfig {
  port: number;
  nodeEnv: string;
  corsOrigin: string;
  mongodbUri: string;
  jwtSecret: string;
  jwtExpiresIn: string;
  adminEmail: string;
  adminPassword: string;
}

const DEFAULT_JWT_SECRET = "hungryhulk-dev-jwt-secret-change-me";

const env: EnvConfig = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  corsOrigin: process.env.CORS_ORIGIN || "*",
  mongodbUri: process.env.MONGODB_URI || "mongodb://localhost:27017/hungryhulk",
  jwtSecret: process.env.JWT_SECRET || DEFAULT_JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  adminEmail: process.env.ADMIN_EMAIL || "admin@hungryhulk.kitchen",
  adminPassword: process.env.ADMIN_PASSWORD || "Admin@12345",
};

if (env.nodeEnv === "production" && env.jwtSecret === DEFAULT_JWT_SECRET) {
  console.warn(
    "[SECURITY WARNING] JWT_SECRET is using the default development fallback in production!"
  );
}

export default env;
