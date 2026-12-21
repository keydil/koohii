/**
 * JAVANICA COFFEE & ROASTERY — BANDUNG
 * --------------------------------------------------------------------------
 * Roastery-First content & catalog (Mix Inggris–Indonesia / Kalcer Bandung).
 * Outlet tunggal: Jl. BKR No. 155, Cigereleng, Regol, Kota Bandung.
 */

export type BeanCategory = "HOUSE BLEND" | "SINGLE ORIGIN" | "GREEN BEANS";
export type BarMenuCategory = "ESPRESSO & MILK" | "MANUAL BREW & COLD" | "CEREMONIAL TEA";
export type AccentKey = "orange" | "tea" | "hojicha" | "forest";

export interface GrindOption {
  id: string;
  label: string;
  shortLabel: string;
  recommendedFor: string;
}

export const GRIND_OPTIONS: GrindOption[] = [
  {
    id: "whole",
    label: "Whole Bean (Biji Utuh)",
    shortLabel: "Whole Bean",
    recommendedFor: "Simpan lebih awet & giling sendiri di rumah/kedai",
  },
  {
    id: "fine",
    label: "Fine (Halus)",
    shortLabel: "Fine · Espresso",
    recommendedFor: "Espresso, Moka Pot, Aeropress",
  },
  {
    id: "medium-fine",
    label: "Medium Fine (Sedang Halus)",
    shortLabel: "Med-Fine · V60",
    recommendedFor: "V60, Kalita, Tubruk, Syphon",
  },
  {
    id: "medium-coarse",
    label: "Medium Coarse (Sedang Kasar)",
    shortLabel: "Med-Coarse · Chemex",
    recommendedFor: "Chemex, Syphon, Manual Drip",
  },
  {
    id: "coarse",
    label: "Coarse (Kasar)",
    shortLabel: "Coarse · Cold Brew",
    recommendedFor: "French Press, Cold Brew",
  },
];

export interface WeightOption {
  id: "200g" | "500g" | "1kg";
  label: string;
  multiplier: number;
  tag?: string;
}

export const ROASTED_WEIGHT_OPTIONS: WeightOption[] = [
  { id: "200g", label: "200g", multiplier: 1 },
  { id: "500g", label: "500g", multiplier: 2.25, tag: "Hemat" },
  { id: "1kg", label: "1kg", multiplier: 4.15, tag: "Roastery Pack" },
];

export interface BrandIdentity {
  brandTop: string;
  brandBottom: string;
  cityTag: string;
  tagline: string;
  title: string;
  description: string;
  whatsappNumber: string;
  instagramHandle: string;
  email: string;
  copyright: string;
  logoImageUrl: string;
  storeAddress: string;
  storeLandmark: string;
  storeHours: string;
  storeClosedDay: string;
  mapsUrl: string;
  marketplaces: {
    tokopedia: string;
    shopee: string;
    gofood: string;
  };
}

export const DEFAULT_BRAND: BrandIdentity = {
  brandTop: "JAVANICA",
  brandBottom: "COFFEE & ROASTERY",
  cityTag: "BANDUNG",
  tagline: "Freshly Roasted West Java Specialty Beans & Espresso Blends",
  title: "JAVANICA COFFEE & ROASTERY — Bandung Specialty Coffee Beans",
  description:
    "Javanica Coffee & Roastery Bandung (Jl. BKR No. 155). Roastery spesialis biji kopi Jawa Barat: House Blend Full Moon, Aurora, Milky Way, Single Origin Red Blossom & Black Citrus, hingga bar seduh di tempat.",
  whatsappNumber: "6281200000000",
  instagramHandle: "javanica_coffeeroastery",
  email: "hello@javanicaroastery.id",
  copyright: "@2026 Javanica Coffee & Roastery Bandung. All Rights Reserved.",
  logoImageUrl: "/images/javanica-coffee.png",
  storeAddress: "Jl. BKR No. 155, Cigereleng, Kec. Regol, Kota Bandung, Jawa Barat",
  storeLandmark: "Sebelah sebelum Patung Ikan BKR · Mesin Roaster & Grinder tepat di depan pintu",
  storeHours: "Senin – Sabtu · 09.00 – 18.00 WIB",
  storeClosedDay: "Minggu Tutup",
  mapsUrl: "https://maps.google.com/?q=Javanica+Coffee+Jl+BKR+No+155+Bandung",
  marketplaces: {
    tokopedia: "https://www.tokopedia.com/search?st=product&q=javanica+coffee+mart+bandung",
    shopee: "https://shopee.co.id/search?keyword=javanica%20roasted%20coffee%20beans",
    gofood: "https://gofood.co.id/",
  },
};

export interface NavEntry {
  label: string;
  href?: string;
  dropdown?: { label: string; href: string }[];
}

export const JAVANICA_NAV_ITEMS: NavEntry[] = [
  { label: "BEANS", href: "/shop" },
  { label: "BAR MENU", href: "/menu" },
  { label: "B2B SUPPLY", href: "/partnership" },
  { label: "BREW GUIDES", href: "/brew-guides" },
  {
    label: "ROASTERY",
    dropdown: [
      { label: "OUR STORY", href: "/about" },
      { label: "ROASTERY JOURNAL", href: "/journal" },
      { label: "PROMO & CUPPING", href: "/events" },
      { label: "VIDEOS", href: "/videos/index" },
      { label: "PHOTO GALLERY", href: "/photos/index" },
    ],
  },
  { label: "VISIT US", href: "/outlets" },
];

export const HERO_CAMPAIGN = {
  tag: "BANDUNG ROASTERY · JL. BKR NO. 155",
  title: "Freshly Roasted West Java Beans, Langsung dari Mesin Sangrai ke Cangkirmu",
  subtitle:
    "HOUSE BLENDS · SINGLE ORIGIN JAWA BARAT · CUSTOM GRIND ON THE SPOT · SENIN–SABTU 09:00–18:00",
  image: "/images/hero.jpg",
  primaryCta: { label: "BELI BIJI KOPI", href: "/shop" },
  secondaryCta: { label: "LIHAT BAR MENU", href: "/menu" },
};

export interface HighlightCard {
  id: string;
  tag: string;
  title: string;
  meta: string;
  image: string;
  accent: AccentKey;
  href: string;
}

export const HERO_HIGHLIGHTS: HighlightCard[] = [
  {
    id: "hl-1",
    tag: "HOUSE BLENDS",
    title: "Full Moon, Supermoon, Aurora & Milky Way — Andalan Espresso & Es Kopi Susu",
    meta: "TERSEDIA 200G · 500G · 1KG · CUSTOM GILINGAN",
    image: "/images/news-1.jpg",
    accent: "orange",
    href: "/shop?category=HOUSE+BLEND",
  },
  {
    id: "hl-2",
    tag: "SINGLE ORIGIN JAWA BARAT",
    title: "Red Blossom (Natural), Black Citrus (Washed) & Fairy Floss (Honey Process)",
    meta: "MANGLAYANG · PAPANDAYAN · CIKAJANG GARUT · SUMEDANG",
    image: "/images/news-3.jpg",
    accent: "hojicha",
    href: "/shop?category=SINGLE+ORIGIN",
  },
  {
    id: "hl-3",
    tag: "IN-STORE BAR · BKR 155",
    title: "Mampir Ngopi di Bar: Ceremonial Matcha, Espresso & Lemon Japanese Coffee",
    meta: "FRESHLY GROUND DI DEPAN PINTU · DINE-IN & GOFOOD",
    image: "/images/news-2.jpg",
    accent: "tea",
    href: "/menu",
  },
];

export interface BeanProduct {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: BeanCategory;
  origin: string;
  process: string;
  roastLevel: "Light-Medium" | "Medium" | "Medium-Dark" | "Dark" | "Unroasted";
  basePrice200g: number; // for Green Beans this is 500g base
  isGreenBean?: boolean;
  description: string;
  tastingNotes: string[];
  recommendedFor: string;
  badge?: "BEST SELLER" | "FAVORIT KEDAI" | "SIGNATURE" | "SPECIALTY" | "ROASTER GRADE";
  image: string;
  accent: AccentKey;
  featured?: boolean;
}

export const ROASTERY_BEANS: BeanProduct[] = [
  {
    id: "bean-fullmoon",
    slug: "full-moon",
    name: "Full Moon",
    subtitle: "100% West Java Arabica Blend",
    category: "HOUSE BLEND",
    origin: "West Java Blend (Wethull · Dryhull · Natural)",
    process: "Multi-Process Arabica",
    roastLevel: "Medium",
    basePrice200g: 75000,
    description:
      "House blend 100% Arabica Jawa Barat paling dicari untuk latte, cappuccino, dan americano yang manis, seimbang, dan clean.",
    tastingNotes: ["Dark Chocolate", "Brown Sugar", "Sweet Citrus"],
    recommendedFor: "Espresso, Latte, Cappuccino, Americano",
    badge: "BEST SELLER",
    image: "/images/news-1.jpg",
    accent: "orange",
    featured: true,
  },
  {
    id: "bean-aurora",
    slug: "aurora",
    name: "Aurora",
    subtitle: "50% Robusta Garut · 50% West Java Arabica",
    category: "HOUSE BLEND",
    origin: "Garut & Priangan Highlands",
    process: "Washed & Natural Blend",
    roastLevel: "Medium-Dark",
    basePrice200g: 62000,
    description:
      "Perpaduan pas 50:50 Arabica Jawa Barat dan Robusta Garut—crema tebal, body mantap, favorit untuk es kopi susu & espresso harian.",
    tastingNotes: ["Roasted Almond", "Caramel", "Bold Cocoa"],
    recommendedFor: "Es Kopi Susu, Espresso, Moka Pot",
    badge: "FAVORIT KEDAI",
    image: "/images/video-1.jpg",
    accent: "orange",
    featured: true,
  },
  {
    id: "bean-redblossom",
    slug: "red-blossom",
    name: "Red Blossom",
    subtitle: "Natural Process · 100% Pure Arabica",
    category: "SINGLE ORIGIN",
    origin: "Cikajang Garut · Gunung Manik · Manglayang",
    process: "Natural Process",
    roastLevel: "Light-Medium",
    basePrice200g: 95000,
    description:
      "Single origin Arabica Jawa Barat proses natural dengan aroma buah merah matang, floral semerbak, dan sweetness yang juicy.",
    tastingNotes: ["Red Berry", "Floral Blossom", "Juicy Sweet"],
    recommendedFor: "V60, Kalita, Japanese Iced Coffee",
    badge: "SIGNATURE",
    image: "/images/video-3.jpg",
    accent: "hojicha",
    featured: true,
  },
  {
    id: "bean-blackcitrus",
    slug: "black-citrus",
    name: "Black Citrus",
    subtitle: "Fully Washed · West Java Highlands",
    category: "SINGLE ORIGIN",
    origin: "Gunung Manglayang & Papandayan",
    process: "Fully Washed",
    roastLevel: "Light-Medium",
    basePrice200g: 88000,
    description:
      "Filter coffee yang super crisp dan menyegarkan—acidity jeruk cerah berpadu aftertaste teh hitam manis, cocok banget untuk Lemon Japanese Coffee.",
    tastingNotes: ["Fresh Citrus", "Black Tea", "Crisp Finish"],
    recommendedFor: "V60, Lemon Japanese Coffee, Cold Brew",
    badge: "SPECIALTY",
    image: "/images/calendar-bg.jpg",
    accent: "tea",
    featured: true,
  },
  {
    id: "bean-supermoon",
    slug: "supermoon",
    name: "Supermoon",
    subtitle: "Signature 100% Arabica Espresso",
    category: "HOUSE BLEND",
    origin: "Selected West Java Arabica",
    process: "Washed & Honey Blend",
    roastLevel: "Medium",
    basePrice200g: 82000,
    description:
      "Upgrade espresso base 100% Arabica dengan profil kompleks, manis buah kering, dan tekstur sirup lembut untuk split espresso & magic.",
    tastingNotes: ["Ripe Plum", "Milk Chocolate", "Velvety"],
    recommendedFor: "Espresso, Magic, Flat White",
    badge: "SIGNATURE",
    image: "/images/news-1.jpg",
    accent: "orange",
    featured: true,
  },
  {
    id: "bean-milkyway",
    slug: "milky-way",
    name: "Milky Way",
    subtitle: "Dark Roast Robusta · Milk-Based Champion",
    category: "HOUSE BLEND",
    origin: "Selected Java Robusta",
    process: "Dry Process",
    roastLevel: "Dark",
    basePrice200g: 48000,
    description:
      "Dirancang khusus buat pecinta es kopi susu gula aren dan menu creamy—rasa kopi tetap tegas menembus susu tanpa rasa asam.",
    tastingNotes: ["Dark Cocoa", "Smoky Caramel", "Full Body"],
    recommendedFor: "Es Kopi Susu, Kopi Tubruk, Moka Pot",
    badge: "FAVORIT KEDAI",
    image: "/images/video-4.jpg",
    accent: "hojicha",
    featured: true,
  },
  {
    id: "bean-fairyfloss",
    slug: "fairy-floss",
    name: "Fairy Floss",
    subtitle: "Honey Process · Sweet & Silky",
    category: "SINGLE ORIGIN",
    origin: "West Java Priangan",
    process: "Honey Process",
    roastLevel: "Light-Medium",
    basePrice200g: 92000,
    description:
      "Proses honey yang menghasilkan manis lembut layaknya permen kapas, acidity rendah yang halus, dan body creamy buat seduh manual santai.",
    tastingNotes: ["Cotton Candy", "Honey", "Stone Fruit"],
    recommendedFor: "V60, Kalita Wave, Aeropress",
    badge: "SPECIALTY",
    image: "/images/hero.jpg",
    accent: "tea",
    featured: true,
  },
  {
    id: "bean-midnight",
    slug: "midnight-matisti",
    name: "Midnight / Matisti",
    subtitle: "High-Kick Espresso House Blend",
    category: "HOUSE BLEND",
    origin: "Java Arabica × Robusta",
    process: "Washed & Natural",
    roastLevel: "Medium-Dark",
    basePrice200g: 58000,
    description:
      "Blend espresso karakter kuat dengan sentuhan nutty dan dark chocolate—pas buat lembur, kopi susu kekinian, atau tubruk pagi.",
    tastingNotes: ["Toasted Hazelnut", "Bittersweet", "Strong Kick"],
    recommendedFor: "Espresso, Kopi Susu, Tubruk",
    image: "/images/news-3.jpg",
    accent: "orange",
    featured: true,
  },
  {
    id: "bean-wine",
    slug: "west-java-wine-series",
    name: "West Java Wine Series",
    subtitle: "Extended Fermentation Specialty",
    category: "SINGLE ORIGIN",
    origin: "Sumedang & Garut Highlands",
    process: "Wine Process",
    roastLevel: "Light-Medium",
    basePrice200g: 108000,
    description:
      "Fermentasi khusus berhari-hari melahirkan karakter winey aromatik, buah tropis pekat, dan aftertaste panjang buat eksplorasi filter.",
    tastingNotes: ["Red Wine", "Tropical Fruit", "Fermented Sweet"],
    recommendedFor: "V60, Chemex, Slow Drip",
    badge: "SPECIALTY",
    image: "/images/video-3.jpg",
    accent: "hojicha",
  },
  {
    id: "bean-green-g1",
    slug: "arabica-g1-green-beans",
    name: "Arabica G1 Green Beans",
    subtitle: "Raw Unroasted Beans · Specialty Grade 1",
    category: "GREEN BEANS",
    origin: "West Java Highlands (1.400–1.700 mdpl)",
    process: "Washed / Natural G1",
    roastLevel: "Unroasted",
    basePrice200g: 98000, // 500g base for green beans
    isGreenBean: true,
    description:
      "Biji kopi hijau mentah pilihan Grade 1 dengan kadar air stabil & defect minim—siap disangrai untuk home roaster maupun roastery komersial.",
    tastingNotes: ["Floral Potential", "Fruity", "Clean Cup"],
    recommendedFor: "Home Roaster & Commercial Roastery",
    badge: "ROASTER GRADE",
    image: "/images/calendar-bg.jpg",
    accent: "tea",
  },
];

export function getBeanBySlug(slug: string): BeanProduct | undefined {
  return ROASTERY_BEANS.find((bean) => bean.slug === slug);
}

export interface BarDrinkItem {
  id: string;
  name: string;
  category: BarMenuCategory;
  price: number;
  serve: ("HOT" | "ICED")[];
  beanUsed: string;
  description: string;
  badge?: "BAR FAVORITE" | "SIGNATURE" | "FRESH";
  image: string;
  accent: AccentKey;
}

export const BAR_MENU_ITEMS: BarDrinkItem[] = [
  {
    id: "bar-1",
    name: "Lemon Japanese Coffee",
    category: "MANUAL BREW & COLD",
    price: 32000,
    serve: ["ICED"],
    beanUsed: "Black Citrus · Fully Washed",
    description:
      "Manual brew Japanese iced filter pakai single origin Black Citrus dipadukan perasan lemon segar—crisp, wangi, langsung nyegerin siang Bandung.",
    badge: "BAR FAVORITE",
    image: "/images/video-3.jpg",
    accent: "orange",
  },
  {
    id: "bar-2",
    name: "Ceremonial Matcha",
    category: "CEREMONIAL TEA",
    price: 38000,
    serve: ["HOT", "ICED"],
    beanUsed: "First-Harvest Ceremonial Matcha",
    description:
      "Matcha grade seremonial yang di-whisk manual langsung di bar—warna hijau daun pekat, umami lembut, tersedia pure atau latte creamy.",
    badge: "SIGNATURE",
    image: "/images/video-2.jpg",
    accent: "tea",
  },
  {
    id: "bar-3",
    name: "Double Espresso (Full Moon)",
    category: "ESPRESSO & MILK",
    price: 25000,
    serve: ["HOT"],
    beanUsed: "Full Moon · 100% West Java Arabica",
    description:
      "Ekstraksi murni house blend Full Moon yang baru digiling di tempat—crema tebal keemasan dengan rasa dark chocolate & sweet citrus.",
    badge: "SIGNATURE",
    image: "/images/news-1.jpg",
    accent: "orange",
  },
  {
    id: "bar-4",
    name: "Es Kopi Susu Milky Way",
    category: "ESPRESSO & MILK",
    price: 28000,
    serve: ["ICED"],
    beanUsed: "Milky Way / Aurora Blend",
    description:
      "Kopi susu andalan anak Bandung—shot espresso bold dari roastingan Javanica ketemu susu creamy dan gula aren pilihan.",
    badge: "BAR FAVORITE",
    image: "/images/video-1.jpg",
    accent: "hojicha",
  },
  {
    id: "bar-5",
    name: "Manual Brew V60 (Choice of Origin)",
    category: "MANUAL BREW & COLD",
    price: 34000,
    serve: ["HOT", "ICED"],
    beanUsed: "Red Blossom / Fairy Floss / Wine",
    description:
      "Pilih sendiri biji single origin favoritmu dari rak roastery—digiling dan diseduh langsung di depanmu dengan metode V60 / Kalita.",
    badge: "FRESH",
    image: "/images/hero.jpg",
    accent: "hojicha",
  },
  {
    id: "bar-6",
    name: "Cappuccino / Magic (Supermoon)",
    category: "ESPRESSO & MILK",
    price: 32000,
    serve: ["HOT", "ICED"],
    beanUsed: "Supermoon · 100% Arabica",
    description:
      "Double ristretto Supermoon dipadukan microfoam susu hangat yang silky—balance sempurna antara manis susu dan karakter kopi Jawa Barat.",
    image: "/images/video-1.jpg",
    accent: "orange",
  },
  {
    id: "bar-7",
    name: "Roasted Hojicha Latte",
    category: "CEREMONIAL TEA",
    price: 36000,
    serve: ["HOT", "ICED"],
    beanUsed: "Kyoto Roasted Green Tea",
    description:
      "Alternatif rendah kafein dengan aroma daun teh panggang yang nutty, hangat, dan menenangkan buat teman ngobrol sore di BKR.",
    image: "/images/video-4.jpg",
    accent: "tea",
  },
  {
    id: "bar-8",
    name: "Cold Brew Black / Sweet",
    category: "MANUAL BREW & COLD",
    price: 30000,
    serve: ["ICED"],
    beanUsed: "West Java Coarse Ground",
    description:
      "Diseduh dingin perlahan selama 12 jam dari gilingan coarse—halus di lambung, manis alami, tersedia kemasan gelas & botolan.",
    image: "/images/calendar-bg.jpg",
    accent: "forest",
  },
];

export interface WholesaleTier {
  id: string;
  name: string;
  volume: string;
  priceNote: string;
  idealFor: string;
  includes: string[];
}

export const WHOLESALE_TIERS: WholesaleTier[] = [
  {
    id: "ws-1",
    name: "STARTER CAFE SUPPLY",
    volume: "5 – 15 kg / bulan",
    priceNote: "Harga Khusus Kedai",
    idealFor: "Coffee Shop Baru, Kedai Kopi Susu & Bakery",
    includes: [
      "Pilihan House Blend (Full Moon, Aurora, Milky Way, Midnight)",
      "Fresh roast sesuai jadwal order (bukan stok lama)",
      "Request gilingan khusus atau biji utuh dalam valve pouch 1kg",
      "Free konsultasi resep kalibrasi espresso & kopi susu",
    ],
  },
  {
    id: "ws-2",
    name: "COMMERCIAL ROASTERY PARTNER",
    volume: "20 – 100+ kg / bulan",
    priceNote: "Custom Blend & Pricing",
    idealFor: "Multi-Outlet Cafe, Restoran, Hotel & Office Pantry",
    includes: [
      "Custom ratio Arabica : Robusta sesuai karakter menu brand kamu",
      "Prioritas jadwal sangrai & konsistensi profil roast tiap batch",
      "Free sample cupping langsung di Roastery Jl. BKR 155 Bandung",
      "Pengiriman rutin area Bandung & ekspedisi kargo seluruh Indonesia",
    ],
  },
  {
    id: "ws-3",
    name: "GREEN BEANS & JASA ROASTING",
    volume: "Minimal 5 kg / batch",
    priceNote: "Maklon & Raw Beans",
    idealFor: "Brand Kopi Lokal, Reseller & Home Roaster",
    includes: [
      "Tersedia Arabica G1 Jawa Barat (Washed, Natural, Honey, Wine)",
      "Layanan jasa sangrai (maklon) profil Light hingga Dark",
      "Bisa ambil langsung di BKR 155 atau kirim ke seluruh Indonesia",
    ],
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
    tag: "PAKET HEMAT ROASTERY",
    title: "Beli 1kg House Blend (Full Moon / Aurora / Milky Way) Lebih Hemat 15%",
    description:
      "Cocok buat stok seduh harian di rumah atau kebutuhan kedai—bisa pilih Whole Bean atau langsung digiling di mesin depan pintu kami.",
    code: "JAVANICA1KG",
    validUntil: "BERLAKU DI TOKO BKR 155 & WHATSAPP",
    accent: "orange",
    image: "/images/news-1.jpg",
  },
  {
    id: "pr-2",
    tag: "EXPLORE WEST JAVA",
    title: "Tasting Trio 3×100g: Red Blossom + Black Citrus + Fairy Floss",
    description:
      "Cobain 3 proses kopi khas Jawa Barat (Natural, Fully Washed, Honey) dalam satu paket bundle khusus buat pecinta V60 & manual brew.",
    code: "WESTJAVATRIO",
    validUntil: "STOK TERBATAS TIAP BATCH ROAST",
    accent: "tea",
    image: "/images/video-3.jpg",
  },
  {
    id: "pr-3",
    tag: "FREE CUPPING B2B",
    title: "Gratis Sample Cupping untuk Pemilik Kedai Kopi Bandung",
    description:
      "Lagi cari house blend konsisten buat kedai? Mampir ke Jl. BKR 155 buat cobain langsung profil espresso & kopi susu bareng tim roaster.",
    code: "B2BCUPPING",
    validUntil: "SENIN – SABTU · BY APPOINTMENT",
    accent: "hojicha",
    image: "/images/news-3.jpg",
  },
];

export function calcBeanPrice(basePrice: number, weightId: WeightOption["id"], isGreenBean?: boolean): number {
  if (isGreenBean) {
    if (weightId === "200g") return basePrice; // mapped to 500g
    if (weightId === "500g") return Math.round(basePrice * 1.9); // mapped to 1kg
    return Math.round(basePrice * 8.8); // mapped to 5kg
  }
  const opt = ROASTED_WEIGHT_OPTIONS.find((w) => w.id === weightId);
  const raw = basePrice * (opt ? opt.multiplier : 1);
  return Math.round(raw / 1000) * 1000;
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}
