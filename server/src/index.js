import "./config/env.js";
import express from "express";
import cors from "cors";
import { toNodeHandler } from "better-auth/node";
import { connectDatabase, isDbConnected, isMongoUriConfigured } from "./config/db.js";
import { auth } from "./lib/auth.js";
import { Product } from "./models/Product.js";
import { seedProducts } from "./data/seedProducts.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import newsletterRoutes from "./routes/newsletterRoutes.js";

const app = express();
app.disable("x-powered-by");
const PORT = Number(process.env.PORT || 5000);
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";

app.use(
  cors({
    origin: [CLIENT_URL, "http://localhost:3000", "http://127.0.0.1:3000"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  })
);

// Guard auth routes when MongoDB is not configured yet, otherwise delegate to Better Auth
// MUST be mounted before express.json() for Express 5 compatibility
const betterAuthHandler = toNodeHandler(auth);
app.all("/api/auth/*splat", (req, res) => {
  if (!isDbConnected()) {
    return res.status(503).json({
      error:
        "Authentication requires a live MongoDB Atlas connection. Update MONGODB_URI in server/.env and restart the API server.",
    });
  }
  return betterAuthHandler(req, res);
});

// Mount JSON body parser after Better Auth handler
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    brand: "ZAYRA",
    dbConfigured: isMongoUriConfigured(),
    dbConnected: isDbConnected(),
    mode: isDbConnected() ? "mongodb" : "demo-fallback",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/newsletter", newsletterRoutes);

app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found.` });
});

app.use((err, req, res, _next) => {
  console.error("[ZAYRA API Error]", err);
  res.status(err.status || 500).json({ error: err.message || "Internal server error." });
});

async function ensureInitialSeed() {
  if (!isDbConnected()) return;
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(seedProducts);
      console.log(`[ZAYRA Seed] Auto-seeded ${seedProducts.length} products into empty database.`);
    }
  } catch (error) {
    console.error("[ZAYRA Auto-Seed Error]", error.message);
  }
}

async function startServer() {
  await connectDatabase();
  await ensureInitialSeed();

  app.listen(PORT, () => {
    console.log(`[ZAYRA API] Express 5 server running on http://localhost:${PORT}`);
  });
}

startServer();
