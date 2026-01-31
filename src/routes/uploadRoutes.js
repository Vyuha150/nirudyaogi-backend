import express from "express";
import upload from "../middleware/upload.js";
import {
  uploadFile,
  uploadMultipleFiles,
} from "../controllers/uploadController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Single file upload (protected route - user must be logged in)
router.post("/single", protect, upload.single("file"), uploadFile);

// Multiple files upload (protected route - user must be logged in)
router.post(
  "/multiple",
  protect,
  upload.array("files", 10),
  uploadMultipleFiles
);

export default router;
