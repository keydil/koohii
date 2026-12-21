import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBeanBySlug, ROASTERY_BEANS } from "@/data/javanicaContent";
import { BeanDetailClient } from "@/components/BeanDetailClient";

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
    return { title: "Produk Tidak Ditemukan — Javanica Coffee & Roastery" };
  }
  return {
    title: `${bean.name} (${bean.category}) — Javanica Coffee & Roastery Bandung`,
    description: `${bean.subtitle}. ${bean.description} Tasting notes: ${bean.tastingNotes.join(", ")}.`,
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
