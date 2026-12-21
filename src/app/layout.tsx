import type { Metadata } from "next";
import "./globals.css";
import { getBrandIdentity } from "@/lib/brandConfig";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/components/CartContext";
import { FloatingCheckoutBar } from "@/components/FloatingCheckoutBar";
import { NavigationProgressBar } from "@/components/NavigationProgressBar";

const brand = getBrandIdentity();

export const metadata: Metadata = {
  title: brand.title,
  description: brand.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=general-sans@300,301,400,500,501,600,700&display=swap"
        />
      </head>
      <body className="antialiased bg-white text-[#171513]" suppressHydrationWarning>
        <CartProvider>
          <NavigationProgressBar />
          <div className="min-h-screen flex flex-col bg-white text-[#171513]">
            <Header />
            <main className="flex-1 pt-[76px] lg:pt-[100px]">{children}</main>
            <Footer />
          </div>
          <FloatingCheckoutBar />
        </CartProvider>
      </body>
    </html>
  );
}
