import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import farmerRoutes from "./routes/farmerRoutes.js";
import wholesalerRoutes from "./routes/wholesalerRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/api/farmers", farmerRoutes);
app.use("/api/wholesalers", wholesalerRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("🌾 Farmer Backend is running successfully!");
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
