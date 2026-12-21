"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Search, ShoppingBag } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { JAVANICA_NAV_ITEMS, NavEntry } from "@/data/javanicaContent";
import { useCart } from "./CartContext";

function isNavItemActive(item: NavEntry, pathname: string): boolean {
  if (item.href && pathname === item.href) return true;
  if (item.dropdown) {
    return item.dropdown.some((sub) => pathname === sub.href.split("#")[0]);
  }
  return false;
}

export function Header() {
  const pathname = usePathname();
  const { totalCount } = useCart();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-[76px] lg:h-[100px] bg-[#0e291e] text-white flex items-center shadow-[0_2px_14px_rgba(10,31,22,0.34)] border-b border-white/5">
        <div ref={navRef} className="wc-container relative flex items-center justify-between gap-4">
          {/* Mobile Left: Animated Morphing Hamburger Button (≡ <-> ×) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden -ml-1.5 w-10 h-10 flex flex-col items-center justify-center gap-[5px] text-white hover:text-[#ff7f33] transition-colors cursor-pointer"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
          >
            <span
              className={`block w-[22px] h-[2px] rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center ${
                mobileOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block w-[22px] h-[2px] rounded-full bg-current transition-all duration-200 ${
                mobileOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
              }`}
            />
            <span
              className={`block w-[22px] h-[2px] rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center ${
                mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>

          {/* Center Logo on Mobile | Left Logo + Desktop Nav on lg+ */}
          <div className="flex items-center gap-4 xl:gap-7">
            <Link
              href="/"
              className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 lg:mr-2 shrink-0"
              aria-label="Javanica Coffee & Roastery Homepage"
            >
              <BrandMark size="header" />
            </Link>

            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
              {JAVANICA_NAV_ITEMS.map((item) => {
                const isOpen = openDropdown === item.label;
                const isActive = isNavItemActive(item, pathname);

                if (item.dropdown) {
                  return (
                    <div
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => setOpenDropdown(item.label)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                        aria-expanded={isOpen}
                        className={[
                          "relative inline-flex items-center gap-1 py-2 text-[15px] xl:text-[17px] 2xl:text-[18px]",
                          "font-semibold uppercase leading-[40px] tracking-[0.6px] transition-colors cursor-pointer whitespace-nowrap",
                          isOpen ? "text-[#ff6002]" : "text-white hover:text-[#ff7f33]",
                        ].join(" ")}
                      >
                        {item.label}
                        {isActive && (
                          <span
                            className="absolute left-0 right-0 bottom-1 h-[3px] bg-[#ff6002]"
                            aria-hidden="true"
                          />
                        )}
                      </button>

                      {isOpen && (
                        <div className="absolute top-full -left-4 pt-0 z-50">
                          <div className="min-w-[230px] p-6 bg-[#0e291e] -skew-x-[11deg] origin-top flex flex-col gap-3 shadow-2xl border-t-2 border-[#ff6002]">
                            {item.dropdown.map((sub) => {
                              const subActive = pathname === sub.href;
                              return (
                                <Link
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={() => setOpenDropdown(null)}
                                  className={[
                                    "skew-x-[11deg] text-[16px] xl:text-[17px] font-medium italic uppercase leading-[24px] tracking-[0.03em] transition-colors whitespace-nowrap",
                                    subActive
                                      ? "text-[#ff6002]"
                                      : "text-[#f5efe4] hover:text-[#ff7f33]",
                                  ].join(" ")}
                                >
                                  {sub.label}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href || "/"}
                    className={[
                      "relative py-2 text-[15px] xl:text-[17px] 2xl:text-[18px] font-semibold uppercase leading-[40px] tracking-[0.6px] transition-colors whitespace-nowrap",
                      isActive ? "text-[#ff7f33]" : "text-white hover:text-[#ff7f33]",
                    ].join(" ")}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className="absolute left-0 right-0 bottom-1 h-[3px] bg-[#ff6002]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Actions: Mobile = minimal Cart + Search icons | Desktop = Search + Skewed KERANJANG */}
          <div className="flex items-center gap-3.5 sm:gap-5">
            <Link
              href="/keranjang"
              aria-label="Buka halaman keranjang belanja"
              className={[
                "lg:hidden relative p-1 transition-colors",
                pathname === "/keranjang"
                  ? "text-[#ff6002]"
                  : "text-white/90 hover:text-[#ff7f33]",
              ].join(" ")}
            >
              <ShoppingBag className="w-[21px] h-[21px]" strokeWidth={1.9} />
              {totalCount > 0 && (
                <span className="absolute -top-1 -right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#ff6002] text-white text-[10px] font-bold flex items-center justify-center leading-none">
                  {totalCount}
                </span>
              )}
            </Link>

            <Link
              href="/search"
              className={[
                "inline-flex items-center gap-1.5 text-[15px] font-semibold uppercase tracking-[0.5px] transition-colors p-1 lg:p-0",
                pathname === "/search"
                  ? "text-[#ff6002]"
                  : "text-white/90 hover:text-[#ff7f33]",
              ].join(" ")}
              aria-label="Search beans and bar menu"
            >
              <Search className="w-[21px] h-[21px] lg:w-5 lg:h-5" strokeWidth={2} />
            </Link>

            <Link
              href="/keranjang"
              aria-label="Buka halaman keranjang belanja"
              className="hidden lg:inline-flex relative items-center gap-2 py-2 px-4 before:content-[''] before:absolute before:inset-0 before:-skew-x-12 before:bg-[#ff6002] hover:before:bg-[#ff7f33] before:transition-colors text-white font-semibold uppercase text-[13px] xl:text-[15px] tracking-[0.05em] whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4 relative z-10" strokeWidth={2.3} />
              <span className="relative z-10">KERANJANG</span>
              {totalCount > 0 && (
                <span className="relative z-10 ml-0.5 px-1.5 py-0.5 text-[11px] leading-none rounded-full bg-[#0e291e] text-[#ff7f33] font-bold">
                  {totalCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Smooth Animated Mobile Menu Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={[
          "fixed inset-0 top-[76px] z-40 bg-[#0e291e]/98 backdrop-blur-md text-white overflow-y-auto lg:hidden p-6",
          "transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          mobileOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-3 pointer-events-none",
        ].join(" ")}
      >
        <nav className="flex flex-col gap-1">
          {JAVANICA_NAV_ITEMS.map((item, idx) => {
            const isActive = isNavItemActive(item, pathname);
            const itemDelay = mobileOpen ? `${50 + idx * 40}ms` : "0ms";
            const itemMotion = mobileOpen
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-2";

            if (item.dropdown) {
              const expanded = mobileAccordion === item.label;
              return (
                <div
                  key={item.label}
                  style={{ transitionDelay: itemDelay }}
                  className={`border-b border-white/10 pb-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${itemMotion}`}
                >
                  <button
                    type="button"
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => setMobileAccordion(expanded ? null : item.label)}
                    className="w-full flex items-center justify-between py-3.5 text-[18px] font-semibold uppercase tracking-[0.6px] text-left cursor-pointer"
                  >
                    <span className={expanded || isActive ? "text-[#ff6002]" : "text-white"}>
                      {item.label}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-300 ease-out ${
                        expanded ? "rotate-180 text-[#ff6002]" : ""
                      }`}
                    />
                  </button>

                  {/* Smooth Grid-Row Accordion */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="flex flex-col gap-2.5 pl-4 pb-3.5 pt-0.5">
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            tabIndex={mobileOpen && expanded ? 0 : -1}
                            onClick={() => setMobileOpen(false)}
                            className={[
                              "text-[16px] italic uppercase font-medium transition-colors",
                              pathname === sub.href
                                ? "text-[#ff6002]"
                                : "text-[#e8dec8] hover:text-[#ff7f33]",
                            ].join(" ")}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href || "/"}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                style={{ transitionDelay: itemDelay }}
                className={[
                  "py-3.5 border-b border-white/10 text-[18px] font-semibold uppercase tracking-[0.6px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  itemMotion,
                  isActive ? "text-[#ff6002]" : "text-white hover:text-[#ff7f33]",
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
