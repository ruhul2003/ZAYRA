import { MongoClient } from "mongodb";
import mongoose from "mongoose";

let mongoClient = null;
let nativeDb = null;
let dbConnected = false;

/**
 * Checks whether MONGODB_URI has been populated with a real connection string
 * instead of the placeholder template.
 */
export function isMongoUriConfigured() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) return false;
  if (uri.includes("<username>") || uri.includes("<password>") || uri.includes("<cluster>")) {
    return false;
  }
  return uri.startsWith("mongodb://") || uri.startsWith("mongodb+srv://");
}

export function isDbConnected() {
  return dbConnected && mongoose.connection.readyState === 1;
}

export function getNativeClient() {
  if (!mongoClient) {
    const uri = isMongoUriConfigured()
      ? process.env.MONGODB_URI.trim()
      : "mongodb://127.0.0.1:27017/zayra";
    mongoClient = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    nativeDb = mongoClient.db();
  }
  return { client: mongoClient, db: nativeDb };
}

export async function connectDatabase() {
  if (!isMongoUriConfigured()) {
    console.warn(
      "[ZAYRA DB] MONGODB_URI is still set to the Atlas placeholder in server/.env. " +
        "Running in demo catalog fallback mode until a valid MongoDB Atlas URI is configured."
    );
    dbConnected = false;
    return false;
  }

  const uri = process.env.MONGODB_URI.trim();
  try {
    const { client } = getNativeClient();
    await client.connect();
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
    });
    dbConnected = true;
    console.log("[ZAYRA DB] Connected to MongoDB Atlas (Mongoose + Better Auth native driver).");
    return true;
  } catch (error) {
    console.error("[ZAYRA DB] Failed to connect to MongoDB:", error.message);
    dbConnected = false;
    return false;
  }
}
