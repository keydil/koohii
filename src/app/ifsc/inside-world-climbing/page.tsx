import React from "react";
import Link from "next/link";
import { SubpageBanner } from "@/components/SubpageBanner";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { NAV_ITEMS } from "@/data/siteContent";

export default function SiteIndexPage() {
  return (
    <div className="bg-white">
      <SubpageBanner title="INSIDE KOOHII · SITE INDEX" theme="silver" />

      <section className="py-12 lg:py-16">
        <div className="wc-container max-w-[1160px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="bg-[#f7f4ee] rounded-lg border border-[#e8e1d5] p-6"
              >
                <h2 className="text-[20px] font-bold uppercase tracking-[0.04em] text-[#0a1f16] pb-2 border-b border-[#e3dcd0]">
                  {item.label}
                </h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {item.href && (
                    <li>
                      <Link
                        href={item.href}
                        className="text-[15px] font-semibold text-[#2d7a4f] hover:text-[#ff6002] hover:underline"
                      >
                        {item.label} Overview &rarr;
                      </Link>
                    </li>
                  )}
                  {item.dropdown?.map((sub) => (
                    <li key={sub.href}>
                      <Link
                        href={sub.href}
                        className="text-[15px] font-semibold text-[#2d7a4f] hover:text-[#ff6002] hover:underline"
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
