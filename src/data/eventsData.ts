export interface OriginEventOption {
  id: string;
  name: string;
  shortName: string;
  location: string;
  elevation: string;
  duration: string;
  varietalsId: string;
  varietalsEn: string;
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
    shortDate: string;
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
    shortDate: string;
    timeLabel: string;
    slotsLeft: number;
  }[];
}

export interface ScheduleStepItem {
  time: string;
  titleId: string;
  titleEn: string;
  descId: string;
  descEn: string;
}

export interface PrivateCharterFeatureItem {
  labelId: string;
  labelEn: string;
  descId: string;
  descEn: string;
}

export interface SessionFocusOption {
  id: string;
  labelId: string;
  labelEn: string;
}

export interface EventBookingDraft {
  bookingType: "coffee-origin-experience" | "post-harvest-processing";
  eventId: string;
  eventTitle: string;
  subLabel: string;
  mode: "OPEN" | "PRIVATE";
  level?: "Basic" | "Intermediate";
  sessionFocus?: string;
  scheduledDate: string;
  participants: number;
  maxParticipants?: number;
  unitPrice: number;
  totalPrice: number;
  pricingNote: string;
  location: string;
  image: string;
}

export const EVENT_BOOKING_STORAGE_KEY = "javanica_event_booking_v1";

export const ORIGIN_PRIVATE_CHARTER_FEATURES: PrivateCharterFeatureItem[] = [
  {
    labelId: "TANGGAL BEBAS",
    labelEn: "CUSTOM DATE",
    descId:
      "Bebas pilih hari kerja atau akhir pekan minimal H-5—tanpa harus menunggu jadwal batch Open Trip.",
    descEn:
      "Pick any weekday or weekend at least 5 days ahead—no waiting for an Open Trip batch.",
  },
  {
    labelId: "KUOTA GRUP",
    labelEn: "GROUP SIZE",
    descId:
      "Tarif paket tetap untuk 1 hingga 3 peserta dengan kendaraan privat bersama tim sourcing Javanica.",
    descEn:
      "Flat group charter for 1 to 3 guests in a private vehicle with Javanica’s sourcing lead.",
  },
  {
    labelId: "JEMPUT BANDUNG",
    labelEn: "BANDUNG PICKUP",
    descId:
      "Kumpul di Javanica Roastery (Jl. BKR 155) atau minta jemput langsung di hotel area Kota Bandung.",
    descEn:
      "Meet at Javanica Roastery or request direct hotel pickup within Bandung city limits.",
  },
  {
    labelId: "FOKUS SESI",
    labelEn: "TAILORED FOCUS",
    descId:
      "Bisa alokasikan waktu ekstra di wet mill, tangki fermentasi, atau meja cupping sesuai minat grupmu.",
    descEn:
      "Spend extra time at the wet mill, fermentation tanks, or cupping table based on your interest.",
  },
];

export const ORIGIN_PRIVATE_INCLUDED = {
  id: [
    "Kendaraan Private SUV / HiAce & jemput hotel Bandung",
    "Makan siang khas Sunda di kebun untuk grupmu",
    "Sesi private cupping & sample pack green bean",
    "250g single-origin roast untuk tiap peserta",
  ],
  en: [
    "Private SUV / HiAce & Bandung hotel pickup",
    "Sundanese farm lunch for your group",
    "Private cupping & green bean sample pack",
    "250g single-origin roast per guest",
  ],
};

export const ORIGIN_SESSION_FOCUS_OPTIONS: SessionFocusOption[] = [
  {
    id: "balanced",
    labelId: "Eksplorasi Kebun & Cupping Seimbang",
    labelEn: "Balanced Origin & Cupping",
  },
  {
    id: "sourcing",
    labelId: "Kebun & Sourcing Panen",
    labelEn: "Farm & Harvest Sourcing",
  },
  {
    id: "wet-mill",
    labelId: "Pascapanen & Rumah Proses (Wet Mill)",
    labelEn: "Post-Harvest & Wet Mill",
  },
];

export const ORIGIN_FIELD_ITINERARY: ScheduleStepItem[] = [
  {
    time: "06:30 WIB",
    titleId: "Berangkat & Seduh Filter Pagi",
    titleEn: "Departure & Morning Filter Brew",
    descId: "Berkumpul di Javanica Roastery Jl. BKR 155 Bandung sebelum bertolak menuju kebun dataran tinggi.",
    descEn: "Meet at Javanica Bandung (Jl. BKR 155) for a morning filter brew before heading up to the highland plots.",
  },
  {
    time: "08:30 WIB",
    titleId: "Tur Kebun & Petik Merah Selektif",
    titleEn: "Farm Walk & Selective Picking",
    descId: "Menyusuri terasering kebun bersama petani mitra, belajar grading kematangan ceri & karakter varietas.",
    descEn: "Walk the terraces with local partner farmers; learn ripeness grading and varietal traits.",
  },
  {
    time: "11:30 WIB",
    titleId: "Rumah Proses & Stasiun Fermentasi",
    titleEn: "Wet Mill & Fermentation Station",
    descId: "Mengamati langsung proses pulping, tangki fermentasi washed, dan penjemuran raised-bed.",
    descEn: "Observe pulping, washed fermentation tanks, and raised-bed drying protocols.",
  },
  {
    time: "13:00 WIB",
    titleId: "Makan Siang Sunda & Meja Cupping",
    titleEn: "Highland Lunch & Cupping Table",
    descId: "Makan siang hangat khas Priangan dilanjutkan sesi cupping komparasi lot panen terbaru.",
    descEn: "Sundanese farm lunch followed by a guided comparative cupping of the harvest lots.",
  },
];

export const POST_HARVEST_MODULES: ScheduleStepItem[] = [
  {
    time: "09:00 WIB",
    titleId: "Sortasi Ceri & Pengukuran Brix",
    titleEn: "Cherry Sorting & Brix Testing",
    descId: "Mengukur kadar gula ceri kopi dengan refraktometer, float-sort defect, dan persiapan lot.",
    descEn: "Measure sugar density with a refractometer, float-sort defects, and prep uniform lots.",
  },
  {
    time: "10:30 WIB",
    titleId: "Pulping & Kontrol Fermentasi",
    titleEn: "Pulping & Fermentation Control",
    descId: "Membandingkan proses washed, rasio mucilage honey, hingga kurva pH fermentasi anaerob.",
    descEn: "Compare washed mucilage breakdown, honey ratios, and anaerobic tank pH curves.",
  },
  {
    time: "13:00 WIB",
    titleId: "Kurva Pengeringan & Target Kadar Air",
    titleEn: "Drying Curves & Moisture Targets",
    descId: "Mengatur sirkulasi udara raised-bed, interval pembalikan, dan pengecekan water activity gabah.",
    descEn: "Manage raised-bed airflow, turning intervals, and parchment water-activity checks.",
  },
  {
    time: "14:30 WIB",
    titleId: "Sample Roasting & Cupping Komparasi",
    titleEn: "Sample Roasting & Comparative Cupping",
    descId: "Mencicipi hasil Washed, Honey, dan Natural berdampingan untuk membaca pengaruh proses ke rasa.",
    descEn: "Cup Washed, Honey, and Natural lots side-by-side to link process variables to flavor.",
  },
];

export const COFFEE_ORIGIN_EVENTS: OriginEventOption[] = [
  {
    id: "origin-manglayang",
    name: "Coffee Origin Experience — Gunung Manglayang",
    shortName: "Gunung Manglayang",
    location: "Palintang & Lereng Gunung Manglayang, Bandung",
    elevation: "1.400 – 1.600 mdpl",
    duration: "Full Day · 06:30 – 17:00 WIB",
    varietalsId: "Typica & Sigarar Utang · Citrus segar & aroma floral",
    varietalsEn: "Typica & Sigarar Utang · Crisp citrus and floral aromatics",
    summaryId:
      "Jelajahi langsung kebun kopi dataran tinggi Gunung Manglayang bersama tim Javanica. Belajar petik merah, kunjungan rumah prosesor, makan siang lokal, hingga sesi cupping single origin.",
    summaryEn:
      "Explore the volcanic highland coffee farms of Mount Manglayang with the Javanica team — cherry picking, local wet-mill tour, highland lunch, and guided single-origin cupping.",
    image: "/images/events/origin-highland.png",
    openPricePerPerson: 450000,
    privatePackagePrice: 1650000,
    proposalUrl: "/proposals/proposal-coffee-origin-experience.pdf",
    highlightsId: [
      "Transportasi PP dari titik kumpul Javanica Bandung (Jl. BKR 155)",
      "Tur kebun kopi & diskusi langsung bersama petani Manglayang",
      "Makan siang khas Sunda di kebun & sesi cupping bersama head roaster",
      "Bonus 1 pack 250g roasted beans single-origin bawa pulang",
    ],
    highlightsEn: [
      "Round-trip transport from Javanica Bandung (Jl. BKR 155)",
      "Guided farm walk & direct talk with Manglayang growers",
      "Farm-to-table Sundanese highland lunch & guided cupping session",
      "250g single-origin roast to take home",
    ],
    openSchedules: [
      {
        id: "mg-1",
        dateLabel: "Sabtu, 16 Mei 2026",
        shortDate: "16 Mei 2026",
        timeLabel: "06:30 – 17:00 WIB",
        slotsLeft: 4,
      },
      {
        id: "mg-2",
        dateLabel: "Sabtu, 30 Mei 2026",
        shortDate: "30 Mei 2026",
        timeLabel: "06:30 – 17:00 WIB",
        slotsLeft: 10,
      },
      {
        id: "mg-3",
        dateLabel: "Sabtu, 13 Juni 2026",
        shortDate: "13 Jun 2026",
        timeLabel: "06:30 – 17:00 WIB",
        slotsLeft: 8,
      },
    ],
  },
  {
    id: "origin-papandayan",
    name: "Coffee Origin Experience — Papandayan & Cikajang Garut",
    shortName: "Papandayan & Cikajang Garut",
    location: "Cikajang & Lereng Papandayan, Garut",
    elevation: "1.500 – 1.750 mdpl",
    duration: "Full Day · 06:30 – 17:30 WIB",
    varietalsId: "Washed & Honey lots · Manis stone fruit & body bersih",
    varietalsEn: "Washed & Honey lots · Stone fruit sweetness and clean body",
    summaryId:
      "Perjalanan origin ke sentra kopi natural & robusta specialty Garut — sumber biji Red Blossom dan Eclipse. Melihat langsung proses jemur raised bed dan cupping lot panen terbaru.",
    summaryEn:
      "Origin immersion to Garut's natural Arabica & specialty Robusta heartland — home of Red Blossom and Eclipse. Witness raised-bed drying and cup the freshest harvest lots.",
    image: "/images/events/origin-brew.png",
    openPricePerPerson: 525000,
    privatePackagePrice: 1850000,
    proposalUrl: "/proposals/proposal-coffee-origin-experience.pdf",
    highlightsId: [
      "Transportasi PP Bandung – Cikajang Garut",
      "Kunjungan kebun & area jemur raised-bed proses Natural",
      "Cupping komparasi Arabica Natural & Robusta Specialty",
      "Makan siang lokal + 1 pack 250g Red Blossom",
    ],
    highlightsEn: [
      "Round-trip transport from Bandung to Cikajang Garut",
      "Farm tour & Natural-process raised-bed drying walk",
      "Comparative cupping of Natural Arabica & Specialty Robusta",
      "Local lunch + 250g Red Blossom roasted beans",
    ],
    openSchedules: [
      {
        id: "pp-1",
        dateLabel: "Sabtu, 23 Mei 2026",
        shortDate: "23 Mei 2026",
        timeLabel: "06:30 – 17:30 WIB",
        slotsLeft: 5,
      },
      {
        id: "pp-2",
        dateLabel: "Sabtu, 06 Juni 2026",
        shortDate: "06 Jun 2026",
        timeLabel: "06:30 – 17:30 WIB",
        slotsLeft: 9,
      },
    ],
  },
  {
    id: "origin-sumedang",
    name: "Coffee Origin Experience — Sumedang Daendels",
    shortName: "Sumedang Daendels",
    location: "Pegunungan Sumedang, Jawa Barat",
    elevation: "1.250 – 1.450 mdpl",
    duration: "Full Day · 07:00 – 16:30 WIB",
    varietalsId: "Natural & Experimental · Tropical berry & cacao finish",
    varietalsEn: "Natural & Experimental lots · Tropical berry and cacao finish",
    summaryId:
      "Menelusuri jejak historis kopi Jawa Barat di kawasan Sumedang dengan pendekatan edukatif dari hulu ke hilir — cocok untuk penikmat kopi, barista, maupun owner kedai.",
    summaryEn:
      "Trace West Java's historic coffee trail in Sumedang from farm to cup — ideal for coffee enthusiasts, baristas, and cafe founders.",
    image: "/images/events/origin-highland.png",
    openPricePerPerson: 450000,
    privatePackagePrice: 1650000,
    proposalUrl: "/proposals/proposal-coffee-origin-experience.pdf",
    highlightsId: [
      "Transportasi PP dari Jl. BKR 155 Bandung",
      "Edukasi varietas lokal & sortasi ceri bersama petani Sumedang",
      "Manual brew outdoor & makan siang bersama",
      "Bonus 1 pack 250g roasted beans pilihan",
    ],
    highlightsEn: [
      "Round-trip transport from Jl. BKR 155 Bandung",
      "Local varietal walk & cherry sorting with Sumedang farmers",
      "Outdoor manual brew session & group lunch",
      "Includes 250g roasted beans to take home",
    ],
    openSchedules: [
      {
        id: "sm-1",
        dateLabel: "Sabtu, 20 Juni 2026",
        shortDate: "20 Jun 2026",
        timeLabel: "07:00 – 16:30 WIB",
        slotsLeft: 7,
      },
      {
        id: "sm-2",
        dateLabel: "Sabtu, 04 Juli 2026",
        shortDate: "04 Jul 2026",
        timeLabel: "07:00 – 16:30 WIB",
        slotsLeft: 10,
      },
    ],
  },
];

export const POST_HARVEST_LEVELS: PostHarvestLevel[] = [
  {
    id: "basic",
    levelLabel: "Basic",
    title: "Post Harvest Processing — Basic",
    durationId: "1 Hari · 09:00 – 16:00 WIB",
    durationEn: "1 Day · 09:00 – 16:00 WIB",
    pricePerPerson: 650000,
    quota: 10,
    summaryId:
      "Kelas terbuka (Open Class) untuk memahami fondasi pascapanen kopi dari petik merah, perbedaan karakter Washed, Honey, dan Natural, hingga standar kadar air & sortasi defect dasar.",
    summaryEn:
      "Open-format foundation class covering ripe cherry selection, core differences between Washed, Honey, and Natural processes, plus moisture standards and basic green bean grading.",
    curriculumId: [
      "Ceri kopi segar & bahan praktik laboratorium pascapanen",
      "Buku panduan logbook & bagan parameter Brix / pH",
      "Makan siang & sesi cupping terbimbing di Javanica Bandung",
      "200g sample roast dari lot hasil praktik kelas",
    ],
    curriculumEn: [
      "Fresh cherry & parchment lab materials",
      "Printed processing logbook & Brix/pH chart",
      "Lunch & guided cupping at Javanica Bandung",
      "200g sample roast from your class lot",
    ],
    image: "/images/events/post-harvest-lab.png",
    proposalUrl: "/proposals/proposal-post-harvest-processing.pdf",
    openSchedules: [
      {
        id: "phb-1",
        dateLabel: "Sabtu, 23 Mei 2026",
        shortDate: "23 Mei 2026",
        timeLabel: "09:00 – 16:00 WIB",
        slotsLeft: 6,
      },
      {
        id: "phb-2",
        dateLabel: "Sabtu, 13 Juni 2026",
        shortDate: "13 Jun 2026",
        timeLabel: "09:00 – 16:00 WIB",
        slotsLeft: 10,
      },
      {
        id: "phb-3",
        dateLabel: "Sabtu, 27 Juni 2026",
        shortDate: "27 Jun 2026",
        timeLabel: "09:00 – 16:00 WIB",
        slotsLeft: 9,
      },
    ],
  },
  {
    id: "intermediate",
    levelLabel: "Intermediate",
    title: "Post Harvest Processing — Intermediate",
    durationId: "2 Hari · 09:00 – 16:00 WIB",
    durationEn: "2 Days · 09:00 – 16:00 WIB",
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
      "Blind cupping evaluasi skor sensorik & 200g sample roast",
    ],
    curriculumEn: [
      "Aerobic, anaerobic & extended natural fermentation control",
      "Tracking pH, sugar content (Brix), and fermentation temperature",
      "Drying curve design & water activity stability",
      "Blind sensory evaluation & 200g sample roast",
    ],
    image: "/images/events/post-harvest-sorting.png",
    proposalUrl: "/proposals/proposal-post-harvest-processing.pdf",
    openSchedules: [
      {
        id: "phi-1",
        dateLabel: "Sabtu – Minggu, 30–31 Mei 2026",
        shortDate: "30 Mei 2026",
        timeLabel: "09:00 – 16:00 WIB",
        slotsLeft: 5,
      },
      {
        id: "phi-2",
        dateLabel: "Sabtu – Minggu, 20–21 Juni 2026",
        shortDate: "20 Jun 2026",
        timeLabel: "09:00 – 16:00 WIB",
        slotsLeft: 8,
      },
    ],
  },
];
