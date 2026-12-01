import express from "express";
import { Wishlist } from "../models/Wishlist.js";
import { Product } from "../models/Product.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

// GET /api/wishlist
router.get("/", requireAuth, async (req, res) => {
  try {
    const doc = await Wishlist.findOne({ userId: req.user.id }).lean();
    const slugs = doc?.productSlugs || [];
    const products = slugs.length
      ? await Product.find({ slug: { $in: slugs } }).lean()
      : [];
    return res.json({ slugs, products, count: slugs.length });
  } catch (error) {
    console.error("[GET /api/wishlist]", error);
    return res.status(500).json({ error: "Failed to load wishlist." });
  }
});

// POST /api/wishlist/toggle
router.post("/toggle", requireAuth, async (req, res) => {
  try {
    const { slug } = req.body || {};
    if (!slug) {
      return res.status(400).json({ error: "Product slug is required." });
    }

    let doc = await Wishlist.findOne({ userId: req.user.id });
    if (!doc) {
      doc = await Wishlist.create({ userId: req.user.id, productSlugs: [slug] });
      return res.json({ slugs: doc.productSlugs, saved: true });
    }

    const exists = doc.productSlugs.includes(slug);
    if (exists) {
      doc.productSlugs = doc.productSlugs.filter((item) => item !== slug);
    } else {
      doc.productSlugs.push(slug);
    }
    await doc.save();

    return res.json({ slugs: doc.productSlugs, saved: !exists, count: doc.productSlugs.length });
  } catch (error) {
    console.error("[POST /api/wishlist/toggle]", error);
    return res.status(500).json({ error: "Failed to update wishlist." });
  }
});

export default router;
