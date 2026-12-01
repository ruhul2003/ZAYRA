import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "Client Care & FAQ | ZAYRA",
  description: "Shipping, returns, sizing, and care guidance for ZAYRA garments.",
};

const FAQS = [
  {
    q: "How long does express shipping take?",
    a: "Orders placed before 2pm EST dispatch the same business day. Complimentary express shipping applies automatically to orders over $250 and typically arrives within 2–4 business days.",
  },
  {
    q: "What is your return and exchange policy?",
    a: "Unworn pieces with original tags and garment bags may be returned or exchanged within 30 days of delivery.",
  },
  {
    q: "How do ZAYRA silhouettes fit?",
    a: "Our outerwear and tailoring feature a relaxed architectural drape. We recommend taking your normal size unless you prefer a closer shoulder line.",
  },
  {
    q: "How should I care for cashmere and mulberry silk?",
    a: "Hand wash cold using neutral wool or silk detergent and dry flat away from direct sunlight, or entrust tailored wool coats to a specialist dry cleaner.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Client Care & FAQ" }]} />
      <div className="mt-4 border-b border-hairline pb-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-medium">
          Client Care
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-obsidian">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="mt-10 space-y-4">
        {FAQS.map((item) => (
          <div key={item.q} className="rounded-2xl border border-hairline bg-paper p-6">
            <h2 className="font-serif text-2xl text-obsidian">{item.q}</h2>
            <p className="mt-2 text-sm leading-relaxed text-stone">{item.a}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-hairline bg-sand/60 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-obsidian">Need personal styling assistance?</p>
          <p className="text-xs text-stone mt-0.5">Reach our concierge at atelier@zayra.studio</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/orders/track"
            className="w-fit rounded-full border border-obsidian px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-obsidian"
          >
            Track Order
          </Link>
          <Link
            href="/size-guide"
            className="w-fit rounded-full border border-obsidian px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-obsidian"
          >
            Size Guide
          </Link>
          <Link
            href="/shop"
            className="w-fit rounded-full bg-obsidian px-6 py-2.5 text-xs uppercase tracking-[0.16em] text-alabaster"
          >
            Return to Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
