import express from "express";
import { createJob, getJobs, deleteJob } from "../controllers/jobcontroller.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createJob);     // Admin adds job
router.get("/", getJobs);                 // Anyone can see jobs
router.delete("/:id", protect, deleteJob); // Admin deletes job

export default router;
