"use client";

import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/api";
import ProductImage from "./ProductImage";

const FREE_SHIPPING_THRESHOLD = 250;

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isBagOpen,
    setIsBagOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  if (!isBagOpen) return null;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progress = Math.min(100, Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-obsidian/50 backdrop-blur-xs transition-opacity"
        onClick={() => setIsBagOpen(false)}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-alabaster shadow-2xl border-l border-hairline">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-obsidian" />
            <h2 className="font-serif text-xl tracking-wide text-obsidian">
              Your Bag ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsBagOpen(false)}
            className="rounded-full p-1.5 text-stone hover:bg-sand hover:text-obsidian transition-colors"
            aria-label="Close bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Complimentary Shipping Progress */}
        <div className="border-b border-hairline bg-sand/60 px-6 py-3">
          <p className="text-xs text-charcoal">
            {remainingForFreeShipping === 0 ? (
              <span className="font-medium text-moss">
                You unlocked complimentary express shipping.
              </span>
            ) : (
              <>
                Add{" "}
                <span className="font-semibold text-obsidian">
                  {formatPrice(remainingForFreeShipping)}
                </span>{" "}
                more for complimentary express shipping.
              </>
            )}
          </p>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-hairline">
            <div
              className="h-full bg-obsidian transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sand text-stone">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-4 font-serif text-2xl text-obsidian">Your bag is empty</p>
              <p className="mt-1 text-xs text-stone max-w-xs">
                Explore the Atelier AW26 collection for sculpted outerwear, silk, and fine knitwear.
              </p>
              <Link
                href="/shop"
                onClick={() => setIsBagOpen(false)}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-obsidian px-6 py-3 text-xs uppercase tracking-[0.18em] text-alabaster hover:bg-charcoal transition-colors"
              >
                Explore Collection
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-hairline">
              {cart.map((item) => (
                <div key={item.key} className="flex gap-4 py-4">
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={() => setIsBagOpen(false)}
                    className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-sand"
                  >
                    <ProductImage
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={() => setIsBagOpen(false)}
                          className="text-sm font-medium text-obsidian hover:text-terracotta transition-colors"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="text-stone hover:text-obsidian transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-stone">
                        Size {item.size} · {item.color}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-hairline bg-paper">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, -1)}
                          className="p-1.5 text-charcoal hover:text-obsidian"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-medium">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, 1)}
                          className="p-1.5 text-charcoal hover:text-obsidian"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-sm font-medium text-obsidian">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-hairline bg-paper px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-stone">Subtotal</span>
              <span className="font-semibold text-obsidian">{formatPrice(cartSubtotal)}</span>
            </div>
            <p className="mt-1 text-[11px] text-stone">
              Estimated courier delivery: 2–4 business days. Taxes calculated at checkout.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <Link
                href="/checkout"
                onClick={() => setIsBagOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-obsidian py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-alabaster hover:bg-terracotta transition-colors"
              >
                Proceed to Checkout
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsBagOpen(false)}
                  className="flex-1 rounded-full border border-hairline py-2.5 text-xs uppercase tracking-[0.16em] text-charcoal hover:border-obsidian transition-colors"
                >
                  Continue Browsing
                </button>
                <button
                  type="button"
                  onClick={clearCart}
                  className="rounded-full border border-hairline px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-stone hover:border-rose-300 hover:text-rose-700 transition-colors"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
