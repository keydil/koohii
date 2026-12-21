import React from "react";
import Link from "next/link";
import { SubpageBanner } from "@/components/SubpageBanner";
import { SkewedButton } from "@/components/SkewedButton";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";

export default function RoasteryFlagshipPage() {
  return (
    <div className="bg-white">
      <SubpageBanner
        title="KOOHII ROASTERY"
        subtitle="KIYOSUMI-SHIRAKAWA TOKYO · SENOPATI JAKARTA"
        theme="boulder"
      />

      <section className="py-12 lg:py-16">
        <div className="wc-container max-w-[1260px]">
          <div className="grid grid-cols-1 lg:grid-cols-[65%_35%] gap-10 lg:gap-14 items-start">
            <div className="flex flex-col gap-6 text-[16px] lg:text-[17px] leading-[175%] text-[#2a332d]">
              <p className="text-[19px] lg:text-[21px] font-semibold text-[#0a1f16] leading-[155%]">
                Built around a matte-black 15kg cast-iron drum roaster and a calm cedar tasting bar,
                Koohii Roastery is where raw green micro-lots become vibrant everyday rituals.
              </p>

              <p>
                Every Tuesday and Friday morning, our roasters profile direct-trade harvests from
                Aceh Gayo, Kintamani, Ethiopia, and Colombia—serving them across{" "}
                <Link href="/boulder/index" className="text-[#2d7a4f] underline font-semibold">
                  Espresso
                </Link>
                ,{" "}
                <Link href="/speed/index" className="text-[#2d7a4f] underline font-semibold">
                  Pour Over
                </Link>
                , and{" "}
                <Link href="/para-climbing/index" className="text-[#2d7a4f] underline font-semibold">
                  Kyoto Cold Brew
                </Link>
                .
              </p>

              <div className="pt-2">
                <h3 className="text-[20px] font-medium uppercase tracking-[0.06em] text-[#0a1f16] mb-3">
                  THE FLAGSHIP BAR
                </h3>
                <p>
                  Designed with warm Japanese timber, dark tea-leaf plaster walls, and signature{" "}
                  <span className="font-bold text-[#ff6002]">#ff6002</span> Mashiko ceramic vessels,
                  our slow bar lets guests sit directly across from the brewer and watch every gram
                  and degree of extraction.
                </p>
              </div>

              <div className="pt-2">
                <h3 className="text-[20px] font-medium uppercase tracking-[0.06em] text-[#0a1f16] mb-3">
                  OPENING HOURS &amp; CUPPING
                </h3>
                <p>
                  Open daily 07:00 – 20:00. Public sensory cuppings run every Saturday at 10:00 AM.
                  Check seasonal pop-ups and workshops on the{" "}
                  <Link href="/calendar/index" className="text-[#2d7a4f] underline font-semibold">
                    Koohii Events Calendar
                  </Link>
                  .
                </p>
              </div>
            </div>

            <aside className="bg-[#f7f4ee] rounded-lg border border-[#e8e1d5] p-8 flex flex-col items-center text-center">
              <div className="w-40 h-40 rounded-full bg-[#0e291e] text-white flex flex-col items-center justify-center shadow-lg border-4 border-[#ff6002]">
                <span className="text-[32px] font-extrabold tracking-tight leading-none text-[#ff6002]">
                  KOOHII
                </span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#7ad09d]">
                  ROAST LAB · コーヒー
                </span>
              </div>
              <p className="mt-5 text-[14px] text-[#4c524e] leading-relaxed">
                Small-Batch Specialty Roastery · Freshly Roasted Tuesdays &amp; Fridays · Direct Trade
                Micro-Lots.
              </p>
              <div className="mt-6">
                <SkewedButton href="/calendar/index" size="sm">
                  Book Cupping Seat
                </SkewedButton>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="wc-container max-w-[1260px] mb-12">
        <figure className="relative rounded-lg overflow-hidden aspect-[16/7] bg-[#0e291e]">
          <img
            src="/images/hero.jpg"
            alt="Koohii Flagship Coffee & Matcha Counter"
            className="w-full h-full object-cover"
          />
          <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-5 text-white text-sm font-medium">
            Morning pour-over &amp; ceremonial matcha service at Koohii Kiyosumi-Shirakawa
          </figcaption>
        </figure>
      </section>

      <section className="py-10 lg:py-14 bg-[#f7f4ee]">
        <div className="wc-container max-w-[1260px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#ff6002]">
                HEAD ROASTER NOTE
              </span>
              <h2 className="mt-2 text-[26px] lg:text-[32px] font-bold uppercase text-[#0a1f16] leading-tight">
                ROASTED LIGHT FOR CLARITY, SERVED WARM WITH HEART
              </h2>
              <p className="mt-4 text-[16px] leading-[170%] text-[#2a332d]">
                Our goal isn&apos;t to hide a bean behind dark smoke—it&apos;s to reveal the citrus,
                jasmine, and brown-sugar sweetness already nurtured by the farmer.
              </p>
            </div>

            <blockquote className="bg-white rounded-lg p-7 lg:p-8 border-l-4 border-[#ff6002] shadow-sm">
              <p className="text-[20px] lg:text-[23px] font-semibold italic leading-[150%] text-[#0a1f16]">
                &ldquo;When a morning espresso carries the brightness of ripe persimmon and ends as
                calmly as a bowl of Uji sencha, you know the roast did its job.&rdquo;
              </p>
              <footer className="mt-4 text-sm font-bold uppercase tracking-[0.08em] text-[#2d7a4f]">
                — HARUTO TAKAHASHI · HEAD ROASTER, KOOHII
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
