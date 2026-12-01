import express from "express";
import { Newsletter } from "../models/Newsletter.js";
import { isDbConnected } from "../config/db.js";

const router = express.Router();

router.get("/status", async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.json({ subscribers: 0, mode: "demo-fallback" });
    }
    const subscribers = await Newsletter.countDocuments();
    return res.json({ subscribers, mode: "mongodb" });
  } catch (error) {
    console.error("[GET /api/newsletter/status]", error);
    return res.status(500).json({ error: "Failed to check newsletter status." });
  }
});

router.post("/", async (req, res) => {
  try {
    const email = String(req.body?.email || "").trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }

    if (!isDbConnected()) {
      return res.status(201).json({
        message: "Welcome to the ZAYRA Atelier dispatch. Enjoy 10% off with code ZAYRA10.",
        mode: "demo-fallback",
      });
    }

    await Newsletter.findOneAndUpdate(
      { email },
      { email, source: req.body?.source || "footer" },
      { upsert: true, returnDocument: "after" }
    );

    return res.status(201).json({
      message: "Welcome to the ZAYRA Atelier dispatch. Enjoy 10% off with code ZAYRA10.",
      mode: "mongodb",
    });
  } catch (error) {
    console.error("[POST /api/newsletter]", error);
    return res.status(500).json({ error: "Subscription failed. Please try again." });
  }
});

export default router;
