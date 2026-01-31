import express from "express";
import {
  submitApplication,
  checkEligibility,
  getMyApplications,
  getAllApplications,
  getApplication,
  updateApplicationStatus,
  deleteApplication,
  getApplicationStats,
} from "../controllers/schemeApplicationController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// Public routes
router.post("/check-eligibility", checkEligibility);

// Admin routes (must come before dynamic routes)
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
