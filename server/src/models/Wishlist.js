import mongoose from "mongoose";

const wishlistSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, unique: true, index: true },
    productSlugs: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const Wishlist = mongoose.models.Wishlist || mongoose.model("Wishlist", wishlistSchema);
