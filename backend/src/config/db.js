import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongod;

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  try {
    if (uri) {
      await mongoose.connect(uri);
      console.log("MongoDB connected successfully (MONGODB_URI)");
      return;
    }
    throw new Error("MONGODB_URI not set");
  } catch (error) {
    console.warn("MongoDB connection failed:", error.message);
    console.warn("Falling back to in-memory MongoDB (mongodb-memory-server).");
    try {
      mongod = await MongoMemoryServer.create();
      const memUri = mongod.getUri();
      await mongoose.connect(memUri);
      console.log("Connected to in-memory MongoDB");
    } catch (memErr) {
      console.error("Failed to start in-memory MongoDB:", memErr);
      process.exit(1);
    }
  }
};

export const closeDB = async () => {
  try {
    await mongoose.disconnect();
    if (mongod) await mongod.stop();
  } catch (err) {
    console.error("Error while closing DB:", err);
  }
};

export default connectDB;
