import express from "express";
import { sendHelp, getAllHelp } from "../controllers/helpController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", protect, sendHelp);     // User sends help message
router.get("/", protect, getAllHelp);    // Admin views all messages

export default router;
