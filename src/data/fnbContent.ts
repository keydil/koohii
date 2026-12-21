/**
 * KOOHII COFFEE & TEA — F&B BRAND CONTENT & CATALOG
 * --------------------------------------------------------------------------
 * Dummy fallback data for UI development.
 * To inject real client branding safely without committing it, override via
 * .env.local (NEXT_PUBLIC_BRAND_*) or brand.local.json (gitignored).
 */

export type MenuCategory =
  | "ESPRESSO & COFFEE"
  | "TEA & MATCHA"
  | "SIGNATURE"
  | "COLD BREW"
  | "PASTRY";

export type AccentKey = "orange" | "tea" | "hojicha" | "forest";

export interface BrandIdentity {
  brandTop: string;
  brandBottom: string;
  jpTag: string;
  tagline: string;
  title: string;
  description: string;
  whatsappNumber: string;
  instagramHandle: string;
  email: string;
  copyright: string;
  logoImageUrl?: string;
  deliveryLinks: {
    gofood: string;
    grabfood: string;
    shopeefood: string;
  };
}

export const DEFAULT_BRAND: BrandIdentity = {
  brandTop: "KOOHII",
  brandBottom: "COFFEE",
  jpTag: "コーヒー",
  tagline: "Japanese Specialty Coffee & Ceremonial Tea House",
  title: "KOOHII COFFEE & TEA — Specialty Espresso, Matcha & Slow Bar",
  description:
    "Handcrafted specialty espresso, first-harvest Uji ceremonial matcha, single-origin pour over, coffee beans, and catering bars.",
  whatsappNumber: "6281200000000",
  instagramHandle: "koohii.coffee",
  email: "hello@koohii.coffee",
  copyright: "@2026 koohii.coffee All Rights Reserved",
  deliveryLinks: {
    gofood: "https://gofood.co.id/",
    grabfood: "https://food.grab.com/",
    shopeefood: "https://shopee.co.id/",
  },
};

export interface NavEntry {
  label: string;
  href?: string;
  dropdown?: { label: string; href: string }[];
}

export const FNB_NAV_ITEMS: NavEntry[] = [
  { label: "MENU", href: "/menu" },
  { label: "OUTLETS", href: "/outlets" },
  {
    label: "SHOP",
    dropdown: [
      { label: "BEANS & MATCHA", href: "/shop" },
      { label: "CERAMICS & GEAR", href: "/shop#gear" },
      { label: "BREW GUIDES", href: "/brew-guides" },
    ],
  },
  {
    label: "PARTNERSHIP",
    dropdown: [
      { label: "COFFEE CART & CATERING", href: "/partnership" },
      { label: "WHOLESALE & B2B", href: "/partnership#wholesale" },
      { label: "FRANCHISE INQUIRY", href: "/partnership#inquiry" },
    ],
  },
  { label: "PROMO & EVENTS", href: "/events" },
  {
    label: "JOURNAL",
    dropdown: [
      { label: "STORIES", href: "/journal" },
      { label: "BREW FILMS", href: "/videos/index" },
      { label: "PHOTO GALLERY", href: "/photos/index" },
    ],
  },
  { label: "ABOUT", href: "/about" },
];

export interface HeroCampaign {
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export const HERO_CAMPAIGN: HeroCampaign = {
  tag: "SEASONAL SIGNATURE · AUTUMN 2026",
  title: "First-Harvest Uji Matcha & Single-Origin Espresso, Crafted Daily",
  subtitle: "FRESHLY ROASTED BEANS · STONE-MILLED CEREMONIAL TEA · AVAILABLE HOT & ICED",
  image: "/images/hero.jpg",
  primaryCta: { label: "EXPLORE MENU", href: "/menu" },
  secondaryCta: { label: "FIND AN OUTLET", href: "/outlets" },
};

export interface HighlightPromoCard {
  id: string;
  tag: string;
  title: string;
  meta: string;
  image: string;
  accent: AccentKey;
  href: string;
}

export const HERO_HIGHLIGHTS: HighlightPromoCard[] = [
  {
    id: "hl-1",
    tag: "MORNING PROMO",
    title: "Morning Ritual Bundle: Any Signature Espresso + Butter Croissant Rp 52K",
    meta: "DAILY 07:00 – 11:00 · DINE-IN & PICKUP",
    image: "/images/news-1.jpg",
    accent: "orange",
    href: "/events",
  },
  {
    id: "hl-2",
    tag: "NEW ARRIVAL",
    title: "Uji Ceremonial Matcha Series: Stone-Milled First Harvest from Kyoto",
    meta: "ZERO ARTIFICIAL SYRUP · OAT & DAIRY",
    image: "/images/news-2.jpg",
    accent: "tea",
    href: "/menu?category=TEA+%26+MATCHA",
  },
  {
    id: "hl-3",
    tag: "SLOW BAR",
    title: "Hand-Drip Single Origin Flights: Gayo Honey, Kintamani & Yirgacheffe",
    meta: "BREWED TO ORDER · V60 & KALITA",
    image: "/images/news-3.jpg",
    accent: "hojicha",
    href: "/menu?category=ESPRESSO+%26+COFFEE",
  },
];

export interface MenuItem {
  id: string;
  name: string;
  jpName: string;
  category: MenuCategory;
  price: number;
  description: string;
  tastingNotes: string[];
  serve: ("HOT" | "ICED")[];
  badge?: "BEST SELLER" | "NEW" | "SIGNATURE" | "SEASONAL";
  image: string;
  accent: AccentKey;
  featured?: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "m-1",
    name: "Koohii Persimmon Latte",
    jpName: "柿ラテ",
    category: "SIGNATURE",
    price: 42000,
    description:
      "Double ristretto of our house Gayo-Ethiopia blend layered with silky steamed milk and subtle caramelised persimmon-brown sugar.",
    tastingNotes: ["Caramel", "Sweet Citrus", "Velvet"],
    serve: ["HOT", "ICED"],
    badge: "BEST SELLER",
    image: "/images/video-1.jpg",
    accent: "orange",
    featured: true,
  },
  {
    id: "m-2",
    name: "Uji Ceremonial Matcha Latte",
    jpName: "宇治抹茶ラテ",
    category: "TEA & MATCHA",
    price: 45000,
    description:
      "Hand-whisked first-harvest Uji ceremonial tencha poured gently over artisanal ice and creamy oat or fresh milk.",
    tastingNotes: ["Sweet Umami", "Jade Leaf", "Creamy"],
    serve: ["HOT", "ICED"],
    badge: "BEST SELLER",
    image: "/images/video-2.jpg",
    accent: "tea",
    featured: true,
  },
  {
    id: "m-3",
    name: "Kyoto Single-Origin Pour Over",
    jpName: "ハンドドリップ",
    category: "ESPRESSO & COFFEE",
    price: 40000,
    description:
      "Hand-poured V60 filter highlighting weekly rotating micro-lots: Aceh Gayo Honey, Bali Kintamani, or Ethiopian Yirgacheffe.",
    tastingNotes: ["Jasmine", "Tangerine", "Clean Finish"],
    serve: ["HOT", "ICED"],
    badge: "SIGNATURE",
    image: "/images/video-3.jpg",
    accent: "hojicha",
    featured: true,
  },
  {
    id: "m-4",
    name: "Kyusu Roasted Hojicha Latte",
    jpName: "焙じ茶ラテ",
    category: "TEA & MATCHA",
    price: 42000,
    description:
      "Charcoal-roasted Kyoto green tea stems steeped in cast iron kyusu for a nutty, cacao-kissed, naturally low-caffeine cup.",
    tastingNotes: ["Toasted Hazelnut", "Cacao", "Warm Cedar"],
    serve: ["HOT", "ICED"],
    badge: "SEASONAL",
    image: "/images/video-4.jpg",
    accent: "hojicha",
    featured: true,
  },
  {
    id: "m-5",
    name: "Dirty Matcha Espresso",
    jpName: "抹茶エスプレッソ",
    category: "SIGNATURE",
    price: 48000,
    description:
      "Our two craft worlds in one glass: vibrant Uji matcha base crowned with a golden double espresso float.",
    tastingNotes: ["Dark Chocolate", "Matcha", "Balanced"],
    serve: ["ICED"],
    badge: "SIGNATURE",
    image: "/images/hero.jpg",
    accent: "orange",
    featured: true,
  },
  {
    id: "m-6",
    name: "Double Ristretto Espresso",
    jpName: "エスプレッソ",
    category: "ESPRESSO & COFFEE",
    price: 28000,
    description:
      "Syrupy 38g extraction pulled at 9 bars from our signature medium-light omni-roast house blend.",
    tastingNotes: ["Dark Berry", "Brown Sugar", "Silky Crema"],
    serve: ["HOT"],
    image: "/images/news-1.jpg",
    accent: "orange",
    featured: true,
  },
  {
    id: "m-7",
    name: "Persimmon Yuzu Espresso Tonic",
    jpName: "柚子エスプレッソトニック",
    category: "COLD BREW",
    price: 44000,
    description:
      "Bright double espresso layered over sparkling Japanese yuzu botanical tonic and dried orange peel over clear block ice.",
    tastingNotes: ["Yuzu Zest", "Crisp Sparkle", "Bright"],
    serve: ["ICED"],
    badge: "NEW",
    image: "/images/news-1.jpg",
    accent: "orange",
    featured: true,
  },
  {
    id: "m-8",
    name: "Usucha Pure Ceremonial Matcha",
    jpName: "薄茶",
    category: "TEA & MATCHA",
    price: 46000,
    description:
      "Pure 2g stone-milled Uji Samidori matcha whisked with 78°C soft mineral water—zero milk, zero sweetener.",
    tastingNotes: ["Pure Umami", "Spring Grass", "Silky Foam"],
    serve: ["HOT", "ICED"],
    image: "/images/news-2.jpg",
    accent: "tea",
    featured: true,
  },
  {
    id: "m-9",
    name: "Koohii Café Latte",
    jpName: "カフェラテ",
    category: "ESPRESSO & COFFEE",
    price: 36000,
    description:
      "Classic balanced flat white / latte with glossy microfoam poured into our signature #ff6002 stoneware cup.",
    tastingNotes: ["Milk Chocolate", "Toasted Almond", "Creamy"],
    serve: ["HOT", "ICED"],
    image: "/images/video-1.jpg",
    accent: "orange",
  },
  {
    id: "m-10",
    name: "Kyoto 10-Hour Slow Drip",
    jpName: "水出しコーヒー",
    category: "COLD BREW",
    price: 42000,
    description:
      "Ice water slowly dripped drop-by-drop over 10 hours for liqueur-like sweetness and ultra-clean floral clarity.",
    tastingNotes: ["Stone Fruit", "Honey", "Smooth"],
    serve: ["ICED"],
    badge: "BEST SELLER",
    image: "/images/video-3.jpg",
    accent: "forest",
  },
  {
    id: "m-11",
    name: "Mizudashi Cold-Steep Sencha",
    jpName: "水出し煎茶",
    category: "COLD BREW",
    price: 35000,
    description:
      "Whole Shizuoka first-flush tea leaves cold-brewed 8 hours in chilled spring water for zero astringency.",
    tastingNotes: ["Fresh Leaf", "Crisp Melon", "Refreshing"],
    serve: ["ICED"],
    image: "/images/calendar-bg.jpg",
    accent: "tea",
  },
  {
    id: "m-12",
    name: "Kurogoma Black Sesame Latte",
    jpName: "黒ごまラテ",
    category: "SIGNATURE",
    price: 43000,
    description:
      "Stone-ground roasted Japanese black sesame cream paired with espresso or caffeine-free oat milk.",
    tastingNotes: ["Roasted Sesame", "Nutty", "Rich"],
    serve: ["HOT", "ICED"],
    badge: "NEW",
    image: "/images/video-4.jpg",
    accent: "hojicha",
  },
  {
    id: "m-13",
    name: "Matcha Financier",
    jpName: "抹茶フィナンシェ",
    category: "PASTRY",
    price: 28000,
    description:
      "Browned French butter almond cake infused with Uji ceremonial matcha, baked crisp on the edges and tender inside.",
    tastingNotes: ["Brown Butter", "Almond", "Matcha"],
    serve: ["HOT"],
    badge: "BEST SELLER",
    image: "/images/news-2.jpg",
    accent: "tea",
  },
  {
    id: "m-14",
    name: "Hojicha Basque Cheesecake",
    jpName: "焙じ茶チーズケーキ",
    category: "PASTRY",
    price: 46000,
    description:
      "Caramelised crust, molten centre infused with roasted Kyoto hojicha tea leaves—pairs effortlessly with pour-over coffee.",
    tastingNotes: ["Cream Cheese", "Roasted Tea", "Caramel"],
    serve: ["ICED"],
    badge: "SIGNATURE",
    image: "/images/video-4.jpg",
    accent: "hojicha",
  },
  {
    id: "m-15",
    name: "Yuzu Glazed Butter Croissant",
    jpName: "柚子クロワッサン",
    category: "PASTRY",
    price: 34000,
    description:
      "27-layer flaky laminated croissant finished with aromatic Japanese yuzu citrus glaze.",
    tastingNotes: ["Flaky Butter", "Yuzu", "Light Crisp"],
    serve: ["HOT"],
    image: "/images/news-1.jpg",
    accent: "orange",
  },
];

export interface ShopProduct {
  id: string;
  name: string;
  category: "COFFEE BEANS" | "MATCHA & TEA" | "CERAMICS & GEAR";
  weightOrSize: string;
  price: number;
  notes: string;
  badge?: string;
  image: string;
  accent: AccentKey;
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: "sp-1",
    name: "Koohii House Espresso Blend",
    category: "COFFEE BEANS",
    weightOrSize: "250g · Whole Bean / Ground",
    price: 135000,
    notes: "Aceh Gayo × Ethiopia Yirgacheffe · Caramel, Sweet Citrus, Dark Chocolate",
    badge: "BEST SELLER",
    image: "/images/news-1.jpg",
    accent: "orange",
  },
  {
    id: "sp-2",
    name: "Uji Ceremonial Matcha Tin",
    category: "MATCHA & TEA",
    weightOrSize: "30g · First Harvest Stone-Milled",
    price: 245000,
    notes: "Single-Cultivar Samidori from Uji, Kyoto · Deep Emerald Umami",
    badge: "LIMITED",
    image: "/images/video-2.jpg",
    accent: "tea",
  },
  {
    id: "sp-3",
    name: "Aceh Gayo Honey Micro-Lot",
    category: "COFFEE BEANS",
    weightOrSize: "200g · Filter Light Roast",
    price: 155000,
    notes: "Takengon 1,650m · Tangerine, Raw Honey, Jasmine Tea Finish",
    badge: "NEW HARVEST",
    image: "/images/video-3.jpg",
    accent: "hojicha",
  },
  {
    id: "sp-4",
    name: "Kyoto Roasted Hojicha Leaf",
    category: "MATCHA & TEA",
    weightOrSize: "80g · Loose-Leaf Pouch",
    price: 115000,
    notes: "Slow-Roasted Green Tea Stems · Toasty Hazelnut & Low Caffeine",
    image: "/images/video-4.jpg",
    accent: "hojicha",
  },
  {
    id: "sp-5",
    name: "Koohii #ff6002 Stoneware Cup",
    category: "CERAMICS & GEAR",
    weightOrSize: "210ml · Hand-Thrown Ceramic",
    price: 185000,
    notes: "Signature Persimmon Glaze Exterior · Matte Deep Tea-Green Interior",
    badge: "SIGNATURE",
    image: "/images/video-1.jpg",
    accent: "orange",
  },
  {
    id: "sp-6",
    name: "Takayama 80-Prong Bamboo Chasen",
    category: "CERAMICS & GEAR",
    weightOrSize: "Hand-Carved Golden Bamboo",
    price: 210000,
    notes: "Crafted for Silky Microfoam Ceremonial Matcha Whisking",
    image: "/images/calendar-bg.jpg",
    accent: "tea",
  },
];

export interface OutletLocation {
  id: string;
  name: string;
  city: "Jakarta" | "Bandung" | "Bali" | "Tokyo";
  badge: string;
  address: string;
  hours: string;
  phone: string;
  features: string[];
  mapsUrl: string;
  image: string;
}

export const OUTLET_LOCATIONS: OutletLocation[] = [
  {
    id: "out-1",
    name: "KOOHII SENOPATI FLAGSHIP",
    city: "Jakarta",
    badge: "ROASTERY & SLOW BAR",
    address: "Jl. Senopati Raya No. 48, Kebayoran Baru, Jakarta Selatan",
    hours: "Mon – Sun · 07:00 – 22:00",
    phone: "+62 21 5550 1880",
    features: ["Slow Bar", "Matcha Counter", "Wi-Fi", "Indoor & Garden"],
    mapsUrl: "https://maps.google.com/?q=Senopati+Jakarta",
    image: "/images/hero.jpg",
  },
  {
    id: "out-2",
    name: "KOOHII KEMANG TEA HOUSE",
    city: "Jakarta",
    badge: "TEA HOUSE & BAKERY",
    address: "Jl. Kemang Raya No. 19B, Mampang, Jakarta Selatan",
    hours: "Mon – Sun · 07:30 – 21:30",
    phone: "+62 21 5550 2410",
    features: ["Uji Tea Room", "Fresh Pastry", "Working Space", "Parking"],
    mapsUrl: "https://maps.google.com/?q=Kemang+Jakarta",
    image: "/images/news-2.jpg",
  },
  {
    id: "out-3",
    name: "KOOHII CUMBULEUIT ROAST LAB",
    city: "Bandung",
    badge: "ROASTERY & CUPPING LAB",
    address: "Jl. Ciumbuleuit No. 82, Cidadap, Kota Bandung",
    hours: "Mon – Sun · 07:00 – 21:00",
    phone: "+62 22 4410 8820",
    features: ["15kg Roaster", "Public Cupping", "Outdoor Patio", "Pet Friendly"],
    mapsUrl: "https://maps.google.com/?q=Ciumbuleuit+Bandung",
    image: "/images/news-3.jpg",
  },
  {
    id: "out-4",
    name: "KOOHII BRAGA EXPRESS BAR",
    city: "Bandung",
    badge: "GRAB & GO COFFEE BAR",
    address: "Jl. Braga No. 34, Sumur Bandung, Kota Bandung",
    hours: "Mon – Sun · 06:30 – 21:00",
    phone: "+62 22 4410 9120",
    features: ["Fast Pickup", "Iced Matcha Tap", "GoFood & GrabFood"],
    mapsUrl: "https://maps.google.com/?q=Braga+Bandung",
    image: "/images/video-1.jpg",
  },
  {
    id: "out-5",
    name: "KOOHII CANGGU PAVILION",
    city: "Bali",
    badge: "COASTAL BREW BAR",
    address: "Jl. Pantai Batu Bolong No. 65, Canggu, Badung, Bali",
    hours: "Mon – Sun · 06:30 – 20:00",
    phone: "+62 361 889 4410",
    features: ["Cold Brew Tap", "Open-Air Bar", "Wi-Fi", "Merch Store"],
    mapsUrl: "https://maps.google.com/?q=Canggu+Bali",
    image: "/images/video-2.jpg",
  },
  {
    id: "out-6",
    name: "KOOHII KIYOSUMI TOKYO",
    city: "Tokyo",
    badge: "ORIGIN CONCEPT BAR",
    address: "2-14-8 Shirakawa, Koto-ku, Tokyo 135-0021, Japan",
    hours: "Tue – Sun · 08:00 – 19:00",
    phone: "+81 3 5550 9012",
    features: ["Kyusu Tea Bar", "V60 Counter", "Ceramic Gallery"],
    mapsUrl: "https://maps.google.com/?q=Kiyosumi+Shirakawa+Tokyo",
    image: "/images/video-4.jpg",
  },
];

export interface ActivePromo {
  id: string;
  tag: string;
  title: string;
  description: string;
  code: string;
  validUntil: string;
  accent: AccentKey;
  image: string;
}

export const ACTIVE_PROMOS: ActivePromo[] = [
  {
    id: "pr-1",
    tag: "MORNING BUNDLE",
    title: "Signature Coffee + Butter Croissant Only Rp 52.000",
    description:
      "Start your morning right with any Hot/Iced Espresso beverage paired with a freshly baked Yuzu Croissant or Matcha Financier.",
    code: "KOOHIIMORNING",
    validUntil: "VALID DAILY 07:00 – 11:00",
    accent: "orange",
    image: "/images/news-1.jpg",
  },
  {
    id: "pr-2",
    tag: "MATCHA LOVERS",
    title: "20% Off Second Uji Ceremonial Matcha or Hojicha Cup",
    description:
      "Bring a friend for an afternoon tea ritual—enjoy 20% off your second cup across all Tea & Matcha drinks.",
    code: "UJITEA20",
    validUntil: "VALID MON – THU · 14:00 – 18:00",
    accent: "tea",
    image: "/images/video-2.jpg",
  },
  {
    id: "pr-3",
    tag: "HOME BREWER",
    title: "Free 1 Drink with Every 250g Coffee Bean or Matcha Tin",
    description:
      "Pick up any bag of freshly roasted beans or Uji Matcha tin in-store and enjoy a complimentary drink crafted by our baristas.",
    code: "ROASTFRESH",
    validUntil: "ALL OUTLETS · WHILE STOCKS LAST",
    accent: "hojicha",
    image: "/images/video-3.jpg",
  },
];

export interface CateringPackage {
  id: string;
  name: string;
  cups: string;
  priceFrom: string;
  duration: string;
  idealFor: string;
  includes: string[];
  accent: AccentKey;
}

export const CATERING_PACKAGES: CateringPackage[] = [
  {
    id: "cat-1",
    name: "OFFICE & LAUNCH POP-UP",
    cups: "100 Cups",
    priceFrom: "Rp 3.800.000",
    duration: "3 Hours Service",
    idealFor: "Brand Activations, Office Meetings & Media Previews",
    includes: [
      "Portable #ff6002 & Tea-Green Minimalist Coffee Cart",
      "2 Certified Koohii Baristas + Commercial Espresso Machine",
      "Choice of 4 Signature Coffee & Uji Matcha Drinks",
      "Custom Co-Branded Cup Sleeves Available",
    ],
    accent: "orange",
  },
  {
    id: "cat-2",
    name: "WEDDING & PRIVATE GALA",
    cups: "250 Cups",
    priceFrom: "Rp 8.200.000",
    duration: "4 Hours Service",
    idealFor: "Weddings, Engagement Receptions & VIP Gatherings",
    includes: [
      "Full Espresso + Live Ceremonial Matcha Whisking Bar",
      "3 Senior Baristas & Tea Curators in Uniform",
      "Unlimited Custom Menu Tasting Prior to Event",
      "Dairy + Oat Milk Options Included",
    ],
    accent: "tea",
  },
  {
    id: "cat-3",
    name: "BOTTLED COFFEE & TEA BOX",
    cups: "24 – 100 Bottles",
    priceFrom: "Rp 840.000",
    duration: "Same-Day Cold Delivery",
    idealFor: "Workshops, Seminars & Corporate Hampers",
    includes: [
      "250ml Chilled Bottles (Persimmon Latte, Uji Matcha, Hojicha, Cold Brew)",
      "Insulated Cooler Packaging with Ice Packs",
      "Optional Box of Fresh Matcha Financiers & Croissants",
    ],
    accent: "hojicha",
  },
];

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}
