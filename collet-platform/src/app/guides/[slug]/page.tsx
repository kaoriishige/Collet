import React from 'react';
import { notFound } from 'next/navigation';
import { EXCLUSIVE_GUIDES } from '@/data/exclusiveGuides';
import { INTEREST_LPS } from '@/data/lpData';
import { LpSlug } from '@/types/collet';
import { ExclusiveGuideReader } from '@/components/lp/ExclusiveGuideReader';

export function generateStaticParams() {
  return [
    { slug: 'konkatsu' },
    { slug: 'wedding' },
    { slug: 'furisode' },
    { slug: 'style' },
    { slug: 'business' },
  ];
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = EXCLUSIVE_GUIDES[slug as LpSlug];
  const lpConfig = INTEREST_LPS[slug as LpSlug];
  if (!guide || !lpConfig) {
    notFound();
  }
  return <ExclusiveGuideReader guide={guide} lpConfig={lpConfig} />;
}
