import React from "react";
import { AboutUsView } from "@/components/AboutUsView";

export default function AboutJavanicaPage() {
  return (
    <AboutUsView
      bannerTitle="ABOUT JAVANICA COFFEE & ROASTERY"
      leadHeading="Menyangrai Karakter Terbaik Pegunungan Jawa Barat dari Jl. BKR 155 Bandung"
      leadBody="Javanica Coffee & Roastery hadir di Bandung dengan satu dedikasi utama: menghadirkan biji kopi sangrai segar (freshly roasted beans) berkualitas tinggi — mulai dari house blend harian andalan kedai kopi seperti Full Moon, Aurora, dan Milky Way hingga single origin pegunungan Jawa Barat seperti Manglayang, Papandayan, Cikajang Garut, Gunung Manik, dan Sumedang."
      bullets={[
        "Roastery & grinder tepat di depan pintu toko Jl. BKR No. 155 Bandung — bisa lihat, cium aroma sangrai segar, dan giling langsung sesuai alat seduhmu.",
        "Pilihan lengkap House Blends (100% Arabica, 50:50 Arabica-Robusta, hingga Dark Roast Robusta) serta Single Origin Washed, Natural, Honey, & Wine Process.",
        "Menyediakan juga Green Beans Arabica G1 dan layanan supply rutin B2B untuk pemilik coffee shop & resto.",
        "Dilengkapi bar seduh di tempat (Ceremonial Matcha, Double Espresso, Lemon Japanese Coffee, & V60 Manual Brew) buat kamu yang mampir belanja beans.",
      ]}
      documents={[
        { label: "Katalog Lengkap House Blend & Single Origin Javanica", meta: "PDF · 2.2 MB" },
        { label: "Price List Supply B2B & Jasa Roasting Bandung", meta: "PDF · 1.6 MB" },
        { label: "Panduan Grind Size (Fine, Medium Fine, Coarse)", meta: "PDF · 980 KB" },
      ]}
    />
  );
}
