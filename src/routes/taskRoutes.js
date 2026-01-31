import express from "express";
import {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  getTaskStats,
} from "../controllers/taskController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// Public routes
router.get("/", getTasks);

// Admin routes (must come before /:id route)
router.get("/admin/stats", protect, authorize("admin"), getTaskStats);
router.post("/", protect, authorize("admin"), createTask);
router.put("/:id", protect, authorize("admin"), updateTask);
router.delete("/:id", protect, authorize("admin"), deleteTask);

// Parameterized routes (must come last)
router.get("/:id", getTask);

export default router;
