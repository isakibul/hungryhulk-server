import "dotenv/config";
import mongoose from "mongoose";

const dbConnectionString = process.env.MONGODB_URI;

const dbConnection = async (): Promise<void> => {
  if (!dbConnectionString) {
    throw new Error("MONGODB_URI is not defined in environment variables");
  }

  try {
    await mongoose.connect(dbConnectionString);
    console.log("Successfully connected to the database");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    throw error;
  }
};

export default dbConnection;
