import express from "express";
import {
  getSchemes,
  getScheme,
  createScheme,
  updateScheme,
  deleteScheme,
  getSchemeStats,
  getRecommendedSchemes,
} from "../controllers/schemeController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// Admin routes (must come before dynamic :id routes)
router.get("/admin/stats", protect, authorize("admin"), getSchemeStats);
router.post("/", protect, authorize("admin"), createScheme);
router.put("/:id", protect, authorize("admin"), updateScheme);
router.delete("/:id", protect, authorize("admin"), deleteScheme);

// Public routes
router.get("/", getSchemes);
router.get("/recommended", protect, getRecommendedSchemes);
router.get("/:id", getScheme);

export default router;
