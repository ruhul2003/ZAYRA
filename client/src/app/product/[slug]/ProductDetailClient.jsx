"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Heart,
  Star,
  Truck,
  ShieldCheck,
  Ruler,
  ChevronDown,
  X,
  ArrowLeft,
  Share2,
  Plus,
  Minus,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/api";
import ProductImage from "@/components/ProductImage";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function ProductDetailClient({ product, related = [] }) {
  const { addToCart, wishlistSlugs, toggleWishlist, showToast } = useStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name || "Default");
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[1] || product.sizes?.[0] || "M");
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState("fabric");
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const isSaved = wishlistSlugs.includes(product.slug);
  const images = product.images?.length ? product.images : [""];

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Product link copied to clipboard");
    } catch {
      showToast("Copy link from your address bar");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Shop", href: "/shop" },
          { label: product.category, href: `/shop?category=${product.category}` },
          { label: product.name },
        ]}
      />

      <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Image Gallery */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
            {images.length > 1 && (
              <div className="order-2 flex gap-3 sm:order-1 sm:col-span-2 sm:flex-col">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-[3/4] w-20 sm:w-full overflow-hidden rounded-xl border transition-all ${
                      selectedImage === idx
                        ? "border-obsidian ring-1 ring-obsidian"
                        : "border-hairline opacity-70 hover:opacity-100"
                    }`}
                  >
                    <ProductImage
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div
              className={`order-1 sm:order-2 overflow-hidden rounded-2xl bg-sand aspect-[3/4] ${
                images.length > 1 ? "sm:col-span-10" : "sm:col-span-12"
              }`}
            >
              <ProductImage
                src={images[selectedImage]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Details Panel */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="flex items-center justify-between">
            <span className="text-[11px] uppercase tracking-[0.22em] text-terracotta font-medium">
              {product.collectionName} · {product.category}
            </span>
            <div className="flex items-center gap-1 text-xs text-charcoal">
              <Star className="h-3.5 w-3.5 fill-terracotta text-terracotta" />
              <span className="font-medium">{product.rating || 4.8}</span>
              <span className="text-stone">({product.reviewCount || 24})</span>
            </div>
          </div>

          <h1 className="mt-3 font-serif text-3xl sm:text-4xl text-obsidian leading-tight">
            {product.name}
          </h1>
          {product.subtitle && <p className="mt-1.5 text-sm text-stone">{product.subtitle}</p>}

          <div className="mt-5 flex items-baseline justify-between gap-3">
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-semibold text-obsidian">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-stone line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
            <span className="text-xs text-moss font-medium">
              {product.stock > 0 ? `In Stock (${product.stock} left)` : "Made to Order"}
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-charcoal">{product.description}</p>

          {/* Color Selector */}
          {product.colors?.length > 0 && (
            <div className="mt-7">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.16em] text-stone">Color</span>
                <span className="font-medium text-obsidian">{selectedColor}</span>
              </div>
              <div className="mt-2.5 flex items-center gap-3">
                {product.colors.map((c) => {
                  const active = selectedColor === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      title={c.name}
                      className={`h-8 w-8 rounded-full border p-0.5 transition-all ${
                        active ? "border-obsidian scale-110" : "border-hairline"
                      }`}
                    >
                      <span
                        className="block h-full w-full rounded-full border border-black/10"
                        style={{ backgroundColor: c.hex }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Selector */}
          <div className="mt-7">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-[0.16em] text-stone">
                Size · <strong className="text-obsidian">{selectedSize}</strong>
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1 text-charcoal underline underline-offset-4 hover:text-terracotta"
              >
                <Ruler className="h-3.5 w-3.5" /> Size Guide
              </button>
            </div>
            <div className="mt-2.5 grid grid-cols-5 gap-2">
              {(product.sizes || ["XS", "S", "M", "L", "XL"]).map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-xl border py-2.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-obsidian bg-obsidian text-alabaster"
                        : "border-hairline bg-paper text-obsidian hover:border-obsidian"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-hairline bg-paper px-2 py-1.5">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2 text-charcoal hover:text-obsidian"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="px-3 text-xs font-medium">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                className="p-2 text-charcoal hover:text-obsidian"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() =>
                addToCart(product, {
                  size: selectedSize,
                  color: selectedColor,
                  quantity,
                })
              }
              className="flex-1 rounded-full bg-obsidian py-4 px-6 text-xs font-medium uppercase tracking-[0.2em] text-alabaster hover:bg-terracotta transition-colors"
            >
              Add to Bag — {formatPrice(product.price * quantity)}
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.slug, product.name)}
              className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors ${
                isSaved
                  ? "border-obsidian bg-obsidian text-alabaster"
                  : "border-hairline bg-paper text-obsidian hover:border-obsidian"
              }`}
              aria-label="Save to wishlist"
            >
              <Heart className="h-4 w-4" fill={isSaved ? "currentColor" : "none"} />
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-hairline bg-paper text-obsidian hover:border-obsidian transition-colors"
              aria-label="Share product"
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>

          {/* Shipping & Guarantee */}
          <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-hairline bg-sand/50 p-4 text-xs text-charcoal">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-terracotta shrink-0" />
              <span>Free express over $250</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-terracotta shrink-0" />
              <span>30-day tailored returns</span>
            </div>
          </div>

          {/* Specifications Accordion */}
          <div className="mt-8 divide-y divide-hairline border-y border-hairline">
            {[
              { id: "fabric", title: "Fabric & Provenance", body: product.fabric },
              { id: "fit", title: "Silhouette & Fit", body: product.fit },
              { id: "care", title: "Garment Care", body: product.care },
            ].map((sec) => {
              const isOpen = openAccordion === sec.id;
              return (
                <div key={sec.id} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? "" : sec.id)}
                    className="flex w-full items-center justify-between text-left text-xs font-medium uppercase tracking-[0.16em] text-obsidian"
                  >
                    {sec.title}
                    <ChevronDown
                      className={`h-4 w-4 text-stone transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm leading-relaxed text-stone">
                      {sec.body || "Crafted to ZAYRA Atelier standards."}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Related Pieces */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-hairline pt-14">
          <p className="text-[11px] uppercase tracking-[0.22em] text-stone">Complete the Look</p>
          <h2 className="mt-1 font-serif text-3xl text-obsidian">Pairs Effortlessly With</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/50 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg rounded-2xl bg-alabaster p-6 shadow-2xl border border-hairline">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <h3 className="font-serif text-2xl text-obsidian">ZAYRA Atelier Size Guide</h3>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                className="rounded-full p-1 text-stone hover:text-obsidian"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-xs text-stone">
              Body measurements in centimeters (cm). ZAYRA silhouettes are cut with an architectural
              drape—choose your regular size.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-hairline text-stone uppercase tracking-wider">
                    <th className="py-2">Size</th>
                    <th className="py-2">Chest</th>
                    <th className="py-2">Waist</th>
                    <th className="py-2">Hip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline/70 text-obsidian">
                  <tr><td className="py-2.5 font-medium">XS</td><td>84–88</td><td>66–70</td><td>90–94</td></tr>
                  <tr><td className="py-2.5 font-medium">S</td><td>89–93</td><td>71–75</td><td>95–99</td></tr>
                  <tr><td className="py-2.5 font-medium">M</td><td>94–99</td><td>76–81</td><td>100–105</td></tr>
                  <tr><td className="py-2.5 font-medium">L</td><td>100–105</td><td>82–87</td><td>106–111</td></tr>
                  <tr><td className="py-2.5 font-medium">XL</td><td>106–112</td><td>88–94</td><td>112–118</td></tr>
                </tbody>
              </table>
            </div>
            <div className="mt-5 flex justify-end">
              <Link
                href="/size-guide"
                onClick={() => setSizeGuideOpen(false)}
                className="text-xs uppercase tracking-[0.16em] text-terracotta underline underline-offset-4"
              >
                Open Full Size & Fit Guide
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
