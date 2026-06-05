import mongoose from "mongoose";

export async function connectMongo() {
  const uri = process.env.MONGO_URI;
  
  if (!uri) {
    console.error("[Vendata DB] FATAL ERROR: MONGO_URI is not defined in environment variables.");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log("[Vendata DB] Database connection established successfully.");
  } catch (error) {
    console.error("[Vendata DB] Connection failed:", error);
    throw error;
  }
}