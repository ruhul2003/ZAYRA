"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Package, User as UserIcon, Heart } from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";
import { apiFetch, formatPrice } from "@/lib/api";

export default function AccountPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  useEffect(() => {
    if (!session?.user) return;
    setLoadingOrders(true);
    apiFetch("/api/orders/my")
      .then((res) => setOrders(res.orders || []))
      .catch(() => setOrders([]))
      .finally(() => setLoadingOrders(false));
  }, [session?.user]);

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  if (isPending) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center text-sm text-stone">
        Loading ZAYRA profile...
      </div>
    );
  }

  if (!session?.user) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="font-serif text-4xl text-obsidian">Member Portal</h1>
        <p className="mt-2 text-sm text-stone">
          Sign in to view your orders, saved garments, and atelier preferences.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/login"
            className="rounded-full bg-obsidian px-7 py-3 text-xs uppercase tracking-[0.18em] text-alabaster"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="rounded-full border border-obsidian px-7 py-3 text-xs uppercase tracking-[0.18em] text-obsidian"
          >
            Register
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 border-b border-hairline pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta">Member Portal</p>
          <h1 className="mt-1 font-serif text-4xl text-obsidian">
            Welcome, {session.user.name}
          </h1>
          <p className="mt-1 text-sm text-stone">{session.user.email}</p>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-hairline bg-paper px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-charcoal hover:border-obsidian hover:text-obsidian transition-colors"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Profile Card */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl border border-hairline bg-paper p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sand text-obsidian">
                <UserIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-obsidian">{session.user.name}</p>
                <p className="text-xs text-stone">{session.user.email}</p>
              </div>
            </div>
            <div className="mt-5 border-t border-hairline pt-4 space-y-2 text-xs text-stone">
              <p>Membership: Atelier Member</p>
              <p>Promo Privilege: ZAYRA10 (10% Off)</p>
            </div>
            <Link
              href="/wishlist"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-obsidian py-2.5 text-xs uppercase tracking-[0.16em] text-obsidian hover:bg-obsidian hover:text-alabaster transition-colors"
            >
              <Heart className="h-3.5 w-3.5" /> View Saved Wishlist
            </Link>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <Link
                href="/orders/track"
                className="inline-flex items-center justify-center rounded-full border border-hairline py-2 text-[11px] uppercase tracking-[0.14em] text-charcoal hover:border-obsidian transition-colors"
              >
                Track Order
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center rounded-full border border-hairline py-2 text-[11px] uppercase tracking-[0.14em] text-charcoal hover:border-obsidian transition-colors"
              >
                Shop New
              </Link>
            </div>
          </div>
        </div>

        {/* Order History */}
        <div className="lg:col-span-8">
          <h2 className="font-serif text-2xl text-obsidian flex items-center gap-2">
            <Package className="h-5 w-5 text-terracotta" /> Order History
          </h2>

          {loadingOrders ? (
            <p className="mt-6 text-sm text-stone">Loading your orders...</p>
          ) : orders.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-hairline bg-paper p-10 text-center">
              <p className="font-serif text-2xl text-obsidian">No orders placed yet</p>
              <p className="mt-1.5 text-xs text-stone">
                Explore the Autumn/Winter 2026 collection to begin your archive.
              </p>
              <Link
                href="/shop"
                className="mt-5 inline-block rounded-full bg-obsidian px-6 py-3 text-xs uppercase tracking-[0.18em] text-alabaster"
              >
                Shop Collection
              </Link>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {orders.map((order) => (
                <div
                  key={order.orderNumber}
                  className="rounded-2xl border border-hairline bg-paper p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
                    <div>
                      <p className="text-sm font-semibold text-obsidian">{order.orderNumber}</p>
                      <p className="text-xs text-stone">
                        {new Date(order.createdAt).toLocaleDateString()} ·{" "}
                        {order.shippingAddress?.city}, {order.shippingAddress?.country}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-sand px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-obsidian">
                        {order.status}
                      </span>
                      <span className="text-sm font-semibold text-obsidian">
                        {formatPrice(order.total)}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 space-y-1.5 text-xs text-charcoal">
                    {order.items?.map((item, i) => (
                      <div key={i} className="flex justify-between">
                        <span>
                          {item.quantity} × {item.name} ({item.size}, {item.color})
                        </span>
                        <span>{formatPrice(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
