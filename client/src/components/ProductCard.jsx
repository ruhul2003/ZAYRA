"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Plus, Star } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/api";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }) {
  const { wishlistSlugs, toggleWishlist, addToCart } = useStore();
  const [hovered, setHovered] = useState(false);

  const isSaved = wishlistSlugs.includes(product.slug);
  const primaryImage = product.images?.[0];
  const secondaryImage = product.images?.[1] || primaryImage;

  return (
    <div
      className="group flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-sand">
        <Link href={`/product/${product.slug}`} className="block h-full w-full">
          <ProductImage
            src={hovered ? secondaryImage : primaryImage}
            alt={product.name}
            fallbackTitle="ZAYRA"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Badge */}
        {(product.badge || (product.stock > 0 && product.stock <= 15)) && (
          <span className="absolute top-3 left-3 rounded-full bg-alabaster/90 backdrop-blur-xs px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-obsidian">
            {product.badge || "Low Stock"}
          </span>
        )}

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.slug, product.name)}
          className={`absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-xs transition-all ${
            isSaved
              ? "bg-obsidian text-alabaster"
              : "bg-alabaster/85 text-charcoal hover:bg-obsidian hover:text-alabaster"
          }`}
          aria-label="Save to wishlist"
        >
          <Heart className="h-3.5 w-3.5" fill={isSaved ? "currentColor" : "none"} />
        </button>

        {/* Quick-Add Size Bar on Hover */}
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="rounded-xl bg-alabaster/95 backdrop-blur-md p-2 shadow-lg border border-hairline">
            <div className="flex items-center justify-between px-1 pb-1.5">
              <span className="text-[10px] uppercase tracking-[0.16em] text-stone font-medium">
                Quick Add
              </span>
              <Plus className="h-3 w-3 text-stone" />
            </div>
            <div className="flex flex-wrap gap-1">
              {(product.sizes || ["S", "M", "L"]).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() =>
                    addToCart(product, {
                      size,
                      color: product.colors?.[0]?.name || "Default",
                    })
                  }
                  className="flex-1 min-w-[34px] rounded-lg border border-hairline bg-paper py-1 text-[11px] font-medium text-obsidian hover:bg-obsidian hover:text-alabaster hover:border-obsidian transition-colors"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-3.5 flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-[0.18em] text-stone">
            {product.category}
          </span>
          {product.colors?.length > 0 && (
            <div className="flex items-center gap-1.5">
              {product.colors.slice(0, 4).map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="h-2.5 w-2.5 rounded-full border border-black/15"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="text-sm font-medium text-obsidian hover:text-terracotta transition-colors line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="flex items-center justify-between gap-2 text-sm">
          <div className="flex items-center gap-2">
            <span className="font-medium text-obsidian">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-xs text-stone line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
          {product.rating && (
            <span className="inline-flex items-center gap-1 text-xs text-stone">
              <Star className="h-3 w-3 fill-terracotta text-terracotta" />
              {product.rating}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
