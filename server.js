import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./src/config/database.js";
import authRoutes from "./src/routes/authRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import skillCensusRoutes from "./src/routes/skillCensusRoutes.js";
import schemeRoutes from "./src/routes/schemeRoutes.js";
import schemeApplicationRoutes from "./src/routes/schemeApplicationRoutes.js";
import uploadRoutes from "./src/routes/uploadRoutes.js";
import taskRoutes from "./src/routes/taskRoutes.js";
import taskApplicationRoutes from "./src/routes/taskApplicationRoutes.js";
import pollRoutes from "./src/routes/pollRoutes.js";
import badgeRoutes from "./src/routes/badgeRoutes.js";
import digitalTwinRoutes from "./src/routes/digitalTwinRoutes.js";
import membershipRoutes from "./src/routes/membershipRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(
  cors({
    origin: [
      process.env.FRONTEND_URL || "http://localhost:5173",
      "http://localhost:8080",
      "http://localhost:3000",
    ],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Serve uploaded files statically
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Basic route for testing
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Nirudyogi Hub API",
    version: "1.0.0",
    status: "running",
  });
});

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/skill-census", skillCensusRoutes);
app.use("/api/schemes", schemeRoutes);
app.use("/api/scheme-applications", schemeApplicationRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/task-applications", taskApplicationRoutes);
app.use("/api/polls", pollRoutes);
app.use("/api/badges", badgeRoutes);
app.use("/api/digital-twin", digitalTwinRoutes);
app.use("/api/membership", membershipRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(
    `Server is running on port ${PORT} in ${process.env.NODE_ENV} mode`
  );
});

export default app;
