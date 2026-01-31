import express from "express";
import {
  submitSkillCensus,
  getMyCensus,
  getAllCensus,
  getCensusById,
  updateCensusStatus,
  deleteCensus,
  getCensusStats,
} from "../controllers/skillCensusController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// Public/User routes
router.post("/", protect, submitSkillCensus);
router.get("/my-census", protect, getMyCensus);

// Admin routes
router.get("/stats", protect, authorize("admin"), getCensusStats);
router.get("/", protect, authorize("admin"), getAllCensus);
router.get("/:id", protect, authorize("admin"), getCensusById);
router.patch("/:id/status", protect, authorize("admin"), updateCensusStatus);
router.delete("/:id", protect, authorize("admin"), deleteCensus);

export default router;
