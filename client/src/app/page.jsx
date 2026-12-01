import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Truck, RefreshCw } from "lucide-react";
import { fetchProducts } from "@/lib/catalog";
import HomeCatalogSection from "@/components/HomeCatalogSection";
import LookbookSection from "@/components/LookbookSection";
import AtelierBanner from "@/components/AtelierBanner";
import EditorialQuote from "@/components/EditorialQuote";
import ProductImage from "@/components/ProductImage";

export const dynamic = "force-dynamic";

const CATEGORY_SHOWCASE = [
  {
    title: "Outerwear",
    subtitle: "Architectural wool coats & bonded gabardine",
    href: "/shop?category=Outerwear",
    image:
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Women",
    subtitle: "Bias-cut silk & sculpted Supima shirting",
    href: "/shop?category=Women",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Men",
    subtitle: "Okayama 420gsm twill & extrafine merino",
    href: "/shop?category=Men",
    image:
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Knitwear",
    subtitle: "Grade-A Inner Mongolian cashmere & alpaca",
    href: "/shop?category=Knitwear",
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85",
  },
];

export default async function HomePage() {
  const { products } = await fetchProducts();
  const heroSpotlight = products[0];

  return (
    <div>
      {/* Editorial Split Hero */}
      <section className="relative overflow-hidden border-b border-hairline bg-sand/50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center px-4 py-16 sm:px-6 lg:col-span-6 lg:px-8 lg:py-24">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-hairline bg-paper px-3.5 py-1.5 text-[11px] uppercase tracking-[0.2em] text-charcoal">
              <Sparkles className="h-3.5 w-3.5 text-terracotta" />
              Atelier Autumn / Winter 2026
            </div>

            <h1 className="mt-6 font-serif text-5xl leading-[1.03] tracking-tight text-obsidian sm:text-6xl lg:text-7xl">
              Sculpted Silence for Modern Form.
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-stone">
              ZAYRA crafts enduring wardrobe essentials defined by architectural drape, quiet
              tailoring, and tactile natural fibers sourced from heritage Italian and Japanese mills.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2.5 rounded-full bg-obsidian px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-alabaster hover:bg-terracotta transition-colors"
              >
                Explore Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/shop?category=Outerwear"
                className="inline-flex items-center gap-2 rounded-full border border-obsidian px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-obsidian hover:bg-obsidian hover:text-alabaster transition-colors"
              >
                Shop Outerwear
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-hairline pt-7 max-w-md">
              <div>
                <p className="font-serif text-2xl text-obsidian">100%</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-stone">
                  Natural Fibers
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-obsidian">420gsm</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-stone">
                  Japanese Twill
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-obsidian">AW26</p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-stone">
                  Small-Batch Drop
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="relative min-h-[480px] lg:col-span-6 lg:min-h-[680px]">
            <ProductImage
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85"
              alt="ZAYRA Autumn Winter Editorial Look"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-sand/30 lg:via-transparent lg:to-transparent" />

            {heroSpotlight && (
              <Link
                href={`/product/${heroSpotlight.slug}`}
                className="absolute bottom-6 left-6 right-6 sm:left-auto sm:w-80 rounded-2xl bg-alabaster/95 backdrop-blur-md p-4 shadow-xl border border-hairline flex items-center gap-4 hover:scale-[1.02] transition-transform"
              >
                <ProductImage
                  src={heroSpotlight.images?.[0]}
                  alt={heroSpotlight.name}
                  className="h-18 w-14 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-terracotta font-medium">
                    Featured Piece
                  </p>
                  <p className="truncate text-sm font-medium text-obsidian mt-0.5">
                    {heroSpotlight.name}
                  </p>
                  <p className="text-xs text-stone mt-0.5">${heroSpotlight.price} · View Look →</p>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Curated Category Bento */}
      <section className="mx-auto max-w-7xl px-4 pt-20 pb-8 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-stone">
              House Categories
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-obsidian">
              Explore by Silhouette
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-obsidian hover:text-terracotta transition-colors"
          >
            All Categories <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORY_SHOWCASE.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-sand"
            >
              <ProductImage
                src={cat.image}
                alt={cat.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 text-alabaster">
                <p className="font-serif text-2xl tracking-wide">{cat.title}</p>
                <p className="mt-1 text-xs text-alabaster/80 line-clamp-2">{cat.subtitle}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-alabaster group-hover:text-terracotta transition-colors">
                  Shop Now <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Editorial House Quote */}
      <EditorialQuote />

      {/* Interactive Seasonal Capsule Grid */}
      <HomeCatalogSection initialProducts={products} />

      {/* Seasonal Editorial Lookbook */}
      <LookbookSection />

      {/* Atelier Dispatch Banner */}
      <AtelierBanner />

      {/* Craftsmanship Manifesto Split */}
      <section className="border-y border-hairline bg-sand/60">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand">
              <ProductImage
                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1200&q=85"
                alt="ZAYRA Atelier Studio"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-medium">
              The ZAYRA Philosophy
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-obsidian leading-tight">
              Form, Fabric, Quiet Permanence.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-stone">
              Every ZAYRA garment begins at the loom. We partner directly with family-owned mills
              in Biella, Okayama, and Inner Mongolia—prioritizing longevity, breathable natural
              hand-feel, and architectural lines designed to outlive seasonal cycles.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-hairline bg-paper p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-obsidian">
                  Small-Batch Atelier
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-stone">
                  Numbered seasonal runs minimize overproduction while ensuring tailored precision.
                </p>
              </div>
              <div className="rounded-xl border border-hairline bg-paper p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-obsidian">
                  Traceable Provenance
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-stone">
                  22-momme mulberry silk, organic Japanese cotton, and RWS-certified virgin wool.
                </p>
              </div>
            </div>

            <Link
              href="/shop?collection=Atelier+AW26"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-obsidian px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-alabaster hover:bg-terracotta transition-colors"
            >
              Discover Atelier AW26
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-hairline bg-paper p-6">
            <Truck className="h-5 w-5 text-terracotta" strokeWidth={1.6} />
            <h3 className="mt-4 font-serif text-xl text-obsidian">Complimentary Express</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-stone">
              Carbon-neutral express courier delivery on all orders over $250 worldwide.
            </p>
          </div>
          <div className="rounded-2xl border border-hairline bg-paper p-6">
            <RefreshCw className="h-5 w-5 text-terracotta" strokeWidth={1.6} />
            <h3 className="mt-4 font-serif text-xl text-obsidian">30-Day Tailored Returns</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-stone">
              Effortless size exchanges and prepaid returns within 30 days of delivery.
            </p>
          </div>
          <div className="rounded-2xl border border-hairline bg-paper p-6">
            <ShieldCheck className="h-5 w-5 text-terracotta" strokeWidth={1.6} />
            <h3 className="mt-4 font-serif text-xl text-obsidian">Lifetime Stitch Care</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-stone">
              Complimentary button replacement and seam reinforcement at any ZAYRA atelier.
            </p>
          </div>
          <div className="rounded-2xl border border-hairline bg-paper p-6">
            <Sparkles className="h-5 w-5 text-terracotta" strokeWidth={1.6} />
            <h3 className="mt-4 font-serif text-xl text-obsidian">Member Privileges</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-stone">
              Sign in for synced wishlists, order history, and private early-access drops.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
