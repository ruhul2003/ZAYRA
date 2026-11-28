import express from "express";
import { Newsletter } from "../models/Newsletter.js";
import { isDbConnected } from "../config/db.js";

const router = express.Router();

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
