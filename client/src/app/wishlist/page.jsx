"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { fetchProducts } from "@/lib/catalog";
import ProductCard from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlistSlugs } = useStore();
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then((res) => setAllProducts(res.products || []))
      .finally(() => setLoading(false));
  }, []);

  const savedProducts = allProducts.filter((item) => wishlistSlugs.includes(item.slug));

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="border-b border-hairline pb-6">
        <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta">Saved Edit</p>
        <h1 className="mt-1 font-serif text-4xl sm:text-5xl text-obsidian">Your Wishlist</h1>
        <p className="mt-2 text-sm text-stone">
          {savedProducts.length} saved {savedProducts.length === 1 ? "piece" : "pieces"}
        </p>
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
