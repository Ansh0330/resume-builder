import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const URI = process.env.MONGO_URI;
    if (!URI) {
      throw new Error("❓ MONGO_URI is not defined in environment variables");
    }
    await mongoose.connect(URI);
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ Error connecting to MongoDB:", error);
    process.exit(1);
  }
};
