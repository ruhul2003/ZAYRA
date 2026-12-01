"use client";

import { useState } from "react";
import { Search, Package } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import { fetchOrderByNumber } from "@/lib/catalog";
import { formatPrice, formatOrderDate } from "@/lib/api";

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLookup = async (e) => {
    e.preventDefault();
    if (!orderNumber.trim()) return;
    setLoading(true);
    setError("");
    setOrder(null);
    try {
      const res = await fetchOrderByNumber(orderNumber.trim(), email.trim());
      setOrder(res.order);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Track Order" }]} />

      <div className="mt-4 border-b border-hairline pb-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-medium">
          Client Services
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-obsidian">Track Your Order</h1>
        <p className="mt-2 text-sm text-stone">
          Enter your ZAYRA order reference (for example, ZYR-2026-A1B2C3) and order email.
        </p>
      </div>

      <form
        onSubmit={handleLookup}
        className="mt-8 rounded-2xl border border-hairline bg-paper p-6 sm:p-8 space-y-4"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-stone mb-1.5">
              Order Number
            </label>
            <input
              type="text"
              required
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="ZYR-2026-XXXXXX"
              className="w-full rounded-xl border border-hairline bg-alabaster px-4 py-3 text-sm focus:border-obsidian focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-stone mb-1.5">
              Order Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              className="w-full rounded-xl border border-hairline bg-alabaster px-4 py-3 text-sm focus:border-obsidian focus:outline-none"
            />
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-full bg-obsidian px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-alabaster hover:bg-terracotta transition-colors disabled:opacity-60"
        >
          <Search className="h-3.5 w-3.5" />
          {loading ? "Locating..." : "Check Status"}
        </button>
      </form>

      {order && (
        <div className="mt-8 rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
            <div className="flex items-center gap-2.5">
              <Package className="h-5 w-5 text-terracotta" />
              <div>
                <p className="text-sm font-semibold text-obsidian">{order.orderNumber}</p>
                <p className="text-xs text-stone">Placed {formatOrderDate(order.createdAt)}</p>
              </div>
            </div>
            <span className="rounded-full bg-sand px-3.5 py-1 text-xs uppercase tracking-[0.14em] text-obsidian">
              {order.status}
            </span>
          </div>

          <div className="mt-4 space-y-2 text-sm">
            {order.items?.map((item, idx) => (
              <div key={idx} className="flex justify-between">
                <span className="text-charcoal">
                  {item.quantity} × {item.name} ({item.size}, {item.color})
                </span>
                <span className="font-medium text-obsidian">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-between border-t border-hairline pt-4 text-sm font-semibold text-obsidian">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
