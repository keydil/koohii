export interface ShippingRateItem {
  id: string;
  code: string;
  deliveryType: "instant" | "ekspedisi";
  regionName: string;
  courierName: string;
  estimateEtd: string;
  price: number;
}

export const DEFAULT_SHIPPING_RATES: ShippingRateItem[] = [
  {
    id: "bdg-instant",
    code: "bdg-instant",
    deliveryType: "instant",
    regionName: "Kota Bandung & Cimahi",
    courierName: "GoSend / GrabExpress Instant",
    estimateEtd: "Same Day",
    price: 15000,
  },
  {
    id: "bdg-reg",
    code: "bdg-reg",
    deliveryType: "ekspedisi",
    regionName: "Bandung Raya",
    courierName: "JNE / J&T Reguler",
    estimateEtd: "1-2 hari",
    price: 10000,
  },
  {
    id: "jabar-reg",
    code: "jabar-reg",
    deliveryType: "ekspedisi",
    regionName: "Jawa Barat Lainnya",
    courierName: "JNE / J&T Reguler",
    estimateEtd: "1-2 hari",
    price: 16000,
  },
  {
    id: "jabodetabek-reg",
    code: "jabodetabek-reg",
    deliveryType: "ekspedisi",
    regionName: "Jabodetabek",
    courierName: "JNE / J&T Reguler",
    estimateEtd: "1-2 hari",
    price: 18000,
  },
  {
    id: "jateng-diy-reg",
    code: "jateng-diy-reg",
    deliveryType: "ekspedisi",
    regionName: "Jawa Tengah & DIY",
    courierName: "JNE / J&T Reguler",
    estimateEtd: "2-3 hari",
    price: 22000,
  },
  {
    id: "jatim-reg",
    code: "jatim-reg",
    deliveryType: "ekspedisi",
    regionName: "Jawa Timur",
    courierName: "JNE / J&T Reguler",
    estimateEtd: "2-4 hari",
    price: 25000,
  },
  {
    id: "luar-jawa-reg",
    code: "luar-jawa-reg",
    deliveryType: "ekspedisi",
    regionName: "Luar Pulau Jawa",
    courierName: "JNE / J&T / Paxel",
    estimateEtd: "3-6 hari",
    price: 38000,
  },
];
