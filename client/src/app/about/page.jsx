import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductImage from "@/components/ProductImage";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "Our Story | ZAYRA",
  description: "Material provenance, small-batch tailoring, and the ZAYRA philosophy.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Our Story" }]} />
      <div className="mt-4 max-w-3xl">
        <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-medium">
          House of ZAYRA
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-6xl text-obsidian leading-tight">
          Built on Quiet Tailoring and Natural Fibers.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-stone">
          Founded as an independent contemporary wardrobe house, ZAYRA rejects fleeting micro-trends
          in favor of architectural silhouettes designed to age gracefully over decades.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 overflow-hidden rounded-3xl bg-sand aspect-[16/10]">
          <ProductImage
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1200&q=85"
            alt="ZAYRA Atelier Interior"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-hairline bg-paper p-6">
            <h2 className="font-serif text-2xl text-obsidian">Heritage Mills</h2>
            <p className="mt-2 text-sm text-stone leading-relaxed">
              Our virgin wool, organic French terry, and mulberry silk are woven by long-standing
              mills in Biella, Okayama, and Hangzhou.
            </p>
          </div>
          <div className="rounded-2xl border border-hairline bg-paper p-6">
            <h2 className="font-serif text-2xl text-obsidian">Zero-Excess Runs</h2>
            <p className="mt-2 text-sm text-stone leading-relaxed">
              Every garment is produced in numbered batches with corozo nut, horn, and mother-of-pearl
              hardware.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-obsidian px-7 py-3.5 text-xs uppercase tracking-[0.18em] text-alabaster hover:bg-terracotta transition-colors"
            >
              Explore the Archive <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/sustainability"
              className="inline-flex items-center rounded-full border border-obsidian px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-obsidian hover:bg-obsidian hover:text-alabaster transition-colors"
            >
              Sustainability
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
