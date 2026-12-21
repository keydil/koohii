import type { MetadataRoute } from "next";
import { ROASTERY_BEANS } from "@/data/javanicaContent";
import { SITE_URL } from "@/lib/metaPixel";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/shop",
    "/menu",
    "/partnership",
    "/brew-guides",
    "/outlets",
    "/about",
    "/journal",
    "/events",
    "/photos/index",
    "/videos/index",
    "/keranjang",
  ];

  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/shop" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/shop" ? 0.9 : 0.7,
  }));

  const productEntries: MetadataRoute.Sitemap = ROASTERY_BEANS.map((bean) => ({
    url: `${SITE_URL}/produk/${bean.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticEntries, ...productEntries];
}
