import express from "express";
import {
  getAllBadges,
  getMyBadges,
  getLeaderboard,
} from "../controllers/badgeController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getAllBadges);
router.get("/leaderboard", getLeaderboard);
router.get("/my-badges", protect, getMyBadges);

export default router;
