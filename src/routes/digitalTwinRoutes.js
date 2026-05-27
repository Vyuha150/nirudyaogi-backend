import express from "express";
import {
  submitAssessment,
  getResults,
  getMatches,
} from "../controllers/digitalTwinController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);

router.post("/assessment", submitAssessment);
router.get("/results", getResults);
router.get("/matches", getMatches);

export default router;
