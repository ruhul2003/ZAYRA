import express from "express";
import { Product } from "../models/Product.js";
import { isDbConnected } from "../config/db.js";
import { seedProducts } from "../data/seedProducts.js";

const router = express.Router();

function filterDemoProducts({ category, collection, search, sort, featured, trending }) {
  let list = [...seedProducts];

  if (category && category !== "All") {
    list = list.filter((item) => item.category.toLowerCase() === category.toLowerCase());
  }
  if (collection) {
    list = list.filter(
      (item) => item.collectionName.toLowerCase() === collection.toLowerCase()
    );
  }
  if (featured === "true") {
    list = list.filter((item) => item.featured);
  }
  if (trending === "true") {
    list = list.filter((item) => item.trending);
  }
  if (search) {
    const q = search.toLowerCase();
    list = list.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  switch (sort) {
    case "price-asc":
      list.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      list.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
    default:
      break;
  }

  return list;
}

// GET /api/products
router.get("/", async (req, res) => {
  try {
    const { category, collection, search, sort, featured, trending, inStock } = req.query;

    if (!isDbConnected()) {
      let products = filterDemoProducts({
        category,
        collection,
        search,
        sort,
        featured,
        trending,
      });
      if (inStock === "true") {
        products = products.filter((item) => (item.stock ?? 0) > 0);
      }
      return res.json({ products, source: "demo-catalog", total: products.length });
    }

    const query = {};
    if (category && category !== "All") {
      query.category = new RegExp(`^${category}$`, "i");
    }
    if (collection) {
      query.collectionName = new RegExp(`^${collection}$`, "i");
    }
    if (featured === "true") query.featured = true;
    if (trending === "true") query.trending = true;
    if (inStock === "true") query.stock = { $gt: 0 };
    if (search) {
      const regex = new RegExp(search.trim(), "i");
      query.$or = [
        { name: regex },
        { subtitle: regex },
        { category: regex },
        { tags: regex },
      ];
    }

    let sortObj = { featured: -1, createdAt: -1 };
    if (sort === "price-asc") sortObj = { price: 1 };
    else if (sort === "price-desc") sortObj = { price: -1 };
    else if (sort === "rating") sortObj = { rating: -1 };

    const products = await Product.find(query).sort(sortObj).lean();
    return res.json({ products, source: "mongodb", total: products.length });
  } catch (error) {
    console.error("[GET /api/products]", error);
    return res.status(500).json({ error: "Failed to load products." });
  }
});

// GET /api/products/collections/summary
router.get("/collections/summary", async (req, res) => {
  try {
    if (!isDbConnected()) {
      const collections = seedProducts.reduce((acc, item) => {
        acc[item.collectionName] = (acc[item.collectionName] || 0) + 1;
        return acc;
      }, {});
      return res.json({ collections, source: "demo-catalog" });
    }

    const rows = await Product.aggregate([
      { $group: { _id: "$collectionName", count: { $sum: 1 } } },
    ]);
    const collections = Object.fromEntries(rows.map((r) => [r._id, r.count]));
    return res.json({ collections, source: "mongodb" });
  } catch (error) {
    console.error("[GET /api/products/collections/summary]", error);
    return res.status(500).json({ error: "Failed to summarize collections." });
  }
});

// GET /api/products/:slug
router.get("/:slug", async (req, res) => {
  try {
    const { slug } = req.params;

    if (!isDbConnected()) {
      const product = seedProducts.find((item) => item.slug === slug);
      if (!product) return res.status(404).json({ error: "Product not found." });
      const related = seedProducts
        .filter((item) => item.slug !== slug && item.category === product.category)
        .slice(0, 4);
      return res.json({ product, related, source: "demo-catalog" });
    }

    const product = await Product.findOne({ slug }).lean();
    if (!product) {
      return res.status(404).json({ error: "Product not found." });
    }

    const related = await Product.find({
      slug: { $ne: slug },
      category: product.category,
    })
      .limit(4)
      .lean();

    return res.json({ product, related, source: "mongodb" });
  } catch (error) {
    console.error("[GET /api/products/:slug]", error);
    return res.status(500).json({ error: "Failed to load product details." });
  }
});

export default router;
