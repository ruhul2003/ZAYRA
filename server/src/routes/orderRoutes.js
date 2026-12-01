import express from "express";
import crypto from "crypto";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";
import { isDbConnected } from "../config/db.js";
import { optionalAuth, requireAuth } from "../middleware/authMiddleware.js";
import { seedProducts } from "../data/seedProducts.js";

const router = express.Router();

const PROMO_CODES = {
  ZAYRA10: 0.1,
  ATELIER15: 0.15,
};

function generateOrderNumber() {
  const code = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `ZYR-${new Date().getFullYear()}-${code}`;
}

// POST /api/orders
router.post("/", optionalAuth, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod = "card", promoCode = "", note = "" } =
      req.body || {};

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Your shopping bag is empty." });
    }

    if (
      !shippingAddress?.fullName ||
      !shippingAddress?.street ||
      !shippingAddress?.city ||
      !shippingAddress?.postalCode ||
      !shippingAddress?.country
    ) {
      return res.status(400).json({ error: "Complete shipping address is required." });
    }

    const customerEmail = req.user?.email || req.body?.customerEmail;
    if (!customerEmail) {
      return res.status(400).json({ error: "Customer email is required." });
    }

    // Resolve authoritative product prices from DB or seed catalog
    const resolvedItems = [];
    for (const item of items) {
      const catalogProduct = isDbConnected()
        ? await Product.findOne({ slug: item.slug }).lean()
        : seedProducts.find((p) => p.slug === item.slug);

      if (!catalogProduct) {
        return res.status(404).json({ error: `Product "${item.slug}" no longer exists.` });
      }

      const quantity = Math.max(1, Math.min(20, Number(item.quantity) || 1));
      resolvedItems.push({
        productId: String(catalogProduct._id || catalogProduct.slug),
        slug: catalogProduct.slug,
        name: catalogProduct.name,
        image: catalogProduct.images?.[0] || "",
        price: catalogProduct.price,
        quantity,
        size: item.size || catalogProduct.sizes?.[0] || "M",
        color: item.color || catalogProduct.colors?.[0]?.name || "Default",
      });
    }

    const subtotal = resolvedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const normalizedPromo = String(promoCode).trim().toUpperCase();
    const discountRate = PROMO_CODES[normalizedPromo] || 0;
    const discount = Math.round(subtotal * discountRate);
    const shippingCost = subtotal - discount >= 250 ? 0 : 15;
    const total = Math.max(0, subtotal - discount + shippingCost);
    const orderNumber = generateOrderNumber();

    const orderPayload = {
      orderNumber,
      userId: req.user?.id || null,
      customerEmail,
      customerName: req.user?.name || shippingAddress.fullName,
      items: resolvedItems,
      shippingAddress: {
        fullName: shippingAddress.fullName,
        phone: shippingAddress.phone || "N/A",
        street: shippingAddress.street,
        city: shippingAddress.city,
        postalCode: shippingAddress.postalCode,
        country: shippingAddress.country,
      },
      paymentMethod: paymentMethod === "cod" ? "cod" : "card",
      note: String(note || "").trim().slice(0, 300),
      promoCode: discountRate > 0 ? normalizedPromo : "",
      subtotal,
      shippingCost,
      discount,
      total,
      status: "confirmed",
    };

    if (!isDbConnected()) {
      return res.status(201).json({
        order: { ...orderPayload, createdAt: new Date().toISOString() },
        mode: "demo-fallback",
      });
    }

    const created = await Order.create(orderPayload);
    return res.status(201).json({ order: created, mode: "mongodb" });
  } catch (error) {
    console.error("[POST /api/orders]", error);
    return res.status(500).json({ error: "Could not place order. Please try again." });
  }
});

// GET /api/orders/my
router.get("/my", requireAuth, async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [{ userId: req.user.id }, { customerEmail: req.user.email }],
    })
      .sort({ createdAt: -1 })
      .lean();

    return res.json({ orders });
  } catch (error) {
    console.error("[GET /api/orders/my]", error);
    return res.status(500).json({ error: "Failed to load orders." });
  }
});

// GET /api/orders/:orderNumber
router.get("/:orderNumber", optionalAuth, async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({ error: "Database connection required to look up orders." });
    }
    const order = await Order.findOne({ orderNumber: req.params.orderNumber }).lean();
    if (!order) {
      return res.status(404).json({ error: "Order not found." });
    }

    const queryEmail = String(req.query?.email || "").trim().toLowerCase();
    const isOwnerByUser = Boolean(order.userId && req.user?.id === order.userId);
    const isOwnerByEmail = Boolean(
      queryEmail && order.customerEmail?.toLowerCase() === queryEmail
    );

    if (!isOwnerByUser && !isOwnerByEmail) {
      return res.status(403).json({
        error: "Please provide the email used at checkout or sign in to view this order.",
      });
    }
    return res.json({ order });
  } catch (error) {
    console.error("[GET /api/orders/:orderNumber]", error);
    return res.status(500).json({ error: "Failed to load order details." });
  }
});

export default router;
