import express from "express";
import {
  submitApplication,
  getMyApplications,
  getAllApplications,
  getApplication,
  updateApplicationStatus,
  deleteApplication,
  getApplicationStats,
} from "../controllers/taskApplicationController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// Admin routes (must come before parameterized routes)
router.get("/admin/stats", protect, authorize("admin"), getApplicationStats);
router.get("/", protect, authorize("admin"), getAllApplications);
router.patch(
  "/:id/status",
  protect,
  authorize("admin"),
  updateApplicationStatus
);
router.delete("/:id", protect, authorize("admin"), deleteApplication);

// User routes
router.post("/", protect, submitApplication);
router.get("/my-applications", protect, getMyApplications);
router.get("/:id", protect, getApplication);

export default router;
