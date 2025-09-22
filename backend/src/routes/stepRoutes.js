import express from "express";
import { addStep, getMySteps } from "../controllers/stepController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", protect, addStep);  // Add to My Steps
router.get("/", protect, getMySteps); // Get logged-in user's steps

export default router;
