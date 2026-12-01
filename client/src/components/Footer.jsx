"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { apiFetch } from "@/lib/api";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    setStatus({ type: "", message: "" });
    try {
      const res = await apiFetch("/api/newsletter", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      setStatus({ type: "success", message: res.message });
      setEmail("");
    } catch (err) {
      setStatus({ type: "error", message: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="border-t border-hairline bg-obsidian text-alabaster">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-5">
            <Link href="/" className="font-serif text-3xl tracking-[0.28em] font-semibold">
              ZAYRA
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-alabaster/70">
              Architectural silhouettes crafted in small batches from Italian virgin wool,
              Japanese twill, and mulberry silk. Designed for quiet permanence.
            </p>

            <form onSubmit={handleSubscribe} className="mt-7 max-w-md">
              <label className="block text-[11px] uppercase tracking-[0.2em] text-alabaster/70">
                Join the Atelier Dispatch
              </label>
              <div className="mt-2.5 flex items-center rounded-full border border-white/20 bg-white/5 p-1 focus-within:border-white/50">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 bg-transparent px-4 py-2 text-sm text-alabaster placeholder:text-alabaster/40 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 rounded-full bg-alabaster px-5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-obsidian hover:bg-terracotta hover:text-white transition-colors disabled:opacity-60"
                >
                  {submitting ? "Joining" : "Subscribe"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              {status.message && (
                <p
                  className={`mt-2.5 flex items-center gap-1.5 text-xs ${
                    status.type === "success" ? "text-emerald-300" : "text-rose-300"
                  }`}
                >
                  {status.type === "success" && <Check className="h-3.5 w-3.5" />}
                  {status.message}
                </p>
              )}
            </form>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-alabaster/50">
                Collections
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-alabaster/80">
                <li>
                  <Link href="/shop" className="hover:text-white transition-colors">
                    Shop All
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=Women" className="hover:text-white transition-colors">
                    Women
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=Men" className="hover:text-white transition-colors">
                    Men
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?category=Outerwear"
                    className="hover:text-white transition-colors"
                  >
                    Outerwear
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?category=Knitwear"
                    className="hover:text-white transition-colors"
                  >
                    Knitwear
                  </Link>
                </li>
                <li>
                  <Link href="/lookbook" className="hover:text-white transition-colors">
                    Lookbook AW26
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-alabaster/50">
                Client Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-alabaster/80">
                <li>
                  <Link href="/account" className="hover:text-white transition-colors">
                    My Account
                  </Link>
                </li>
                <li>
                  <Link href="/wishlist" className="hover:text-white transition-colors">
                    Saved Wishlist
                  </Link>
                </li>
                <li>
                  <Link href="/orders/track" className="hover:text-white transition-colors">
                    Track Order
                  </Link>
                </li>
                <li>
                  <Link href="/size-guide" className="hover:text-white transition-colors">
                    Size & Fit Guide
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-white transition-colors">
                    Client Care & FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/sustainability" className="hover:text-white transition-colors">
                    Sustainability
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Client Concierge
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-alabaster/50">
                Atelier House
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-alabaster/80">
                <li>Milan · Tokyo · New York</li>
                <li className="text-alabaster/60">Mon–Fri, 9am–6pm EST</li>
                <li className="text-alabaster/60">atelier@zayra.studio</li>
                <li className="text-terracotta text-xs uppercase tracking-[0.16em] pt-1">
                  Code: ZAYRA10
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-alabaster/50 sm:flex-row">
          <p>© {new Date().getFullYear()} ZAYRA Atelier. All rights reserved.</p>
          <p>Next.js 16 · Express 5 · Tailwind CSS v4 · Better Auth · MongoDB</p>
        </div>
      </div>
    </footer>
  );
}
