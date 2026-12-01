import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fetchProducts } from "@/lib/catalog";
import { formatPrice } from "@/lib/api";
import ProductImage from "@/components/ProductImage";
import Breadcrumbs from "@/components/Breadcrumbs";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Lookbook AW26 | ZAYRA",
  description: "Seasonal editorial looks from ZAYRA Atelier Autumn/Winter 2026.",
};

export default async function LookbookPage() {
  const { products } = await fetchProducts();
  const looks = (products || []).slice(0, 6);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Lookbook AW26" }]} />
      <div className="mt-4 border-b border-hairline pb-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-medium">
          Visual Archive · Season 04
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-obsidian">
          Atelier AW26 Lookbook
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone">
          Tactile studies in wool, Japanese cavalleria twill, and 22-momme silk. Each frame links
          directly to the featured garment in our archive.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
        {looks.map((item, idx) => (
          <Link
            key={item.slug}
            href={`/product/${item.slug}`}
            className="group overflow-hidden rounded-3xl border border-hairline bg-paper transition-shadow hover:shadow-xl"
          >
            <div className="aspect-[4/5] overflow-hidden bg-sand">
              <ProductImage
                src={item.images?.[0]}
                alt={item.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-between gap-4 p-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-terracotta font-medium">
                  Look {String(idx + 1).padStart(2, "0")} · {item.collectionName}
                </p>
                <h2 className="mt-1 font-serif text-2xl text-obsidian">{item.name}</h2>
                <p className="mt-1 text-xs text-stone">
                  {formatPrice(item.price)} · {item.fabric}
                </p>
              </div>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline text-obsidian group-hover:bg-obsidian group-hover:text-alabaster transition-colors">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
