'use client';

import React from 'react';
import Link from 'next/link';
import { ExclusiveGuide } from '@/data/exclusiveGuides';
import { InterestLpConfig } from '@/data/lpData';
import {
  Printer,
  ArrowLeft,
  CheckSquare,
  AlertTriangle,
  Sparkles,
  Calendar,
  BookOpen,
  Lightbulb,
} from 'lucide-react';

export function ExclusiveGuideReader({
  guide,
  lpConfig,
}: {
  guide: ExclusiveGuide;
  lpConfig: InterestLpConfig;
}) {
  const { theme } = lpConfig;

  return (
    <div className="min-h-screen" style={{ backgroundColor: theme.pageBg }}>
      {/* 上部バー（印刷時非表示） */}
      <div className="print:hidden sticky top-0 z-50 bg-[#23201E] text-white px-4 py-3 border-b border-white/10">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <Link
            href={`/lp/${guide.slug}`}
            className="inline-flex items-center gap-1.5 text-[#DFC6EC] hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            {lpConfig.shortTitle}へ戻る
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#23201E] font-semibold hover:bg-white/90 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              PDF保存 / 印刷する
            </button>
          </div>
        </div>
      </div>

      {/* 小冊子本体 */}
      <article className="max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-8 print:py-0 print:px-0">
        {/* 表紙ヘッダー */}
        <header
          className="rounded-[2rem] overflow-hidden shadow-xl text-white relative print:shadow-none print:rounded-2xl"
          style={{ backgroundColor: theme.darkSurface }}
        >
          <div className="relative h-56 sm:h-64 overflow-hidden">
            <img
              src={theme.heroImage}
              alt={guide.title}
              className="w-full h-full object-cover opacity-55"
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(180deg, ${theme.darkSurface}66 0%, ${theme.darkSurface}F5 100%)`,
              }}
            />
            <div className="absolute inset-0 p-6 sm:p-10 flex flex-col justify-end">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold w-fit mb-3" style={{ backgroundColor: theme.mainColor }}>
                <BookOpen className="w-3.5 h-3.5" />
                {guide.badge}
              </div>
              <h1 className="font-serif-jp text-xl sm:text-3xl font-semibold leading-snug">
                {guide.title}
              </h1>
              <p className="text-xs sm:text-sm text-white/85 mt-2">{guide.subtitle}</p>
            </div>
          </div>

          <div className="px-6 sm:px-10 py-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs text-white/80">
            <span>監修：Styling Salon Collet 代表 大平 めぐみ（栃木・那須塩原）</span>
            <span>{guide.readTime}</span>
          </div>
        </header>

        {/* はじめに */}
        <section className="bg-white rounded-3xl border border-black/5 p-6 sm:p-8 shadow-sm space-y-3">
          <div className="text-xs font-bold tracking-wider" style={{ color: theme.mainColor }}>
            INTRODUCTION
          </div>
          <p className="text-sm sm:text-base text-[#352F2B] leading-relaxed">
            {guide.introMessage}
          </p>
        </section>

        {/* やりがちなNGワースト3＆プロの改善法 */}
        <section className="space-y-4">
          <div>
            <div className="text-xs font-bold tracking-wider" style={{ color: theme.accentCta }}>
              AVOID THESE MISTAKES
            </div>
            <h2 className="font-serif-jp text-xl sm:text-2xl font-semibold text-[#23201E] mt-0.5">
              多くの人が損をしている「3つの落とし穴」と即改善ルール
            </h2>
          </div>

          <div className="space-y-4">
            {guide.worstMistakes.map((item, idx) => (
              <div
                key={item.mistake}
                className="bg-white rounded-2xl border border-black/5 p-5 sm:p-6 shadow-sm space-y-3"
              >
                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FDECEC] text-[#A83232] text-xs font-bold shrink-0">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    NG {idx + 1}
                  </span>
                  <h3 className="font-serif-jp font-semibold text-base text-[#23201E]">
                    {item.mistake}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#5E5650] leading-relaxed pl-1">
                  <strong>理由：</strong>
                  {item.why}
                </p>
                <div
                  className="p-4 rounded-xl text-xs sm:text-sm leading-relaxed"
                  style={{ backgroundColor: theme.mainSoft, color: '#2B2421' }}
                >
                  <strong style={{ color: theme.mainColor }}>プロの解決策：</strong>
                  {item.fix}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 実践セクション */}
        {guide.sections.map((sec) => (
          <section
            key={sec.num}
            className="bg-white rounded-3xl border border-black/5 p-6 sm:p-8 shadow-sm space-y-5"
          >
            <div>
              <span
                className="font-display text-sm tracking-[0.2em] font-semibold"
                style={{ color: theme.mainColor }}
              >
                CHAPTER {sec.num}
              </span>
              <h2 className="font-serif-jp text-xl font-semibold text-[#23201E] mt-1">
                {sec.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#6E655F] mt-1">{sec.lead}</p>
            </div>

            <div className="space-y-3">
              {sec.points.map((pt) => (
                <div
                  key={pt.label}
                  className="p-4 rounded-2xl border border-black/5"
                  style={{ backgroundColor: theme.pageBg }}
                >
                  <div className="font-semibold text-sm text-[#23201E] mb-1">{pt.label}</div>
                  <p className="text-xs sm:text-sm text-[#4D4640] leading-relaxed">{pt.detail}</p>
                </div>
              ))}
            </div>

            <div
              className="p-4 rounded-2xl flex items-start gap-2.5 text-xs sm:text-sm"
              style={{ backgroundColor: `${theme.goldAccent}22`, color: '#4A3921' }}
            >
              <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" style={{ color: theme.goldAccent }} />
              <div>
                <strong>現場のプロのワンポイント：</strong>
                {sec.proTip}
              </div>
            </div>
          </section>
        ))}

        {/* 保存用チェックリスト */}
        <section
          className="rounded-3xl p-6 sm:p-8 border-2 space-y-4 bg-white"
          style={{ borderColor: theme.mainColor }}
        >
          <div className="flex items-center gap-2">
            <CheckSquare className="w-5 h-5" style={{ color: theme.mainColor }} />
            <h2 className="font-serif-jp text-lg sm:text-xl font-semibold text-[#23201E]">
              {guide.checklistTitle}
            </h2>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#352F2B]">
            {guide.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  className="w-4 h-4 rounded border mt-0.5 shrink-0"
                  style={{ borderColor: theme.mainColor }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 大平めぐみ氏メッセージ＆対面診断へのご案内 */}
        <section
          className="rounded-3xl p-7 sm:p-9 text-white space-y-5 print:break-inside-avoid"
          style={{ backgroundColor: theme.darkSurface }}
        >
          <div className="text-xs font-semibold tracking-wider" style={{ color: theme.goldAccent }}>
            MESSAGE FROM MEGUMI OHIRA
          </div>
          <p className="text-sm leading-relaxed text-white/90">{guide.closingMessage}</p>

          <div className="p-5 rounded-2xl bg-white/10 border border-white/15 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-[11px] text-white/75">おすすめの初回対面診断メニュー</div>
              <div className="font-serif-jp text-base sm:text-lg font-semibold mt-0.5">
                {guide.recommendedNextMenu}
              </div>
              <div className="text-xs mt-0.5" style={{ color: theme.goldAccent }}>
                {guide.recommendedNextPrice}（専用デジタルカルテ発行付）
              </div>
            </div>
            <Link
              href="/"
              className="print:hidden inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#23201E] text-xs font-bold hover:bg-white/90"
            >
              <Calendar className="w-4 h-4" />
              サロン予約・詳細を見る
            </Link>
          </div>

          <div className="text-[11px] text-white/65 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
            <span>Styling Salon Collet（栃木県那須塩原市）公式LINE：@664oqite</span>
            <span className="inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              診断後はデジタルカルテ連動AIスタイリストもご利用いただけます
            </span>
          </div>
        </section>
      </article>
    </div>
  );
}
