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
  title: string;
  summary: string;
  date: string;
  duration: string;
  category: string;
  image: string;
}

export const VIDEOS_ARCHIVE: ArchiveVideoItem[] = [
  {
    id: "va-1",
    title: "PERFECT EXTRACTION: Dialing in a 19g Ethiopian Yirgacheffe espresso shot",
    summary:
      "Step behind the matte-black espresso bar as our head roaster tunes grind size, pre-infusion pressure, and yield for syrupy citrus sweetness.",
    date: "09 NOVEMBER 2026",
    duration: "04:18",
    category: "ESPRESSO",
    image: "/images/video-1.jpg",
  },
  {
    id: "va-2",
    title: "CEREMONIAL WHISK: Crafting silky iced Uji matcha with botanical oat cream",
    summary: "Watch the double-whisk technique for luminous jade microfoam over hand-carved ice.",
    date: "04 NOVEMBER 2026",
    duration: "02:45",
    category: "TEA & MATCHA",
    image: "/images/video-2.jpg",
  },
  {
    id: "va-3",
    title: "KYOTO HAND DRIP: Mastering the 4:6 pour-over method for crisp floral clarity",
    summary: "Control sweetness and acidity effortlessly with five measured gooseneck pours.",
    date: "28 OCTOBER 2026",
    duration: "05:12",
    category: "POUR OVER",
    image: "/images/video-3.jpg",
  },
  {
    id: "va-4",
    title: "ROASTED HOJICHA RITUAL: Slow-steeped autumn tea leaves in cast iron kyusu",
    summary: "Warm roasted green tea stems steeped to amber perfection on a quiet Kyoto afternoon.",
    date: "21 OCTOBER 2026",
    duration: "03:36",
    category: "TEA HOUSE",
    image: "/images/video-4.jpg",
  },
  {
    id: "va-5",
    title: "FIRST CRACK TO COOLING TRAY: Small-batch roast profiling at Koohii Lab",
    summary: "Inside our 15kg drum roaster developing caramelised sweetness without smoky bitterness.",
    date: "14 OCTOBER 2026",
    duration: "06:04",
    category: "ROASTERY",
    image: "/images/news-3.jpg",
  },
  {
    id: "va-6",
    title: "COFFEE & TEA PAIRING: Balancing bright citrus roasts with grassy sencha",
    summary: "Our sensory panel explores how specialty coffee and Japanese green tea elevate each other.",
    date: "08 OCTOBER 2026",
    duration: "07:20",
    category: "FEATURE",
    image: "/images/calendar-bg.jpg",
  },
  {
    id: "va-7",
    title: "MASHIKO CERAMICS: Shaping our signature #ff6002 stoneware tasting cups",
    summary: "A visit to master potters crafting thick-walled cups engineered for aroma retention.",
    date: "01 OCTOBER 2026",
    duration: "08:15",
    category: "CRAFT",
    image: "/images/news-1.jpg",
  },
  {
    id: "va-8",
    title: "MORNING SERVICE AT KIYOSUMI: Opening ritual at our Tokyo flagship bar",
    summary: "Grinders hum, matcha bowls warm, and the first pour-overs bloom at 7:00 AM.",
    date: "24 SEPTEMBER 2026",
    duration: "04:52",
    category: "ROASTERY",
    image: "/images/hero.jpg",
  },
  {
    id: "va-9",
    title: "SHADE-GROWN SECRETS: Inside Uji's family-run Tencha tea gardens",
    summary: "How 21 days of bamboo shading unlocks deep umami and vibrant tea-leaf chlorophyll.",
    date: "15 SEPTEMBER 2026",
    duration: "05:44",
    category: "ORIGINS",
    image: "/images/news-2.jpg",
  },
];

export interface ArchivePhotoAlbum {
  id: string;
  title: string;
  date: string;
  photoCount: string;
  image: string;
  location: string;
}

export const PHOTO_ALBUMS_ARCHIVE: ArchivePhotoAlbum[] = [
  { id: "pa-1", title: "Koohii Tokyo Flagship Opening | Morning Service", date: "09 NOVEMBER 2026", photoCount: "40 photos", image: "/images/video-1.jpg", location: "Kiyosumi, Tokyo" },
  { id: "pa-2", title: "Uji First-Harvest Tea Fields | Spring 2026", date: "04 NOVEMBER 2026", photoCount: "40 photos", image: "/images/video-2.jpg", location: "Uji, Kyoto" },
  { id: "pa-3", title: "Kyoto Hand-Drip Sessions | Pour Over Bar", date: "28 OCTOBER 2026", photoCount: "48 photos", image: "/images/video-3.jpg", location: "Kyoto, Japan" },
  { id: "pa-4", title: "Hojicha & Kyusu Evening Tasting | Autumn Menu", date: "22 SEPTEMBER 2026", photoCount: "56 photos", image: "/images/video-4.jpg", location: "Nakameguro, Tokyo" },
  { id: "pa-5", title: "Small-Batch Drum Roasting | Koohii Lab", date: "26 NOVEMBER 2026", photoCount: "32 photos", image: "/images/news-3.jpg", location: "Bandung, Indonesia" },
  { id: "pa-6", title: "Bottomless Espresso & Persimmon Stoneware", date: "07 DECEMBER 2026", photoCount: "44 photos", image: "/images/news-1.jpg", location: "Senopati, Jakarta" },
  { id: "pa-7", title: "Autumn Koohii Reserve | Coffee & Matcha Counter", date: "16 DECEMBER 2026", photoCount: "38 photos", image: "/images/hero.jpg", location: "Shibuya, Tokyo" },
  { id: "pa-8", title: "Ceremonial Chasen Whisking | Tea House Study", date: "19 AUGUST 2026", photoCount: "29 photos", image: "/images/news-2.jpg", location: "Uji, Kyoto" },
  { id: "pa-9", title: "Roasted Beans & Fresh Tea Leaves | Flat-Lay Archive", date: "12 AUGUST 2026", photoCount: "35 photos", image: "/images/calendar-bg.jpg", location: "Koohii Studio" },
  { id: "pa-10", title: "Seongsu Brew House Guest Residency | Seoul", date: "27 JUNE 2026", photoCount: "64 photos", image: "/images/video-1.jpg", location: "Seongsu, Seoul" },
  { id: "pa-11", title: "Summer Iced Matcha & Mizudashi Flights", date: "03 MAY 2026", photoCount: "52 photos", image: "/images/video-2.jpg", location: "Jakarta, Indonesia" },
  { id: "pa-12", title: "Kintamani & Gayo Origin Harvest Diary", date: "12 JULY 2026", photoCount: "47 photos", image: "/images/video-3.jpg", location: "Aceh & Bali" },
];

export interface ArchiveNewsItem {
  id: string;
  category: "JOURNAL" | "CONVERSATIONS" | "KOOHII NEWS";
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
    category: "JOURNAL",
    title: "First-Harvest Uji Matcha meets Single-Origin Gayo in our Autumn Koohii Reserve",
    excerpt:
      "Our seasonal dual release pairs shade-grown stone-milled Uji ceremonial matcha with honey-processed highlands coffee from Aceh Gayo.",
    body: [
      "This autumn, Koohii brings together two craft traditions under one roof: first-harvest ceremonial tencha from Uji, Kyoto and high-elevation honey-processed Arabica from Aceh Gayo.",
      "Designed to showcase vibrant brightness alongside deep botanical calm, the Reserve tasting flight invites guests to experience espresso, pour-over, and hand-whisked matcha side by side.",
      "Every tin of matcha is milled in small granite-wheel batches and nitrogen-sealed within 24 hours, while every bag of Koohii Reserve beans is roasted to order each Tuesday.",
    ],
    date: "16 DECEMBER 2026",
    image: "/images/hero.jpg",
    accent: "boulder",
  },
  {
    id: "na-2",
    category: "JOURNAL",
    title: "Kiyosumi-Shirakawa Flagship Roastery opens its new experimental espresso bar",
    excerpt:
      "A four-seat slow bar dedicated to pressure-profiled single-origin espresso and bespoke ceramic tasting flights.",
    body: [
      "Nestled along the quiet canals of Kiyosumi-Shirakawa, our renovated roastery bar features custom variable-pressure espresso levers and a dedicated tea-leaf steeping alcove.",
      "Guests can sample three extractions of the same origin—classic 9-bar espresso, modern turbo shot, and cold-drip concentrate—guided by our head baristas.",
    ],
    date: "07 DECEMBER 2026",
    image: "/images/news-1.jpg",
    accent: "boulder",
  },
  {
    id: "na-3",
    category: "KOOHII NEWS",
    title: "Stone-milled in Kyoto: inside our 2026 Tencha & Hojicha tea leaf harvest",
    excerpt:
      "Walking the mist-covered slopes of Uji with fourth-generation tea farmers who supply Koohii's signature tea house menu.",
    body: [
      "Three weeks before harvest, woven canopies shade the tender spring buds, coaxing rich L-theanine sweetness and an unmistakable emerald tea-leaf hue.",
      "Alongside ceremonial matcha, our 2026 harvest introduces a charcoal-roasted stem hojicha bursting with notes of cacao nibs and warm cedar.",
    ],
    date: "27 NOVEMBER 2026",
    image: "/images/news-2.jpg",
    accent: "lead",
  },
  {
    id: "na-4",
    category: "KOOHII NEWS",
    title: "Koohii Craft Summit gathers 40 roasters & tea sommeliers across Asia",
    excerpt:
      "Three days of blind cuppings, water chemistry workshops, and botanical tea blending in Tokyo and Jakarta.",
    body: [
      "Roasters, tea masters, and ceramic artisans from Japan, Indonesia, South Korea, and Australia came together to share harvest data and brewing innovations.",
      "Highlights included our inaugural Coffee × Tea Signature Beverage showcase featuring Persimmon Espresso Tonic and Smoked Hojicha Cold Foam.",
    ],
    date: "26 NOVEMBER 2026",
    image: "/images/news-3.jpg",
    accent: "speed",
  },
  {
    id: "na-5",
    category: "KOOHII NEWS",
    title: "Koohii launches direct-trade shade-grown tea partnership in Shizuoka",
    excerpt:
      "Long-term harvest commitments supporting organic tea gardens and young regenerative farmers in Shizuoka prefecture.",
    body: [
      "Through our Farm-to-Cup programme, Koohii guarantees multi-year direct-trade pricing for organic kabusecha, sencha, and genmaicha harvests.",
    ],
    date: "23 NOVEMBER 2026",
    image: "/images/calendar-bg.jpg",
    accent: "lead",
  },
  {
    id: "na-6",
    category: "KOOHII NEWS",
    title: "Designing our #ff6002 signature stoneware cups with ceramicists in Mashiko",
    excerpt:
      "How burnt-persimmon glaze and tulip-shaped rims transform the aroma of espresso and matcha.",
    body: [
      "Each Koohii cup is wheel-thrown by hand and finished in our unmistakable #ff6002 glaze paired with deep tea-leaf matte interiors.",
    ],
    date: "20 NOVEMBER 2026",
    image: "/images/news-1.jpg",
    accent: "boulder",
  },
  {
    id: "na-7",
    category: "CONVERSATIONS",
    title: "CONVERSATION WITH... KENJI SATO ON KYOTO MATCHA TERROIR",
    excerpt:
      "Our senior tea curator explains why mineral-rich river mist makes Uji leaves taste naturally creamy without sugar.",
    body: [
      "'Great matcha shouldn't fight your palate with bitterness,' Kenji explains while warming a stoneware chawan. 'When whisked at 78°C, it opens like sweet green almond and fresh spring rain.'",
    ],
    date: "19 AUGUST 2026",
    image: "/images/video-2.jpg",
    accent: "lead",
  },
  {
    id: "na-8",
    category: "CONVERSATIONS",
    title: "CONVERSATION WITH... NADIA PRAMESWARI ON GAYO HONEY PROCESS",
    excerpt:
      "Bridging Indonesian highland farms with Japanese minimalist brewing bars.",
    body: [
      "Nadia shares how selective ripe-cherry picking and slow raised-bed drying in Takengon unlock tangerine acidity and brown-sugar body.",
    ],
    date: "03 MARCH 2026",
    image: "/images/video-1.jpg",
    accent: "boulder",
  },
  {
    id: "na-9",
    category: "CONVERSATIONS",
    title: "CONVERSATION WITH... RAKA WIJAYA ON ROAST CURVE PRECISION",
    excerpt:
      "Balancing airflow and drum speed so delicate jasmine and bergamot notes survive the roast.",
    body: [
      "Head roaster Raka breaks down his philosophy: roast light enough to honour the farmer, developed enough to feel effortless in the cup.",
    ],
    date: "21 JUNE 2025",
    image: "/images/video-3.jpg",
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
      "Served solo in warm #ff6002 Mashiko stoneware cups or paired with silky microfoamed milk and botanical oat cream.",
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
    subtitle: "DRIPPERS, CHASEN WHISKS, KETTLES & #FF6002 STONEWARE",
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
          "Koohii Signature #ff6002 Persimmon Tasting Cups (180ml & 240ml)",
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
  { year: "2025", text: "Signature #ff6002 Mashiko ceramic line debuts alongside our new Kiyosumi-Shirakawa experimental slow bar." },
  { year: "2024", text: "Opened Koohii Senopati Lab in Jakarta and hosted our first Asia Coffee & Tea Craft Summit." },
  { year: "2022", text: "Established direct-trade partnerships with organic tea estates in Uji, Kyoto and Shizuoka." },
  { year: "2020", text: "Launched our first 15kg small-batch roastery dedicated to clean Japanese kissaten-inspired light roasts." },
  { year: "2018", text: "Koohii (コーヒー) began as a six-seat hand-drip coffee and matcha pop-up counter celebrating calm daily craft." },
];
