import express from "express";
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  toggleUserStatus,
  getMyStats,
  getActivityTimeline,
} from "../controllers/userController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

// Current user routes
router.get("/me/stats", protect, getMyStats);
router.get("/me/activity", protect, getActivityTimeline);

// Admin only routes
router.use(protect);
router.use(authorize("admin"));

router.route("/").get(getAllUsers).post(createUser);

router.route("/:id").get(getUserById).put(updateUser).delete(deleteUser);

router.patch("/:id/toggle-status", toggleUserStatus);

export default router;
