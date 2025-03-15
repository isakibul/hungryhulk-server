import "dotenv/config";
import http from "http";
import app from "./app";
import dbConnection from "./db";

const server = http.createServer(app);
const PORT = process.env.PORT || 5000;

const main = async (): Promise<void> => {
  try {
    await dbConnection();
    server.listen(PORT, () => {
      console.log(
        `Server started on port ${PORT} at ${new Date().toLocaleTimeString()}`
      );
    });
  } catch (e) {
    console.log("Database error");
    console.log(e);
  }
};

void main();
