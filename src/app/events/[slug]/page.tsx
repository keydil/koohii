import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CoffeeOriginDetailClient } from "@/components/CoffeeOriginDetailClient";
import { PostHarvestDetailClient } from "@/components/PostHarvestDetailClient";

const VALID_SLUGS = ["coffee-origin-experience", "post-harvest-processing"] as const;

export function generateStaticParams() {
  return VALID_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "coffee-origin-experience") {
    return {
      title: "Coffee Origin Experience",
      description:
        "Program Coffee Origin Experience Javanica Bandung (OPEN 10 orang / PRIVATE maks. 3 orang) — kunjungi kebun kopi Jawa Barat, download proposal, dan Apply langsung.",
    };
  }
  if (slug === "post-harvest-processing") {
    return {
      title: "Post Harvest Processing (Open)",
      description:
        "Kelas terbuka Post Harvest Processing (Basic & Intermediate) oleh Javanica Coffee & Roastery Bandung.",
    };
  }
  return { title: "Event Tidak Ditemukan" };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (slug === "coffee-origin-experience") {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#f9f7f2]" />}>
        <CoffeeOriginDetailClient />
      </Suspense>
    );
  }
  if (slug === "post-harvest-processing") {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#f9f7f2]" />}>
        <PostHarvestDetailClient />
      </Suspense>
    );
  }

  notFound();
}
