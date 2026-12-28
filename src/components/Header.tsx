"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Search, ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandMark } from "./BrandMark";
import { JAVANICA_NAV_ITEMS, NavEntry } from "@/data/javanicaContent";
import { useCart } from "./CartContext";
import { EDITORIAL_EASE } from "./ScrollReveal";
import { CoffeeBeanBackdrop } from "./CoffeeBeanBackdrop";
import { LanguageSwitcher, useLanguage } from "./LanguageContext";

const NAV_LABELS_ID: Record<string, string> = {
  HOME: "BERANDA",
  SHOP: "BELANJA",
  EVENTS: "EVENT",
  NEWS: "BERITA",
  GALLERY: "GALERI",
  PHOTOS: "FOTO",
  VIDEOS: "VIDEOS",
  "ABOUT US": "TENTANG KAMI",
  CONTACT: "KONTAK",
};

function isSubHrefActive(subHref: string, pathname: string): boolean {
  const base = subHref.split("#")[0];
  if (pathname === base) return true;
  if (base === "/photos/index" && pathname.startsWith("/photos/")) return true;
  if (base === "/videos/index" && pathname.startsWith("/videos/")) return true;
  return false;
}

function isNavItemActive(item: NavEntry, pathname: string): boolean {
  if (item.href) {
    if (pathname === item.href) return true;
    if (item.href === "/shop" && pathname.startsWith("/produk/")) return true;
    if (item.href === "/events" && pathname.startsWith("/events/")) return true;
  }
  if (item.dropdown) {
    return item.dropdown.some((sub) => isSubHrefActive(sub.href, pathname));
  }
  return false;
}

export function Header() {
  const pathname = usePathname();
  const { totalCount } = useCart();
  const { lang, pick } = useLanguage();
  const navLabel = (enLabel: string) =>
    lang === "id" ? NAV_LABELS_ID[enLabel] || enLabel : enLabel;
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileAccordion(null);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      setMobileAccordion(null);
    }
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
      <header className="fixed top-0 left-0 right-0 z-50 h-[76px] lg:h-[100px] bg-[#2c4330] text-white flex items-center shadow-[0_2px_14px_rgba(30,49,34,0.28)] border-b border-[#ebe0be]/15">
        <div ref={navRef} className="wc-container relative flex items-center justify-between gap-4">
          {/* Mobile Left: Framer Motion Morphing Hamburger Button (≡ <-> ×) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden -ml-1.5 w-10 h-10 flex flex-col items-center justify-center gap-[5px] text-white hover:text-[#ff7f33] transition-colors cursor-pointer"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
          >
            <motion.span
              animate={mobileOpen ? { y: 7, rotate: 45 } : { y: 0, rotate: 0 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className="block w-[22px] h-[2px] rounded-full bg-current origin-center"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.18 }}
              className="block w-[22px] h-[2px] rounded-full bg-current"
            />
            <motion.span
              animate={mobileOpen ? { y: -7, rotate: -45 } : { y: 0, rotate: 0 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className="block w-[22px] h-[2px] rounded-full bg-current origin-center"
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

            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-3.5 xl:gap-5 2xl:gap-6">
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
                          "relative inline-flex items-center gap-1 py-2 text-[13.5px] xl:text-[15.5px] 2xl:text-[17px]",
                          "font-semibold uppercase leading-[40px] tracking-[0.5px] transition-colors cursor-pointer whitespace-nowrap",
                          isOpen ? "text-[#ff6002]" : "text-white hover:text-[#ff7f33]",
                        ].join(" ")}
                      >
                        {navLabel(item.label)}
                        {isActive && (
                          <span
                            className="absolute left-0 right-0 bottom-1 h-[3px] bg-[#ff6002]"
                            aria-hidden="true"
                          />
                        )}
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                            className="absolute top-full -left-4 pt-0 z-50"
                          >
                            <div className="min-w-[230px] p-6 bg-[#2c4330] -skew-x-[11deg] origin-top flex flex-col gap-3 shadow-2xl border-t-2 border-[#ff6002]">
                              {item.dropdown.map((sub) => {
                                const subActive = isSubHrefActive(sub.href, pathname);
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
                                    {navLabel(sub.label)}
                                  </Link>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href || "/"}
                    className={[
                      "relative py-2 text-[13.5px] xl:text-[15.5px] 2xl:text-[17px] font-semibold uppercase leading-[40px] tracking-[0.5px] transition-colors whitespace-nowrap",
                      isActive ? "text-[#ff7f33]" : "text-white hover:text-[#ff7f33]",
                    ].join(" ")}
                  >
                    {navLabel(item.label)}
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

          {/* Right Actions: Clean Minimalist Cart Icon + Search + (Desktop) ID|EN Switcher */}
          <div className="flex items-center gap-3.5 sm:gap-5">
            <Link
              href="/keranjang"
              aria-label={pick("Buka halaman keranjang belanja", "Open shopping cart")}
              className={[
                "relative p-1 transition-colors",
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
              aria-label={pick("Cari biji kopi dan menu bar", "Search beans and bar menu")}
            >
              <Search className="w-[21px] h-[21px] lg:w-5 lg:h-5" strokeWidth={2} />
            </Link>

            <div className="hidden lg:block">
              <LanguageSwitcher compact />
            </div>
          </div>
        </div>
      </header>

      {/* Framer Motion Animated Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="fixed inset-0 top-[76px] z-40 bg-[#2c4330] text-white overflow-y-auto lg:hidden p-6"
          >
            <CoffeeBeanBackdrop variant="banner" />
            <div className="relative z-10 flex items-center justify-between pb-4 mb-2 border-b border-white/15">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#ebe0be]/85">
                {pick("PILIH BAHASA", "LANGUAGE")}
              </span>
              <LanguageSwitcher />
            </div>
            <motion.nav
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.055, delayChildren: 0.04 } },
              }}
              className="relative z-10 flex flex-col gap-1"
            >
              {JAVANICA_NAV_ITEMS.map((item) => {
                const isActive = isNavItemActive(item, pathname);

                if (item.dropdown) {
                  const expanded = mobileAccordion === item.label;
                  return (
                    <motion.div
                      key={item.label}
                      variants={{
                        hidden: { opacity: 0, x: -16 },
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: { duration: 0.35, ease: EDITORIAL_EASE },
                        },
                      }}
                      className="border-b border-white/10 pb-1"
                    >
                      <button
                        type="button"
                        onClick={() => setMobileAccordion(expanded ? null : item.label)}
                        className="w-full flex items-center justify-between py-3.5 text-[18px] font-semibold uppercase tracking-[0.6px] text-left cursor-pointer"
                      >
                        <span className={expanded || isActive ? "text-[#ff6002]" : "text-white"}>
                          {navLabel(item.label)}
                        </span>
                        <motion.span
                          animate={{ rotate: expanded ? 180 : 0 }}
                          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                        >
                          <ChevronDown
                            className={`w-5 h-5 ${expanded ? "text-[#ff6002]" : ""}`}
                          />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {expanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-col gap-2.5 pl-4 pb-3.5 pt-0.5">
                              {item.dropdown.map((sub) => (
                                <Link
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={() => setMobileOpen(false)}
                                  className={[
                                    "text-[16px] italic uppercase font-medium transition-colors",
                                    isSubHrefActive(sub.href, pathname)
                                      ? "text-[#ff6002]"
                                      : "text-[#e8dec8] hover:text-[#ff7f33]",
                                  ].join(" ")}
                                >
                                  {navLabel(sub.label)}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={item.label}
                    variants={{
                      hidden: { opacity: 0, x: -16 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.35, ease: EDITORIAL_EASE },
                      },
                    }}
                    className="border-b border-white/10"
                  >
                    <Link
                      href={item.href || "/"}
                      onClick={() => setMobileOpen(false)}
                      className={[
                        "block py-3.5 text-[18px] font-semibold uppercase tracking-[0.6px] transition-colors",
                        isActive ? "text-[#ff6002]" : "text-white hover:text-[#ff7f33]",
                      ].join(" ")}
                    >
                      {navLabel(item.label)}
                    </Link>
                  </motion.div>
                );
              })}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
