export interface OriginEventOption {
  id: string;
  name: string;
  location: string;
  elevation: string;
  duration: string;
  summaryId: string;
  summaryEn: string;
  image: string;
  openPricePerPerson: number;
  privatePackagePrice: number;
  proposalUrl: string;
  highlightsId: string[];
  highlightsEn: string[];
  openSchedules: {
    id: string;
    dateLabel: string;
    timeLabel: string;
    slotsLeft: number;
  }[];
}

export interface PostHarvestLevel {
  id: "basic" | "intermediate";
  levelLabel: string;
  title: string;
  durationId: string;
  durationEn: string;
  pricePerPerson: number;
  quota: number;
  summaryId: string;
  summaryEn: string;
  curriculumId: string[];
  curriculumEn: string[];
  image: string;
  proposalUrl: string;
  openSchedules: {
    id: string;
    dateLabel: string;
    timeLabel: string;
    slotsLeft: number;
  }[];
}

export interface EventBookingDraft {
  bookingType: "coffee-origin-experience" | "post-harvest-processing";
  eventId: string;
  eventTitle: string;
  subLabel: string;
  mode: "OPEN" | "PRIVATE";
  level?: "Basic" | "Intermediate";
  scheduledDate: string;
  participants: number;
  unitPrice: number;
  totalPrice: number;
  pricingNote: string;
  location: string;
  image: string;
}

export const EVENT_BOOKING_STORAGE_KEY = "javanica_event_booking_v1";

export const COFFEE_ORIGIN_EVENTS: OriginEventOption[] = [
  {
    id: "origin-manglayang",
    name: "Coffee Origin Experience — Gunung Manglayang",
    location: "Palintang & Lereng Gunung Manglayang, Bandung",
    elevation: "1.500 – 1.700 mdpl",
    duration: "1 Hari (07.00 – 16.00 WIB)",
    summaryId:
      "Jelajahi langsung kebun kopi dataran tinggi Gunung Manglayang bersama tim Javanica. Belajar petik merah, kunjungan rumah prosesor, makan siang lokal, hingga sesi cupping single origin.",
    summaryEn:
      "Explore the volcanic highland coffee farms of Mount Manglayang with the Javanica team — cherry picking, local wet-mill tour, highland lunch, and guided single-origin cupping.",
    image: "/images/news-3.jpg",
    openPricePerPerson: 450000,
    privatePackagePrice: 1650000,
    proposalUrl: "/proposals/proposal-coffee-origin-experience.pdf",
    highlightsId: [
      "Transportasi PP dari titik kumpul Jl. BKR 155 Bandung",
      "Tur kebun kopi & diskusi langsung bersama petani Manglayang",
      "Sesi cupping single origin & makan siang khas Sunda",
      "Bonus 1 pack 200g roasted beans Javanica",
    ],
    highlightsEn: [
      "Round-trip transport from Jl. BKR 155 Bandung meeting point",
      "Guided farm walk & direct talk with Manglayang growers",
      "Single-origin cupping session & local highland lunch",
      "Includes 1× 200g pack of Javanica roasted beans",
    ],
    openSchedules: [
      { id: "mg-1", dateLabel: "Sabtu, 16 Mei 2026", timeLabel: "07.00 – 16.00 WIB", slotsLeft: 6 },
      { id: "mg-2", dateLabel: "Sabtu, 30 Mei 2026", timeLabel: "07.00 – 16.00 WIB", slotsLeft: 10 },
      { id: "mg-3", dateLabel: "Sabtu, 13 Juni 2026", timeLabel: "07.00 – 16.00 WIB", slotsLeft: 8 },
    ],
  },
  {
    id: "origin-papandayan",
    name: "Coffee Origin Experience — Papandayan & Cikajang Garut",
    location: "Cikajang & Lereng Papandayan, Garut",
    elevation: "1.600 – 1.950 mdpl",
    duration: "1 Hari (06.30 – 17.30 WIB)",
    summaryId:
      "Perjalanan origin ke sentra kopi natural & robusta specialty Garut — sumber biji Red Blossom dan Eclipse. Melihat langsung proses jemur raised bed dan cupping lot panen terbaru.",
    summaryEn:
      "Origin immersion to Garut's natural Arabica & specialty Robusta heartland — home of Red Blossom and Eclipse. Witness raised-bed drying and cup the freshest harvest lots.",
    image: "/images/calendar-bg.jpg",
    openPricePerPerson: 525000,
    privatePackagePrice: 1850000,
    proposalUrl: "/proposals/proposal-coffee-origin-experience.pdf",
    highlightsId: [
      "Transportasi PP Bandung – Cikajang Garut",
      "Kunjungan kebun & area jemur raised bed proses Natural",
      "Cupping komparasi Arabica Natural & Robusta Specialty",
      "Makan siang lokal + 1 pack 200g Red Blossom",
    ],
    highlightsEn: [
      "Round-trip transport from Bandung to Cikajang Garut",
      "Farm tour & Natural-process raised-bed drying walk",
      "Comparative cupping of Natural Arabica & Specialty Robusta",
      "Local lunch + 1× 200g Red Blossom roasted beans",
    ],
    openSchedules: [
      { id: "pp-1", dateLabel: "Sabtu, 23 Mei 2026", timeLabel: "06.30 – 17.30 WIB", slotsLeft: 5 },
      { id: "pp-2", dateLabel: "Sabtu, 06 Juni 2026", timeLabel: "06.30 – 17.30 WIB", slotsLeft: 9 },
    ],
  },
  {
    id: "origin-sumedang",
    name: "Coffee Origin Experience — Sumedang Daendels",
    location: "Pegunungan Sumedang, Jawa Barat",
    elevation: "1.400 – 1.650 mdpl",
    duration: "1 Hari (07.30 – 16.00 WIB)",
    summaryId:
      "Menelusuri jejak historis kopi Jawa Barat di kawasan Sumedang dengan pendekatan edukatif dari hulu ke hilir — cocok untuk penikmat kopi, barista, maupun owner kedai.",
    summaryEn:
      "Trace West Java's historic coffee trail in Sumedang from farm to cup — ideal for coffee enthusiasts, baristas, and cafe founders.",
    image: "/images/hero.jpg",
    openPricePerPerson: 450000,
    privatePackagePrice: 1650000,
    proposalUrl: "/proposals/proposal-coffee-origin-experience.pdf",
    highlightsId: [
      "Transportasi PP dari Jl. BKR 155 Bandung",
      "Edukasi varietas lokal & sortasi ceri bersama petani Sumedang",
      "Manual brew outdoor & makan siang bersama",
      "Bonus 1 pack 200g roasted beans pilihan",
    ],
    highlightsEn: [
      "Round-trip transport from Jl. BKR 155 Bandung",
      "Local varietal walk & cherry sorting with Sumedang farmers",
      "Outdoor manual brew session & group lunch",
      "Includes 1× 200g pack of roasted beans",
    ],
    openSchedules: [
      { id: "sm-1", dateLabel: "Sabtu, 20 Juni 2026", timeLabel: "07.30 – 16.00 WIB", slotsLeft: 7 },
      { id: "sm-2", dateLabel: "Sabtu, 04 Juli 2026", timeLabel: "07.30 – 16.00 WIB", slotsLeft: 10 },
    ],
  },
];

export const POST_HARVEST_LEVELS: PostHarvestLevel[] = [
  {
    id: "basic",
    levelLabel: "Basic",
    title: "Post Harvest Processing — Basic",
    durationId: "1 Hari Intensif (09.00 – 16.00 WIB)",
    durationEn: "1-Day Intensive (09:00 – 16:00 WIB)",
    pricePerPerson: 650000,
    quota: 10,
    summaryId:
      "Kelas terbuka (Open Class) untuk memahami fondasi pascapanen kopi dari petik merah, perbedaan karakter Washed, Honey, dan Natural, hingga standar kadar air & sortasi defect dasar.",
    summaryEn:
      "Open-format foundation class covering ripe cherry selection, core differences between Washed, Honey, and Natural processes, plus moisture standards and basic green bean grading.",
    curriculumId: [
      "Anatomi buah kopi & standar kematangan petik merah",
      "Alur dasar proses Washed, Honey, dan Natural",
      "Pengukuran kadar air (moisture meter) & sortasi defect fisik",
      "Sesi cupping perbandingan rasa antar proses pascapanen",
    ],
    curriculumEn: [
      "Coffee cherry anatomy & ripe harvest standards",
      "Fundamentals of Washed, Honey, and Natural processing",
      "Moisture measurement & physical green bean defect sorting",
      "Comparative cupping across post-harvest methods",
    ],
    image: "/images/video-4.jpg",
    proposalUrl: "/proposals/proposal-post-harvest-processing.pdf",
    openSchedules: [
      { id: "phb-1", dateLabel: "Sabtu, 23 Mei 2026", timeLabel: "09.00 – 16.00 WIB", slotsLeft: 6 },
      { id: "phb-2", dateLabel: "Sabtu, 13 Juni 2026", timeLabel: "09.00 – 16.00 WIB", slotsLeft: 10 },
      { id: "phb-3", dateLabel: "Sabtu, 27 Juni 2026", timeLabel: "09.00 – 16.00 WIB", slotsLeft: 9 },
    ],
  },
  {
    id: "intermediate",
    levelLabel: "Intermediate",
    title: "Post Harvest Processing — Intermediate",
    durationId: "2 Hari Praktik & Evaluasi (09.00 – 16.00 WIB)",
    durationEn: "2-Day Practical & Cupping (09:00 – 16:00 WIB)",
    pricePerPerson: 1150000,
    quota: 10,
    summaryId:
      "Kelas lanjutan (Open Class) bagi prosesor, roaster, dan pegiat kopi yang ingin mendalami kontrol fermentasi aerob/anaerob, pembacaan pH & Brix, serta desain kurva pengeringan.",
    summaryEn:
      "Open-format intermediate class for processors, roasters, and coffee practitioners diving deep into aerobic/anaerobic fermentation control, pH & Brix tracking, and drying curve design.",
    curriculumId: [
      "Kontrol fermentasi aerob, anaerob & extended natural",
      "Monitoring parameter pH, kadar gula (Brix), dan suhu tangki",
      "Desain kurva pengeringan (drying curve) & stabilitas water activity",
      "Blind cupping evaluasi skor sensorik hasil eksperimen proses",
    ],
    curriculumEn: [
      "Aerobic, anaerobic & extended natural fermentation control",
      "Tracking pH, sugar content (Brix), and fermentation temperature",
      "Drying curve design & water activity stability",
      "Blind sensory evaluation & cupping of processed lots",
    ],
    image: "/images/news-1.jpg",
    proposalUrl: "/proposals/proposal-post-harvest-processing.pdf",
    openSchedules: [
      { id: "phi-1", dateLabel: "Sabtu – Minggu, 30–31 Mei 2026", timeLabel: "09.00 – 16.00 WIB", slotsLeft: 5 },
      { id: "phi-2", dateLabel: "Sabtu – Minggu, 20–21 Juni 2026", timeLabel: "09.00 – 16.00 WIB", slotsLeft: 8 },
    ],
  },
];
