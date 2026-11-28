import Link from "next/link";
import { fetchProductBySlug } from "@/lib/catalog";
import ProductDetailClient from "./ProductDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { product } = await fetchProductBySlug(slug);
  return {
    title: product ? `${product.name} | ZAYRA` : "Piece Not Found | ZAYRA",
    description: product?.subtitle || "ZAYRA Contemporary Apparel",
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const { product, related } = await fetchProductBySlug(slug);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-serif text-4xl text-obsidian">Piece Not Found</h1>
        <p className="mt-3 text-sm text-stone">
          This garment may have moved to the seasonal archive.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-full bg-obsidian px-7 py-3 text-xs uppercase tracking-[0.18em] text-alabaster"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  return <ProductDetailClient product={product} related={related || []} />;
}
