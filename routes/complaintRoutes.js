import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import {
  createComplaint,
  getUserComplaints,
  getAllComplaints,
  resolveComplaint
} from "../controllers/complaintController.js";

const router = express.Router();

// User creates complaint
router.post("/add", protect, createComplaint);

// User sees only own complaints
router.get("/my", protect, getUserComplaints);

// Admin sees all
router.get("/all", protect, getAllComplaints);

// Admin resolve
router.patch("/resolve/:id", protect, resolveComplaint);

export default router;
