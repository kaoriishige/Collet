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

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-12 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F6EFFA] border border-[#DFC6EC] text-xs font-semibold text-[#7B4B94]">
            <Layers className="w-3.5 h-3.5" />
            自動集客ファネル（興味別ランディングページ）
          </div>
          <h1 className="font-serif-jp text-2xl sm:text-4xl font-semibold text-[#23201E]">
            お悩み・興味別ランディングページ（全5種）
          </h1>
          <p className="text-xs sm:text-sm text-[#6E655F] leading-relaxed">
            SNS・広告・法人紹介から「興味別の専用LP」へ誘導し、<strong>30秒お悩み整理 → 公式LINE（@664oqite）連携 → 写真アップロード＆AIスタイリスト無料体験 → 有料会員（¥1,980仮）または対面診断予約</strong>までを自動で回します。
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-7">
          {INTEREST_LP_LIST.map((lp) => (
            <Link
              key={lp.slug}
              href={`/lp/${lp.slug}`}
              className="group rounded-[2rem] border border-black/5 bg-white overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
            >
              {/* ビジュアルヘッダー */}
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
                {/* カラーパレットスウォッチ */}
                <div className="flex items-center gap-1.5">
                  {lp.theme.swatches.map((sw) => (
                    <span
                      key={sw.name}
                      title={sw.name}
                      className="w-5 h-5 rounded-full border border-black/10"
                      style={{ backgroundColor: sw.hex }}
                    />
                  ))}
                  <span className="text-[10px] text-[#8C827A] ml-1">テーマ配色</span>
                </div>

                <p className="text-xs text-[#5E5650] leading-relaxed">{lp.subheadline}</p>

                <div
                  className="p-3.5 rounded-xl text-xs space-y-1"
                  style={{ backgroundColor: lp.theme.mainSoft }}
                >
                  <div className="font-semibold text-[#23201E]">無料体験：{lp.freeOfferTitle}</div>
                  <div className="text-[#5E5650]">
                    自動オファー：AIスタイル会員（¥1,980仮） / {lp.recommendedMenuLabel}
                  </div>
                </div>

                <div
                  className="inline-flex items-center gap-1.5 text-xs font-bold group-hover:translate-x-1 transition-transform"
                  style={{ color: lp.theme.accentCta }}
                >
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
