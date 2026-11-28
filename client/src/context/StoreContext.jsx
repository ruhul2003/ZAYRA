"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { useSession } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api";

const StoreContext = createContext(null);

const BAG_STORAGE_KEY = "zayra_bag_v1";
const WISHLIST_STORAGE_KEY = "zayra_wishlist_v1";

export function StoreProvider({ children }) {
  const { data: session } = useSession();
  const [cart, setCart] = useState([]);
  const [wishlistSlugs, setWishlistSlugs] = useState([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  const showToast = useCallback((message, tone = "dark") => {
    const id = Date.now();
    setToast({ id, message, tone });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3200);
  }, []);

  // Hydrate bag & guest wishlist from localStorage
  useEffect(() => {
    try {
      const savedBag = localStorage.getItem(BAG_STORAGE_KEY);
      if (savedBag) setCart(JSON.parse(savedBag));
      const savedWish = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWish) setWishlistSlugs(JSON.parse(savedWish));
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist cart changes
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  // Sync wishlist with MongoDB when authenticated
  useEffect(() => {
    if (!session?.user) return;
    let active = true;
    apiFetch("/api/wishlist")
      .then((data) => {
        if (active && Array.isArray(data.slugs)) {
          setWishlistSlugs(data.slugs);
        }
      })
      .catch(() => {
        // Fallback to local wishlist if DB offline
      });
    return () => {
      active = false;
    };
  }, [session?.user]);

  const addToCart = useCallback(
    (product, { size, color, quantity = 1, openBag = true } = {}) => {
      const selectedSize = size || product.sizes?.[0] || "M";
      const selectedColor = color || product.colors?.[0]?.name || "Default";
      const key = `${product.slug}__${selectedSize}__${selectedColor}`;

      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
              : item
          );
        }
        return [
          ...prev,
          {
            key,
            slug: product.slug,
            name: product.name,
            subtitle: product.subtitle,
            price: product.price,
            image: product.images?.[0] || "",
            size: selectedSize,
            color: selectedColor,
            quantity,
          },
        ];
      });

      if (openBag) setIsBagOpen(true);
      showToast(`Added ${product.name} (${selectedSize}) to bag`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((key, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    showToast("Shopping bag cleared");
  }, [showToast]);

  const toggleWishlist = useCallback(
    async (slug, productName = "Piece") => {
      const currentlySaved = wishlistSlugs.includes(slug);
      const next = currentlySaved
        ? wishlistSlugs.filter((item) => item !== slug)
        : [...wishlistSlugs, slug];

      setWishlistSlugs(next);
      try {
        localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }

      showToast(
        currentlySaved ? `Removed ${productName} from wishlist` : `Saved ${productName} to wishlist`
      );

      if (session?.user) {
        try {
          const data = await apiFetch("/api/wishlist/toggle", {
            method: "POST",
            body: JSON.stringify({ slug }),
          });
          if (Array.isArray(data.slugs)) {
            setWishlistSlugs(data.slugs);
          }
        } catch {
          // keep optimistic local state
        }
      }
    },
    [session?.user, wishlistSlugs, showToast]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotal,
        wishlistSlugs,
        isBagOpen,
        setIsBagOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        showToast,
      }}
    >
      {children}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm rounded-full bg-obsidian px-5 py-3 text-xs tracking-wide text-alabaster shadow-2xl border border-white/10 transition-all">
          {toast.message}
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
