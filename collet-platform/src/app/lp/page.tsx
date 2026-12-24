'use client';

import React from 'react';
import Link from 'next/link';
import { DemoTopBar } from '@/components/DemoTopBar';
import { INTEREST_LP_LIST } from '@/data/lpData';
import { Sparkles, ArrowRight, Layers } from 'lucide-react';

export default function LpHubPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F6]">
      <DemoTopBar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F6EFFA] border border-[#DFC6EC] text-xs font-semibold text-[#7B4B94]">
            <Layers className="w-3.5 h-3.5" />
            自動集客ファネル（興味別ランディングページ）
          </div>
          <h1 className="font-serif-jp text-2xl sm:text-3xl font-semibold text-[#23201E]">
            お悩み・興味別ランディングページ（全4種）
          </h1>
          <p className="text-xs sm:text-sm text-[#6E655F] leading-relaxed">
            SNS・広告・法人紹介から「興味別の専用LP」へ誘導し、<strong>無料セルフチェック → 無料カルテ会員登録 → AIスタイリスト1回無料体験 → 有料会員（¥1,980仮）または対面診断予約</strong>までを自動で回す導線です。
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {INTEREST_LP_LIST.map((lp) => (
            <Link
              key={lp.slug}
              href={`/lp/${lp.slug}`}
              className="group rounded-3xl border border-[#E8E1DA] bg-white overflow-hidden shadow-sm hover:border-[#B485C9] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div
                className="p-6 border-b border-[#EFE9E2]"
                style={{ background: `linear-gradient(135deg, ${lp.accentFrom} 0%, ${lp.accentTo} 100%)` }}
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7B4B94] bg-white/90 px-2.5 py-0.5 rounded-full">
                  <Sparkles className="w-3 h-3" />
                  {lp.badge}
                </span>
                <h2 className="font-serif-jp text-lg sm:text-xl font-semibold text-[#23201E] mt-3 whitespace-pre-line">
                  {lp.headline}
                </h2>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-xs text-[#6E655F] leading-relaxed">{lp.subheadline}</p>
                <div className="p-3.5 rounded-xl bg-[#FAF8F6] text-xs space-y-1">
                  <div className="font-semibold text-[#23201E]">無料フック：{lp.freeOfferTitle}</div>
                  <div className="text-[#6E655F]">
                    自動オファー：AIスタイル会員（¥1,980仮） / {lp.recommendedMenuLabel}
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B485C9] group-hover:translate-x-1 transition-transform">
                  このLPを開いて無料→有料ファネルを体験する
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
