"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";

const FILTER_TABS = ["All", "Women", "Men", "Outerwear", "Knitwear", "Tailoring", "Accessories"];

export default function HomeCatalogSection({ initialProducts = [] }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    if (activeCategory === "All") return initialProducts.slice(0, 8);
    return initialProducts
      .filter((item) => item.category.toLowerCase() === activeCategory.toLowerCase())
      .slice(0, 8);
  }, [activeCategory, initialProducts]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-medium">
            Curated Edit · AW26
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl text-obsidian tracking-tight">
            The Seasonal Capsule{" "}
            <span className="text-lg font-sans font-normal text-stone">({filtered.length})</span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {FILTER_TABS.map((tab) => {
            const active = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveCategory(tab)}
                className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.14em] transition-all ${
                  active
                    ? "bg-obsidian text-alabaster"
                    : "border border-hairline bg-paper text-charcoal hover:border-obsidian"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 text-center text-sm text-stone">
          No pieces available in {activeCategory} right now.
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}

      <div className="mt-14 flex justify-center">
        <Link
          href={activeCategory === "All" ? "/shop" : `/shop?category=${activeCategory}`}
          className="inline-flex items-center gap-2.5 rounded-full border border-obsidian px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-obsidian hover:bg-obsidian hover:text-alabaster transition-colors"
        >
          View Full {activeCategory === "All" ? "Archive" : activeCategory} Collection
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
