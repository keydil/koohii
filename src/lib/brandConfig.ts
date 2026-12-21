import { BrandIdentity, DEFAULT_BRAND } from "@/data/javanicaContent";

/**
 * Brand Config Adapter for Javanica Coffee & Roastery
 * --------------------------------------------------------------------------
 * Uses real public Javanica Bandung details as default, while still allowing
 * private WhatsApp / marketplace overrides via .env.local (gitignored).
 */
export function getBrandIdentity(): BrandIdentity {
  return {
    ...DEFAULT_BRAND,
    brandTop: process.env.NEXT_PUBLIC_BRAND_TOP || DEFAULT_BRAND.brandTop,
    brandBottom: process.env.NEXT_PUBLIC_BRAND_BOTTOM || DEFAULT_BRAND.brandBottom,
    whatsappNumber:
      process.env.NEXT_PUBLIC_BRAND_WA || DEFAULT_BRAND.whatsappNumber,
    instagramHandle:
      process.env.NEXT_PUBLIC_BRAND_IG || DEFAULT_BRAND.instagramHandle,
    email: process.env.NEXT_PUBLIC_BRAND_EMAIL || DEFAULT_BRAND.email,
    logoImageUrl:
      process.env.NEXT_PUBLIC_BRAND_LOGO_URL || DEFAULT_BRAND.logoImageUrl,
    marketplaces: {
      tokopedia:
        process.env.NEXT_PUBLIC_LINK_TOKOPEDIA ||
        DEFAULT_BRAND.marketplaces.tokopedia,
      shopee:
        process.env.NEXT_PUBLIC_LINK_SHOPEE ||
        DEFAULT_BRAND.marketplaces.shopee,
      gofood:
        process.env.NEXT_PUBLIC_LINK_GOFOOD ||
        DEFAULT_BRAND.marketplaces.gofood,
    },
  };
}
