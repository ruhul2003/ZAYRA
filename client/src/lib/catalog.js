import { API_URL } from "./api";

export const FALLBACK_PRODUCTS = [
  {
    slug: "solstice-double-breasted-wool-coat",
    name: "Solstice Double-Breasted Wool Coat",
    subtitle: "Italian Virgin Wool & Cashmere Blend",
    description:
      "Cut in an architectural cocoon silhouette from brushed Italian virgin wool-cashmere. Features notched peak lapels, horn buttons, welt pockets, and a full cupro twill lining for effortless layering over knitwear.",
    category: "Outerwear",
    collectionName: "Atelier AW26",
    price: 420,
    compareAtPrice: 495,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Espresso", hex: "#3A2B24" },
      { name: "Oatmeal", hex: "#D6CBBF" },
      { name: "Obsidian", hex: "#171717" },
    ],
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=900&q=85",
    ],
    fabric: "80% Italian Virgin Wool, 20% Cashmere · Cupro Lining",
    fit: "Relaxed architectural drape — take your normal size",
    care: "Specialist dry clean only",
    badge: "Atelier Edition",
    featured: true,
    trending: true,
    stock: 18,
    rating: 4.9,
    reviewCount: 42,
    tags: ["coat", "wool", "winter", "atelier", "women"],
  },
  {
    slug: "marais-relaxed-linen-blazer",
    name: "Marais Relaxed Linen-Wool Blazer",
    subtitle: "Unstructured Single-Breasted Tailoring",
    description:
      "Tailored with softly padded shoulders and a fluid drape that transitions seamlessly from studio to evening. Crafted from breathable Belgian linen woven with fine merino yarns for minimal creasing.",
    category: "Tailoring",
    collectionName: "Atelier AW26",
    price: 285,
    compareAtPrice: null,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Sandstone", hex: "#C8B8A6" },
      { name: "Charcoal", hex: "#2F3133" },
    ],
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=85",
    ],
    fabric: "58% Belgian Linen, 42% Merino Wool",
    fit: "Boxy tailored cut",
    care: "Dry clean recommended",
    badge: "New Arrival",
    featured: true,
    trending: true,
    stock: 24,
    rating: 4.8,
    reviewCount: 31,
    tags: ["blazer", "tailoring", "linen", "men", "women"],
  },
  {
    slug: "lumiere-silk-drape-slip-dress",
    name: "Lumiere Bias-Cut Silk Slip Dress",
    subtitle: "22-Momme Mulberry Charmeuse",
    description:
      "Fluid bias-cut midi silhouette crafted in luminous heavyweight mulberry silk charmeuse. Designed with delicate rouleau straps, a subtle cowl neckline, and French seams throughout.",
    category: "Women",
    collectionName: "Nocturne Edit",
    price: 260,
    compareAtPrice: 310,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Champagne", hex: "#E5D5C3" },
      { name: "Midnight", hex: "#141619" },
      { name: "Terracotta", hex: "#9C5B3B" },
    ],
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85",
    ],
    fabric: "100% 22-Momme Mulberry Silk",
    fit: "Bias cut — skims the body cleanly",
    care: "Hand wash cold or dry clean",
    badge: "Bestseller",
    featured: true,
    trending: true,
    stock: 15,
    rating: 4.9,
    reviewCount: 54,
    tags: ["dress", "silk", "evening", "women"],
  },
  {
    slug: "kuro-heavyweight-boxy-overshirt",
    name: "Kuro Heavyweight Twill Overshirt",
    subtitle: "Japanese Brushed Cotton Cavalleria",
    description:
      "A structured utility overshirt milled in Okayama from 420gsm organic cotton twill. Finished with tonal corozo nut buttons, deep chest flap pockets, and reinforced double-needle stitching.",
    category: "Men",
    collectionName: "Monolith Essentials",
    price: 195,
    compareAtPrice: null,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Carbon", hex: "#1E1E1E" },
      { name: "Olive Slate", hex: "#4E5448" },
      { name: "Ecru", hex: "#EAE4D9" },
    ],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85",
    ],
    fabric: "100% Organic Japanese Cotton Twill (420gsm)",
    fit: "Relaxed boxy fit — ideal over tees or fine knits",
    care: "Machine wash cold gentle, hang dry",
    badge: "New Arrival",
    featured: true,
    trending: false,
    stock: 32,
    rating: 4.7,
    reviewCount: 27,
    tags: ["overshirt", "men", "cotton", "jacket"],
  },
  {
    slug: "valen-ribbed-cashmere-turtleneck",
    name: "Valen Ribbed Cashmere Knit",
    subtitle: "Inner Mongolian Grade-A Cashmere",
    description:
      "Spun from lofty 2-ply Grade-A cashmere in a tactile fisherman rib. Features dropped shoulders, a fold-over mock-neck collar, and linked cuffs designed to retain shape season after season.",
    category: "Knitwear",
    collectionName: "Atelier AW26",
    price: 245,
    compareAtPrice: 280,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Alabaster", hex: "#F2EFE9" },
      { name: "Camel", hex: "#B58D67" },
      { name: "Slate", hex: "#46494E" },
    ],
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=85",
    ],
    fabric: "100% Grade-A Cashmere (2-Ply)",
    fit: "Cozy relaxed fit",
    care: "Cold hand wash flat dry",
    badge: "Bestseller",
    featured: true,
    trending: true,
    stock: 20,
    rating: 4.9,
    reviewCount: 68,
    tags: ["cashmere", "knitwear", "sweater", "winter"],
  },
  {
    slug: "atelier-pleated-wide-trouser",
    name: "Atelier Double-Pleat Wide Trouser",
    subtitle: "High-Twist Tropical Wool",
    description:
      "Precision-cut high-waisted trousers featuring deep double front pleats, an extended tab waistband, and a clean full-length wide leg that moves with fluid poise.",
    category: "Tailoring",
    collectionName: "Monolith Essentials",
    price: 215,
    compareAtPrice: null,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Obsidian", hex: "#141414" },
      { name: "Warm Taupe", hex: "#9E9286" },
    ],
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=85",
    ],
    fabric: "100% High-Twist Virgin Wool",
    fit: "High-rise wide leg",
    care: "Dry clean only",
    badge: "",
    featured: true,
    trending: false,
    stock: 28,
    rating: 4.8,
    reviewCount: 36,
    tags: ["trousers", "tailoring", "wool", "women", "men"],
  },
  {
    slug: "soren-cropped-trench-parka",
    name: "Soren Technical Cropped Trench",
    subtitle: "Water-Repellent Bonded Gabardine",
    description:
      "A modern reimagining of the heritage trench in a cropped silhouette. Constructed with storm-welt seams, adjustable cuff tabs, concealed horn placket, and water-repellent Japanese gabardine.",
    category: "Outerwear",
    collectionName: "Atelier AW26",
    price: 340,
    compareAtPrice: null,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Khaki Stone", hex: "#A89A82" },
      { name: "Ink Navy", hex: "#1E2633" },
    ],
    images: [
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85",
    ],
    fabric: "70% Organic Cotton, 30% Recycled Nylon Gabardine",
    fit: "Cropped relaxed layering fit",
    care: "Wipe clean or gentle dry clean",
    badge: "New Arrival",
    featured: false,
    trending: true,
    stock: 19,
    rating: 4.7,
    reviewCount: 22,
    tags: ["trench", "outerwear", "rain", "coat"],
  },
  {
    slug: "celeste-sculpted-poplin-shirt",
    name: "Celeste Sculpted Poplin Shirt",
    subtitle: "Crisp Supima Cotton Poplin",
    description:
      "Architectural shirting with subtle darting at the waist, elongated French cuffs, and a concealed mother-of-pearl placket for sharp minimalist styling.",
    category: "Women",
    collectionName: "Monolith Essentials",
    price: 155,
    compareAtPrice: null,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Optic White", hex: "#FFFFFF" },
      { name: "Sky Mist", hex: "#CBD8E3" },
    ],
    images: [
      "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=900&q=85",
    ],
    fabric: "100% Extra-Long Staple Supima Cotton",
    fit: "Tailored waist with volume sleeves",
    care: "Machine wash cold, steam press",
    badge: "",
    featured: false,
    trending: false,
    stock: 35,
    rating: 4.8,
    reviewCount: 41,
    tags: ["shirt", "poplin", "women", "essentials"],
  },
  {
    slug: "noma-merino-zip-polo",
    name: "Noma Fine Merino Zip Polo",
    subtitle: "18.5-Micron Extrafine Australian Merino",
    description:
      "Sleek fine-gauge knit polo featuring a brushed palladium quarter-zip, structured rib collar, and seamless tubular hems. Polished enough beneath tailoring or solo.",
    category: "Men",
    collectionName: "Monolith Essentials",
    price: 175,
    compareAtPrice: 205,
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Espresso", hex: "#382921" },
      { name: "Obsidian", hex: "#141414" },
      { name: "Heather Ash", hex: "#9E9D99" },
    ],
    images: [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=900&q=85",
    ],
    fabric: "100% Extrafine Merino Wool",
    fit: "Slim modern cut",
    care: "Hand wash cold, dry flat",
    badge: "Bestseller",
    featured: true,
    trending: true,
    stock: 26,
    rating: 4.9,
    reviewCount: 49,
    tags: ["polo", "merino", "men", "knitwear"],
  },
  {
    slug: "verona-boucle-cardigan-jacket",
    name: "Verona Textured Boucle Cardigan",
    subtitle: "Alpaca & Silk Boucle Yarn",
    description:
      "Tactile collarless jacket-cardigan knitted in textured Peruvian alpaca and mulberry silk boucle. Finished with braided trims and artisanal matte brass buttons.",
    category: "Knitwear",
    collectionName: "Nocturne Edit",
    price: 230,
    compareAtPrice: null,
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Ivory Cream", hex: "#F0EAE1" },
      { name: "Noir", hex: "#191919" },
    ],
    images: [
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=900&q=85",
    ],
    fabric: "65% Baby Alpaca, 20% Silk, 15% Polyamide",
    fit: "Cropped boxy jacket fit",
    care: "Dry clean only",
    badge: "Limited",
    featured: false,
    trending: true,
    stock: 14,
    rating: 4.8,
    reviewCount: 19,
    tags: ["cardigan", "knitwear", "alpaca", "women"],
  },
  {
    slug: "forma-structured-leather-tote",
    name: "Forma Sculpted Calfskin Tote",
    subtitle: "Full-Grain Vegetable-Tanned Leather",
    description:
      "Minimalist everyday architectural tote handcrafted from supple vegetable-tanned Italian calfskin. Fits a 16-inch laptop with an interior suede zip pouch and magnetic bridge closure.",
    category: "Accessories",
    collectionName: "Atelier AW26",
    price: 390,
    compareAtPrice: null,
    sizes: ["One Size"],
    colors: [
      { name: "Saddle Cognac", hex: "#7A4928" },
      { name: "Obsidian", hex: "#151515" },
    ],
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85",
    ],
    fabric: "100% Vegetable-Tanned Italian Calfskin · Suede Lining",
    fit: "38cm W × 30cm H × 14cm D",
    care: "Condition with neutral leather balm",
    badge: "Atelier Edition",
    featured: true,
    trending: false,
    stock: 11,
    rating: 5.0,
    reviewCount: 25,
    tags: ["bag", "leather", "tote", "accessories"],
  },
  {
    slug: "arion-heavy-fleece-atelier-hoodie",
    name: "Arion 500gsm Atelier Hoodie",
    subtitle: "Loopback Organic French Terry",
    description:
      "Elevated off-duty staple cut in drop-shoulder proportions from custom-milled 500gsm organic French terry. Features a double-lined structured hood without drawstrings and subtle tonal ZAYRA embroidery.",
    category: "Men",
    collectionName: "Monolith Essentials",
    price: 165,
    compareAtPrice: null,
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Washed Charcoal", hex: "#353537" },
      { name: "Bone", hex: "#E5E0D8" },
      { name: "Forest Moss", hex: "#38473B" },
    ],
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=900&q=85",
    ],
    fabric: "100% Organic Cotton French Terry (500gsm)",
    fit: "Oversized drop-shoulder fit",
    care: "Machine wash cold inside out",
    badge: "New Arrival",
    featured: false,
    trending: true,
    stock: 40,
    rating: 4.9,
    reviewCount: 63,
    tags: ["hoodie", "streetwear", "men", "women", "cotton"],
  },
];

export async function fetchProducts(params = {}) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") {
      qs.set(k, String(v));
    }
  });
  const query = qs.toString() ? `?${qs.toString()}` : "";

  try {
    const res = await fetch(`${API_URL}/api/products${query}`, { cache: "no-store" });
    if (!res.ok) throw new Error("API error");
    return await res.json();
  } catch {
    let list = [...FALLBACK_PRODUCTS];
    if (params.category && params.category !== "All") {
      list = list.filter((p) => p.category.toLowerCase() === params.category.toLowerCase());
    }
    if (params.collection) {
      list = list.filter(
        (p) => p.collectionName.toLowerCase() === params.collection.toLowerCase()
      );
    }
    if (params.featured === "true" || params.featured === true) {
      list = list.filter((p) => p.featured);
    }
    if (params.trending === "true" || params.trending === true) {
      list = list.filter((p) => p.trending);
    }
    if (params.search) {
      const q = params.search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (params.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (params.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (params.sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return { products: list, source: "local-fallback", total: list.length };
  }
}

export async function fetchProductBySlug(slug) {
  try {
    const res = await fetch(`${API_URL}/api/products/${encodeURIComponent(slug)}`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Not found");
    return await res.json();
  } catch {
    const product = FALLBACK_PRODUCTS.find((p) => p.slug === slug) || null;
    const related = product
      ? FALLBACK_PRODUCTS.filter(
          (p) => p.slug !== slug && p.category === product.category
        ).slice(0, 4)
      : [];
    return { product, related, source: "local-fallback" };
  }
}

export async function fetchCollectionsSummary() {
  try {
    const res = await fetch(`${API_URL}/api/products/collections/summary`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Summary error");
    return await res.json();
  } catch {
    const counts = FALLBACK_PRODUCTS.reduce((acc, item) => {
      acc[item.collectionName] = (acc[item.collectionName] || 0) + 1;
      return acc;
    }, {});
    return { collections: counts, source: "local-fallback" };
  }
}

export async function fetchOrderByNumber(orderNumber, email = "") {
  const qs = email ? `?email=${encodeURIComponent(email)}` : "";
  const res = await fetch(
    `${API_URL}/api/orders/${encodeURIComponent(orderNumber)}${qs}`,
    {
      credentials: "include",
      cache: "no-store",
    }
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "Unable to locate order.");
  }
  return data;
}
