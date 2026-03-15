import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let memoryServer;

export async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI;
  const useInMemoryMongo = process.env.USE_IN_MEMORY_MONGO === "true";
  const isLocalMongoUri =
    mongoUri?.startsWith("mongodb://127.0.0.1:") ||
    mongoUri?.startsWith("mongodb://localhost:");

  if (!mongoUri) {
    throw new Error("MONGODB_URI is not configured.");
  }

  try {
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB");
  } catch (error) {
    if (!useInMemoryMongo || !isLocalMongoUri) {
      throw error;
    }

    console.warn("Falling back to in-memory MongoDB for development.");
    memoryServer = await MongoMemoryServer.create();
    await mongoose.connect(memoryServer.getUri());
    console.log("Connected to in-memory MongoDB");
  }
}
