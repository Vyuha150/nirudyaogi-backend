import express from "express";
import {
  getActivePoll,
  vote,
  getPollHistory,
  getPollStats,
} from "../controllers/pollController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/active", getActivePoll);
router.get("/history", getPollHistory);
router.get("/stats", getPollStats);
router.post("/:id/vote", protect, vote);

export default router;
