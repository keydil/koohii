"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { CATERING_PACKAGES } from "@/data/fnbContent";
import { getBrandIdentity } from "@/lib/brandConfig";

export default function PartnershipPage() {
  const brand = getBrandIdentity();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [inquiryType, setInquiryType] = useState("Coffee Cart Catering");
  const [cups, setCups] = useState("100 – 250 Cups");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const text = [
      `Halo ${brand.brandTop} Partnership Team!`,
      `Nama: ${name || "-"}`,
      `Brand / Event: ${company || "-"}`,
      `Kebutuhan: ${inquiryType} (${cups})`,
      notes ? `Detail: ${notes}` : "",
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
        title="PARTNERSHIP & CATERING"
        subtitle="MOBILE COFFEE CART · WHOLESALE BEANS & MATCHA · COLLABORATIONS"
        theme="boulder"
        variant="tall-slanted"
      />

      {/* Catering Packages */}
      <section className="py-12 lg:py-16">
        <div className="wc-container">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#2d7a4f]">
              EVENT COFFEE &amp; MATCHA BAR
            </span>
            <h2 className="mt-1 text-[30px] lg:text-[42px] font-bold uppercase text-[#0a1f16]">
              COFFEE CART PACKAGES
            </h2>
            <p className="mt-2 text-[16px] text-[#4c524e]">
              Bring fresh espresso, Kyoto pour-over, and stone-milled Uji matcha directly to your
              office, wedding, or pop-up activation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {CATERING_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white rounded-xl border border-[#e8e1d5] shadow-md p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded bg-[#f7f4ee] text-[#2d7a4f] text-[11px] font-bold uppercase tracking-wider">
                    {pkg.cups} · {pkg.duration}
                  </span>
                  <h3 className="mt-4 text-[22px] font-bold text-[#0a1f16]">{pkg.name}</h3>
                  <p className="mt-1 text-sm text-[#5b6961]">{pkg.idealFor}</p>
                  <div className="mt-4 text-[28px] font-bold text-[#ff6002]">
                    {pkg.priceFrom}
                  </div>
                  <hr className="my-5 border-[#ebe4d9]" />
                  <ul className="flex flex-col gap-3 text-[14px] text-[#2a332d]">
                    {pkg.includes.map((inc) => (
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
                  REQUEST QUOTE
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wholesale & Inquiry Form */}
      <section id="wholesale" className="py-12 lg:py-16 bg-[#f7f4ee]">
        <div id="inquiry" className="wc-container max-w-[1180px] scroll-mt-[120px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#ff6002]">
                WHOLESALE · B2B · FRANCHISE
              </span>
              <h2 className="mt-2 text-[30px] lg:text-[40px] font-bold uppercase text-[#0a1f16] leading-tight">
                LET&apos;S BREW SOMETHING GREAT TOGETHER
              </h2>
              <p className="mt-4 text-[16px] leading-[170%] text-[#2a332d]">
                Whether you run a café seeking freshly roasted weekly house blends &amp; ceremonial
                Uji matcha, or want to explore opening a partner bar in your city, our roastery team
                supports you with barista training, calibration, and supply consistency.
              </p>
              <ul className="mt-6 flex flex-col gap-3 text-[15px] text-[#0a1f16] font-medium">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#2d7a4f]" />
                  Weekly roasted wholesale coffee beans (1kg – 50kg)
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#2d7a4f]" />
                  Direct-import Kyoto ceremonial matcha &amp; hojicha supply
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#2d7a4f]" />
                  Barista menu R&amp;D, machine setup &amp; sensory coaching
                </li>
              </ul>
            </div>

            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-xl border border-[#e8e1d5] shadow-md p-7 lg:p-8 flex flex-col gap-4"
            >
              <h3 className="text-[20px] font-bold uppercase text-[#0a1f16]">
                PARTNERSHIP INQUIRY
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5b6961] mb-1.5">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full h-11 px-3.5 rounded border border-[#d6cfc3] text-sm focus:outline-none focus:border-[#ff6002]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5b6961] mb-1.5">
                    COMPANY / EVENT
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Cafe, brand, or event name"
                    className="w-full h-11 px-3.5 rounded border border-[#d6cfc3] text-sm focus:outline-none focus:border-[#ff6002]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5b6961] mb-1.5">
                    INQUIRY TYPE
                  </label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full h-11 px-3 rounded border border-[#d6cfc3] text-sm bg-white focus:outline-none focus:border-[#2d7a4f]"
                  >
                    <option>Coffee Cart Catering</option>
                    <option>Wholesale Beans &amp; Matcha</option>
                    <option>Bottled Coffee &amp; Tea Box</option>
                    <option>Outlet Partnership / Franchise</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5b6961] mb-1.5">
                    ESTIMATED SCALE
                  </label>
                  <select
                    value={cups}
                    onChange={(e) => setCups(e.target.value)}
                    className="w-full h-11 px-3 rounded border border-[#d6cfc3] text-sm bg-white focus:outline-none focus:border-[#2d7a4f]"
                  >
                    <option>Under 100 Cups</option>
                    <option>100 – 250 Cups</option>
                    <option>250 – 500+ Cups</option>
                    <option>Monthly Wholesale Supply</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#5b6961] mb-1.5">
                  DATE, LOCATION &amp; NOTES
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your event date, city, or preferred menu..."
                  className="w-full p-3.5 rounded border border-[#d6cfc3] text-sm focus:outline-none focus:border-[#ff6002]"
                />
              </div>

              <button
                type="submit"
                className="mt-2 py-3.5 px-6 rounded bg-[#ff6002] hover:bg-[#ff7f33] text-white font-bold uppercase tracking-[0.06em] text-[14px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>SEND INQUIRY VIA WHATSAPP</span>
              </button>

              {submitted && (
                <p className="text-xs font-semibold text-[#2d7a4f]">
                  WhatsApp inquiry draft opened! Our team typically replies within 2 hours.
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
