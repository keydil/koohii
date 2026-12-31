"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  FileImage,
  Info,
  Loader2,
  MapPin,
  QrCode,
  Search,
  ShoppingBag,
  Trash2,
  Upload,
} from "lucide-react";
import { useCart, type BagItem } from "@/components/CartContext";
import { formatRupiah } from "@/data/javanicaContent";
import { getBrandIdentity } from "@/lib/brandConfig";
import {
  saveLocalTransaction,
  TransactionPaymentMethod,
  TransactionRecord,
} from "@/lib/transactions";
import { trackInitiateCheckout } from "@/lib/metaPixel";
import { useLanguage } from "@/components/LanguageContext";

const INDONESIA_DISTRICTS: string[] = [
  "Coblong, Dago, Kota Bandung, Jawa Barat",
  "Sumur Bandung, Braga, Kota Bandung, Jawa Barat",
  "Regol, Cigereleng (BKR), Kota Bandung, Jawa Barat",
  "Bandung Wetan, Riau, Kota Bandung, Jawa Barat",
  "Buahbatu, Margacinta, Kota Bandung, Jawa Barat",
  "Sukajadi, Setiabudi, Kota Bandung, Jawa Barat",
  "Cimahi Tengah, Kota Cimahi, Jawa Barat",
  "Lembang, Kabupaten Bandung Barat, Jawa Barat",
  "Ancol, Pademangan, Kota Jakarta Utara, DKI Jakarta",
  "Kemang, Mampang Prapatan, Kota Jakarta Selatan, DKI Jakarta",
  "Kebayoran Baru, Senopati, Kota Jakarta Selatan, DKI Jakarta",
  "Menteng, Kota Jakarta Pusat, DKI Jakarta",
  "Angke, Tambora, Kota Jakarta Barat, DKI Jakarta",
  "Balekambang, Kramat Jati, Kota Jakarta Timur, DKI Jakarta",
  "BSD City, Serpong, Kota Tangerang Selatan, Banten",
  "Karawaci, Kota Tangerang, Banten",
  "Bekasi Selatan, Kota Bekasi, Jawa Barat",
  "Margonda, Beji, Kota Depok, Jawa Barat",
  "Bogor Tengah, Kota Bogor, Jawa Barat",
  "Gondokusuman, Kota Yogyakarta, DI Yogyakarta",
  "Semarang Tengah, Kota Semarang, Jawa Tengah",
  "Wonokromo, Darmo, Kota Surabaya, Jawa Timur",
  "Klojen, Kota Malang, Jawa Timur",
  "Kuta, Kabupaten Badung, Bali",
  "Ubud, Kabupaten Gianyar, Bali",
  "Medan Baru, Kota Medan, Sumatera Utara",
  "Panakkukang, Kota Makassar, Sulawesi Selatan",
];

interface CourierOption {
  id: string;
  name: string;
  badge: string;
  badgeBg: string;
  service: string;
  etdDesktop: string;
  etdMobile: string;
  isPickup?: boolean;
}

const SHOP_COURIERS: CourierOption[] = [
  {
    id: "jnt",
    name: "J&T Express",
    badge: "J&T",
    badgeBg: "bg-[#E51923]",
    service: "EZ Regular",
    etdDesktop: "Est. 1–2 days · Fee by team",
    etdMobile: "Fee by team",
  },
  {
    id: "jne",
    name: "JNE REG",
    badge: "JNE",
    badgeBg: "bg-[#003B8E]",
    service: "REG Service",
    etdDesktop: "Est. 1–2 days · Fee by team",
    etdMobile: "Fee by team",
  },
  {
    id: "idexpress",
    name: "ID Express",
    badge: "ID Express",
    badgeBg: "bg-[#D81E28]",
    service: "Reguler",
    etdDesktop: "Est. 1–3 days · Fee by team",
    etdMobile: "Fee by team",
  },
  {
    id: "sicepat",
    name: "SiCepat REG",
    badge: "SiCepat",
    badgeBg: "bg-[#C81018]",
    service: "REG",
    etdDesktop: "Est. 1–2 days · Fee by team",
    etdMobile: "Fee by team",
  },
  {
    id: "pickup",
    name: "Roastery Pickup",
    badge: "PICKUP",
    badgeBg: "bg-[#345039]",
    service: "BKR 155 Roastery",
    etdDesktop: "Free · Pay now",
    etdMobile: "Free · Pay now",
    isPickup: true,
  },
];

const BCA_ACCOUNT = {
  bankName: "Bank Central Asia (BCA)",
  shortCode: "BCA",
  accountNumber: process.env.NEXT_PUBLIC_BANK_BCA_NUMBER || "7770 155 889",
  accountHolder:
    process.env.NEXT_PUBLIC_BANK_ACCOUNT_HOLDER || "Javanica Coffee & Roastery",
};

function formatWaDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("62") && digits.length >= 10) {
    const rest = digits.slice(2);
    return `+62 ${rest.slice(0, 3)}-${rest.slice(3, 7)}-${rest.slice(7)}`;
  }
  return raw;
}

function estimateCartWeightGrams(items: BagItem[]): number {
  return items.reduce((sum, item) => {
    const raw = item.variant || "";
    const kgMatch = raw.match(/(\d+(?:\.\d+)?)\s*kg/i);
    if (kgMatch) {
      return sum + Math.round(parseFloat(kgMatch[1]) * 1000) * item.qty;
    }
    const gMatch = raw.match(/(\d+)\s*(?:g|gr|gram)/i);
    if (gMatch) {
      return sum + parseInt(gMatch[1], 10) * item.qty;
    }
    return sum + 200 * item.qty;
  }, 0);
}

function formatWeightLabel(grams: number): string {
  if (grams >= 1000) {
    const kg = grams / 1000;
    return `${Number.isInteger(kg) ? kg : kg.toFixed(1)}kg`;
  }
  return `${grams}g`;
}

function CompactQrisGraphic() {
  const customQrisUrl = process.env.NEXT_PUBLIC_QRIS_IMAGE_URL;
  if (customQrisUrl) {
    return (
      <img
        src={customQrisUrl}
        alt="QRIS Javanica Coffee Roastery"
        className="w-full h-full object-contain"
      />
    );
  }
  return (
    <svg
      viewBox="0 0 100 100"
      className="w-full h-full text-[#1e3122]"
      aria-label="Javanica QRIS Code"
    >
      <rect x="6" y="6" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="5" />
      <rect x="13" y="13" width="12" height="12" fill="currentColor" />
      <rect x="68" y="6" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="5" />
      <rect x="75" y="13" width="12" height="12" fill="currentColor" />
      <rect x="6" y="68" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="5" />
      <rect x="13" y="75" width="12" height="12" fill="currentColor" />
      <rect x="42" y="10" width="8" height="8" fill="currentColor" />
      <rect x="54" y="18" width="8" height="8" fill="currentColor" />
      <rect x="40" y="34" width="10" height="10" fill="currentColor" />
      <rect x="56" y="42" width="10" height="10" fill="currentColor" />
      <rect x="14" y="44" width="10" height="10" fill="currentColor" />
      <rect x="72" y="46" width="10" height="10" fill="currentColor" />
      <rect x="44" y="60" width="12" height="12" fill="currentColor" />
      <rect x="66" y="68" width="10" height="10" fill="currentColor" />
      <rect x="82" y="80" width="12" height="12" fill="currentColor" />
      <rect x="44" y="82" width="10" height="10" fill="currentColor" />
    </svg>
  );
}

export function ShopCheckoutView() {
  const router = useRouter();
  const { items, totalCount, subtotal, clearBag } = useCart();
  const { pick } = useLanguage();
  const brand = getBrandIdentity();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const districtInputRef = useRef<HTMLInputElement>(null);

  // Step 1: Destination District / City
  const [districtQuery, setDistrictQuery] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Step 2: Courier Selection
  const [selectedCourierId, setSelectedCourierId] = useState<string>("jnt");

  // Step 3: Recipient Details
  const [customerName, setCustomerName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [address, setAddress] = useState("");

  // Step 4 (Pickup Only): Payment & Proof
  const [paymentMethod, setPaymentMethod] = useState<TransactionPaymentMethod>("qris");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofFileName, setProofFileName] = useState("");
  const [proofPreviewUrl, setProofPreviewUrl] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Submit State
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const activeCourier =
    SHOP_COURIERS.find((c) => c.id === selectedCourierId) || SHOP_COURIERS[0];
  const isPickup = Boolean(activeCourier.isPickup);
  const totalWeightLabel = formatWeightLabel(estimateCartWeightGrams(items));

  const trimmedQuery = districtQuery.trim();
  const matchingDistricts =
    trimmedQuery.length >= 3
      ? INDONESIA_DISTRICTS.filter((d) =>
          d.toLowerCase().includes(trimmedQuery.toLowerCase())
        ).slice(0, 8)
      : [];

  const shortDistrictName = selectedDistrict
    ? selectedDistrict.split(",").slice(0, 2).join(", ")
    : trimmedQuery || pick("alamatmu", "your destination");

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleProofFile = (file: File | null | undefined) => {
    setUploadError(null);
    if (!file) return;

    const allowed = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/heic",
      "image/heif",
      "application/pdf",
    ];
    if (!allowed.includes(file.type) && !file.type.startsWith("image/")) {
      setUploadError(
        pick(
          "Format file harus berupa gambar (JPG, PNG, WebP) atau PDF.",
          "File must be an image (JPG, PNG, WebP) or PDF."
        )
      );
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError(
        pick("Ukuran file maksimal 5 MB.", "Maximum file size is 5 MB.")
      );
      return;
    }

    setProofFile(file);
    setProofFileName(file.name);

    if (file.type === "application/pdf") {
      setProofPreviewUrl(null);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setProofPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearProof = () => {
    setProofFile(null);
    setProofFileName("");
    setProofPreviewUrl(null);
    setUploadError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setFormError(null);

    const resolvedDistrict = selectedDistrict.trim() || districtQuery.trim();

    if (!isPickup && !resolvedDistrict) {
      setFormError(
        pick(
          "Mohon pilih atau ketik kecamatan/kota tujuan pengiriman di Langkah 1.",
          "Please select or type your destination district/city in Step 1."
        )
      );
      districtInputRef.current?.focus();
      return;
    }

    if (!customerName.trim()) {
      setFormError(pick("Mohon isi nama lengkap penerima.", "Please enter the recipient's full name."));
      return;
    }

    if (whatsapp.replace(/\D/g, "").length < 9) {
      setFormError(
        pick("Mohon isi nomor WhatsApp aktif yang valid.", "Please enter a valid WhatsApp number.")
      );
      return;
    }

    if (!isPickup && !address.trim()) {
      setFormError(
        pick(
          "Mohon isi alamat jalan lengkap & patokan pengiriman.",
          "Please enter your full street address and landmark."
        )
      );
      return;
    }

    if (isPickup && !proofFile) {
      setFormError(
        pick(
          "Untuk Roastery Pickup, mohon unggah bukti transfer / QRIS terlebih dahulu.",
          "For Roastery Pickup, please upload your QRIS / BCA transfer proof first."
        )
      );
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append(
        "payload",
        JSON.stringify({
          kind: "shop",
          customerName: customerName.trim(),
          whatsapp: whatsapp.trim(),
          deliveryMethod: isPickup ? "pickup" : "ekspedisi",
          shippingLabel: isPickup
            ? "Roastery Pickup (Jl. BKR 155)"
            : `${activeCourier.name} (${activeCourier.service})`,
          shippingCost: 0,
          city: isPickup ? "Jl. BKR No. 155, Bandung" : resolvedDistrict,
          address: isPickup ? undefined : address.trim(),
          items,
          eventDetails: null,
          subtotal,
          paymentMethod,
          selectedBank:
            isPickup && paymentMethod === "bank_transfer"
              ? BCA_ACCOUNT.shortCode
              : undefined,
          senderName: customerName.trim(),
          awaitingShipping: !isPickup,
        })
      );

      if (isPickup && proofFile) {
        formData.append("proof", proofFile);
      }

      const res = await fetch("/api/transactions", {
        method: "POST",
        body: formData,
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok || !data.transaction) {
        setFormError(
          data?.error ||
            pick(
              "Gagal mengirim pesanan. Silakan coba lagi.",
              "Failed to submit order. Please try again."
            )
        );
        setSubmitting(false);
        return;
      }

      const tx: TransactionRecord = {
        ...(data.transaction as TransactionRecord),
        proofUrl: data.transaction.proofUrl || proofPreviewUrl,
      };

      saveLocalTransaction(tx);
      clearBag();

      trackInitiateCheckout({
        contentIds: items.map((i) => i.id),
        numItems: totalCount,
        value: subtotal,
      });

      router.push(`/transaksi/${encodeURIComponent(tx.orderCode)}`);
    } catch {
      setFormError(
        pick(
          "Koneksi terputus saat mengirim pesanan. Coba lagi sebentar.",
          "Network error while submitting order. Please try again."
        )
      );
      setSubmitting(false);
    }
  };

  /* Empty Bag Guard */
  if (items.length === 0) {
    return (
      <div className="bg-[#f9f7f2] text-[#1e3122] min-h-[75vh]">
        <div className="border-b border-[#e3dcd0] bg-[#f9f7f2]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center gap-2">
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1e3122] hover:text-[#bd4800] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{pick("Kembali ke Shop", "Back to Shop")}</span>
            </Link>
            <span className="hidden sm:inline text-[#c3c8c0]">/</span>
            <span className="hidden sm:inline text-[14px] text-[#1e3122]">Checkout</span>
          </div>
        </div>

        <section className="py-12 sm:py-16">
          <div className="max-w-lg mx-auto px-4 text-center">
            <div className="rounded-[6px] bg-white border border-[#dfd9cd] p-8 sm:p-10">
              <div className="w-12 h-12 rounded-full bg-[#f4f1ea] text-[#345039] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <h2 className="font-editorial mt-4 text-[22px] font-bold text-[#1e3122]">
                {pick("Keranjang masih kosong", "Your bag is empty")}
              </h2>
              <p className="mt-2 text-[14px] text-[#5c6961]">
                {pick(
                  "Pilih biji kopi terlebih dahulu sebelum melanjutkan ke checkout.",
                  "Add roasted coffee beans to your bag before proceeding to checkout."
                )}
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-[6px] bg-[#bd4800] hover:bg-[#a33e00] text-white font-semibold text-[14px] transition-colors"
              >
                <span>{pick("Pilih Biji Kopi", "Browse Roasted Beans")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-[#f9f7f2] text-[#1e3122] min-h-[75vh]">
      {/* Breadcrumb Bar (Exact Match Desktop & Mobile) */}
      <div className="border-b border-[#e3dcd0] bg-[#f9f7f2]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center gap-2">
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1e3122] hover:text-[#bd4800] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{pick("Kembali ke Shop", "Back to Shop")}</span>
          </Link>
          <span className="hidden sm:inline text-[#c3c8c0]">/</span>
          <span className="hidden sm:inline text-[14px] text-[#1e3122]">Checkout</span>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 pb-14 sm:pb-16">
        <div className="flex flex-col gap-1 sm:gap-1.5 mb-5 sm:mb-6">
          <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] text-[#bd4800]">
            {pick("PESANAN BIJI KOPI LANGSUNG", "DIRECT BEAN ORDER")}
          </span>
          <h1 className="font-editorial text-[32px] md:text-[46px] font-bold tracking-tight leading-[1.1] text-[#1e3122]">
            Checkout
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
        >
          {/* LEFT 8 COLS: 4 Numbered Step Cards */}
          <div className="lg:col-span-8 flex flex-col gap-4 sm:gap-6">
            {/* STEP 1: DESTINATION DISTRICT / CITY */}
            <section className="bg-white border border-[#dfd9cd] rounded-[6px] p-4 sm:p-6 flex flex-col gap-3 sm:gap-4">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#345039] text-white font-mono text-[12px] sm:text-[13px] flex items-center justify-center shrink-0">
                  1
                </span>
                <h2 className="font-editorial text-[18px] sm:text-[22px] font-semibold text-[#1e3122]">
                  {pick("Kirim ke mana?", "Where should we ship?")}
                </h2>
              </div>

              {isPickup ? (
                <div className="px-3.5 py-2.5 rounded-[6px] bg-[#f4f7f4] border border-[#cde0d1] flex items-center gap-2.5 text-[13.5px] text-[#2c4330]">
                  <MapPin className="w-4 h-4 text-[#345039] shrink-0" />
                  <span>
                    {pick(
                      "Ambil langsung di Javanica Roastery, Jl. BKR No. 155, Bandung (tidak perlu alamat kirim).",
                      "Pickup directly at Javanica Roastery, Jl. BKR No. 155, Bandung (no shipping address needed)."
                    )}
                  </span>
                </div>
              ) : (
                <>
                  <div className="relative flex flex-col gap-1.5">
                    <label
                      htmlFor="district-input"
                      className="hidden sm:block text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#5c6961]"
                    >
                      {pick("KECAMATAN ATAU KOTA", "DISTRICT OR CITY")}
                    </label>
                    <div className="relative">
                      <Search className="w-4 h-4 text-[#5c6961] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        ref={districtInputRef}
                        id="district-input"
                        type="text"
                        autoComplete="off"
                        value={districtQuery}
                        onFocus={() => setDropdownOpen(true)}
                        onBlur={() => setTimeout(() => setDropdownOpen(false), 160)}
                        onChange={(e) => {
                          setDistrictQuery(e.target.value);
                          setDropdownOpen(true);
                        }}
                        placeholder={pick(
                          "Ketik kecamatan atau kota (min. 3 huruf), mis. Jakarta, Bandung...",
                          "Type district or city (min 3 letters), e.g. Jakarta, Bandung..."
                        )}
                        className="w-full pl-9 sm:pl-10 pr-3.5 py-2 sm:py-2.5 rounded-[6px] border border-[#cfc9bd] bg-[#f9f7f2] text-[14px] text-[#1e3122] placeholder:text-[#7c8780] focus:outline-none focus:border-[#345039] focus:bg-white"
                      />
                    </div>

                    {/* Autocomplete Dropdown */}
                    {dropdownOpen && trimmedQuery.length >= 3 && (
                      <div className="absolute left-0 right-0 top-full mt-1 z-20 bg-white border border-[#cfc9bd] rounded-[6px] shadow-lg max-h-56 overflow-y-auto divide-y divide-[#ece6da]">
                        {matchingDistricts.map((d) => (
                          <button
                            key={d}
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              setSelectedDistrict(d);
                              setDistrictQuery("");
                              setDropdownOpen(false);
                            }}
                            className="w-full text-left px-3.5 py-2.5 text-[13.5px] text-[#1e3122] hover:bg-[#f4f1ea] transition-colors cursor-pointer"
                          >
                            {d}
                          </button>
                        ))}
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            setSelectedDistrict(trimmedQuery);
                            setDistrictQuery("");
                            setDropdownOpen(false);
                          }}
                          className="w-full text-left px-3.5 py-2.5 text-[13.5px] font-semibold text-[#bd4800] hover:bg-[#f4f1ea] transition-colors cursor-pointer"
                        >
                          {pick(`Gunakan "${trimmedQuery}"`, `Use "${trimmedQuery}"`)}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Selected District Pill */}
                  {selectedDistrict && (
                    <div className="px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-[6px] bg-[#f4f1ea] border border-[#dfd9cd] flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <MapPin className="w-4 h-4 text-[#345039] shrink-0" />
                        <span className="text-[13.5px] sm:text-[14px] text-[#1e3122] truncate">
                          {selectedDistrict}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedDistrict("");
                          setTimeout(() => districtInputRef.current?.focus(), 0);
                        }}
                        className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#bd4800] hover:underline shrink-0 cursor-pointer"
                      >
                        {pick("UBAH", "CHANGE")}
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>

            {/* STEP 2: SELECT COURIER (BRAND LOGOS) */}
            <section className="bg-white border border-[#dfd9cd] rounded-[6px] p-4 sm:p-6 flex flex-col gap-3 sm:gap-4">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#345039] text-white font-mono text-[12px] sm:text-[13px] flex items-center justify-center shrink-0">
                    2
                  </span>
                  <h2 className="font-editorial text-[18px] sm:text-[22px] font-semibold text-[#1e3122]">
                    {pick("Pilih Kurir", "Select Courier")}
                  </h2>
                </div>
                <span className="hidden sm:inline text-[12px] font-semibold text-[#5c6961]">
                  {pick(
                    "Ongkos kirim dikonfirmasi tim kami setelah checkout",
                    "Shipping fee confirmed by our team after checkout"
                  )}
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
                {SHOP_COURIERS.map((courier) => {
                  const selected = selectedCourierId === courier.id;

                  if (courier.isPickup) {
                    return (
                      <button
                        key={courier.id}
                        type="button"
                        onClick={() => setSelectedCourierId(courier.id)}
                        className={[
                          "col-span-2 lg:col-span-1 text-left rounded-[6px] p-3 sm:p-3.5 transition-colors cursor-pointer",
                          "flex flex-row items-center justify-between gap-2 lg:flex-col lg:items-stretch lg:gap-2.5",
                          selected
                            ? "border-2 border-[#345039] bg-[#f9f7f2]"
                            : "border border-[#d8d2c6] bg-white hover:border-[#345039]/60",
                        ].join(" ")}
                      >
                        {/* Mobile: horizontal badge + text; Desktop: top row badge + icon */}
                        <div className="flex items-center gap-2.5 lg:justify-between lg:w-full">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-[4px] ${courier.badgeBg} text-white font-semibold text-[11.5px] uppercase tracking-[0.06em] shrink-0`}
                          >
                            {courier.badge}
                          </span>
                          {/* Mobile inline text */}
                          <div className="flex flex-col lg:hidden">
                            <span className="text-[14.5px] font-semibold text-[#1e3122] leading-snug">
                              {courier.service}
                            </span>
                            <span className="text-[12px] font-semibold text-[#2f6f44]">
                              {pick("Gratis · Bayar sekarang", courier.etdMobile)}
                            </span>
                          </div>
                          {/* Desktop check icon */}
                          <span className="hidden lg:inline-flex shrink-0">
                            {selected ? (
                              <CheckCircle2 className="w-4 h-4 text-[#345039]" />
                            ) : (
                              <Circle className="w-4 h-4 text-[#c3c8c0]" />
                            )}
                          </span>
                        </div>

                        {/* Mobile right check icon */}
                        <span className="lg:hidden shrink-0">
                          {selected ? (
                            <CheckCircle2 className="w-4 h-4 text-[#345039]" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#c3c8c0]" />
                          )}
                        </span>

                        {/* Desktop bottom text */}
                        <div className="hidden lg:flex flex-col gap-0.5">
                          <span className="text-[15px] font-semibold text-[#1e3122] leading-snug">
                            {courier.service}
                          </span>
                          <span className="text-[12px] font-semibold text-[#2f6f44]">
                            {pick("Gratis · Bayar sekarang", courier.etdDesktop)}
                          </span>
                        </div>
                      </button>
                    );
                  }

                  return (
                    <button
                      key={courier.id}
                      type="button"
                      onClick={() => setSelectedCourierId(courier.id)}
                      className={[
                        "text-left rounded-[6px] p-3 sm:p-3.5 flex flex-col gap-2 sm:gap-2.5 transition-colors cursor-pointer",
                        selected
                          ? "border-2 border-[#345039] bg-[#f9f7f2]"
                          : "border border-[#d8d2c6] bg-white hover:border-[#345039]/60",
                      ].join(" ")}
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-[4px] ${courier.badgeBg} text-white font-bold text-[12px] sm:text-[13px] tracking-tight`}
                        >
                          {courier.badge}
                        </span>
                        {selected ? (
                          <CheckCircle2 className="w-4 h-4 text-[#345039] shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-[#c3c8c0] shrink-0" />
                        )}
                      </div>

                      <div className="flex flex-col gap-0.5">
                        <span className="text-[14.5px] sm:text-[15px] font-semibold text-[#1e3122] leading-snug">
                          {courier.service}
                        </span>
                        <span className="text-[12px] font-medium text-[#5c6961]">
                          <span className="sm:hidden">
                            {pick("Ongkir oleh tim", courier.etdMobile)}
                          </span>
                          <span className="hidden sm:inline">
                            {pick(
                              courier.id === "idexpress"
                                ? "Est. 1–3 hari · Ongkir oleh tim"
                                : "Est. 1–2 hari · Ongkir oleh tim",
                              courier.etdDesktop
                            )}
                          </span>
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* STEP 3: RECIPIENT DETAILS */}
            <section className="bg-white border border-[#dfd9cd] rounded-[6px] p-4 sm:p-6 flex flex-col gap-3 sm:gap-4">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#345039] text-white font-mono text-[12px] sm:text-[13px] flex items-center justify-center shrink-0">
                  3
                </span>
                <h2 className="font-editorial text-[18px] sm:text-[22px] font-semibold text-[#1e3122]">
                  {pick("Data Penerima", "Recipient Details")}
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="flex flex-col gap-1 sm:gap-1.5">
                  <label
                    htmlFor="shop-rec-name"
                    className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#5c6961]"
                  >
                    {pick("NAMA LENGKAP", "FULL NAME")}
                  </label>
                  <input
                    id="shop-rec-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={pick("Nama lengkap penerima", "Full name")}
                    className="rounded-[6px] border border-[#cfc9bd] bg-[#f9f7f2] focus:bg-white text-[14px] text-[#1e3122] px-3 py-2 sm:py-2.5 placeholder:text-[#8a948e] focus:outline-none focus:border-[#345039]"
                  />
                </div>

                <div className="flex flex-col gap-1 sm:gap-1.5">
                  <label
                    htmlFor="shop-rec-wa"
                    className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#5c6961]"
                  >
                    <span className="sm:hidden">WHATSAPP</span>
                    <span className="hidden sm:inline">
                      {pick("NOMOR WHATSAPP", "WHATSAPP NUMBER")}
                    </span>
                  </label>
                  <input
                    id="shop-rec-wa"
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+62 812-xxxx-xxxx"
                    className="rounded-[6px] border border-[#cfc9bd] bg-[#f9f7f2] focus:bg-white font-mono text-[13.5px] text-[#1e3122] px-3 py-2 sm:py-2.5 placeholder:text-[#8a948e] focus:outline-none focus:border-[#345039]"
                  />
                </div>
              </div>

              {!isPickup && (
                <div className="flex flex-col gap-1 sm:gap-1.5">
                  <label
                    htmlFor="shop-rec-street"
                    className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#5c6961]"
                  >
                    <span className="sm:hidden">
                      {pick("ALAMAT JALAN LENGKAP", "FULL STREET ADDRESS")}
                    </span>
                    <span className="hidden sm:inline">
                      {pick("ALAMAT LENGKAP & PATOKAN", "FULL STREET ADDRESS & LANDMARK")}
                    </span>
                  </label>
                  <textarea
                    id="shop-rec-street"
                    rows={2}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={pick(
                      "Nama jalan, nomor rumah/unit, RT/RW, patokan...",
                      "Street name, house/unit number, RT/RW..."
                    )}
                    className="rounded-[6px] border border-[#cfc9bd] bg-[#f9f7f2] focus:bg-white text-[14px] text-[#1e3122] px-3 py-2 sm:py-2.5 placeholder:text-[#8a948e] focus:outline-none focus:border-[#345039] resize-none"
                  />
                </div>
              )}
            </section>

            {/* STEP 4: SHIPPING CONFIRMATION & PAYMENT (OPTION A) OR PICKUP PAYMENT */}
            <section className="bg-white border border-[#dfd9cd] rounded-[6px] p-4 sm:p-6 flex flex-col gap-3 sm:gap-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#345039] text-white font-mono text-[12px] sm:text-[13px] flex items-center justify-center shrink-0">
                    4
                  </span>
                  <h2 className="font-editorial text-[18px] sm:text-[22px] font-semibold text-[#1e3122]">
                    {isPickup ? (
                      <>
                        <span className="sm:hidden">
                          {pick("Pembayaran & Bukti", "Payment & Proof")}
                        </span>
                        <span className="hidden sm:inline">
                          {pick("Pembayaran & Bukti Transfer", "Payment & Proof of Transfer")}
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="sm:hidden">
                          {pick("Tahap Berikut: Bayar", "Next Step: Payment")}
                        </span>
                        <span className="hidden sm:inline">
                          {pick("Konfirmasi Ongkir & Pembayaran", "Shipping Confirmation & Payment")}
                        </span>
                      </>
                    )}
                  </h2>
                </div>

                <span
                  className={[
                    "font-mono text-[12px] sm:text-[13px] font-medium tabular-nums whitespace-nowrap",
                    isPickup ? "text-[#2f6f44]" : "text-[#bd4800]",
                  ].join(" ")}
                >
                  {isPickup ? (
                    <>
                      <span className="sm:hidden">{formatRupiah(subtotal)}</span>
                      <span className="hidden sm:inline">
                        {pick("Total Pasti:", "Exact Total:")} {formatRupiah(subtotal)}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="sm:hidden">{pick("+ Ongkir", "+ Shipping")}</span>
                      <span className="hidden sm:inline">
                        {formatRupiah(subtotal)} {pick("+ Ongkir", "+ Shipping")}
                      </span>
                    </>
                  )}
                </span>
              </div>

              {!isPickup ? (
                /* Courier Mode (Default Option A): Pay AFTER team confirms shipping */
                <div className="flex flex-col gap-3">
                  <div className="px-3 sm:px-3.5 py-2.5 rounded-[6px] bg-[#f4f1ea] border border-[#dfd9cd] flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-[#bd4800] shrink-0 mt-0.5 hidden sm:block" />
                    <p className="text-[13.5px] sm:text-[14px] text-[#55635a] leading-relaxed">
                      {pick(
                        "Belum perlu bayar sekarang. Kirim pesananmu dulu, lalu tim kami akan menghubungi lewat WhatsApp resmi (",
                        "No payment is needed right now. Submit your order first, and our team will message you from official WhatsApp ("
                      )}
                      <strong className="font-semibold text-[#1e3122]">
                        {formatWaDisplay(brand.whatsappNumber)}
                      </strong>
                      {pick(
                        ") dengan nominal ongkir pasti dan link pembayaran pribadimu.",
                        ") with your exact shipping fee and private payment link."
                      )}
                    </p>
                  </div>

                  {/* Desktop 3-Step Mini Cards */}
                  <div className="hidden sm:grid sm:grid-cols-3 gap-2.5">
                    <div className="p-3 rounded-[6px] bg-[#f9f7f2] border border-[#dfd9cd] flex flex-col gap-1">
                      <span className="font-mono text-[11.5px] font-semibold uppercase text-[#bd4800]">
                        {pick("01 · SEKARANG", "01 · NOW")}
                      </span>
                      <span className="text-[13.5px] text-[#1e3122]">
                        {pick("Kirim detail pesanan", "Submit order details")}
                      </span>
                    </div>
                    <div className="p-3 rounded-[6px] bg-[#f9f7f2] border border-[#dfd9cd] flex flex-col gap-1">
                      <span className="font-mono text-[11.5px] font-semibold uppercase text-[#bd4800]">
                        02 · WHATSAPP
                      </span>
                      <span className="text-[13.5px] text-[#1e3122]">
                        {pick("Terima ongkir & link bayar", "Receive shipping rate & link")}
                      </span>
                    </div>
                    <div className="p-3 rounded-[6px] bg-[#f9f7f2] border border-[#dfd9cd] flex flex-col gap-1">
                      <span className="font-mono text-[11.5px] font-semibold uppercase text-[#bd4800]">
                        {pick("03 · BAYAR", "03 · PAY")}
                      </span>
                      <span className="text-[13.5px] text-[#1e3122]">
                        {pick("QRIS / BCA di halaman bayar", "QRIS / BCA on payment page")}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                /* Pickup Mode Only: Immediate QRIS / BCA + Proof Upload */
                <div className="flex flex-col gap-3.5 sm:gap-4">
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("qris")}
                      className={[
                        "flex items-center justify-center gap-2 py-2 sm:py-2.5 px-3 sm:px-4 rounded-[6px] text-[13.5px] font-semibold transition-colors cursor-pointer",
                        paymentMethod === "qris"
                          ? "border-2 border-[#345039] bg-[#f9f7f2] text-[#1e3122]"
                          : "border border-[#d8d2c6] bg-white text-[#5c6961] hover:border-[#345039]/60",
                      ].join(" ")}
                    >
                      <QrCode className="w-4 h-4 text-[#345039]" />
                      <span>
                        <span className="sm:hidden">QRIS</span>
                        <span className="hidden sm:inline">QRIS Instant</span>
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod("bank_transfer")}
                      className={[
                        "flex items-center justify-center gap-2 py-2 sm:py-2.5 px-3 sm:px-4 rounded-[6px] text-[13.5px] font-semibold transition-colors cursor-pointer",
                        paymentMethod === "bank_transfer"
                          ? "border-2 border-[#345039] bg-[#f9f7f2] text-[#1e3122]"
                          : "border border-[#d8d2c6] bg-white text-[#5c6961] hover:border-[#345039]/60",
                      ].join(" ")}
                    >
                      <Building2 className="w-4 h-4 text-[#345039]" />
                      <span>
                        <span className="sm:hidden">BCA Transfer</span>
                        <span className="hidden sm:inline">BCA Bank Transfer</span>
                      </span>
                    </button>
                  </div>

                  {paymentMethod === "qris" ? (
                    <div className="p-3 sm:p-4 rounded-[6px] bg-[#f4f1ea] border border-[#dfd9cd] flex items-center gap-3.5 sm:gap-5">
                      <div className="w-20 h-20 sm:w-28 sm:h-28 shrink-0 bg-white p-1.5 sm:p-2 rounded-[6px] border border-[#d8d2c6] flex items-center justify-center">
                        <CompactQrisGraphic />
                      </div>
                      <div className="flex flex-col gap-1 min-w-0">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#bd4800]">
                          MERCHANT: JAVANICA COFFEE ROASTERY
                        </span>
                        <p className="hidden sm:block text-[13.5px] text-[#1e3122]">
                          {pick(
                            "Scan lewat GoPay, OVO, Dana, ShopeePay, atau aplikasi mobile banking.",
                            "Scan with GoPay, OVO, Dana, ShopeePay, or any mobile banking app."
                          )}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[13px] font-semibold text-[#1e3122] tabular-nums whitespace-nowrap">
                            {pick("Nominal:", "Amount:")} {formatRupiah(subtotal)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(String(subtotal), "pickup-qris")}
                            className="text-[12px] font-semibold text-[#bd4800] hover:underline cursor-pointer"
                          >
                            {copiedKey === "pickup-qris"
                              ? pick("Tersalin ✓", "Copied ✓")
                              : pick("Salin", "Copy")}
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-3.5 sm:p-4 rounded-[6px] bg-[#f4f1ea] border border-[#dfd9cd] flex items-center justify-between gap-3 flex-wrap">
                      <div className="flex flex-col">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5c6961]">
                          {BCA_ACCOUNT.bankName}
                        </span>
                        <span className="font-mono text-[20px] sm:text-[22px] font-semibold text-[#1e3122] tabular-nums">
                          {BCA_ACCOUNT.accountNumber}
                        </span>
                        <span className="text-[13px] text-[#5c6961]">
                          a.n. {BCA_ACCOUNT.accountHolder}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            BCA_ACCOUNT.accountNumber.replace(/\s+/g, ""),
                            "pickup-bca"
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] border border-[#cfc9bd] bg-white hover:border-[#345039] text-[12px] font-semibold text-[#1e3122] transition-colors cursor-pointer"
                      >
                        {copiedKey === "pickup-bca" ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#2f6f44]" />
                            <span>{pick("Tersalin!", "Copied!")}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>{pick("Salin Rekening", "Copy Account")}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {/* Upload Proof of Transfer Dropzone */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#5c6961]">
                      {pick("UNGGAH BUKTI TRANSFER", "UPLOAD PROOF OF TRANSFER")}
                    </span>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*,.pdf"
                      onChange={(e) => handleProofFile(e.target.files?.[0])}
                      className="hidden"
                    />

                    {!proofFileName ? (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="cursor-pointer rounded-[6px] border border-dashed border-[#345039]/60 bg-[#f9f7f2] p-3.5 sm:p-4 flex items-center justify-between gap-3 hover:bg-[#f4f1ea] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Upload className="w-5 h-5 text-[#345039] shrink-0" />
                          <div className="flex flex-col min-w-0">
                            <span className="text-[14px] font-semibold text-[#1e3122] truncate">
                              {pick(
                                "Lampirkan bukti transfer (JPG, PNG, PDF)",
                                "Attach transfer receipt (JPG, PNG, PDF)"
                              )}
                            </span>
                            <span className="text-[12px] text-[#5c6961]">
                              {pick("Maks. 5 MB · Wajib untuk Pickup", "Max 5 MB · Required for Pickup")}
                            </span>
                          </div>
                        </div>
                        <span className="px-3 py-1.5 rounded-[6px] bg-[#345039] text-white text-[12px] font-semibold shrink-0">
                          {pick("Pilih File", "Choose File")}
                        </span>
                      </div>
                    ) : (
                      <div className="rounded-[6px] border border-[#345039] bg-[#f4f7f4] p-3 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          {proofPreviewUrl ? (
                            <img
                              src={proofPreviewUrl}
                              alt="Preview bukti bayar"
                              className="w-11 h-11 rounded-[4px] object-cover border border-[#d8d2c6] shrink-0"
                            />
                          ) : (
                            <div className="w-11 h-11 rounded-[4px] bg-white border border-[#d8d2c6] flex items-center justify-center text-[#345039] shrink-0">
                              <FileImage className="w-5 h-5" />
                            </div>
                          )}
                          <span className="text-[13.5px] font-semibold text-[#1e3122] truncate">
                            {proofFileName}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="px-2.5 py-1 rounded-[4px] border border-[#cfc9bd] bg-white text-[12px] font-semibold text-[#1e3122] cursor-pointer"
                          >
                            {pick("Ganti", "Replace")}
                          </button>
                          <button
                            type="button"
                            onClick={clearProof}
                            aria-label="Hapus bukti"
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-[4px] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {uploadError && (
                      <p className="text-[12.5px] font-medium text-red-600 flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{uploadError}</span>
                      </p>
                    )}
                  </div>
                </div>
              )}
            </section>

            {/* MOBILE-ONLY BOTTOM COMPACT ORDER SUMMARY & SUBMIT (Matches Stitch Mobile 1:1) */}
            <section className="lg:hidden bg-white border border-[#dfd9cd] rounded-[6px] p-4 flex flex-col gap-3">
              <div className="flex flex-col divide-y divide-[#ece6da] pb-1 border-b border-[#e3dcd0]">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.variant ?? "def"}`}
                    className="py-2 first:pt-0 flex items-baseline justify-between gap-2"
                  >
                    <div className="flex flex-col min-w-0">
                      <span className="text-[14.5px] font-semibold text-[#1e3122] leading-snug">
                        {item.name}
                      </span>
                      <span className="text-[12px] text-[#5c6961]">
                        {item.variant ? `${item.variant} · ` : ""}Qty {item.qty}
                      </span>
                    </div>
                    <span className="font-mono text-[13px] text-[#1e3122] tabular-nums whitespace-nowrap shrink-0">
                      {formatRupiah(item.price * item.qty)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[13.5px] text-[#5c6961]">
                  {pick("Item", "Items")} ({totalWeightLabel})
                </span>
                <span className="font-mono text-[13px] text-[#1e3122] tabular-nums whitespace-nowrap">
                  {formatRupiah(subtotal)}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[13.5px] text-[#5c6961]">
                  {pick("Pengiriman", "Shipping")} ({activeCourier.name})
                </span>
                <span
                  className={[
                    "font-mono text-[13px] tabular-nums whitespace-nowrap",
                    isPickup ? "text-[#2f6f44] font-semibold" : "text-[#bd4800]",
                  ].join(" ")}
                >
                  {isPickup ? pick("Gratis", "Free") : pick("Oleh tim", "By team")}
                </span>
              </div>

              {formError && (
                <div className="rounded-[6px] bg-red-50 border border-red-200 px-3 py-2.5 text-[12.5px] font-medium text-red-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[6px] bg-[#345039] hover:bg-[#2c4330] disabled:opacity-65 text-white font-semibold text-[14px] transition-colors cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{pick("Mengirim pesanan...", "Submitting order...")}</span>
                  </>
                ) : (
                  <>
                    <span>
                      {isPickup
                        ? pick("Kirim Pesanan Pickup", "Place Pickup Order")
                        : pick("Kirim Pesanan", "Submit Order")}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </section>
          </div>

          {/* RIGHT 4 COLS (DESKTOP STICKY): Order Summary (Matches Stitch Desktop 1:1) */}
          <aside className="hidden lg:flex lg:col-span-4 lg:sticky lg:top-[116px] bg-white border border-[#dfd9cd] rounded-[6px] p-6 flex-col gap-4">
            <div className="flex items-baseline justify-between gap-2 border-b border-[#e3dcd0] pb-3">
              <h2 className="font-editorial text-[22px] font-semibold text-[#1e3122]">
                {pick("Ringkasan Pesanan", "Order Summary")}
              </h2>
              <span className="font-mono text-[13px] text-[#5c6961] tabular-nums whitespace-nowrap">
                {totalWeightLabel} total
              </span>
            </div>

            {/* Cart Items with Thumbnails */}
            <div className="flex flex-col divide-y divide-[#ece6da]">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.variant ?? "def"}`}
                  className="py-3 first:pt-0 last:pb-0 flex gap-3 items-start"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 shrink-0 rounded-[6px] object-cover border border-[#e3dcd0] bg-[#f4efe7]"
                  />
                  <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                    <span className="text-[14.5px] font-semibold text-[#1e3122] leading-snug">
                      {item.name}
                    </span>
                    <span className="text-[12px] text-[#5c6961]">
                      {item.variant ? `${item.variant} · ` : ""}Qty {item.qty}
                    </span>
                    <span className="font-mono text-[13px] text-[#1e3122] tabular-nums whitespace-nowrap">
                      {formatRupiah(item.price * item.qty)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Totals */}
            <dl className="flex flex-col gap-2 pt-3 border-t border-[#e3dcd0]">
              <div className="flex items-baseline justify-between gap-2">
                <dt className="text-[13.5px] text-[#5c6961]">
                  {pick("Kurir Dipilih", "Selected Courier")}
                </dt>
                <dd className="text-[13.5px] font-semibold text-[#1e3122] text-right">
                  {activeCourier.name}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <dt className="text-[13.5px] text-[#5c6961]">
                  {pick("Subtotal Item", "Items Subtotal")}
                </dt>
                <dd className="font-mono text-[13px] text-[#1e3122] tabular-nums whitespace-nowrap">
                  {formatRupiah(subtotal)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <dt className="text-[13.5px] text-[#5c6961]">
                  {pick("Ongkos Kirim", "Shipping Fee")}
                </dt>
                <dd
                  className={[
                    "font-mono text-[13px] tabular-nums whitespace-nowrap",
                    isPickup ? "text-[#2f6f44] font-semibold" : "text-[#bd4800]",
                  ].join(" ")}
                >
                  {isPickup
                    ? pick("Gratis (Rp 0)", "Free (Rp 0)")
                    : pick("Dikonfirmasi tim", "Confirmed by team")}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-2 pt-2 border-t border-[#d8d2c6]">
                <dt className="text-[17px] font-semibold text-[#1e3122]">
                  {isPickup ? pick("Total Bayar", "Total Due") : "Subtotal"}
                </dt>
                <dd className="font-editorial text-[22px] font-bold text-[#1e3122] tabular-nums whitespace-nowrap">
                  {formatRupiah(subtotal)}
                </dd>
              </div>
            </dl>

            {/* Helper Note (Courier Mode Only) */}
            {!isPickup && (
              <p className="text-[13px] text-[#55635a] bg-[#f4f1ea] p-3 rounded-[6px] border border-[#e3dcd0] leading-relaxed">
                {pick(
                  `Kami akan menghitung tarif pasti ${activeCourier.name} untuk tujuan ${shortDistrictName} dan mengirimkan link pembayaran QRIS/BCA via WhatsApp.`,
                  `We'll calculate your exact ${activeCourier.name} rate for ${shortDistrictName} and send your QRIS/BCA payment link via WhatsApp.`
                )}
              </p>
            )}

            {formError && (
              <div className="rounded-[6px] bg-red-50 border border-red-200 px-3 py-2.5 text-[12.5px] font-medium text-red-700 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[6px] bg-[#345039] hover:bg-[#2c4330] disabled:opacity-65 text-white font-semibold text-[14px] transition-colors cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{pick("Mengirim pesanan...", "Submitting order...")}</span>
                </>
              ) : (
                <>
                  <span>
                    {isPickup
                      ? pick("Kirim Pesanan Pickup", "Place Pickup Order")
                      : pick("Kirim Pesanan", "Submit Order")}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </aside>
        </form>
      </main>
    </div>
  );
}
