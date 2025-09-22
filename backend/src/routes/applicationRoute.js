import express from "express";
import Application from "../models/Application.js";

const router = express.Router();

// 📌 Submit a new application
router.post("/", async (req, res) => {
  try {
    const { jobId, name, email, resume } = req.body;
    const application = new Application({ jobId, name, email, resume });
    await application.save();
    res.status(201).json(application);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 Get all applications (Admin use)
router.get("/", async (req, res) => {
  try {
    const applications = await Application.find().populate("jobId", "title");
    res.json(applications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 Update application status
router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
