import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 4000),
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  jwtSecret: process.env.JWT_SECRET || "super-secret-hackathon-key",
  mongodbUri: process.env.MONGODB_URI || "",
  useInMemoryDb: (process.env.USE_IN_MEMORY_DB || "true").toLowerCase() === "true",
};
