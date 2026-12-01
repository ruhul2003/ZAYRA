"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, ShoppingBag, Heart, User, Menu, X, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useSession } from "@/lib/auth-client";
import { fetchProducts } from "@/lib/catalog";
import { formatPrice } from "@/lib/api";
import ProductImage from "./ProductImage";

const NAV_LINKS = [
  { label: "Shop All", href: "/shop" },
  { label: "Women", href: "/shop?category=Women" },
  { label: "Men", href: "/shop?category=Men" },
  { label: "Outerwear", href: "/shop?category=Outerwear" },
  { label: "Knitwear", href: "/shop?category=Knitwear" },
  { label: "Lookbook", href: "/lookbook" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, wishlistSlugs, setIsBagOpen } = useStore();
  const { data: session } = useSession();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const timer = setTimeout(async () => {
      if (!searchTerm.trim()) {
        const res = await fetchProducts({ featured: "true" });
        setSearchResults((res.products || []).slice(0, 4));
        return;
      }
      const res = await fetchProducts({ search: searchTerm.trim() });
      setSearchResults((res.products || []).slice(0, 6));
    }, 220);
    return () => clearTimeout(timer);
  }, [searchTerm, searchOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    setSearchOpen(false);
    router.push(`/shop?search=${encodeURIComponent(searchTerm.trim())}`);
  };

  return (
    <>
      {/* Editorial Announcement Marquee */}
      <div className="bg-obsidian text-alabaster text-[11px] tracking-[0.22em] uppercase overflow-hidden border-b border-white/10 py-2">
        <div className="animate-marquee gap-12 whitespace-nowrap">
          <span>COMPLIMENTARY EXPRESS SHIPPING ON ORDERS OVER $250</span>
          <span className="text-terracotta">•</span>
          <span>ATELIER AW26 COLLECTION NOW LIVE</span>
          <span className="text-terracotta">•</span>
          <span>10% OFF YOUR FIRST PIECE WITH CODE ZAYRA10</span>
          <span className="text-terracotta">•</span>
          <span>COMPLIMENTARY EXPRESS SHIPPING ON ORDERS OVER $250</span>
          <span className="text-terracotta">•</span>
          <span>ATELIER AW26 COLLECTION NOW LIVE</span>
          <span className="text-terracotta">•</span>
          <span>10% OFF YOUR FIRST PIECE WITH CODE ZAYRA10</span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? "bg-alabaster/95 backdrop-blur-md border-hairline shadow-xs"
            : "bg-alabaster/90 backdrop-blur-sm border-hairline/70"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Mobile menu button + Desktop Nav */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 text-obsidian hover:text-terracotta transition-colors"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <nav className="hidden lg:flex items-center gap-6">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-xs uppercase tracking-[0.16em] text-charcoal hover:text-terracotta transition-colors font-medium"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Center: Brand Wordmark */}
          <Link
            href="/"
            className="font-serif text-2xl sm:text-3xl tracking-[0.28em] font-semibold text-obsidian hover:opacity-80 transition-opacity pl-[0.28em]"
          >
            ZAYRA
          </Link>

          {/* Right: Utility Icons */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-1.5 text-charcoal hover:text-terracotta transition-colors"
              aria-label="Search ZAYRA"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </button>

            <Link
              href={session?.user ? "/account" : "/login"}
              className="flex items-center gap-1.5 p-1.5 text-charcoal hover:text-terracotta transition-colors"
              aria-label={session?.user ? "Account" : "Sign in"}
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.6} />
              {session?.user && (
                <span className="hidden sm:inline text-[11px] uppercase tracking-[0.14em] font-medium">
                  {session.user.name?.split(" ")[0] || "Account"}
                </span>
              )}
            </Link>

            <Link
              href="/wishlist"
              className="relative p-1.5 text-charcoal hover:text-terracotta transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.6} />
              {wishlistSlugs.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-terracotta text-[10px] font-medium text-white">
                  {wishlistSlugs.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="relative flex items-center gap-1.5 p-1.5 text-obsidian hover:text-terracotta transition-colors"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
              <span className="text-[11px] font-medium tracking-wider">({cartCount})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-obsidian/45 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 flex w-80 max-w-[85vw] flex-col bg-alabaster p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <span className="font-serif text-2xl tracking-[0.25em]">ZAYRA</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1 text-charcoal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-6 flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-hairline/60 pb-3 text-sm uppercase tracking-[0.16em] text-obsidian"
                >
                  {item.label}
                  <ArrowRight className="h-4 w-4 text-stone" />
                </Link>
              ))}
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-hairline/60 pb-3 text-sm uppercase tracking-[0.16em] text-stone"
              >
                Our Story
                <ArrowRight className="h-4 w-4 text-stone" />
              </Link>
              <Link
                href={session?.user ? "/account" : "/login"}
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center rounded-full bg-obsidian px-5 py-3 text-xs uppercase tracking-[0.18em] text-alabaster"
              >
                {session?.user ? `Account (${session.user.name})` : "Sign In / Join Atelier"}
              </Link>
            </nav>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-obsidian/50 backdrop-blur-xs p-4 pt-20">
          <div className="w-full max-w-2xl rounded-2xl bg-alabaster p-6 shadow-2xl border border-hairline">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <form onSubmit={handleSearchSubmit} className="flex flex-1 items-center gap-3">
                <Search className="h-5 w-5 text-stone" />
                <input
                  type="text"
                  autoFocus
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search coats, cashmere, silk, tailoring..."
                  className="w-full bg-transparent text-sm text-obsidian placeholder:text-stone focus:outline-none"
                />
              </form>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="ml-3 rounded-full p-1.5 text-stone hover:bg-sand hover:text-obsidian"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] uppercase tracking-[0.18em] text-stone">
                  {searchTerm.trim() ? "Matching Pieces" : "Curated Suggestions"}
                </p>
                <span className="text-[10px] uppercase tracking-[0.14em] text-stone">
                  Press ESC to close
                </span>
              </div>
              {searchResults.length === 0 ? (
                <p className="py-8 text-center text-sm text-stone">
                  No garments found matching &ldquo;{searchTerm}&rdquo;.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {searchResults.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/product/${item.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 rounded-xl border border-hairline bg-paper p-2.5 hover:border-obsidian transition-colors"
                    >
                      <ProductImage
                        src={item.images?.[0]}
                        alt={item.name}
                        className="h-16 w-12 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-obsidian">{item.name}</p>
                        <p className="text-xs text-stone">{item.category}</p>
                        <p className="mt-0.5 text-xs font-medium text-terracotta">
                          {formatPrice(item.price)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
