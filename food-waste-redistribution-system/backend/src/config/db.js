import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDatabase() {
  if (env.useInMemoryDb || !env.mongodbUri) {
    console.log("Using in-memory database mode for the MVP.");
    return;
  }

  await mongoose.connect(env.mongodbUri);
  console.log("Connected to MongoDB.");
}
