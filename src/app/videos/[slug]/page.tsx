import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getVideoBySlug, VIDEOS_ARCHIVE } from "@/data/subpagesData";
import { VideoDetailClient } from "@/components/VideoDetailClient";

interface VideoPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return VIDEOS_ARCHIVE.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: VideoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const video = getVideoBySlug(slug);
  if (!video) {
    return { title: "Video Tidak Ditemukan" };
  }
  return {
    title: video.title,
    description: video.summary,
  };
}

export default async function VideoDetailPage({ params }: VideoPageProps) {
  const { slug } = await params;
  const video = getVideoBySlug(slug);

  if (!video) {
    notFound();
  }

  return <VideoDetailClient video={video} />;
}
