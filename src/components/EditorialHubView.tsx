import React from "react";
import { SubpageBanner } from "@/components/SubpageBanner";
import { SkewedButton } from "@/components/SkewedButton";
import { PartnersSection } from "@/components/GalleriesAndPartnersSections";
import { EditorialPageConfig } from "@/data/subpagesData";

export function EditorialHubView({ config }: { config: EditorialPageConfig }) {
  return (
    <div className="bg-white">
      <SubpageBanner
        title={config.bannerTitle}
        subtitle={config.subtitle}
        theme={config.accent}
      />

      <section className="py-12 lg:py-16">
        <div className="wc-container max-w-[1260px]">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 lg:gap-14 items-start">
            <div>
              <p className="text-[19px] lg:text-[21px] font-medium leading-[160%] text-[#0a1f16]">
                {config.intro}
              </p>

              <div className="mt-10 flex flex-col gap-10">
                {config.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h2 className="text-[22px] lg:text-[26px] font-bold uppercase tracking-[0.03em] text-[#0a1f16] pb-2 border-b border-[#e3dcd0]">
                      {sec.heading}
                    </h2>
                    <div className="mt-4 flex flex-col gap-3 text-[16px] leading-[170%] text-[#2a332d]">
                      {sec.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                    {sec.bullets && (
                      <ul className="mt-4 flex flex-col gap-2.5 text-[16px] text-[#2a332d] list-disc pl-5 marker:text-[#2d7a4f]">
                        {sec.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <aside className="bg-[#f7f4ee] rounded-lg p-6 lg:p-7 border border-[#e8e1d5]">
              <h3 className="text-[17px] font-bold uppercase tracking-[0.06em] text-[#0a1f16]">
                {config.sidebarTitle}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#4c524e]">
                {config.sidebarBody}
              </p>
              <div className="mt-6">
                <SkewedButton href={config.sidebarCta.href} size="sm">
                  {config.sidebarCta.label}
                </SkewedButton>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <PartnersSection />
    </div>
  );
}
