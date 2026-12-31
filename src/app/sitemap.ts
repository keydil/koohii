import type { MetadataRoute } from "next";
import { ROASTERY_BEANS } from "@/data/javanicaContent";
import { PHOTO_ALBUMS_ARCHIVE, VIDEOS_ARCHIVE } from "@/data/subpagesData";
import { SITE_URL } from "@/lib/metaPixel";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/shop",
    "/partnership",
    "/outlets",
    "/about",
    "/journal",
    "/events",
    "/events/coffee-origin-experience",
    "/events/post-harvest-processing",
    "/events/custom-group-charter",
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

  const photoEntries: MetadataRoute.Sitemap = PHOTO_ALBUMS_ARCHIVE.map((album) => ({
    url: `${SITE_URL}/photos/${album.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  const videoEntries: MetadataRoute.Sitemap = VIDEOS_ARCHIVE.map((video) => ({
    url: `${SITE_URL}/videos/${video.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.65,
  }));

  return [...staticEntries, ...productEntries, ...photoEntries, ...videoEntries];
}
