"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, ArrowRight, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { fetchProducts } from "@/lib/catalog";
import { formatPrice } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function WishlistPage() {
  const { wishlistSlugs, addToCart } = useStore();
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then((res) => setAllProducts(res.products || []))
      .finally(() => setLoading(false));
  }, []);

  const savedProducts = allProducts.filter((item) => wishlistSlugs.includes(item.slug));
  const savedTotal = savedProducts.reduce((sum, item) => sum + (Number(item.price) || 0), 0);

  const handleMoveAllToBag = () => {
    savedProducts.forEach((product, idx) => {
      addToCart(product, {
        size: product.sizes?.[0] || "M",
        color: product.colors?.[0]?.name || "Default",
        openBag: idx === savedProducts.length - 1,
      });
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Wishlist" }]} />
      <div className="mt-4 flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta">Saved Edit</p>
          <h1 className="mt-1 font-serif text-4xl sm:text-5xl text-obsidian">Your Wishlist</h1>
          <p className="mt-2 text-sm text-stone">
            {savedProducts.length} saved {savedProducts.length === 1 ? "piece" : "pieces"}
            {savedProducts.length > 0 ? ` · Total ${formatPrice(savedTotal)}` : ""}
          </p>
        </div>
        {savedProducts.length > 0 && (
          <button
            type="button"
            onClick={handleMoveAllToBag}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-obsidian px-6 py-3 text-xs uppercase tracking-[0.16em] text-alabaster hover:bg-terracotta transition-colors"
          >
            <ShoppingBag className="h-3.5 w-3.5" /> Move All to Bag
          </button>
        )}
      </div>

      {loading ? (
        <div className="py-20 text-center text-sm text-stone">Loading saved garments...</div>
      ) : savedProducts.length === 0 ? (
        <div className="py-24 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sand text-stone">
            <Heart className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-serif text-3xl text-obsidian">Nothing saved yet</h2>
          <p className="mt-2 text-sm text-stone">
            Tap the heart on any garment to curate your personal seasonal edit.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-obsidian px-7 py-3.5 text-xs uppercase tracking-[0.18em] text-alabaster hover:bg-terracotta transition-colors"
          >
            Explore Collection <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
