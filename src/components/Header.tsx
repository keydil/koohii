"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Search, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandMark } from "./BrandMark";
import { useCart } from "./CartContext";
import { EDITORIAL_EASE } from "./ScrollReveal";
import { LanguageSwitcher, useLanguage } from "./LanguageContext";
import { getBrandIdentity } from "@/lib/brandConfig";

interface DrawerNavItem {
  id: string;
  labelEn: string;
  labelId: string;
  href?: string;
  children?: { labelEn: string; labelId: string; href: string }[];
}

const DRAWER_NAV_ITEMS: DrawerNavItem[] = [
  { id: "home", labelEn: "Home", labelId: "Beranda", href: "/" },
  {
    id: "shop",
    labelEn: "Shop",
    labelId: "Belanja",
    children: [
      { labelEn: "All Beans", labelId: "Semua Biji Kopi", href: "/shop" },
      {
        labelEn: "House Blends",
        labelId: "House Blend",
        href: "/shop?category=HOUSE+BLEND",
      },
      {
        labelEn: "Single Origin",
        labelId: "Single Origin",
        href: "/shop?category=SINGLE+ORIGIN",
      },
      {
        labelEn: "Green Beans",
        labelId: "Green Beans",
        href: "/shop?category=GREEN+BEANS",
      },
    ],
  },
  {
    id: "events",
    labelEn: "Events",
    labelId: "Event",
    children: [
      { labelEn: "All Events", labelId: "Semua Event", href: "/events" },
      {
        labelEn: "Coffee Origin Experience",
        labelId: "Coffee Origin Experience",
        href: "/events/coffee-origin-experience",
      },
      {
        labelEn: "Post Harvest Processing",
        labelId: "Post Harvest Processing",
        href: "/events/post-harvest-processing",
      },
    ],
  },
  { id: "news", labelEn: "News", labelId: "Berita", href: "/journal" },
  {
    id: "gallery",
    labelEn: "Gallery",
    labelId: "Galeri",
    children: [
      { labelEn: "Photos", labelId: "Foto", href: "/photos/index" },
      { labelEn: "Videos", labelId: "Video", href: "/videos/index" },
    ],
  },
  { id: "about", labelEn: "About Us", labelId: "Tentang Kami", href: "/about" },
  { id: "contact", labelEn: "Contact", labelId: "Kontak", href: "/outlets" },
];

function isPathActive(href: string, pathname: string): boolean {
  const base = href.split("?")[0].split("#")[0];
  if (pathname === base) return true;
  if (base === "/shop" && pathname.startsWith("/produk/")) return true;
  if (base === "/events" && pathname.startsWith("/events/")) return true;
  if (base === "/photos/index" && pathname.startsWith("/photos/")) return true;
  if (base === "/videos/index" && pathname.startsWith("/videos/")) return true;
  return false;
}

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { totalCount } = useCart();
  const { pick } = useLanguage();
  const brand = getBrandIdentity();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll position for Dual-Mode Navbar on Home (transparent overlay -> solid Rimba green)
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 44);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
    setOpenAccordion(null);
  }, [pathname]);

  // Lock body scroll & Escape key when drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKey);
    };
  }, [drawerOpen]);

  // Mode 1 = Transparent overlay over Hero (Home top); Mode 2 = Solid Rimba Green sticky bar
  const isOverlayMode = isHome && !scrolled;

  return (
    <>
      {/* Announcement Bar — Fixed 34px Single-Line Top Bar (Matches colombiacoffeeroasters.co.uk) */}
      {isHome && (
        <div className="relative z-50 h-[34px] bg-[#171513] text-white border-b border-white/10 flex items-center justify-center">
          <Link
            href="/shop"
            className="max-w-[1440px] w-full mx-auto px-3 text-center text-[10.5px] sm:text-[11.5px] font-medium uppercase tracking-[0.12em] sm:tracking-[0.14em] text-white/90 hover:text-[#ff7f33] transition-colors truncate"
          >
            <span className="sm:hidden">
              {pick(
                "DISANGRAI DI BANDUNG · AMBIL GRATIS JL. BKR 155",
                "ROASTED IN BANDUNG · FREE PICKUP JL. BKR 155"
              )}
            </span>
            <span className="hidden sm:inline">
              {pick(
                "DISANGRAI SEGAR DI BANDUNG · AMBIL GRATIS DI ROASTERY JL. BKR NO. 155 · BELANJA & EVENT",
                "FRESHLY ROASTED IN BANDUNG · FREE ROASTERY PICKUP AT JL. BKR NO. 155 · BEANS & EVENTS"
              )}
            </span>
          </Link>
        </div>
      )}

      {/* Dual-Mode Sticky Header (Hamburger-First on BOTH Desktop & Mobile!) */}
      <header
        className={[
          "fixed left-0 right-0 z-40 text-white transition-all duration-300 ease-out",
          isOverlayMode
            ? "top-[34px] h-[88px] lg:h-[118px] bg-gradient-to-b from-black/55 via-black/22 to-transparent border-b border-transparent"
            : "top-0 h-[72px] lg:h-[86px] bg-[#2c4330] border-b border-[#ebe0be]/15 shadow-[0_4px_20px_rgba(20,34,23,0.28)]",
        ].join(" ")}
      >
        <div className="max-w-[1440px] h-full mx-auto px-4 sm:px-6 lg:px-12 relative flex items-center justify-between gap-4">
          {/* LEFT: Clean 3-Line Hamburger Menu Button (Desktop + Mobile!) */}
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="-ml-1.5 w-11 h-11 inline-flex flex-col items-center justify-center gap-[5px] text-white hover:text-[#ff7f33] transition-colors cursor-pointer"
            aria-label={pick("Buka menu navigasi", "Open navigation menu")}
            aria-expanded={drawerOpen}
          >
            <span className="block w-[24px] h-[1.8px] bg-current rounded-full transition-transform" />
            <span className="block w-[24px] h-[1.8px] bg-current rounded-full transition-opacity" />
            <span className="block w-[24px] h-[1.8px] bg-current rounded-full transition-transform" />
          </button>

          {/* CENTER: Centered Javanica Logo */}
          <Link
            href="/"
            aria-label="Javanica Coffee & Roastery Homepage"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-0.5"
          >
            <div
              className={[
                "transition-transform duration-300",
                isOverlayMode ? "scale-[1.06] lg:scale-[1.16]" : "scale-100",
              ].join(" ")}
            >
              <BrandMark size="header" />
            </div>
            <span
              className={[
                "hidden sm:block text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#ebe0be]/85 transition-all duration-300",
                isOverlayMode ? "opacity-90 mt-0.5" : "opacity-0 h-0 overflow-hidden",
              ].join(" ")}
            >
              BANDUNG
            </span>
          </Link>

          {/* RIGHT: Utility Icons (Language pill on sm+, Search, Shopping Bag) */}
          <div className="flex items-center gap-3 sm:gap-4 lg:gap-5">
            <div className="hidden sm:block">
              <LanguageSwitcher compact />
            </div>

            <Link
              href="/search"
              aria-label={pick("Cari biji kopi & event", "Search coffee & events")}
              className={[
                "p-1.5 transition-colors",
                pathname === "/search"
                  ? "text-[#ff7f33]"
                  : "text-white/95 hover:text-[#ff7f33]",
              ].join(" ")}
            >
              <Search className="w-[20px] h-[20px] lg:w-[21px] lg:h-[21px]" strokeWidth={1.75} />
            </Link>

            <Link
              href="/keranjang"
              aria-label={pick("Buka keranjang belanja", "Open shopping bag")}
              className={[
                "relative p-1.5 transition-colors",
                pathname === "/keranjang"
                  ? "text-[#ff7f33]"
                  : "text-white/95 hover:text-[#ff7f33]",
              ].join(" ")}
            >
              <ShoppingBag className="w-[20px] h-[20px] lg:w-[21px] lg:h-[21px]" strokeWidth={1.75} />
              {totalCount > 0 && (
                <span className="absolute -top-0.5 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#bd4800] text-white text-[10px] font-bold flex items-center justify-center leading-none">
                  {totalCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Left Slide-In Navigation Drawer (Desktop & Mobile — Colombia Coffee Roasters Style) */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Dark Dimmed Backdrop */}
            <motion.div
              key="nav-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            {/* Crisp White Slide-In Drawer Panel (350px desktop / 88vw mobile) */}
            <motion.aside
              key="nav-drawer-panel"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              aria-label="Site navigation"
              className="fixed top-0 bottom-0 left-0 z-50 w-[min(350px,88vw)] bg-white text-[#1e3122] shadow-2xl flex flex-col"
            >
              {/* Drawer Top Bar */}
              <div className="px-6 py-4 border-b border-[#ebe5da] flex items-center justify-between gap-3">
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#bd4800]">
                    {brand.brandTop}
                  </span>
                  <span className="text-[11px] font-medium text-[#647169]">
                    Jl. BKR No. 155, Bandung
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label={pick("Tutup menu", "Close menu")}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-full text-[#1e3122] hover:bg-[#f4f1ea] hover:text-[#bd4800] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.8} />
                </button>
              </div>

              {/* Main Drawer Navigation Links */}
              <nav className="flex-1 overflow-y-auto px-6 py-2">
                <ul className="divide-y divide-[#ece6dc]">
                  {DRAWER_NAV_ITEMS.map((item) => {
                    const label = pick(item.labelId, item.labelEn);

                    if (item.children) {
                      const expanded = openAccordion === item.id;
                      const anyChildActive = item.children.some((c) =>
                        isPathActive(c.href, pathname)
                      );

                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() =>
                              setOpenAccordion(expanded ? null : item.id)
                            }
                            aria-expanded={expanded}
                            className="w-full py-4 flex items-center justify-between gap-3 text-left cursor-pointer group"
                          >
                            <span
                              className={[
                                "text-[16px] font-semibold tracking-[0.02em] transition-colors",
                                anyChildActive || expanded
                                  ? "text-[#bd4800]"
                                  : "text-[#1e3122] group-hover:text-[#bd4800]",
                              ].join(" ")}
                            >
                              {label}
                            </span>
                            <ChevronDown
                              className={[
                                "w-4 h-4 text-[#647169] transition-transform duration-200",
                                expanded ? "rotate-180 text-[#bd4800]" : "",
                              ].join(" ")}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {expanded && (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                                className="overflow-hidden pl-4 pb-3 space-y-2.5"
                              >
                                {item.children.map((child) => {
                                  const childActive = isPathActive(child.href, pathname);
                                  return (
                                    <li key={child.href}>
                                      <Link
                                        href={child.href}
                                        onClick={() => setDrawerOpen(false)}
                                        className={[
                                          "block text-[14.5px] transition-colors",
                                          childActive
                                            ? "font-semibold text-[#bd4800]"
                                            : "text-[#5c6961] hover:text-[#1e3122]",
                                        ].join(" ")}
                                      >
                                        {pick(child.labelId, child.labelEn)}
                                      </Link>
                                    </li>
                                  );
                                })}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </li>
                      );
                    }

                    const active = item.href ? isPathActive(item.href, pathname) : false;
                    return (
                      <li key={item.id}>
                        <Link
                          href={item.href || "/"}
                          onClick={() => setDrawerOpen(false)}
                          className={[
                            "block py-4 text-[16px] font-semibold tracking-[0.02em] transition-colors",
                            active
                              ? "text-[#bd4800]"
                              : "text-[#1e3122] hover:text-[#bd4800]",
                          ].join(" ")}
                        >
                          {label}
                        </Link>
                      </li>
                    );
                  })}

                  {/* Quick Bag Row inside Drawer */}
                  <li>
                    <Link
                      href="/keranjang"
                      onClick={() => setDrawerOpen(false)}
                      className="py-4 flex items-center justify-between text-[15px] font-medium text-[#5c6961] hover:text-[#bd4800] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <ShoppingBag className="w-4 h-4" />
                        <span>{pick("Keranjang Belanja", "Shopping Bag")}</span>
                      </span>
                      {totalCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-[#bd4800] text-white text-[11px] font-bold tabular-nums">
                          {totalCount}
                        </span>
                      )}
                    </Link>
                  </li>
                </ul>
              </nav>

              {/* Drawer Footer: Language Toggle + Social Row */}
              <div className="px-6 py-4 border-t border-[#ebe5da] bg-[#faf8f4] space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#647169]">
                    {pick("BAHASA", "LANGUAGE")}
                  </span>
                  <div className="bg-[#2c4330] rounded-full p-0.5">
                    <LanguageSwitcher compact />
                  </div>
                </div>

                <div className="flex items-center gap-4 text-[12px] font-semibold text-[#55635a]">
                  <a
                    href={`https://www.instagram.com/${brand.instagramHandle}/`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#bd4800] transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href={brand.marketplaces.tokopedia}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#bd4800] transition-colors"
                  >
                    Tokopedia
                  </a>
                  <a
                    href={brand.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#bd4800] transition-colors"
                  >
                    Maps
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
