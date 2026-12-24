'use client';

import React from 'react';
import Link from 'next/link';
import { DemoTopBar } from '@/components/DemoTopBar';
import { INTEREST_LP_LIST } from '@/data/lpData';
import { EXCLUSIVE_GUIDES } from '@/data/exclusiveGuides';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function SceneFeatureHubPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F6]">
      <DemoTopBar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F6EFFA] border border-[#DFC6EC] text-xs font-semibold text-[#7B4B94]">
            <Sparkles className="w-3.5 h-3.5" />
            RECOMMENDED BY SCENE
          </div>
          <h1 className="font-serif-jp text-2xl sm:text-4xl font-semibold text-[#23201E]">
            お悩み・目的別のスタイル特集
          </h1>
          <p className="text-xs sm:text-sm text-[#6E655F] leading-relaxed">
            婚活・結婚式・成人式の振袖・大人女性の垢抜け・お仕事服まで、今のあなたのお悩みに合わせた特集ページと、公式LINEご登録限定の保存版ガイドをご用意しています。
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-7">
          {INTEREST_LP_LIST.map((lp) => (
            <Link
              key={lp.slug}
              href={`/lp/${lp.slug}`}
              className="group rounded-[2rem] border border-black/5 bg-white overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={lp.theme.heroImage}
                  alt={lp.shortTitle}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(180deg, ${lp.theme.darkSurface}25 0%, ${lp.theme.darkSurface}E6 100%)`,
                  }}
                />
                <div className="absolute top-4 left-4">
                  <span
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-white px-3 py-1 rounded-full backdrop-blur-md"
                    style={{ backgroundColor: `${lp.theme.mainColor}DD` }}
                  >
                    <Sparkles className="w-3 h-3" />
                    {lp.badge}
                  </span>
                </div>
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <div
                    className="font-display text-[11px] tracking-[0.22em] uppercase mb-1"
                    style={{ color: lp.theme.goldAccent }}
                  >
                    {lp.shortTitle}
                  </div>
                  <h2 className="font-serif-jp text-lg sm:text-xl font-semibold leading-snug whitespace-pre-line">
                    {lp.headline}
                  </h2>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-xs text-[#5E5650] leading-relaxed">{lp.subheadline}</p>

                <div
                  className="p-3.5 rounded-xl text-xs space-y-1.5"
                  style={{ backgroundColor: lp.theme.mainSoft }}
                >
                  <div className="font-bold text-[#23201E]">
                    LINE限定ガイド：『{EXCLUSIVE_GUIDES[lp.slug].title}』
                  </div>
                  <div className="text-[#5E5650]">
                    おすすめ診断：{lp.recommendedMenuLabel}（{lp.recommendedMenuPrice}）
                  </div>
                </div>

                <div
                  className="inline-flex items-center gap-1.5 text-xs font-bold group-hover:translate-x-1 transition-transform"
                  style={{ color: lp.theme.accentCta }}
                >
                  この特集を見る（公式LINE限定ガイド付）
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
