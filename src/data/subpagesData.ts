export interface CalendarDetailEvent {
  id: string;
  season: number;
  monthIndex: number;
  monthLabel: string;
  days: string;
  monthYear: string;
  discipline: "ESPRESSO" | "TEA & MATCHA" | "POUR OVER" | "ALL-CRAFT" | "ROASTING" | "COLD BREW";
  disciplineTone: "boulder" | "lead" | "speed" | "purple";
  title: string;
  location: string;
  region: "Global" | "Japan" | "Indonesia" | "South Korea" | "Australia" | "Europe";
  age: "Open" | "Pro Barista";
  organiser: "Koohii Roastery" | "Partner Cafe";
  infoSheet: string;
  registrationStatus: string;
}

export const CALENDAR_ARCHIVE: CalendarDetailEvent[] = [
  {
    id: "cal-1",
    season: 2026,
    monthIndex: 1,
    monthLabel: "February 2026",
    days: "14 - 15",
    monthYear: "FEB 2026",
    discipline: "ESPRESSO",
    disciplineTone: "boulder",
    title: "Koohii Winter Espresso Calibration & Latte Art Open",
    location: "Shibuya, Tokyo",
    region: "Japan",
    age: "Pro Barista",
    organiser: "Koohii Roastery",
    infoSheet: "Official Extraction Parameters & Judge Scorecards PDF",
    registrationStatus: "Closed · 64 baristas registered",
  },
  {
    id: "cal-2",
    season: 2026,
    monthIndex: 2,
    monthLabel: "March 2026",
    days: "20 - 22",
    monthYear: "MAR 2026",
    discipline: "TEA & MATCHA",
    disciplineTone: "lead",
    title: "Uji Spring First-Flush Tea Leaf Sensory Workshop",
    location: "Uji, Kyoto",
    region: "Japan",
    age: "Open",
    organiser: "Koohii Roastery",
    infoSheet: "Chasen Whisking & Tencha Grading Guide",
    registrationStatus: "Closed · 48 guests attended",
  },
  {
    id: "cal-3",
    season: 2026,
    monthIndex: 3,
    monthLabel: "April 2026",
    days: "10 - 12",
    monthYear: "APR 2026",
    discipline: "POUR OVER",
    disciplineTone: "speed",
    title: "Nusantara Single-Origin Hand-Drip Cupping Festival",
    location: "Bandung, Indonesia",
    region: "Indonesia",
    age: "Open",
    organiser: "Koohii Roastery",
    infoSheet: "Gayo, Kintamani & Flores Harvest Cupping Table List",
    registrationStatus: "Completed · Tasting Notes Published",
  },
  {
    id: "cal-4",
    season: 2026,
    monthIndex: 4,
    monthLabel: "May 2026",
    days: "01 - 03",
    monthYear: "MAY 2026",
    discipline: "TEA & MATCHA",
    disciplineTone: "lead",
    title: "Shizuoka Botanical Sencha & Hojicha Roasting Showcase",
    location: "Shizuoka, Japan",
    region: "Japan",
    age: "Open",
    organiser: "Partner Cafe",
    infoSheet: "Tea Estate Tour & Steeping Schedule",
    registrationStatus: "Completed · Photos Published",
  },
  {
    id: "cal-5",
    season: 2026,
    monthIndex: 4,
    monthLabel: "May 2026",
    days: "15 - 17",
    monthYear: "MAY 2026",
    discipline: "ALL-CRAFT",
    disciplineTone: "boulder",
    title: "Jakarta Specialty Coffee & Ceremonial Matcha Week",
    location: "Senopati, Jakarta",
    region: "Indonesia",
    age: "Open",
    organiser: "Koohii Roastery",
    infoSheet: "Pop-Up Brew Bar Menu & Workshop Timetable",
    registrationStatus: "Completed · 1,200+ visitors",
  },
  {
    id: "cal-6",
    season: 2026,
    monthIndex: 5,
    monthLabel: "June 2026",
    days: "24 - 28",
    monthYear: "JUN 2026",
    discipline: "ALL-CRAFT",
    disciplineTone: "purple",
    title: "Koohii Asia Craft Brewers Summit 2026",
    location: "Seongsu, Seoul",
    region: "South Korea",
    age: "Pro Barista",
    organiser: "Koohii Roastery",
    infoSheet: "Roaster Panels, Tea Pairings & Throwdown Rules",
    registrationStatus: "Completed · Highlights Live",
  },
  {
    id: "cal-7",
    season: 2026,
    monthIndex: 7,
    monthLabel: "August 2026",
    days: "21 - 23",
    monthYear: "AUG 2026",
    discipline: "COLD BREW",
    disciplineTone: "purple",
    title: "Summer Kyoto Slow-Drip & Cold-Brew Tea Bar",
    location: "Nakameguro, Tokyo",
    region: "Japan",
    age: "Open",
    organiser: "Koohii Roastery",
    infoSheet: "12-Hour Ice Drip & Mizudashi Sencha Menu",
    registrationStatus: "Open · Reserve Tasting Seat",
  },
  {
    id: "cal-8",
    season: 2026,
    monthIndex: 8,
    monthLabel: "September 2026",
    days: "18 - 22",
    monthYear: "SEP 2026",
    discipline: "ESPRESSO",
    disciplineTone: "boulder",
    title: "Melbourne Koohii Guest Roaster Residency",
    location: "Fitzroy, Melbourne",
    region: "Australia",
    age: "Open",
    organiser: "Partner Cafe",
    infoSheet: "Guest Espresso Flight & Filter Menu",
    registrationStatus: "Open · Walk-ins Welcome",
  },
  {
    id: "cal-9",
    season: 2026,
    monthIndex: 9,
    monthLabel: "October 2026",
    days: "09 - 11",
    monthYear: "OCT 2026",
    discipline: "ROASTING",
    disciplineTone: "speed",
    title: "Autumn Hojicha & Micro-Lot Roast Curve Lab",
    location: "Kiyosumi-Shirakawa, Tokyo",
    region: "Japan",
    age: "Pro Barista",
    organiser: "Koohii Roastery",
    infoSheet: "Sample Roaster Hands-On Session Guide",
    registrationStatus: "Open · 12 seats remaining",
  },
  {
    id: "cal-10",
    season: 2026,
    monthIndex: 10,
    monthLabel: "November 2026",
    days: "06 - 08",
    monthYear: "NOV 2026",
    discipline: "POUR OVER",
    disciplineTone: "speed",
    title: "Koohii European Pop-Up Tea & Filter Showcase",
    location: "Shoreditch, London",
    region: "Europe",
    age: "Open",
    organiser: "Partner Cafe",
    infoSheet: "Weekend Filter & Matcha Flight Lineup",
    registrationStatus: "Open · Early Bird Available",
  },
  {
    id: "cal-11",
    season: 2026,
    monthIndex: 11,
    monthLabel: "December 2026",
    days: "04 - 06",
    monthYear: "DEC 2026",
    discipline: "ALL-CRAFT",
    disciplineTone: "boulder",
    title: "Koohii Year-End Reserve Cupping & Tea Ceremony",
    location: "Kemang, Jakarta",
    region: "Indonesia",
    age: "Open",
    organiser: "Koohii Roastery",
    infoSheet: "Winter Limited Edition Beans & Matcha Launch",
    registrationStatus: "Open · RSVP Required",
  },
  {
    id: "cal-12",
    season: 2027,
    monthIndex: 3,
    monthLabel: "April 2027",
    days: "03 - 04",
    monthYear: "APR 2027",
    discipline: "ESPRESSO",
    disciplineTone: "boulder",
    title: "Koohii Tokyo Spring Cupping & Espresso Throwdown",
    location: "Shibuya, Tokyo",
    region: "Japan",
    age: "Pro Barista",
    organiser: "Koohii Roastery",
    infoSheet: "2027 Spring Season Kickoff Info Sheet",
    registrationStatus: "Opens Jan 2027",
  },
  {
    id: "cal-13",
    season: 2027,
    monthIndex: 3,
    monthLabel: "April 2027",
    days: "10 - 12",
    monthYear: "APR 2027",
    discipline: "TEA & MATCHA",
    disciplineTone: "lead",
    title: "Kyoto First-Flush Sencha & Hand-Drip Festival",
    location: "Uji, Kyoto",
    region: "Japan",
    age: "Open",
    organiser: "Koohii Roastery",
    infoSheet: "2027 Harvest Tasting Schedule",
    registrationStatus: "Opens Feb 2027",
  },
  {
    id: "cal-14",
    season: 2027,
    monthIndex: 4,
    monthLabel: "May 2027",
    days: "15 - 17",
    monthYear: "MAY 2027",
    discipline: "ALL-CRAFT",
    disciplineTone: "boulder",
    title: "Jakarta Specialty Coffee & Matcha Week 2027",
    location: "Senopati, Jakarta",
    region: "Indonesia",
    age: "Open",
    organiser: "Koohii Roastery",
    infoSheet: "Exhibitor & Tasting Pass Guide",
    registrationStatus: "Opens Mar 2027",
  },
];

export interface RankingEntry {
  rank: number;
  firstName: string;
  lastName: string;
  noc: string;
  flagType: "jpn" | "idn" | "gbr" | "usa" | "chn" | "fra" | "aut" | "slo" | "kor" | "ita" | "pol" | "aus";
  points: number;
  image?: string;
}

type DisciplineKey = "boulder" | "lead" | "speed";
type GenderKey = "women" | "men";

export const RANKINGS_DATA: Record<DisciplineKey, Record<GenderKey, RankingEntry[]>> = {
  // boulder -> Espresso
  boulder: {
    women: [
      { rank: 1, firstName: "NADIA", lastName: "PRAMESWARI", noc: "IDN", flagType: "idn", points: 968, image: "/images/athlete-2.jpg" },
      { rank: 2, firstName: "YUKI", lastName: "WATANABE", noc: "JPN", flagType: "jpn", points: 954, image: "/images/athlete-4.jpg" },
      { rank: 3, firstName: "CLAIRE", lastName: "TANAKA", noc: "AUS", flagType: "aus", points: 942, image: "/images/athlete-6.jpg" },
      { rank: 4, firstName: "SOYEON", lastName: "PARK", noc: "KOR", flagType: "kor", points: 928 },
      { rank: 5, firstName: "ELENA", lastName: "ROSSI", noc: "ITA", flagType: "ita", points: 916 },
      { rank: 6, firstName: "MAYA", lastName: "SANTOSO", noc: "IDN", flagType: "idn", points: 905 },
      { rank: 7, firstName: "HANNAH", lastName: "BROOKS", noc: "GBR", flagType: "gbr", points: 894 },
      { rank: 8, firstName: "CAMILLE", lastName: "LAURENT", noc: "FRA", flagType: "fra", points: 882 },
    ],
    men: [
      { rank: 1, firstName: "HARUTO", lastName: "TAKAHASHI", noc: "JPN", flagType: "jpn", points: 982, image: "/images/athlete-1.jpg" },
      { rank: 2, firstName: "RAKA", lastName: "WIJAYA", noc: "IDN", flagType: "idn", points: 964, image: "/images/athlete-5.jpg" },
      { rank: 3, firstName: "KENJI", lastName: "SATO", noc: "JPN", flagType: "jpn", points: 951, image: "/images/athlete-3.jpg" },
      { rank: 4, firstName: "JIHOON", lastName: "KIM", noc: "KOR", flagType: "kor", points: 938 },
      { rank: 5, firstName: "MATTEO", lastName: "CONTI", noc: "ITA", flagType: "ita", points: 924 },
      { rank: 6, firstName: "DIMAS", lastName: "PRATAMA", noc: "IDN", flagType: "idn", points: 912 },
      { rank: 7, firstName: "LIAM", lastName: "CARTER", noc: "AUS", flagType: "aus", points: 901 },
      { rank: 8, firstName: "LUCAS", lastName: "MOREL", noc: "FRA", flagType: "fra", points: 889 },
    ],
  },
  // lead -> Tea & Matcha
  lead: {
    women: [
      { rank: 1, firstName: "MINJI", lastName: "KANG", noc: "KOR", flagType: "kor", points: 976, image: "/images/athlete-4.jpg" },
      { rank: 2, firstName: "AOI", lastName: "NAKAMURA", noc: "JPN", flagType: "jpn", points: 962, image: "/images/athlete-2.jpg" },
      { rank: 3, firstName: "LARAS", lastName: "KUSUMA", noc: "IDN", flagType: "idn", points: 948, image: "/images/athlete-6.jpg" },
      { rank: 4, firstName: "MEI", lastName: "LIN", noc: "CHN", flagType: "chn", points: 935 },
      { rank: 5, firstName: "SORA", lastName: "FUJITA", noc: "JPN", flagType: "jpn", points: 921 },
      { rank: 6, firstName: "SOPHIE", lastName: "CLARKE", noc: "GBR", flagType: "gbr", points: 908 },
      { rank: 7, firstName: "CLARA", lastName: "DUBOIS", noc: "FRA", flagType: "fra", points: 896 },
      { rank: 8, firstName: "PUTRI", lastName: "MAHARANI", noc: "IDN", flagType: "idn", points: 884 },
    ],
    men: [
      { rank: 1, firstName: "REN", lastName: "MORIMOTO", noc: "JPN", flagType: "jpn", points: 988, image: "/images/athlete-3.jpg" },
      { rank: 2, firstName: "HARUTO", lastName: "TAKAHASHI", noc: "JPN", flagType: "jpn", points: 969, image: "/images/athlete-1.jpg" },
      { rank: 3, firstName: "WEI", lastName: "CHEN", noc: "CHN", flagType: "chn", points: 952, image: "/images/athlete-5.jpg" },
      { rank: 4, firstName: "BAGAS", lastName: "SETIAWAN", noc: "IDN", flagType: "idn", points: 939 },
      { rank: 5, firstName: "TAEHYUN", lastName: "LEE", noc: "KOR", flagType: "kor", points: 925 },
      { rank: 6, firstName: "DAIKI", lastName: "KOBAYASHI", noc: "JPN", flagType: "jpn", points: 912 },
      { rank: 7, firstName: "OLIVER", lastName: "REID", noc: "AUS", flagType: "aus", points: 898 },
      { rank: 8, firstName: "JULIEN", lastName: "MERCIER", noc: "FRA", flagType: "fra", points: 885 },
    ],
  },
  // speed -> Pour Over
  speed: {
    women: [
      { rank: 1, firstName: "CLAIRE", lastName: "TANAKA", noc: "AUS", flagType: "aus", points: 974, image: "/images/athlete-6.jpg" },
      { rank: 2, firstName: "NADIA", lastName: "PRAMESWARI", noc: "IDN", flagType: "idn", points: 960, image: "/images/athlete-2.jpg" },
      { rank: 3, firstName: "RIN", lastName: "SHIMIZU", noc: "JPN", flagType: "jpn", points: 946, image: "/images/athlete-4.jpg" },
      { rank: 4, firstName: "EUNJI", lastName: "CHOI", noc: "KOR", flagType: "kor", points: 932 },
      { rank: 5, firstName: "EMMA", lastName: "MILLER", noc: "USA", flagType: "usa", points: 919 },
      { rank: 6, firstName: "AYU", lastName: "LESTARI", noc: "IDN", flagType: "idn", points: 906 },
      { rank: 7, firstName: "CHLOE", lastName: "BENNETT", noc: "GBR", flagType: "gbr", points: 892 },
      { rank: 8, firstName: "GIULIA", lastName: "FERRARI", noc: "ITA", flagType: "ita", points: 880 },
    ],
    men: [
      { rank: 1, firstName: "RAKA", lastName: "WIJAYA", noc: "IDN", flagType: "idn", points: 985, image: "/images/athlete-5.jpg" },
      { rank: 2, firstName: "HARUTO", lastName: "TAKAHASHI", noc: "JPN", flagType: "jpn", points: 970, image: "/images/athlete-1.jpg" },
      { rank: 3, firstName: "REN", lastName: "MORIMOTO", noc: "JPN", flagType: "jpn", points: 954, image: "/images/athlete-3.jpg" },
      { rank: 4, firstName: "NOAH", lastName: "WALKER", noc: "USA", flagType: "usa", points: 937 },
      { rank: 5, firstName: "FAJAR", lastName: "NUGROHO", noc: "IDN", flagType: "idn", points: 923 },
      { rank: 6, firstName: "MINHO", lastName: "JUNG", noc: "KOR", flagType: "kor", points: 911 },
      { rank: 7, firstName: "ETHAN", lastName: "SCOTT", noc: "AUS", flagType: "aus", points: 897 },
      { rank: 8, firstName: "MARCO", lastName: "BIANCHI", noc: "ITA", flagType: "ita", points: 884 },
    ],
  },
};

export interface TeamRankingEntry {
  rank: number;
  nation: string;
  noc: string;
  flagType: RankingEntry["flagType"];
  boulderPts: number;
  leadPts: number;
  speedPts: number;
  total: number;
}

export const TEAM_RANKINGS: TeamRankingEntry[] = [
  { rank: 1, nation: "KOOHII KIYOSUMI FLAGSHIP", noc: "JPN", flagType: "jpn", boulderPts: 98, leadPts: 99, speedPts: 97, total: 294 },
  { rank: 2, nation: "KOOHII SENOPATI LAB", noc: "IDN", flagType: "idn", boulderPts: 97, leadPts: 95, speedPts: 98, total: 290 },
  { rank: 3, nation: "UJI CEREMONIAL TEA BAR", noc: "JPN", flagType: "jpn", boulderPts: 92, leadPts: 99, speedPts: 95, total: 286 },
  { rank: 4, nation: "SEONGSU BREW HOUSE", noc: "KOR", flagType: "kor", boulderPts: 95, leadPts: 96, speedPts: 93, total: 284 },
  { rank: 5, nation: "BANDUNG ROAST COLLECTIVE", noc: "IDN", flagType: "idn", boulderPts: 94, leadPts: 92, speedPts: 97, total: 283 },
  { rank: 6, nation: "FITZROY FILTER ROOM", noc: "AUS", flagType: "aus", boulderPts: 94, leadPts: 91, speedPts: 96, total: 281 },
];

export interface ArchiveVideoItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  date: string;
  duration: string;
  category: string;
  image: string;
  youtubeId?: string;
}

export const VIDEOS_ARCHIVE: ArchiveVideoItem[] = [
  {
    id: "va-1",
    slug: "small-batch-roasting-full-moon-aurora-bkr-155",
    title: "SMALL-BATCH ROASTING: Proses sangrai Full Moon & Aurora di Jl. BKR 155 Bandung",
    summary:
      "Intip langsung proses sangrai rutin di mesin drum roaster Javanica — mulai dari green beans Jawa Barat pilihan sampai cooling tray beraroma cokelat dan karamel.",
    date: "09 NOVEMBER 2026",
    duration: "04:18",
    category: "ROASTERY",
    image: "/images/news-3.jpg",
  },
  {
    id: "va-2",
    slug: "in-store-bar-ceremonial-matcha-lemon-japanese-coffee",
    title: "IN-STORE BAR: Meracik Ceremonial Matcha & Lemon Japanese Coffee di BKR 155",
    summary:
      "Dua menu bar favorit pengunjung Bandung: matcha seremonial di-whisk manual dan Japanese iced filter Black Citrus dengan perasan lemon segar.",
    date: "04 NOVEMBER 2026",
    duration: "02:45",
    category: "BAR MENU",
    image: "/images/video-2.jpg",
  },
  {
    id: "va-3",
    slug: "manual-brew-v60-red-blossom-cikajang-manglayang",
    title: "MANUAL BREW V60: Mengulik manis floral Red Blossom (Cikajang & Manglayang)",
    summary:
      "Panduan rasio 1:15 dan suhu air 91°C buat ngeluarin karakter red berry & floral juicy dari single origin natural Jawa Barat.",
    date: "28 OCTOBER 2026",
    duration: "05:12",
    category: "BREW GUIDE",
    image: "/images/video-3.jpg",
  },
  {
    id: "va-4",
    slug: "grinding-depan-pintu-5-level-gilingan-javanica",
    title: "GRINDING DI DEPAN PINTU: Kenapa 5 level gilingan menentukan rasa seduhanmu",
    summary:
      "Dari Whole Bean, Fine untuk Espresso, hingga Coarse untuk French Press & Cold Brew — digiling fresh tepat sebelum masuk kemasan valve.",
    date: "21 OCTOBER 2026",
    duration: "03:36",
    category: "ROASTERY",
    image: "/images/video-4.jpg",
  },
  {
    id: "va-5",
    slug: "espresso-calibration-18g-full-moon-west-java-arabica",
    title: "ESPRESSO CALIBRATION: Dialing in 18g Full Moon 100% West Java Arabica",
    summary:
      "Resep ekstraksi 1:2 selama 28 detik untuk menghasilkan crema keemasan, body seimbang, dan aftertaste dark chocolate tanpa pahit berlebih.",
    date: "14 OCTOBER 2026",
    duration: "04:50",
    category: "ESPRESSO",
    image: "/images/news-1.jpg",
  },
  {
    id: "va-6",
    slug: "cupping-table-blind-tasting-papandayan-gunung-manik",
    title: "CUPPING TABLE: Blind tasting panen baru Papandayan & Gunung Manik",
    summary:
      "Tim roaster Javanica menguji konsistensi skor cupping setiap lot baru dari petani Jawa Barat sebelum dirilis ke katalog.",
    date: "08 OCTOBER 2026",
    duration: "06:20",
    category: "ORIGIN",
    image: "/images/calendar-bg.jpg",
  },
  {
    id: "va-7",
    slug: "milky-way-aurora-base-espresso-es-kopi-susu",
    title: "MILKY WAY & AURORA: Rahasia base espresso mantap buat Es Kopi Susu kedai",
    summary:
      "Perbandingan karakter Arabica-Robusta Aurora dan Dark Roast Milky Way buat kedai kopi & barista rumahan.",
    date: "01 OCTOBER 2026",
    duration: "05:05",
    category: "B2B SUPPLY",
    image: "/images/video-1.jpg",
  },
  {
    id: "va-8",
    slug: "morning-at-jl-bkr-155-aroma-sangrai-pagi",
    title: "MORNING AT JL. BKR 155: Aroma sangrai pagi sebelum pintu roastery dibuka",
    summary:
      "Rutinitas persiapan roaster, kalibrasi grinder depan pintu, dan penyeduhan batch pertama setiap Senin sampai Sabtu pukul 09.00 WIB.",
    date: "24 SEPTEMBER 2026",
    duration: "03:52",
    category: "ROASTERY",
    image: "/images/hero.jpg",
  },
  {
    id: "va-9",
    slug: "west-java-origin-trip-palintang-garut",
    title: "WEST JAVA ORIGIN TRIP: Kunjungan kebun kopi dataran tinggi Palintang & Garut",
    summary:
      "Melihat langsung petik merah ceri kopi dan proses penjemuran natural bersama mitra petani lokal Jawa Barat.",
    date: "15 SEPTEMBER 2026",
    duration: "05:44",
    category: "ORIGIN",
    image: "/images/news-2.jpg",
  },
  {
    id: "va-10",
    slug: "vineyard-wine-series-extended-fermentation-story",
    title: "VINEYARD WINE SERIES: Proses fermentasi natural extended dataran tinggi Jawa Barat",
    summary:
      "Mengenal proses fermentasi khusus berhari-hari yang menghasilkan aroma red wine dan buah tropis pekat di setiap cangkir filter.",
    date: "08 SEPTEMBER 2026",
    duration: "04:30",
    category: "ORIGIN",
    image: "/images/video-3.jpg",
  },
  {
    id: "va-11",
    slug: "black-citrus-full-wash-japanese-iced-recipe",
    title: "BLACK CITRUS FULL WASH: Resep Japanese Iced Coffee super segar ala Bar BKR 155",
    summary:
      "Cara mudah menyeduh single origin Black Citrus di atas es batu jernih untuk menonjolkan kesegaran jeruk dan aftertaste teh hitam.",
    date: "01 SEPTEMBER 2026",
    duration: "03:18",
    category: "BREW GUIDE",
    image: "/images/video-2.jpg",
  },
  {
    id: "va-12",
    slug: "eclipse-robusta-specialty-garut-roast-profile",
    title: "ECLIPSE ROBUSTA SPECIALTY: Mengubah stigma Robusta lewat panen Garut 1.250 mdpl",
    summary:
      "Eksplorasi Robusta specialty petik merah asal Garut dengan crema tebal dan sentuhan dark chocolate bersih tanpa rasa getir.",
    date: "22 AUGUST 2026",
    duration: "04:12",
    category: "ROASTERY",
    image: "/images/news-1.jpg",
  },
];

export function getVideoBySlug(slug: string): ArchiveVideoItem | undefined {
  return VIDEOS_ARCHIVE.find((v) => v.slug === slug);
}

export interface AlbumPhotoItem {
  src: string;
  caption: string;
}

export interface ArchivePhotoAlbum {
  id: string;
  slug: string;
  title: string;
  date: string;
  photoCount: string;
  image: string;
  location: string;
  photos: AlbumPhotoItem[];
}

const JAVANICA_GALLERY_POOL: AlbumPhotoItem[] = [
  {
    src: "/images/news-3.jpg",
    caption: "Bandung — Proses sangrai small-batch drum roaster Javanica Coffee & Roastery, Jl. BKR No. 155.",
  },
  {
    src: "/images/hero-matcha-latte.jpg",
    caption: "Bandung — Racikan ceremonial matcha latte art di slow bar Javanica Jl. BKR 155.",
  },
  {
    src: "/images/video-1.jpg",
    caption: "Bandung — Ekstraksi espresso House Blend Full Moon dengan crema keemasan pekat.",
  },
  {
    src: "/images/video-2.jpg",
    caption: "Bandung — Menu bar Ceremonial Matcha whisk manual menggunakan chasen bambu.",
  },
  {
    src: "/images/video-3.jpg",
    caption: "Bandung — Penyeduhan manual brew V60 single origin Jawa Barat Red Blossom & Black Citrus.",
  },
  {
    src: "/images/video-4.jpg",
    caption: "Bandung — Gilingan biji kopi segar sesuai alat seduh di area grinder depan pintu BKR 155.",
  },
  {
    src: "/images/news-1.jpg",
    caption: "Bandung — Kalibrasi resep espresso harian untuk menjaga konsistensi rasa manis & body.",
  },
  {
    src: "/images/news-2.jpg",
    caption: "Bandung — Persiapan daun teh pilihan & bahan bar non-kopi di meja slow bar.",
  },
  {
    src: "/images/calendar-bg.jpg",
    caption: "Bandung — Meja cupping & kurasi lot panen terbaru petani pegunungan Jawa Barat.",
  },
  {
    src: "/images/hero.jpg",
    caption: "Bandung — Suasana pagi penyeduhan batch pertama di Javanica Coffee & Roastery.",
  },
  {
    src: "/images/products/full-moon.jpg",
    caption: "Bandung — Kemasan one-way valve Javanica Full Moon 100% West Java Arabica.",
  },
  {
    src: "/images/products/red-blossom.jpg",
    caption: "Bandung — Single Origin Red Blossom Natural asal Cikajang & Gunung Manglayang.",
  },
  {
    src: "/images/products/aurora.jpg",
    caption: "Bandung — House Blend Aurora perpaduan Arabica & Robusta Garut untuk es kopi susu.",
  },
  {
    src: "/images/products/black-citrus.jpg",
    caption: "Bandung — Single Origin Black Citrus Full Wash dengan aroma teh hitam & jeruk segar.",
  },
];

function buildAlbumPhotos(coverSrc: string, startOffset: number): AlbumPhotoItem[] {
  const ordered: AlbumPhotoItem[] = [];
  const coverMatch = JAVANICA_GALLERY_POOL.find((p) => p.src === coverSrc);
  if (coverMatch) ordered.push(coverMatch);
  for (let i = 0; i < JAVANICA_GALLERY_POOL.length && ordered.length < 11; i++) {
    const candidate =
      JAVANICA_GALLERY_POOL[(startOffset + i) % JAVANICA_GALLERY_POOL.length];
    if (!ordered.some((item) => item.src === candidate.src)) {
      ordered.push(candidate);
    }
  }
  return ordered;
}

export const PHOTO_ALBUMS_ARCHIVE: ArchivePhotoAlbum[] = [
  {
    id: "pa-1",
    slug: "small-batch-drum-roasting-bkr-155",
    title: "Small-Batch Drum Roasting | Jl. BKR 155 Bandung",
    date: "22 SEPTEMBER 2026",
    photoCount: "11 photos",
    image: "/images/news-3.jpg",
    location: "Jl. BKR 155, Bandung",
    photos: buildAlbumPhotos("/images/news-3.jpg", 0),
  },
  {
    id: "pa-2",
    slug: "in-store-slow-bar-lemon-japanese-ceremonial-matcha",
    title: "In-Store Slow Bar | Lemon Japanese & Ceremonial Matcha",
    date: "21 SEPTEMBER 2026",
    photoCount: "11 photos",
    image: "/images/video-2.jpg",
    location: "Bandung, West Java",
    photos: buildAlbumPhotos("/images/video-2.jpg", 1),
  },
  {
    id: "pa-3",
    slug: "full-moon-supermoon-espresso-calibration",
    title: "Full Moon & Supermoon Espresso Calibration",
    date: "14 SEPTEMBER 2026",
    photoCount: "11 photos",
    image: "/images/news-1.jpg",
    location: "Javanica Roastery",
    photos: buildAlbumPhotos("/images/news-1.jpg", 2),
  },
  {
    id: "pa-4",
    slug: "front-door-grinding-valve-packaging-routine",
    title: "Front-Door Grinding & Valve Packaging Routine",
    date: "14 SEPTEMBER 2026",
    photoCount: "11 photos",
    image: "/images/video-4.jpg",
    location: "Cigereleng, Bandung",
    photos: buildAlbumPhotos("/images/video-4.jpg", 4),
  },
  {
    id: "pa-5",
    slug: "manual-brew-sessions-red-blossom-black-citrus",
    title: "Manual Brew Sessions | Red Blossom & Black Citrus",
    date: "08 SEPTEMBER 2026",
    photoCount: "11 photos",
    image: "/images/video-3.jpg",
    location: "Javanica Bar BKR 155",
    photos: buildAlbumPhotos("/images/video-3.jpg", 5),
  },
  {
    id: "pa-6",
    slug: "west-java-single-origin-cupping-table",
    title: "West Java Single Origin Cupping Table",
    date: "02 SEPTEMBER 2026",
    photoCount: "11 photos",
    image: "/images/calendar-bg.jpg",
    location: "Bandung, West Java",
    photos: buildAlbumPhotos("/images/calendar-bg.jpg", 6),
  },
  {
    id: "pa-7",
    slug: "gunung-manglayang-papandayan-harvest-lot",
    title: "Gunung Manglayang & Papandayan Harvest Lot",
    date: "25 AUGUST 2026",
    photoCount: "11 photos",
    image: "/images/hero.jpg",
    location: "West Java Highlands",
    photos: buildAlbumPhotos("/images/hero.jpg", 7),
  },
  {
    id: "pa-8",
    slug: "morning-service-javanica-roastery-bar",
    title: "Morning Service at Javanica Roastery Bar",
    date: "19 AUGUST 2026",
    photoCount: "11 photos",
    image: "/images/video-1.jpg",
    location: "Jl. BKR 155, Bandung",
    photos: buildAlbumPhotos("/images/video-1.jpg", 8),
  },
  {
    id: "pa-9",
    slug: "ceremonial-matcha-tea-whisking-study",
    title: "Ceremonial Matcha & Tea Whisking Study",
    date: "12 AUGUST 2026",
    photoCount: "11 photos",
    image: "/images/news-2.jpg",
    location: "Bandung, West Java",
    photos: buildAlbumPhotos("/images/news-2.jpg", 9),
  },
  {
    id: "pa-10",
    slug: "cikajang-garut-natural-robusta-sorting",
    title: "Cikajang Garut Natural & Robusta Sorting",
    date: "27 JULY 2026",
    photoCount: "11 photos",
    image: "/images/hero-matcha-latte.jpg",
    location: "Cikajang, Garut",
    photos: buildAlbumPhotos("/images/hero-matcha-latte.jpg", 10),
  },
  {
    id: "pa-11",
    slug: "sumedang-daendels-lot-green-bean-qc",
    title: "Sumedang Daendels Lot | Green Bean QC",
    date: "14 JULY 2026",
    photoCount: "11 photos",
    image: "/images/video-3.jpg",
    location: "Sumedang, West Java",
    photos: buildAlbumPhotos("/images/video-3.jpg", 3),
  },
  {
    id: "pa-12",
    slug: "b2b-wholesale-roasting-cafe-partner-cupping",
    title: "B2B Wholesale Roasting & Cafe Partner Cupping",
    date: "03 JULY 2026",
    photoCount: "11 photos",
    image: "/images/news-3.jpg",
    location: "Jl. BKR 155, Bandung",
    photos: buildAlbumPhotos("/images/news-3.jpg", 5),
  },
];

export function getPhotoAlbumBySlug(slug: string): ArchivePhotoAlbum | undefined {
  return PHOTO_ALBUMS_ARCHIVE.find((a) => a.slug === slug);
}

export interface ArchiveNewsItem {
  id: string;
  category: "ROASTERY" | "ORIGIN" | "BREW GUIDE" | "CONVERSATIONS";
  title: string;
  excerpt: string;
  body: string[];
  date: string;
  image: string;
  accent: "boulder" | "lead" | "speed" | "purple";
}

export const NEWS_ARCHIVE: ArchiveNewsItem[] = [
  {
    id: "na-1",
    category: "ROASTERY",
    title: "Mengenal 5 Level Gilingan Javanica: Dari Espresso Fine sampai Cold Brew Coarse",
    excerpt:
      "Kenapa ukuran gilingan yang presisi dari grinder depan pintu Jl. BKR 155 bikin rasa Full Moon dan Red Blossom makin maksimal di rumah.",
    body: [
      "Salah satu pertanyaan paling sering saat pelanggan mampir ke Jl. BKR No. 155 adalah: enaknya beli Whole Bean atau langsung digiling di tempat? Jawabannya bergantung pada alat seduh yang kamu pakai di rumah.",
      "Untuk menjaga kesegaran aroma, Javanica menggiling biji kopi tepat saat pesanan masuk menggunakan 5 kalibrasi presisi: Whole Bean, Fine (Espresso & Moka Pot), Medium Fine (V60 & AeroPress), Medium Coarse (Chemex & Vietnam Drip), serta Coarse (French Press & Cold Brew).",
      "Setiap kemasan dilengkapi one-way degassing valve agar gas CO2 hasil sangrai bisa keluar tanpa membiarkan oksigen merusak rasa manis alami kopi.",
    ],
    date: "23 NOVEMBER 2026",
    image: "/images/calendar-bg.jpg",
    accent: "lead",
  },
  {
    id: "na-2",
    category: "ROASTERY",
    title: "Memilih House Blend yang Pas: Full Moon, Supermoon, Aurora, atau Milky Way?",
    excerpt:
      "Panduan ringkas membedakan karakter 100% West Java Arabica vs blend Arabica-Robusta untuk kebutuhan rumahan maupun kedai kopi.",
    body: [
      "Kalau kamu suka latte, cappuccino, atau americano yang bersih dan manis dark chocolate, Full Moon dan Supermoon (100% Arabica Jawa Barat) jadi pilihan paling aman.",
      "Sementara buat pecinta es kopi susu gula aren yang butuh tendangan rasa kopi tebal menembus susu creamy, Aurora (50:50 Arabica-Robusta Garut) dan Milky Way (Dark Roast Robusta) dirancang khusus untuk performa konsisten setiap hari.",
    ],
    date: "20 NOVEMBER 2026",
    image: "/images/news-1.jpg",
    accent: "boulder",
  },
  {
    id: "na-3",
    category: "ORIGIN",
    title: "Di Balik Panen Kopi Jawa Barat: Manglayang, Papandayan, hingga Cikajang Garut",
    excerpt:
      "Menelusuri ketinggian 1.400–2.200 mdpl di tanah Priangan yang melahirkan karakter citrus segar dan aroma floral khas Javanica.",
    body: [
      "Tanah vulkanik subur dan kabut pagi dataran tinggi Jawa Barat memberi karakter unik yang sulit ditiru daerah lain: keasaman jeruk yang cerah, body lembut, dan manis karamel alami.",
      "Dari Gunung Manglayang hingga lereng Papandayan dan Cikajang Garut, kami bermitra langsung dengan prosesor lokal untuk menghadirkan lot Natural (Red Blossom), Fully Washed (Black Citrus), hingga Wine Process.",
    ],
    date: "14 NOVEMBER 2026",
    image: "/images/news-3.jpg",
    accent: "speed",
  },
  {
    id: "na-4",
    category: "BREW GUIDE",
    title: "Resep Lemon Japanese Coffee ala Bar BKR 155 yang Bisa Kamu Bikin di Rumah",
    excerpt:
      "Kombinasi single origin Black Citrus, es batu jernih, dan perasan lemon segar — menu bar favorit saat siang terik di Bandung.",
    body: [
      "Gunakan 18 gram biji Black Citrus gilingan Medium Fine, siapkan 120 gram es batu di dalam server, lalu seduh dengan 150 ml air bersuhu 91°C dalam 3 kali tuangan.",
      "Tambahkan 10–15 ml perasan lemon segar dan sedikit simple syrup sesuai selera. Karakter teh hitam dan jeruk alami dari Black Citrus akan langsung menyatu super menyegarkan.",
    ],
    date: "08 NOVEMBER 2026",
    image: "/images/video-3.jpg",
    accent: "lead",
  },
  {
    id: "na-5",
    category: "ROASTERY",
    title: "Program B2B & Jasa Roasting Bandung: Konsistensi Suplai untuk Kedai & Cafe",
    excerpt:
      "Mulai dari 5kg per bulan dengan profil sangrai terjaga, harga grosir kompetitif, dan sesi sample cupping gratis di Jl. BKR 155.",
    body: [
      "Konsistensi rasa adalah nyawa sebuah coffee shop. Tim roaster Javanica mencatat setiap kurva suhu dan waktu pengembangan (development time) agar batch bulan ini sama persis rasanya dengan bulan depan.",
      "Tersedia pula layanan custom blend eksklusif serta maklon roasting untuk brand kopi yang ingin mengembangkan lini produk sendiri.",
    ],
    date: "02 NOVEMBER 2026",
    image: "/images/hero.jpg",
    accent: "boulder",
  },
  {
    id: "na-6",
    category: "BREW GUIDE",
    title: "Menyeduh Ceremonial Matcha Tanpa Pahit: Suhu Air & Teknik Whisk yang Tepat",
    excerpt:
      "Tips sederhana mendapatkan microfoam hijau pekat dan rasa umami lembut seperti yang disajikan di slow bar Javanica.",
    body: [
      "Kunci utama ceremonial matcha adalah menghindari air mendidih. Gunakan air bersuhu 75–80°C dan ayak bubuk matcha terlebih dahulu agar tidak menggumpal.",
      "Kocok cepat membentuk gerakan huruf 'M' dengan chasen bambu selama 20 detik hingga muncul lapisan busa halus merata di permukaan.",
    ],
    date: "25 OCTOBER 2026",
    image: "/images/video-2.jpg",
    accent: "lead",
  },
  {
    id: "na-7",
    category: "CONVERSATIONS",
    title: "NGOBROL BARENG ROASTER: Kenapa Biji Baru Sangrai Perlu Resting 5–7 Hari?",
    excerpt:
      "Memahami proses degassing alami supaya ekstraksi espresso maupun V60 tidak over-bubbling dan rasa manisnya keluar penuh.",
    body: [
      "Banyak orang mengira kopi paling enak diseduh satu jam setelah keluar dari mesin roaster. Padahal pada 24–72 jam pertama, kandungan gas CO2 masih sangat tinggi sehingga menghalangi ekstraksi air yang merata.",
      "Setelah resting 5–7 hari di kemasan one-way valve, karakter cokelat, karamel, dan buah pada biji Javanica akan terbuka jauh lebih bulat dan bersih.",
    ],
    date: "15 OCTOBER 2026",
    image: "/images/video-1.jpg",
    accent: "boulder",
  },
  {
    id: "na-8",
    category: "CONVERSATIONS",
    title: "NGOBROL BARENG BARISTA BKR 155: Menu Apa yang Paling Sering Dipesan Sambil Nunggu Gilingan?",
    excerpt:
      "Cerita ringan dari balik meja bar tentang kebiasaan pelanggan Bandung yang mampir belanja biji kopi sekalian ngopi santai.",
    body: [
      "Sambil menunggu pesanan 500g atau 1kg digiling di mesin depan pintu, mayoritas pelanggan paling sering memesan Lemon Japanese Coffee untuk cuaca siang dan Double Espresso Full Moon di pagi hari.",
      "Tak jarang obrolan singkat di bar berakhir dengan sesi cicip filter single origin baru yang baru saja selesai cupping.",
    ],
    date: "04 OCTOBER 2026",
    image: "/images/news-2.jpg",
    accent: "speed",
  },
];

export interface DisciplineHubConfig {
  slug: string;
  title: string;
  heading: string;
  tone: "boulder" | "lead" | "speed" | "purple";
  rankingDiscipline: "boulder" | "lead" | "speed";
  leadParagraph: string;
  rules: string[];
}

export const DISCIPLINE_HUBS: Record<string, DisciplineHubConfig> = {
  boulder: {
    slug: "espresso",
    title: "ESPRESSO",
    heading: "Espresso",
    tone: "boulder",
    rankingDiscipline: "boulder",
    leadParagraph:
      "Bold, syrupy, and electric—Koohii's signature espresso programme celebrates high-sweetness seasonal blends and luminous single-origin shots pulled with precision pressure profiling.",
    rules: [
      "Standard recipe: 19g finely ground specialty beans yielding 38g–42g rich espresso in 27–31 seconds at 93°C.",
      "Every morning starts with refractometer calibration to hit 20.5%–21.5% balanced extraction.",
      "Served solo in warm #bd4800 Mashiko stoneware cups or paired with silky microfoamed milk and botanical oat cream.",
      "Weekly rotating single-origin guest espressos from Ethiopia, Gayo Aceh, Colombia, and Kenya.",
    ],
  },
  lead: {
    slug: "tea-matcha",
    title: "TEA & MATCHA",
    heading: "Tea & Matcha",
    tone: "lead",
    rankingDiscipline: "lead",
    leadParagraph:
      "Rooted in Japanese tea leaf craft, our Tea & Matcha bar brings stone-milled Uji ceremonial matcha, bright Shizuoka sencha, and deeply comforting roasted hojicha into modern daily ritual.",
    rules: [
      "Ceremonial Matcha: 2g sifted first-harvest Uji tencha whisked briskly with 60ml of 78°C soft water using an 80-prong bamboo chasen.",
      "Sencha & Kabusecha: Steeped in clay kyusu teapots at 70°C for 60 seconds to highlight lush umami and zero astringency.",
      "Hojicha: Slowly roasted green tea stems brewed at 90°C for caramelised, low-caffeine evening warmth.",
      "100% single-cultivar Japanese tea leaves stored cold and light-protected for peak emerald aroma.",
    ],
  },
  speed: {
    slug: "pour-over",
    title: "POUR OVER",
    heading: "Pour Over",
    tone: "speed",
    rankingDiscipline: "speed",
    leadParagraph:
      "Clarity, aroma, and unhurried Japanese kissaten precision—our hand-drip bar highlights washed, honey, and anaerobic micro-lots brewed to order through V60 and Kalita Wave drippers.",
    rules: [
      "Brew ratio: 15g freshly ground light-roast beans to 250ml remineralised soft water (1:16.6).",
      "30-second bloom followed by controlled circular pours using matte gooseneck kettles at 92°C–94°C.",
      "Total drawdown target of 2:30–2:55 for sparkling acidity, tea-like body, and clean sweet finish.",
      "Served in ribbed glass servers so you can enjoy the evolving aroma as the cup cools.",
    ],
  },
  "para-climbing": {
    slug: "cold-brew",
    title: "COLD BREW",
    heading: "Cold Brew & Mizudashi",
    tone: "purple",
    rankingDiscipline: "lead",
    leadParagraph:
      "Slow-extracted over hours rather than seconds—our cold craft programme pairs Kyoto glass-tower ice-drip coffee with crisp cold-steeped Mizudashi green tea and persimmon citrus tonics.",
    rules: [
      "Kyoto Slow Drip: Ice-cold water drips one drop per second through medium-fine grounds for 10 hours, creating liqueur-like aromatic clarity.",
      "Mizudashi Sencha: Whole Japanese tea leaves steeped in chilled spring water for 8 hours for velvety sweetness without bitterness.",
      "Signature Koohii Persimmon Tonic: Double espresso layered over yuzu-persimmon botanical tonic and crystal block ice.",
      "Zero artificial syrups—every cold signature is balanced purely with fresh citrus peels, raw cane, and botanical infusions.",
    ],
  },
};

export interface EditorialPageConfig {
  bannerTitle: string;
  subtitle: string;
  accent: "silver" | "purple" | "lead" | "boulder" | "speed";
  intro: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  sidebarTitle: string;
  sidebarBody: string;
  sidebarCta: { label: string; href: string };
}

export const EDITORIAL_PAGES: Record<string, EditorialPageConfig> = {
  "multi-sport": {
    bannerTitle: "COFFEE & TEA ORIGINS",
    subtitle: "UJI, SHIZUOKA, GAYO ACEH, KINTAMANI & YIRGACHEFFE",
    accent: "lead",
    intro:
      "Every cup at Koohii begins with traceable soil, altitude, and harvest craft—connecting Japan's historic tea-growing prefectures with Indonesia's volcanic coffee highlands and East Africa's floral washed lots.",
    sections: [
      {
        heading: "JAPANESE TEA TERROIRS",
        paragraphs: [
          "From misty river valleys in Uji, Kyoto to the sunlit foothills of Mount Fuji in Shizuoka, our partner tea gardens harvest single-cultivar Okumidori, Samidori, and Yabukita leaves.",
        ],
      },
      {
        heading: "SPECIALTY COFFEE HIGHLANDS",
        paragraphs: [
          "We source direct-trade Arabica micro-lots grown between 1,400 and 2,100 metres above sea level for vibrant fruit clarity and honeyed sweetness.",
        ],
        bullets: [
          "Aceh Gayo & Kintamani Bali — tangerine, palm sugar, cacao nibs",
          "Ethiopia Yirgacheffe & Guji — jasmine blossom, white peach, bergamot",
          "Colombia Huila & Costa Rica Tarrazu — caramel, red currant, silky body",
        ],
      },
    ],
    sidebarTitle: "TASTE THE HARVEST",
    sidebarBody: "Join our next seasonal cupping and tea-leaf tasting session in Tokyo or Jakarta.",
    sidebarCta: { label: "VIEW EVENTS", href: "/calendar/index" },
  },
  "sport-equipment": {
    bannerTitle: "BREW GEAR & CERAMICS",
    subtitle: "DRIPPERS, CHASEN WHISKS, KETTLES & #bd4800 STONEWARE",
    accent: "boulder",
    intro:
      "Great ingredients deserve thoughtful tools. Koohii curates precision Japanese pour-over glassware, hand-carved bamboo tea whisks, and bespoke Mashiko ceramics built for daily home ritual.",
    sections: [
      {
        heading: "ESSENTIAL HOME BAR KIT",
        paragraphs: [
          "Every piece of equipment on our bar is tested daily through hundreds of extractions and available with matching home brew recipes.",
        ],
        bullets: [
          "Hario V60 & Kalita Wave 185 Ceramic Drippers",
          "80-Prong Takayama Bamboo Chasen & Stoneware Matcha Chawan",
          "Koohii Signature #bd4800 Persimmon Tasting Cups (180ml & 240ml)",
        ],
      },
    ],
    sidebarTitle: "LEARN TO BREW",
    sidebarBody: "Watch step-by-step espresso, matcha, and pour-over films from our head baristas.",
    sidebarCta: { label: "WATCH VIDEOS", href: "/videos/index" },
  },
  development: {
    bannerTitle: "FARM TO CUP",
    subtitle: "DIRECT TRADE, REGENERATIVE FARMING & PRODUCER PARTNERSHIPS",
    accent: "lead",
    intro:
      "Sustainability at Koohii means transparent farm-gate pricing, organic shade-grown tea cultivation, and long-term harvests shared directly with smallholder families across Japan and Indonesia.",
    sections: [
      {
        heading: "DIRECT-TRADE COMMITMENTS",
        paragraphs: [
          "We visit our partner estates every harvest season to cup fresh lots together, share sensory feedback, and invest in drying beds and organic composting.",
        ],
        bullets: [
          "100% traceable coffee micro-lots and single-estate Japanese tea leaves",
          "Compostable coffee bags and recyclable light-blocking matcha tins",
          "Annual Producer Exchange Workshops linking farmers with city baristas",
        ],
      },
    ],
    sidebarTitle: "HARVEST JOURNAL",
    sidebarBody: "Read field notes and producer stories straight from Uji, Shizuoka, and Gayo.",
    sidebarCta: { label: "READ JOURNAL", href: "/news/index" },
  },
  integrity: {
    bannerTitle: "QUALITY & SENSORY STANDARDS",
    subtitle: "86+ CUPPING SCORES, WATER CHEMISTRY & FRESHNESS",
    accent: "silver",
    intro:
      "Every coffee lot and tea harvest served at Koohii passes blind sensory evaluation by our Q-Graders and certified Japanese Tea Advisors before reaching the bar.",
    sections: [
      {
        heading: "OUR QUALITY PILLARS",
        paragraphs: [
          "From custom remineralised brewing water (65 ppm TDS) to weekly nitrogen-flushed matcha milling, consistency is engineered into every cup.",
        ],
        bullets: [
          "Specialty Arabica strictly scoring 86+ points on SCA cupping protocols",
          "First-harvest stone-milled ceremonial matcha tested for vibrant colour & umami",
          "Zero stale beans: roasted in small batches and rested 7–10 days before service",
        ],
      },
    ],
    sidebarTitle: "MEET OUR MASTERS",
    sidebarBody: "Explore the baristas, roasters, and tea sommeliers leading Koohii's sensory rankings.",
    sidebarCta: { label: "VIEW RANKINGS", href: "/rankings/world" },
  },
  "anti-doping": {
    bannerTitle: "ROASTING PHILOSOPHY",
    subtitle: "OMNI-ROAST CLARITY, SWEETNESS & CLEAN FINISH",
    accent: "speed",
    intro:
      "At Koohii Roastery, we roast light-to-medium with gentle airflow and precise heat momentum—preserving floral aromatics, ripe fruit acidity, and a natural caramel finish.",
    sections: [
      {
        heading: "SMALL-BATCH ROAST PROFILING",
        paragraphs: [
          "Every green lot is sample-roasted, moisture-measured, and cupped across three development curves before locking in its production profile.",
        ],
        bullets: [
          "15kg cast-iron drum roaster with live bean-temperature telemetry",
          "Color-tracked Agtron readings for repeatable week-to-week sweetness",
          "Dedicated low-heat tea roaster for seasonal roasted Hojicha stems",
        ],
      },
    ],
    sidebarTitle: "VISIT THE ROASTERY",
    sidebarBody: "Discover our flagship Kiyosumi-Shirakawa roastery & tasting bar experience.",
    sidebarCta: { label: "ROASTERY", href: "/olympics/2028-los-angeles" },
  },
};

export const HISTORY_TIMELINE = [
  { year: "2026", text: "Koohii launches the Autumn Reserve series pairing first-harvest Uji Matcha with Aceh Gayo Honey Arabica across Tokyo and Jakarta." },
  { year: "2025", text: "Signature #bd4800 Mashiko ceramic line debuts alongside our new Kiyosumi-Shirakawa experimental slow bar." },
  { year: "2024", text: "Opened Koohii Senopati Lab in Jakarta and hosted our first Asia Coffee & Tea Craft Summit." },
  { year: "2022", text: "Established direct-trade partnerships with organic tea estates in Uji, Kyoto and Shizuoka." },
  { year: "2020", text: "Launched our first 15kg small-batch roastery dedicated to clean Japanese kissaten-inspired light roasts." },
  { year: "2018", text: "Koohii (コーヒー) began as a six-seat hand-drip coffee and matcha pop-up counter celebrating calm daily craft." },
];
