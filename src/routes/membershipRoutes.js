import express from "express";
import {
  initiatePayment,
  verifyPayment,
} from "../controllers/membershipController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);

router.post("/initiate-payment", initiatePayment);
router.post("/verify-payment", verifyPayment);

export default router;
