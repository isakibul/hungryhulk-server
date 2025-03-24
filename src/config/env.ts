import "dotenv/config";

export interface EnvConfig {
  port: number;
  nodeEnv: string;
  corsOrigin: string;
  mongodbUri: string;
}

const env: EnvConfig = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  corsOrigin: process.env.CORS_ORIGIN || "*",
  mongodbUri: process.env.MONGODB_URI || "mongodb://localhost:27017/hungryhulk",
};

export default env;
