import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBeanBySlug, ROASTERY_BEANS } from "@/data/javanicaContent";
import { BeanDetailClient } from "@/components/BeanDetailClient";
import { SITE_URL } from "@/lib/metaPixel";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ROASTERY_BEANS.map((bean) => ({ slug: bean.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const bean = getBeanBySlug(slug);
  if (!bean) {
    return { title: "Produk Tidak Ditemukan" };
  }
  const title = `${bean.name} (${bean.category})`;
  const description = `${bean.subtitle}. ${bean.description} Tasting notes: ${bean.tastingNotes.join(", ")}.`;
  const url = `${SITE_URL}/produk/${bean.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${title} — Javanica Coffee & Roastery`,
      description,
      images: [{ url: bean.image, alt: bean.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — Javanica Coffee & Roastery`,
      description,
      images: [bean.image],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const bean = getBeanBySlug(slug);

  if (!bean) {
    notFound();
  }

  const sameCategory = ROASTERY_BEANS.filter(
    (b) => b.id !== bean.id && b.category === bean.category
  );
  const others = ROASTERY_BEANS.filter(
    (b) => b.id !== bean.id && b.category !== bean.category
  );
  const relatedBeans = [...sameCategory, ...others].slice(0, 4);

  return <BeanDetailClient bean={bean} relatedBeans={relatedBeans} />;
}
