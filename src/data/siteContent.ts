/**
 * KOOHII COFFEE & TEA — CENTRALIZED SITE CONTENT
 * --------------------------------------------------------------------------
 * Brand: KOOHII COFFEE (コーヒー)
 * Palette: #ff6002 Persimmon Roast Orange + Deep Tea-Leaf Forest Green (#0E291E / #2D7A4F)
 */

export type AccentTone = "boulder" | "lead" | "speed" | "purple";

export const SITE_META = {
  brandTop: "KOOHII",
  brandBottom: "COFFEE",
  title: "KOOHII COFFEE & TEA — Japanese Craft Roastery & Tea House",
  description:
    "KOOHII (コーヒー) — Specialty Japanese coffee, ceremonial Uji matcha, single-origin pour over, brewing stories, tasting events, and master baristas.",
  copyright: "@2026 koohii.coffee All Rights Reserved",
};

export interface NavItem {
  label: string;
  href?: string;
  dropdown?: { label: string; href: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "BARISTAS", href: "/rankings/world" },
  { label: "EVENTS", href: "/calendar/index" },
  {
    label: "MEDIA",
    dropdown: [
      { label: "PHOTOS", href: "/photos/index" },
      { label: "VIDEO", href: "/videos/index" },
    ],
  },
  {
    label: "BREW",
    dropdown: [
      { label: "ESPRESSO", href: "/boulder/index" },
      { label: "TEA & MATCHA", href: "/lead/index" },
      { label: "POUR OVER", href: "/speed/index" },
      { label: "COLD BREW", href: "/para-climbing/index" },
      { label: "ORIGINS", href: "/multi-sport/index" },
      { label: "BREW GEAR", href: "/resources/sport-equipment" },
      { label: "FARM TO CUP", href: "/development/index" },
      { label: "QUALITY", href: "/integrity/index" },
      { label: "ROASTING", href: "/anti-doping/ad-index" },
    ],
  },
  { label: "ROASTERY", href: "/olympics/2028-los-angeles" },
  { label: "TEA HOUSE", href: "/paralympics/2028-los-angeles" },
  {
    label: "ABOUT US",
    dropdown: [
      { label: "OUR STORY", href: "/ifsc/index" },
      { label: "PHILOSOPHY", href: "/structure/index" },
      { label: "FOUNDERS", href: "/executive-board/index" },
      { label: "ANNUAL CUPPING", href: "/general-assembly/26-trn/index" },
      { label: "PARTNER CAFES", href: "/national-federations/index" },
      { label: "SENSORY PANEL", href: "/commissions/index" },
      { label: "TEAM", href: "/staff/index" },
      { label: "SITE INDEX", href: "/ifsc/inside-world-climbing" },
    ],
  },
];

export interface HeroStory {
  tag: string;
  title: string;
  date: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface TopNewsCard {
  id: string;
  category: string;
  title: string;
  date: string;
  image: string;
  accent: AccentTone;
  href: string;
}

export const HERO_DATA: HeroStory = {
  tag: "JOURNAL",
  title: "First-Harvest Uji Matcha meets Single-Origin Gayo in our Autumn Koohii Reserve",
  date: "16 DEC 2026",
  image: "/images/hero.jpg",
  imageAlt: "Barista pouring single-origin Japanese pour-over coffee beside ceremonial matcha",
  href: "/news/index",
};

export const TOP_NEWS_CARDS: TopNewsCard[] = [
  {
    id: "top-1",
    category: "ESPRESSO",
    title: "Kiyosumi-Shirakawa Flagship Roastery opens its new experimental espresso bar",
    date: "07 DECEMBER 2026",
    image: "/images/news-1.jpg",
    accent: "boulder",
    href: "/news/index",
  },
  {
    id: "top-2",
    category: "TEA & MATCHA",
    title: "Stone-milled in Kyoto: inside our 2026 Tencha & Hojicha tea leaf harvest",
    date: "27 NOVEMBER 2026",
    image: "/images/news-2.jpg",
    accent: "lead",
    href: "/news/index",
  },
  {
    id: "top-3",
    category: "ROASTERY",
    title: "Koohii Craft Summit gathers 40 roasters & tea sommeliers across Asia",
    date: "26 NOVEMBER 2026",
    image: "/images/news-3.jpg",
    accent: "speed",
    href: "/news/index",
  },
];

export interface VideoItem {
  id: string;
  title: string;
  date: string;
  duration: string;
  category: string;
  image: string;
}

export const VIDEOS_DATA: VideoItem[] = [
  {
    id: "vid-1",
    title: "PERFECT EXTRACTION: Dialing in a 19g Ethiopian Yirgacheffe espresso shot",
    date: "09 NOVEMBER 2026",
    duration: "04:18",
    category: "ESPRESSO",
    image: "/images/video-1.jpg",
  },
  {
    id: "vid-2",
    title: "CEREMONIAL WHISK: Crafting silky iced Uji matcha with botanical oat cream",
    date: "04 NOVEMBER 2026",
    duration: "02:45",
    category: "TEA & MATCHA",
    image: "/images/video-2.jpg",
  },
  {
    id: "vid-3",
    title: "KYOTO HAND DRIP: Mastering the 4:6 pour-over method for crisp floral clarity",
    date: "28 OCTOBER 2026",
    duration: "05:12",
    category: "POUR OVER",
    image: "/images/video-3.jpg",
  },
  {
    id: "vid-4",
    title: "ROASTED HOJICHA RITUAL: Slow-steeped autumn tea leaves in cast iron kyusu",
    date: "21 OCTOBER 2026",
    duration: "03:36",
    category: "TEA HOUSE",
    image: "/images/video-4.jpg",
  },
  {
    id: "vid-5",
    title: "FIRST CRACK TO COOLING TRAY: Small-batch roast profiling at Koohii Lab",
    date: "14 OCTOBER 2026",
    duration: "06:04",
    category: "ROASTERY",
    image: "/images/news-3.jpg",
  },
  {
    id: "vid-6",
    title: "COFFEE & TEA PAIRING: Balancing bright citrus roasts with grassy sencha",
    date: "08 OCTOBER 2026",
    duration: "07:20",
    category: "FEATURE",
    image: "/images/calendar-bg.jpg",
  },
];

export interface CalendarEvent {
  id: string;
  days: string;
  monthYear: string;
  disciplines: ("ESPRESSO" | "TEA & MATCHA" | "POUR OVER")[];
  title: string;
  location: string;
}

export const SEASON_HEADER = {
  title: "SEASON 2026",
  cta: "VIEW FULL CALENDAR",
  backgroundImage: "/images/calendar-bg.jpg",
};

export const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: "ev-1",
    days: "03-04",
    monthYear: "APR 2027",
    disciplines: ["ESPRESSO"],
    title: "Koohii Tokyo Spring Cupping & Espresso Throwdown",
    location: "Shibuya, Tokyo",
  },
  {
    id: "ev-2",
    days: "10-12",
    monthYear: "APR 2027",
    disciplines: ["TEA & MATCHA", "POUR OVER"],
    title: "Kyoto First-Flush Sencha & Hand-Drip Festival",
    location: "Uji, Kyoto",
  },
  {
    id: "ev-3",
    days: "17-19",
    monthYear: "APR 2027",
    disciplines: ["ESPRESSO", "POUR OVER"],
    title: "Nusantara Single-Origin Roasters Showcase",
    location: "Bandung, Indonesia",
  },
  {
    id: "ev-4",
    days: "01-03",
    monthYear: "MAY 2027",
    disciplines: ["TEA & MATCHA"],
    title: "Shizuoka Botanical Tea Tasting & Blending Session",
    location: "Shizuoka, Japan",
  },
  {
    id: "ev-5",
    days: "15-17",
    monthYear: "MAY 2027",
    disciplines: ["ESPRESSO", "TEA & MATCHA"],
    title: "Jakarta Specialty Coffee & Matcha Week 2027",
    location: "Senopati, Jakarta",
  },
  {
    id: "ev-6",
    days: "29-31",
    monthYear: "MAY 2027",
    disciplines: ["ESPRESSO", "TEA & MATCHA", "POUR OVER"],
    title: "Koohii Asia Craft Brewers Open Championship",
    location: "Seongsu, Seoul",
  },
  {
    id: "ev-7",
    days: "11-13",
    monthYear: "JUN 2027",
    disciplines: ["POUR OVER"],
    title: "Melbourne Filter Coffee & Tea Sensory Forum",
    location: "Fitzroy, Melbourne",
  },
];

export interface AthleteLeader {
  id: string;
  genderLabel: "HEAD MASTER" | "LEAD CURATOR";
  discipline: "Espresso" | "Matcha" | "Pour Over";
  disciplineTone: "boulder" | "lead" | "speed";
  firstName: string;
  lastName: string;
  noc: string;
  flagColors: { bg: string; type: "jpn" | "idn" | "kor" | "aus" };
  image: string;
  ctaLabel: string;
}

/**
 * 3-col x 2-row grid grouped vertically by craft:
 * Col 1: Espresso, Col 2: Matcha & Tea, Col 3: Pour Over
 */
export const TOP_ATHLETES: AthleteLeader[] = [
  {
    id: "ath-1",
    genderLabel: "HEAD MASTER",
    discipline: "Espresso",
    disciplineTone: "boulder",
    firstName: "HARUTO",
    lastName: "TAKAHASHI",
    noc: "JPN",
    flagColors: { bg: "#ffffff", type: "jpn" },
    image: "/images/athlete-1.jpg",
    ctaLabel: "FULL ESPRESSO RANKINGS",
  },
  {
    id: "ath-2",
    genderLabel: "LEAD CURATOR",
    discipline: "Espresso",
    disciplineTone: "boulder",
    firstName: "NADIA",
    lastName: "PRAMESWARI",
    noc: "IDN",
    flagColors: { bg: "#ce1126", type: "idn" },
    image: "/images/athlete-2.jpg",
    ctaLabel: "FULL WOMEN'S ESPRESSO RANKINGS",
  },
  {
    id: "ath-3",
    genderLabel: "HEAD MASTER",
    discipline: "Matcha",
    disciplineTone: "lead",
    firstName: "REN",
    lastName: "MORIMOTO",
    noc: "JPN",
    flagColors: { bg: "#ffffff", type: "jpn" },
    image: "/images/athlete-3.jpg",
    ctaLabel: "FULL TEA & MATCHA RANKINGS",
  },
  {
    id: "ath-4",
    genderLabel: "LEAD CURATOR",
    discipline: "Matcha",
    disciplineTone: "lead",
    firstName: "MINJI",
    lastName: "KANG",
    noc: "KOR",
    flagColors: { bg: "#ffffff", type: "kor" },
    image: "/images/athlete-4.jpg",
    ctaLabel: "FULL TEA SOMMELIER RANKINGS",
  },
  {
    id: "ath-5",
    genderLabel: "HEAD MASTER",
    discipline: "Pour Over",
    disciplineTone: "speed",
    firstName: "RAKA",
    lastName: "WIJAYA",
    noc: "IDN",
    flagColors: { bg: "#ce1126", type: "idn" },
    image: "/images/athlete-5.jpg",
    ctaLabel: "FULL POUR OVER RANKINGS",
  },
  {
    id: "ath-6",
    genderLabel: "LEAD CURATOR",
    discipline: "Pour Over",
    disciplineTone: "speed",
    firstName: "CLAIRE",
    lastName: "TANAKA",
    noc: "AUS",
    flagColors: { bg: "#00008b", type: "aus" },
    image: "/images/athlete-6.jpg",
    ctaLabel: "FULL MANUAL BREW RANKINGS",
  },
];

export interface SocialPost {
  id: string;
  handle: string;
  location: string;
  image: string;
  likes: string;
  caption: string;
  timeAgo: string;
}

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: "soc-1",
    handle: "koohii.coffee",
    location: "Kiyosumi-Shirakawa, Tokyo",
    image: "/images/hero.jpg",
    likes: "14,820",
    caption:
      "Morning pours hit different when fresh Uji ceremonial matcha meets crisp washed Gayo filter. Drop by the bar today.",
    timeAgo: "2 DAYS AGO",
  },
  {
    id: "soc-2",
    handle: "koohii.coffee",
    location: "Koohii Espresso Bar",
    image: "/images/video-1.jpg",
    likes: "19,410",
    caption:
      "Velvety microfoam in our signature persimmon-orange ceramic cup. Sweet caramel finish with zero bitterness.",
    timeAgo: "5 DAYS AGO",
  },
  {
    id: "soc-3",
    handle: "koohii.coffee",
    location: "Uji Tea House, Kyoto",
    image: "/images/video-2.jpg",
    likes: "27,640",
    caption:
      "Emerald layers in slow motion. Shade-grown first-harvest tencha stone-milled fresh every Monday morning.",
    timeAgo: "1 WEEK AGO",
  },
  {
    id: "soc-4",
    handle: "koohii.coffee",
    location: "Bandung Craft Lab",
    image: "/images/video-4.jpg",
    likes: "12,950",
    caption:
      "Roasted hojicha steeped in cast-iron kyusu—toasty, nutty, and the calmest afternoon cup on the menu.",
    timeAgo: "2 WEEKS AGO",
  },
  {
    id: "soc-5",
    handle: "koohii.coffee",
    location: "Koohii Roastery Lab",
    image: "/images/video-3.jpg",
    likes: "16,380",
    caption:
      "93°C water, 15g light-roast Geisha, three gentle pours. Clarity you can taste from the very first sip.",
    timeAgo: "3 WEEKS AGO",
  },
];

export interface SplitNewsCard {
  id: string;
  category: string;
  title: string;
  date: string;
  image: string;
  accent: AccentTone;
}

export const CONVERSATIONS_DATA: SplitNewsCard[] = [
  {
    id: "conv-1",
    category: "CONVERSATIONS",
    title: "CONVERSATION WITH... KENJI SATO ON KYOTO MATCHA TERROIR",
    date: "19 AUGUST 2026",
    image: "/images/video-2.jpg",
    accent: "lead",
  },
  {
    id: "conv-2",
    category: "CONVERSATIONS",
    title: "CONVERSATION WITH... NADIA PRAMESWARI ON GAYO HONEY PROCESS",
    date: "03 MARCH 2026",
    image: "/images/video-1.jpg",
    accent: "boulder",
  },
  {
    id: "conv-3",
    category: "CONVERSATIONS",
    title: "CONVERSATION WITH... RAKA WIJAYA ON ROAST CURVE PRECISION",
    date: "21 JUNE 2025",
    image: "/images/news-3.jpg",
    accent: "speed",
  },
];

export const WORLD_NEWS_DATA: SplitNewsCard[] = [
  {
    id: "wn-1",
    category: "JOURNAL",
    title: "Koohii launches direct-trade shade-grown tea partnership in Shizuoka",
    date: "23 NOVEMBER 2026",
    image: "/images/news-2.jpg",
    accent: "lead",
  },
  {
    id: "wn-2",
    category: "JOURNAL",
    title: "Designing our #ff6002 signature stoneware cups with ceramicists in Mashiko",
    date: "20 NOVEMBER 2026",
    image: "/images/news-1.jpg",
    accent: "boulder",
  },
  {
    id: "wn-3",
    category: "JOURNAL",
    title: "Winter Seasonal Menu 2026: Persimmon Espresso Tonic & Smoked Hojicha",
    date: "02 NOVEMBER 2026",
    image: "/images/video-4.jpg",
    accent: "speed",
  },
];

export interface PhotoGallery {
  id: string;
  title: string;
  photoCount: string;
  image: string;
}

export const PHOTO_GALLERIES: PhotoGallery[] = [
  {
    id: "gal-1",
    title: "Koohii Tokyo Flagship Opening | Morning Service",
    photoCount: "40 photos",
    image: "/images/video-1.jpg",
  },
  {
    id: "gal-2",
    title: "Uji First-Harvest Tea Fields | Spring 2026",
    photoCount: "40 photos",
    image: "/images/video-2.jpg",
  },
  {
    id: "gal-3",
    title: "Kyoto Hand-Drip Sessions | Pour Over Bar",
    photoCount: "40 photos",
    image: "/images/video-3.jpg",
  },
  {
    id: "gal-4",
    title: "Hojicha & Kyusu Evening Tasting | Kyoto",
    photoCount: "56 photos",
    image: "/images/video-4.jpg",
  },
  {
    id: "gal-5",
    title: "Small-Batch Drum Roasting | Koohii Lab",
    photoCount: "32 photos",
    image: "/images/news-3.jpg",
  },
];

export const PARTNERS_LIST = [
  { name: "HARIO", tagline: "POUR OVER GLASS" },
  { name: "LA MARZOCCO", tagline: "ESPRESSO CRAFT" },
  { name: "UJI CHACHA", tagline: "CEREMONIAL MATCHA" },
  { name: "KALITA", tagline: "WAVE DRIPPERS" },
  { name: "FELLOW", tagline: "BREW KETTLES" },
  { name: "GAYO HIGHLAND", tagline: "DIRECT TRADE" },
  { name: "SHIZUOKA LEAF", tagline: "BOTANICAL TEA" },
  { name: "MASHIKO CLAY", tagline: "CERAMIC WARE" },
];

export interface FooterColumn {
  title: string;
  href?: string;
  links?: { label: string; href: string }[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "ABOUT KOOHII",
    links: [
      { label: "OUR STORY", href: "/ifsc/index" },
      { label: "ANNUAL CUPPING", href: "/general-assembly/26-trn/index" },
      { label: "ROAST REPORTS", href: "/ifsc/index" },
    ],
  },
  {
    title: "ORIGINS",
    links: [
      { label: "UJI & KYOTO", href: "/multi-sport/index" },
      { label: "SHIZUOKA", href: "/multi-sport/index" },
      { label: "GAYO ACEH", href: "/multi-sport/index" },
      { label: "KINTAMANI BALI", href: "/multi-sport/index" },
      { label: "YIRGACHEFFE", href: "/multi-sport/index" },
    ],
  },
  {
    title: "CRAFT GUIDES",
    links: [
      { label: "ESPRESSO", href: "/boulder/index" },
      { label: "TEA & MATCHA", href: "/lead/index" },
      { label: "POUR OVER", href: "/speed/index" },
      { label: "COLD BREW", href: "/para-climbing/index" },
      { label: "BREW GEAR", href: "/resources/sport-equipment" },
      { label: "ROAST PROFILES", href: "/anti-doping/ad-index" },
      { label: "PARTNER CAFES", href: "/national-federations/index" },
      { label: "SENSORY PANEL", href: "/commissions/index" },
    ],
  },
  { title: "FARM TO CUP", href: "/development/index" },
  { title: "QUALITY", href: "/integrity/index" },
  { title: "ROASTERY", href: "/olympics/2028-los-angeles" },
  { title: "MEDIA", href: "/videos/index" },
];

export const FOOTER_LEGAL_LINKS = [
  { label: "CONTACTS", href: "/ifsc/index" },
  { label: "TERMS & CONDITIONS", href: "/integrity/index" },
  { label: "PRIVACY POLICY", href: "/integrity/index" },
  { label: "COOKIES", href: "/integrity/index" },
];
