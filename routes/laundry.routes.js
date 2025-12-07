import express from "express";
import { protect, adminOnly } from "../middleware/auth.middleware.js";
import {
    createLaundry, 
    getAllLaundry,
    getMyLaundry,
    acceptLaundry,
    markLaundryDone,
    completeLaundry
} from "../controllers/laundry.controller.js";

const router = express.Router();

router.post("/", protect, adminOnly, createLaundry);
router.get("/", protect, adminOnly, getAllLaundry);
router.get("/me", protect, getMyLaundry);

router.put("/accept/:id", protect, acceptLaundry);
router.put("/done/:id", protect, adminOnly, markLaundryDone);
router.put("/complete/:id", protect, completeLaundry);

export default router;
