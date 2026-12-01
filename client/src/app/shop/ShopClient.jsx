"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { fetchProducts } from "@/lib/catalog";
import ProductCard from "@/components/ProductCard";

const CATEGORIES = ["All", "Women", "Men", "Outerwear", "Knitwear", "Tailoring", "Accessories"];
const COLLECTIONS = ["All", "Atelier AW26", "Monolith Essentials", "Nocturne Edit"];
const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export default function ShopClient({ initialProducts = [] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlCategory = searchParams.get("category") || "All";
  const urlSearch = searchParams.get("search") || "";
  const urlCollection = searchParams.get("collection") || "";
  const urlSort = searchParams.get("sort") || "featured";

  const [category, setCategory] = useState(urlCategory);
  const [searchInput, setSearchInput] = useState(urlSearch);
  const [sort, setSort] = useState(urlSort);
  const [products, setProducts] = useState(initialProducts);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setCategory(urlCategory);
    setSearchInput(urlSearch);
    setSort(urlSort);
  }, [urlCategory, urlSearch, urlSort]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchProducts({
      category: category !== "All" ? category : "",
      collection: urlCollection,
      search: urlSearch,
      sort,
    })
      .then((res) => {
        if (active) setProducts(res.products || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [category, urlCollection, urlSearch, sort]);

  const updateUrl = (nextParams) => {
    const qs = new URLSearchParams(searchParams.toString());
    Object.entries(nextParams).forEach(([k, v]) => {
      if (!v || v === "All" || v === "featured") qs.delete(k);
      else qs.set(k, v);
    });
    const str = qs.toString();
    router.push(str ? `/shop?${str}` : "/shop");
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateUrl({ search: searchInput.trim() });
  };

  const clearAllFilters = () => {
    setSearchInput("");
    router.push("/shop");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-hairline pb-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-medium">
          ZAYRA Archive
        </p>
        <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-serif text-4xl sm:text-5xl text-obsidian">
              {urlCollection || (category === "All" ? "All Collections" : category)}
            </h1>
            <p className="mt-2 text-sm text-stone">
              {products.length} {products.length === 1 ? "piece" : "pieces"} curated for the
              season
            </p>
          </div>

          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full md:w-80">
            <div className="flex flex-1 items-center gap-2 rounded-full border border-hairline bg-paper px-4 py-2.5 focus-within:border-obsidian">
              <Search className="h-4 w-4 text-stone" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search garments..."
                className="w-full bg-transparent text-xs text-obsidian placeholder:text-stone focus:outline-none"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    updateUrl({ search: "" });
                  }}
                  className="text-stone hover:text-obsidian"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Filter & Sort Controls */}
        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = category.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    updateUrl({ category: cat, collection: "" });
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "bg-obsidian text-alabaster"
                      : "border border-hairline bg-paper text-charcoal hover:border-obsidian"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="h-4 w-4 text-stone" />
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                updateUrl({ sort: e.target.value });
              }}
              className="rounded-full border border-hairline bg-paper px-4 py-2 text-xs text-obsidian focus:border-obsidian focus:outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Collection Filter Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-[11px] uppercase tracking-[0.16em] text-stone mr-1">
            Collection:
          </span>
          {COLLECTIONS.map((col) => {
            const active = (urlCollection || "All") === col;
            return (
              <button
                key={col}
                type="button"
                onClick={() => updateUrl({ collection: col === "All" ? "" : col })}
                className={`rounded-full px-3.5 py-1 text-[11px] transition-colors ${
                  active
                    ? "bg-terracotta text-white"
                    : "bg-sand/70 text-charcoal hover:bg-sand"
                }`}
              >
                {col}
              </button>
            );
          })}
          {(category !== "All" || urlCollection || urlSearch || sort !== "featured") && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="ml-2 text-[11px] uppercase tracking-[0.14em] text-stone underline underline-offset-4 hover:text-obsidian"
            >
              Reset All
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[3/4] rounded-xl bg-sand" />
              <div className="mt-3 h-3 w-1/3 rounded bg-sand" />
              <div className="mt-2 h-4 w-3/4 rounded bg-sand" />
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="py-24 text-center">
          <h2 className="font-serif text-3xl text-obsidian">No pieces match your filter</h2>
          <p className="mt-2 text-sm text-stone">
            Try clearing your search term or exploring another silhouette.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="mt-6 rounded-full bg-obsidian px-6 py-3 text-xs uppercase tracking-[0.18em] text-alabaster hover:bg-terracotta transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
