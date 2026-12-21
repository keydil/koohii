"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { WHOLESALE_TIERS } from "@/data/javanicaContent";
import { getBrandIdentity } from "@/lib/brandConfig";

export default function PartnershipPage() {
  const brand = getBrandIdentity();
  const [name, setName] = useState("");
  const [cafeName, setCafeName] = useState("");
  const [needType, setNeedType] = useState("Supply House Blend (Full Moon / Aurora / Milky Way)");
  const [volume, setVolume] = useState("5 – 15 kg / bulan");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const text = [
      `Halo ${brand.brandTop} Roastery Bandung! Saya tertarik kerja sama B2B / Supply Biji Kopi:`,
      `Nama: ${name || "-"}`,
      `Nama Kedai / Usaha: ${cafeName || "-"}`,
      `Kebutuhan: ${needType}`,
      `Estimasi Volume: ${volume}`,
      notes ? `Catatan: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="bg-white">
      <SubpageBanner
        title="B2B & ROASTERY SUPPLY"
        subtitle="HOUSE BLEND KEDAI KOPI · CUSTOM BLEND · GREEN BEANS G1 · JASA ROASTING"
        theme="boulder"
        variant="tall-slanted"
      />

      <section className="py-12 lg:py-16">
        <div className="wc-container">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#2d7a4f]">
              WHOLESALE &amp; MAKLON BANDUNG
            </span>
            <h2 className="mt-1 text-[30px] lg:text-[42px] font-bold uppercase text-[#0a1f16]">
              PAKET SUPPLY ROASTERY
            </h2>
            <p className="mt-2 text-[16px] text-[#4c524e]">
              Fokus kami adalah konsistensi rasa di setiap batch sangrai agar karakter espresso dan
              kopi susu di kedaimu tetap stabil sepanjang tahun.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {WHOLESALE_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="bg-white rounded-xl border border-[#e8e1d5] shadow-md p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded bg-[#f7f4ee] text-[#2d7a4f] text-[11px] font-bold uppercase tracking-wider">
                    {tier.volume}
                  </span>
                  <h3 className="mt-4 text-[22px] font-bold text-[#0a1f16]">{tier.name}</h3>
                  <p className="mt-1 text-sm text-[#5b6961]">{tier.idealFor}</p>
                  <div className="mt-4 text-[24px] font-bold text-[#ff6002]">{tier.priceNote}</div>
                  <hr className="my-5 border-[#ebe4d9]" />
                  <ul className="flex flex-col gap-3 text-[14px] text-[#2a332d]">
                    {tier.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#2d7a4f] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#inquiry"
                  className="mt-7 w-full py-3 px-4 rounded bg-[#0e291e] hover:bg-[#ff6002] text-white text-center text-[13px] font-bold uppercase tracking-[0.06em] transition-colors"
                >
                  MINTA PRICE LIST B2B
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="inquiry" className="py-12 lg:py-16 bg-[#f7f4ee] scroll-mt-[120px]">
        <div className="wc-container max-w-[1160px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#ff6002]">
                FREE SAMPLE CUPPING · JL. BKR 155
              </span>
              <h2 className="mt-2 text-[30px] lg:text-[40px] font-bold uppercase text-[#0a1f16] leading-tight">
                DISKUSI PROFIL ROAST &amp; BLEND BARENG TIM KAMI
              </h2>
              <p className="mt-4 text-[16px] leading-[170%] text-[#2a332d]">
                Mau rasa kopi susu yang bold kayak <strong>Milky Way</strong>, balance seperti{" "}
                <strong>Aurora 50:50</strong>, atau 100% Arabica manis kayak{" "}
                <strong>Full Moon</strong>? Isi form di samping atau langsung janjian cupping di
                roastery kami di Jl. BKR No. 155 Bandung.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-xl border border-[#e8e1d5] shadow-md p-7 lg:p-8 flex flex-col gap-4"
            >
              <h3 className="text-[20px] font-bold uppercase text-[#0a1f16]">
                FORM INQUIRY B2B &amp; SAMPLE
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5b6961] mb-1.5">
                    NAMA LENGKAP
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama kamu"
                    className="w-full h-11 px-3.5 rounded border border-[#d6cfc3] text-sm focus:outline-none focus:border-[#ff6002]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5b6961] mb-1.5">
                    NAMA KEDAI / USAHA
                  </label>
                  <input
                    type="text"
                    required
                    value={cafeName}
                    onChange={(e) => setCafeName(e.target.value)}
                    placeholder="Coffee shop / resto / kantor"
                    className="w-full h-11 px-3.5 rounded border border-[#d6cfc3] text-sm focus:outline-none focus:border-[#ff6002]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5b6961] mb-1.5">
                    KEBUTUHAN
                  </label>
                  <select
                    value={needType}
                    onChange={(e) => setNeedType(e.target.value)}
                    className="w-full h-11 px-3 rounded border border-[#d6cfc3] text-sm bg-white focus:outline-none focus:border-[#2d7a4f]"
                  >
                    <option>Supply House Blend (Full Moon / Aurora / Milky Way)</option>
                    <option>Single Origin Filter / Specialty</option>
                    <option>Green Beans Arabica G1</option>
                    <option>Jasa Roasting (Maklon)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5b6961] mb-1.5">
                    ESTIMASI VOLUME
                  </label>
                  <select
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    className="w-full h-11 px-3 rounded border border-[#d6cfc3] text-sm bg-white focus:outline-none focus:border-[#2d7a4f]"
                  >
                    <option>5 – 15 kg / bulan</option>
                    <option>20 – 50 kg / bulan</option>
                    <option>50 – 100+ kg / bulan</option>
                    <option>Sample Cupping Dulu</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5b6961] mb-1.5">
                  KOTA &amp; CATATAN PROFIL RASA
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Misal: Lokasi di Bandung, cari blend untuk es kopi susu yang bold & tidak asam..."
                  className="w-full p-3.5 rounded border border-[#d6cfc3] text-sm focus:outline-none focus:border-[#ff6002]"
                />
              </div>

              <button
                type="submit"
                className="mt-2 py-3.5 px-6 rounded bg-[#ff6002] hover:bg-[#ff7f33] text-white font-bold uppercase tracking-[0.06em] text-[14px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>KIRIM INQUIRY VIA WHATSAPP</span>
              </button>

              {submitted && (
                <p className="text-xs font-semibold text-[#2d7a4f]">
                  Draft WhatsApp B2B udah dibuka! Kamu juga bisa langsung datang ke Jl. BKR 155
                  Senin–Sabtu.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
