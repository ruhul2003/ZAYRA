import { Suspense } from "react";
import { fetchProducts } from "@/lib/catalog";
import ShopClient from "./ShopClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Shop Collection | ZAYRA",
};

export default async function ShopPage() {
  const { products } = await fetchProducts();

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-stone">
          Loading ZAYRA archive...
        </div>
      }
    >
      <ShopClient initialProducts={products || []} />
    </Suspense>
  );
}
