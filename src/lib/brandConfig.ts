import { BrandIdentity, DEFAULT_BRAND } from "@/data/fnbContent";

/**
 * Separated Brand Config Adapter
 * --------------------------------------------------------------------------
 * Allows injecting real client identity safely via .env.local (NEXT_PUBLIC_*)
 * without ever hardcoding private client details into tracked source files.
 */
export function getBrandIdentity(): BrandIdentity {
  return {
    brandTop: process.env.NEXT_PUBLIC_BRAND_TOP || DEFAULT_BRAND.brandTop,
    brandBottom: process.env.NEXT_PUBLIC_BRAND_BOTTOM || DEFAULT_BRAND.brandBottom,
    jpTag: process.env.NEXT_PUBLIC_BRAND_JP_TAG || DEFAULT_BRAND.jpTag,
    tagline: process.env.NEXT_PUBLIC_BRAND_TAGLINE || DEFAULT_BRAND.tagline,
    title: process.env.NEXT_PUBLIC_BRAND_TITLE || DEFAULT_BRAND.title,
    description: process.env.NEXT_PUBLIC_BRAND_DESC || DEFAULT_BRAND.description,
    whatsappNumber:
      process.env.NEXT_PUBLIC_BRAND_WA || DEFAULT_BRAND.whatsappNumber,
    instagramHandle:
      process.env.NEXT_PUBLIC_BRAND_IG || DEFAULT_BRAND.instagramHandle,
    email: process.env.NEXT_PUBLIC_BRAND_EMAIL || DEFAULT_BRAND.email,
    copyright:
      process.env.NEXT_PUBLIC_BRAND_COPYRIGHT || DEFAULT_BRAND.copyright,
    logoImageUrl: process.env.NEXT_PUBLIC_BRAND_LOGO_URL || undefined,
    deliveryLinks: {
      gofood:
        process.env.NEXT_PUBLIC_DELIVERY_GOFOOD ||
        DEFAULT_BRAND.deliveryLinks.gofood,
      grabfood:
        process.env.NEXT_PUBLIC_DELIVERY_GRABFOOD ||
        DEFAULT_BRAND.deliveryLinks.grabfood,
      shopeefood:
        process.env.NEXT_PUBLIC_DELIVERY_SHOPEEFOOD ||
        DEFAULT_BRAND.deliveryLinks.shopeefood,
    },
  };
}
