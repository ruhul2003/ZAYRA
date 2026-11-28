import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    subtitle: { type: String, default: "" },
    description: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ["Women", "Men", "Outerwear", "Knitwear", "Tailoring", "Accessories"],
      index: true,
    },
    collectionName: { type: String, default: "Atelier AW26", index: true },
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, default: null },
    currency: { type: String, default: "USD" },
    sizes: { type: [String], default: ["XS", "S", "M", "L", "XL"] },
    colors: [
      {
        name: { type: String, required: true },
        hex: { type: String, required: true },
      },
    ],
    images: { type: [String], required: true },
    fabric: { type: String, default: "" },
    fit: { type: String, default: "Relaxed Tailored" },
    care: { type: String, default: "Dry clean or gentle cold hand wash" },
    badge: { type: String, default: "" },
    featured: { type: Boolean, default: false, index: true },
    trending: { type: Boolean, default: false },
    stock: { type: Number, default: 25, min: 0 },
    rating: { type: Number, default: 4.8 },
    reviewCount: { type: Number, default: 18 },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const Product = mongoose.models.Product || mongoose.model("Product", productSchema);
