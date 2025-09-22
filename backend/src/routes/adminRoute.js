import express from "express";
import Job from "../models/Job.js";
import users from "../models/userModel.js";
const router = express.Router();

// ✅ Add Job
router.post("/jobs", async (req, res) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.status(201).json({ message: "Job added successfully ✅", job });
  } catch (error) {
    res.status(500).json({ message: "Error adding job ❌", error });
  }
});

// ✅ Get All Jobs
router.get("/jobs", async (req, res) => {
  try {
    const jobs = await Job.find();
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: "Error fetching jobs ❌", error });
  }
});

// ✅ Update Job
router.put("/jobs/:id", async (req, res) => {
  try {
    const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: "Job updated ✅", updatedJob });
  } catch (error) {
    res.status(500).json({ message: "Error updating job ❌", error });
  }
});

// ✅ Delete Job
router.delete("/jobs/:id", async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: "Job deleted ✅" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting job ❌", error });
  }
});

export default router;
