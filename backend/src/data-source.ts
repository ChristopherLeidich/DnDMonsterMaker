import "reflect-metadata"
import { DataSource } from "typeorm"
import { logger } from "./middleware/logger";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

export const MainDataSource = new DataSource({
    type: "postgres",
    host: process.env.MAINDB_HOST || "localhost",
    port: parseInt(process.env.MAINDB_PORT || "5432"),
    username: process.env.MAINDB_USER || "postgres",
    password: process.env.MAINDB_PASSWORD || "example",
    database: process.env.MAINDB_NAME || "maindb",
    synchronize: true,
    logging: true,
    entities: ["src/entity/main_entities/*.{js,ts}"],
    migrations: [],
    subscribers: [],
})

export async function connectMongoDB(): Promise<typeof mongoose> {
  try {
    const ENVmongoUri = process.env.MONGODB_URI || "mongodb://mongodb:example@userdb:27017/userdb?authSource=admin";
    const user = process.env.USERDB_USER || "mongodb";
    const password = process.env.USERDB_PASSWORD || "example";
    const host = process.env.USERDB_HOST || "localhost";
    const port = process.env.USERDB_PORT || "27017";
    const dbName = process.env.USERDB_NAME || "userdb";

    const mongoUri = ENVmongoUri && ENVmongoUri.trim().length > 0
      ? ENVmongoUri
      : `mongodb://${user}:${password}@${host}:${port}/${dbName}?authSource=admin`;
    
      logger.info("Connecting to MongoDB at " + mongoUri.replace(/\/\/(.*)@/, "//***:***@"));

    await mongoose.connect(mongoUri);

    if (mongoose.connection.readyState !== 1) {
      throw new Error("MongoDB connection not established (readyState=" + mongoose.connection.readyState + ")");
    }

    mongoose.connection.on("error", (err) => logger.error("MongoDB connection error:", err));
    mongoose.connection.on("disconnected", () => logger.warn("MongoDB disconnected"));
    
    logger.info(`MongoDB Database: ${dbName} connected!`);
  } catch (error) {
    logger.error("MongoDB connection error:", error);
    throw error;
  }
  return mongoose;
}

export async function closeMongoDB(): Promise<void> {
  await mongoose.disconnect();
  logger.info("MongoDB disconnected (closed)");
}