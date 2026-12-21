import type { Metadata } from "next";
import "./globals.css";
import { SITE_META } from "@/data/siteContent";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: SITE_META.title,
  description: SITE_META.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* General Sans from Fontshare — exact typeface family used on worldclimbing.com */}
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=general-sans@300,301,400,500,501,600,700&display=swap"
        />
      </head>
      <body className="antialiased bg-white text-[#171717]">
        <div className="min-h-screen flex flex-col bg-white text-[#171717]">
          <Header />
          <main className="flex-1 pt-[76px] lg:pt-[100px]">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
