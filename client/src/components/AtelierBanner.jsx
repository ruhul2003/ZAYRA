import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function AtelierBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-obsidian px-6 py-14 text-alabaster sm:px-12 lg:py-16">
        <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-medium">
              Atelier Private Dispatch
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-alabaster">
              Numbered Small-Batch Garments Crafted to Endure
            </h2>
            <p className="mt-3 text-sm text-alabaster/75 leading-relaxed">
              Use code <strong className="text-alabaster">ZAYRA10</strong> at checkout for 10% off
              your first seasonal capsule piece, with complimentary express delivery over $250.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/shop?collection=Atelier+AW26"
              className="inline-flex items-center gap-2 rounded-full bg-alabaster px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-obsidian hover:bg-terracotta hover:text-white transition-colors"
            >
              Shop Atelier AW26 <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/sustainability"
              className="inline-flex items-center rounded-full border border-white/25 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-alabaster hover:border-white transition-colors"
            >
              Provenance
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center rounded-full border border-white/25 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-alabaster hover:border-white transition-colors"
            >
              Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
