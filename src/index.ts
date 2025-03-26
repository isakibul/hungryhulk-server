import http from "http";
import app from "./app";
import env from "./config/env";
import dbConnection, { disconnectDatabase } from "./db/db";

const server = http.createServer(app);

const main = async (): Promise<void> => {
  try {
    await dbConnection();
    server.listen(env.port, () => {
      console.log(
        `HungryHulk API running on port ${env.port} (${env.nodeEnv})`
      );
    });

    const shutdown = async (signal: string) => {
      console.log(`Received ${signal}, shutting down gracefully...`);
      server.close(async () => {
        await disconnectDatabase();
        process.exit(0);
      });
    };

    process.on("SIGTERM", () => void shutdown("SIGTERM"));
    process.on("SIGINT", () => void shutdown("SIGINT"));
  } catch (e) {
    console.error("Database startup error:", e);
    process.exit(1);
  }
};

void main();
