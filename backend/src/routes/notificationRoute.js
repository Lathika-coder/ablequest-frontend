import express from "express";
import User from "../models/User.js";
import Application from "../models/Application.js";
import Support from "../models/Support.js";

const router = express.Router();

// 📌 Get notification counts for Admin Dashboard
router.get("/", async (req, res) => {
  try {
    const users = await User.countDocuments();
    const applications = await Application.countDocuments();
    const messages = await Support.countDocuments();

    res.json({ users, applications, messages });
  } catch (err) {
    console.error("Error fetching notifications:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
