import mongoose from "mongoose";
import env from "../config/env";

const dbConnection = async (): Promise<void> => {
  try {
    const conn = await mongoose.connect(env.mongodbUri);
    console.log(`Successfully connected to MongoDB (${conn.connection.host})`);
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw error;
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  await mongoose.disconnect();
};

export default dbConnection;
