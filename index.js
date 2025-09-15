// server.js
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connectDB from "./CONFIG/db.js"; // Make sure to add .js
import productRoutes from "./routes/products.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB
connectDB();

// Root route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Product routes
app.use("/api/products", productRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
