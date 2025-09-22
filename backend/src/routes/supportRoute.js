import express from "express";
import Support from "../models/Support.js";

const router = express.Router();

// POST request (user requests help)
router.post("/", async (req, res) => {
  try {
    const { type, contact } = req.body;
    const newRequest = new Support({ type, contact });
    await newRequest.save();
    res.status(201).json(newRequest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET request (admin fetches requests)
router.get("/", async (req, res) => {
  try {
    const requests = await Support.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
