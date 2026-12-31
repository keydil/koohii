import type { Metadata } from "next";
import "./globals.css";
import { getBrandIdentity } from "@/lib/brandConfig";
import { SITE_URL } from "@/lib/metaPixel";
import { Header } from "@/components/Header";
import { MainShell } from "@/components/MainShell";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/components/CartContext";
import { NavigationProgressBar } from "@/components/NavigationProgressBar";
import { MetaPixel } from "@/components/MetaPixel";
import { MotionProvider } from "@/components/ScrollReveal";
import { LanguageProvider } from "@/components/LanguageContext";

const brand = getBrandIdentity();
const fbDomainVerification = process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: brand.title,
    template: "%s | Javanica Coffee & Roastery Bandung",
  },
  description: brand.description,
  keywords: [
    "Javanica Coffee Bandung",
    "Javanica Coffee Roastery",
    "Biji Kopi Bandung",
    "Roasted Coffee Beans Jawa Barat",
    "House Blend Espresso Bandung",
    "Single Origin Manglayang Papandayan Garut",
    "Roastery Jl BKR 155 Bandung",
    "Supplier Biji Kopi Cafe B2B",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: "Javanica Coffee & Roastery",
    title: brand.title,
    description: brand.description,
    images: [
      {
        url: "/images/hero-matcha-latte.jpg",
        width: 1200,
        height: 630,
        alt: "Javanica Coffee & Roastery Bandung — Freshly Roasted West Java Beans & Matcha Bar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: brand.title,
    description: brand.description,
    images: ["/images/hero-matcha-latte.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(fbDomainVerification
    ? { other: { "facebook-domain-verification": fbDomainVerification } }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=general-sans@300,301,400,500,501,600,700&display=swap"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Gelasio:wght@600;700&family=Red+Hat+Mono:wght@500;600&display=swap"
        />
      </head>
      <body className="antialiased bg-white text-[#171513]" suppressHydrationWarning>
        <MetaPixel />
        <MotionProvider>
          <LanguageProvider>
            <CartProvider>
              <NavigationProgressBar />
              <div className="min-h-screen flex flex-col bg-white text-[#171513]">
                <Header />
                <MainShell>{children}</MainShell>
                <Footer />
              </div>
            </CartProvider>
          </LanguageProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
