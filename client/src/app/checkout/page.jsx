"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CheckCircle2, Lock, Tag, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useSession } from "@/lib/auth-client";
import { apiFetch, formatPrice } from "@/lib/api";
import ProductImage from "@/components/ProductImage";

export default function CheckoutPage() {
  const { cart, cartSubtotal, clearCart } = useStore();
  const { data: session } = useSession();

  const [customerEmail, setCustomerEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("United States");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [note, setNote] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    if (session?.user) {
      setCustomerEmail((prev) => prev || session.user.email || "");
      setFullName((prev) => prev || session.user.name || "");
    }
  }, [session?.user]);

  const promoRates = { ZAYRA10: 0.1, ATELIER15: 0.15 };
  const discountRate = promoRates[appliedPromo] || 0;
  const discount = Math.round(cartSubtotal * discountRate);
  const shippingCost = cartSubtotal - discount >= 250 || cartSubtotal === 0 ? 0 : 15;
  const total = Math.max(0, cartSubtotal - discount + shippingCost);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (promoRates[code]) {
      setAppliedPromo(code);
      setError("");
    } else {
      setAppliedPromo("");
      setError("Invalid promo code. Try ZAYRA10 for 10% off.");
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setSubmitting(true);
    setError("");

    try {
      const res = await apiFetch("/api/orders", {
        method: "POST",
        body: JSON.stringify({
          customerEmail,
          items: cart.map((item) => ({
            slug: item.slug,
            quantity: item.quantity,
            size: item.size,
            color: item.color,
          })),
          shippingAddress: {
            fullName,
            phone,
            street,
            city,
            postalCode,
            country,
          },
          paymentMethod,
          promoCode: appliedPromo,
          note: note.trim(),
        }),
      });
      setConfirmedOrder(res.order);
      clearCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 sm:px-6">
        <div className="rounded-3xl border border-hairline bg-paper p-8 sm:p-12 text-center shadow-sm">
          <CheckCircle2 className="mx-auto h-12 w-12 text-moss" strokeWidth={1.5} />
          <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-terracotta font-medium">
            Order Confirmed
          </p>
          <h1 className="mt-2 font-serif text-4xl text-obsidian">
            Thank you, {confirmedOrder.customerName}
          </h1>
          <p className="mt-2 text-sm text-stone">
            Order reference{" "}
            <strong className="text-obsidian">{confirmedOrder.orderNumber}</strong> has been
            received by the ZAYRA Atelier.
          </p>

          <div className="mt-8 rounded-2xl border border-hairline bg-alabaster p-5 text-left text-sm">
            <div className="flex justify-between py-1">
              <span className="text-stone">Items</span>
              <span className="font-medium text-obsidian">{confirmedOrder.items?.length}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-stone">Total Paid</span>
              <span className="font-semibold text-obsidian">
                {formatPrice(confirmedOrder.total)}
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-stone">Shipping To</span>
              <span className="text-obsidian">
                {confirmedOrder.shippingAddress?.city}, {confirmedOrder.shippingAddress?.country}
              </span>
            </div>
            {confirmedOrder.note && (
              <div className="flex justify-between py-1">
                <span className="text-stone">Delivery Note</span>
                <span className="text-obsidian">{confirmedOrder.note}</span>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/orders/track"
              className="rounded-full border border-obsidian px-7 py-3.5 text-xs uppercase tracking-[0.18em] text-obsidian hover:bg-obsidian hover:text-alabaster transition-colors"
            >
              Track Order
            </Link>
            <Link
              href="/shop"
              className="rounded-full bg-obsidian px-7 py-3.5 text-xs uppercase tracking-[0.18em] text-alabaster hover:bg-terracotta transition-colors"
            >
              Continue Exploring
            </Link>
            {session?.user && (
              <Link
                href="/account"
                className="rounded-full border border-obsidian px-7 py-3.5 text-xs uppercase tracking-[0.18em] text-obsidian hover:bg-obsidian hover:text-alabaster transition-colors"
              >
                View Order History
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-serif text-4xl text-obsidian">Your bag is empty</h1>
        <p className="mt-3 text-sm text-stone">
          Add garments from the ZAYRA collection before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-obsidian px-7 py-3.5 text-xs uppercase tracking-[0.18em] text-alabaster"
        >
          Explore Collection <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-hairline pb-6">
        <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta">ZAYRA Checkout</p>
        <h1 className="mt-1 font-serif text-4xl text-obsidian">Complete Your Order</h1>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Shipping & Payment Form */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-8">
          <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-2xl text-obsidian">1. Contact & Shipping</h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-[0.14em] text-stone mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full rounded-xl border border-hairline bg-alabaster px-4 py-3 text-sm focus:border-obsidian focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-stone mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Elena Vance"
                  className="w-full rounded-xl border border-hairline bg-alabaster px-4 py-3 text-sm focus:border-obsidian focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-stone mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 234-5678"
                  className="w-full rounded-xl border border-hairline bg-alabaster px-4 py-3 text-sm focus:border-obsidian focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-[0.14em] text-stone mb-1.5">
                  Street Address
                </label>
                <input
                  type="text"
                  required
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="48 Mercer Street, Apt 4B"
                  className="w-full rounded-xl border border-hairline bg-alabaster px-4 py-3 text-sm focus:border-obsidian focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-stone mb-1.5">
                  City
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="New York"
                  className="w-full rounded-xl border border-hairline bg-alabaster px-4 py-3 text-sm focus:border-obsidian focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.14em] text-stone mb-1.5">
                  Postal Code
                </label>
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="10013"
                  className="w-full rounded-xl border border-hairline bg-alabaster px-4 py-3 text-sm focus:border-obsidian focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-[0.14em] text-stone mb-1.5">
                  Country
                </label>
                <input
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full rounded-xl border border-hairline bg-alabaster px-4 py-3 text-sm focus:border-obsidian focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs uppercase tracking-[0.14em] text-stone mb-1.5">
                  Delivery Note (Optional)
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Leave with concierge or ring bell upon arrival"
                  className="w-full rounded-xl border border-hairline bg-alabaster px-4 py-3 text-sm focus:border-obsidian focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-hairline bg-paper p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-2xl text-obsidian">2. Payment Method</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`rounded-xl border p-4 text-left transition-colors ${
                  paymentMethod === "card"
                    ? "border-obsidian bg-sand/50"
                    : "border-hairline hover:border-obsidian"
                }`}
              >
                <p className="text-sm font-medium text-obsidian">Credit / Debit Card</p>
                <p className="mt-1 text-xs text-stone">Encrypted atelier checkout</p>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("cod")}
                className={`rounded-xl border p-4 text-left transition-colors ${
                  paymentMethod === "cod"
                    ? "border-obsidian bg-sand/50"
                    : "border-hairline hover:border-obsidian"
                }`}
              >
                <p className="text-sm font-medium text-obsidian">Cash on Delivery</p>
                <p className="mt-1 text-xs text-stone">Pay upon courier arrival</p>
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-obsidian py-4 text-xs font-medium uppercase tracking-[0.2em] text-alabaster hover:bg-terracotta transition-colors disabled:opacity-60"
          >
            <Lock className="h-3.5 w-3.5" />
            {submitting ? "Confirming Order..." : `Place Order — ${formatPrice(total)}`}
          </button>
        </form>

        {/* Order Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-hairline bg-paper p-6 sm:p-8">
            <h2 className="font-serif text-2xl text-obsidian">Order Summary</h2>

            <div className="mt-5 divide-y divide-hairline">
              {cart.map((item) => (
                <div key={item.key} className="flex items-center gap-4 py-3.5">
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-sand">
                    <ProductImage
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-obsidian">{item.name}</p>
                    <p className="text-xs text-stone">
                      {item.size} · {item.color} · Qty {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-obsidian">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            {/* Promo Code */}
            <form onSubmit={handleApplyPromo} className="mt-5 flex gap-2">
              <div className="flex flex-1 items-center gap-2 rounded-full border border-hairline bg-alabaster px-4 py-2">
                <Tag className="h-3.5 w-3.5 text-stone" />
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Promo code (try ZAYRA10)"
                  className="w-full bg-transparent text-xs focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-full border border-obsidian px-5 py-2 text-xs uppercase tracking-[0.14em] text-obsidian hover:bg-obsidian hover:text-alabaster transition-colors"
              >
                Apply
              </button>
            </form>
            <p className="mt-2 text-[11px] text-stone">
              Active codes: <span className="font-medium text-charcoal">ZAYRA10</span> (10% off) ·{" "}
              <span className="font-medium text-charcoal">ATELIER15</span> (15% off)
            </p>

            <div className="mt-6 space-y-2.5 border-t border-hairline pt-5 text-sm">
              <div className="flex justify-between">
                <span className="text-stone">Subtotal</span>
                <span className="text-obsidian">{formatPrice(cartSubtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-moss">
                  <span>Promo ({appliedPromo})</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-stone">Express Shipping</span>
                <span className="text-obsidian">
                  {shippingCost === 0 ? "Complimentary" : formatPrice(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between border-t border-hairline pt-3 text-base font-semibold text-obsidian">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
