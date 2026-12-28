import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPhotoAlbumBySlug, PHOTO_ALBUMS_ARCHIVE } from "@/data/subpagesData";
import { PhotoAlbumDetailClient } from "@/components/PhotoAlbumDetailClient";

export function generateStaticParams() {
  return PHOTO_ALBUMS_ARCHIVE.map((album) => ({ slug: album.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const album = getPhotoAlbumBySlug(slug);
  if (!album) {
    return { title: "Photo Gallery" };
  }
  return {
    title: album.title,
    description: `Photo gallery ${album.title} — ${album.location} (${album.date}).`,
  };
}

export default async function PhotoAlbumDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const album = getPhotoAlbumBySlug(slug);

  if (!album) {
    notFound();
  }

  return <PhotoAlbumDetailClient album={album} />;
}
