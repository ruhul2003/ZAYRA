"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductImage from "./ProductImage";

const LOOKBOOK_FRAMES = [
  {
    title: "Look 01 · Cocoon Tailoring",
    caption: "Solstice Double-Breasted Wool Coat layered over fine merino.",
    href: "/product/solstice-double-breasted-wool-coat",
    image:
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Look 02 · Evening Charmeuse",
    caption: "Lumiere Bias-Cut Silk Slip Dress in 22-momme mulberry silk.",
    href: "/product/lumiere-silk-drape-slip-dress",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Look 03 · Okayama Utility",
    caption: "Kuro 420gsm Heavyweight Twill Overshirt with pleated wool trousers.",
    href: "/product/kuro-heavyweight-boxy-overshirt",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85",
  },
];

export default function LookbookSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-medium">
            Editorial Study · 04
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-obsidian">
            The Autumn / Winter Lookbook
          </h2>
        </div>
        <Link
          href="/lookbook"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-obsidian hover:text-terracotta transition-colors"
        >
          View Full Lookbook <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
        {LOOKBOOK_FRAMES.map((frame, index) => (
          <Link
            key={frame.title}
            href={frame.href}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-hairline bg-paper"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <ProductImage
                src={frame.image}
                alt={frame.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-alabaster/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-obsidian">
                0{index + 1}
              </span>
            </div>
            <div className="p-5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-terracotta font-medium">
                {frame.title}
              </p>
              <p className="mt-1.5 text-sm text-charcoal leading-relaxed">{frame.caption}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
