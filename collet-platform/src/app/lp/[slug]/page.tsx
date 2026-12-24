import React from 'react';
import { notFound } from 'next/navigation';
import { INTEREST_LPS } from '@/data/lpData';
import { LpSlug } from '@/types/collet';
import { InterestLpPage } from '@/components/lp/InterestLpPage';

export function generateStaticParams() {
  return [
    { slug: 'konkatsu' },
    { slug: 'wedding' },
    { slug: 'furisode' },
    { slug: 'style' },
    { slug: 'business' },
  ];
}

export default async function DynamicLpRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const config = INTEREST_LPS[slug as LpSlug];
  if (!config) {
    notFound();
  }
  return <InterestLpPage config={config} />;
}
