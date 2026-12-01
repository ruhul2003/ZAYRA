import Link from "next/link";
import { Leaf, Recycle, Award, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "Sustainability & Provenance | ZAYRA",
  description: "Traceable natural fibers and responsible small-batch production at ZAYRA.",
};

const PILLARS = [
  {
    icon: Leaf,
    title: "100% Natural Mono-Fibers",
    body: "We prioritize RWS-certified virgin wool, Grade-A cashmere, mulberry silk, and organic cotton to eliminate unnecessary synthetic blends.",
  },
  {
    icon: Award,
    title: "Heritage Partner Mills",
    body: "Every bolt of cloth is sourced from family-owned mills in Biella, Okayama, and Belgium operating under strict water and energy standards.",
  },
  {
    icon: Recycle,
    title: "Lifetime Garment Care",
    body: "Each ZAYRA piece includes complimentary seam reinforcement and corozo button replacement to keep garments in circulation for years.",
  },
];

export default function SustainabilityPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Sustainability" }]} />

      <div className="mt-4 max-w-3xl">
        <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-medium">
          Material Responsibility
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-obsidian">
          Crafted Slowly, Designed to Outlast.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-stone">
          True sustainability begins with making fewer, better garments. ZAYRA produces numbered
          capsules with transparent mill provenance and plastic-free packaging.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-2xl border border-hairline bg-paper p-7">
              <Icon className="h-5 w-5 text-terracotta" />
              <h2 className="mt-4 font-serif text-2xl text-obsidian">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone">{item.body}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-12 rounded-3xl border border-hairline bg-sand/60 p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl text-obsidian">Explore the Atelier AW26 Capsule</h2>
          <p className="mt-1 text-xs text-stone">Small-batch outerwear, knitwear, and tailoring.</p>
        </div>
        <Link
          href="/shop?collection=Atelier+AW26"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-obsidian px-6 py-3 text-xs uppercase tracking-[0.18em] text-alabaster hover:bg-terracotta transition-colors"
        >
          Shop Capsule <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
