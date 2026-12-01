import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "Size & Fit Guide | ZAYRA",
  description: "Garment measurements and silhouette fit guidance across ZAYRA collections.",
};

export default function SizeGuidePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Size Guide" }]} />

      <div className="mt-4 border-b border-hairline pb-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-terracotta font-medium">
          Atelier Measurements
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-obsidian">Size & Fit Guide</h1>
        <p className="mt-3 text-sm text-stone">
          All measurements below represent body dimensions in centimeters (cm). Most ZAYRA coats and
          overshirts are cut with relaxed room for knitwear layering.
        </p>
      </div>

      <div className="mt-10 overflow-x-auto rounded-2xl border border-hairline bg-paper p-6">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-hairline text-xs uppercase tracking-[0.16em] text-stone">
              <th className="py-3">Size</th>
              <th className="py-3">US / EU</th>
              <th className="py-3">Chest (cm)</th>
              <th className="py-3">Waist (cm)</th>
              <th className="py-3">Hip (cm)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline text-obsidian">
            <tr><td className="py-3 font-medium">XS</td><td>0–2 / 32–34</td><td>84–88</td><td>66–70</td><td>90–94</td></tr>
            <tr><td className="py-3 font-medium">S</td><td>4–6 / 36–38</td><td>89–93</td><td>71–75</td><td>95–99</td></tr>
            <tr><td className="py-3 font-medium">M</td><td>8–10 / 40–42</td><td>94–99</td><td>76–81</td><td>100–105</td></tr>
            <tr><td className="py-3 font-medium">L</td><td>12–14 / 44–46</td><td>100–105</td><td>82–87</td><td>106–111</td></tr>
            <tr><td className="py-3 font-medium">XL</td><td>16 / 48</td><td>106–112</td><td>88–94</td><td>112–118</td></tr>
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/shop"
          className="rounded-full bg-obsidian px-7 py-3 text-xs uppercase tracking-[0.18em] text-alabaster"
        >
          Shop Collection
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-obsidian px-7 py-3 text-xs uppercase tracking-[0.18em] text-obsidian"
        >
          Ask a Stylist
        </Link>
      </div>
    </div>
  );
}
