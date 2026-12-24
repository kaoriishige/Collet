import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SALON_COLUMNS } from '@/data/salonColumns';
import { INTEREST_LPS } from '@/data/lpData';
import { DemoTopBar } from '@/components/DemoTopBar';
import { ArrowLeft, CheckCircle2, Sparkles, Calendar, ExternalLink } from 'lucide-react';

export function generateStaticParams() {
  return SALON_COLUMNS.map((c) => ({ slug: c.slug }));
}

export default async function ColumnDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const column = SALON_COLUMNS.find((c) => c.slug === slug);
  if (!column) {
    notFound();
  }
  const relatedLp = INTEREST_LPS[column.relatedLpSlug];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F6]">
      <DemoTopBar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-[#6E655F] hover:text-[#23201E]"
        >
          <ArrowLeft className="w-4 h-4" />
          Styling Salon Collet 公式HPへ戻る
        </Link>

        <article className="bg-white rounded-[2rem] border border-[#E8E1DA] overflow-hidden shadow-sm">
          <div className="h-64 sm:h-80 relative overflow-hidden">
            <img
              src={column.image}
              alt={column.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#23201E]/85 via-[#23201E]/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
              <span className="inline-block text-[11px] font-semibold px-3 py-1 rounded-full bg-[#B485C9]">
                {column.category}
              </span>
              <h1 className="font-serif-jp text-xl sm:text-3xl font-semibold leading-snug">
                {column.title}
              </h1>
            </div>
          </div>

          <div className="p-6 sm:p-10 space-y-8">
            <p className="text-sm sm:text-base text-[#4D4640] leading-relaxed">{column.summary}</p>

            {/* 要点まとめ */}
            <div className="p-5 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] space-y-2.5">
              <div className="text-xs font-bold text-[#B485C9]">この記事のポイント</div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#23201E]">
                {column.keyTakeaways.map((k) => (
                  <li key={k} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#B485C9] shrink-0 mt-0.5" />
                    <span>{k}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 本文 */}
            <div className="space-y-6">
              {column.bodySections.map((sec) => (
                <section key={sec.heading} className="space-y-2">
                  <h2 className="font-serif-jp text-lg sm:text-xl font-semibold text-[#23201E] pb-2 border-b border-[#EFE9E2]">
                    {sec.heading}
                  </h2>
                  <p className="text-sm text-[#3E3834] leading-loose">{sec.text}</p>
                </section>
              ))}
            </div>

            {/* 元記事出典 */}
            <div className="pt-4 border-t border-[#EFE9E2] text-xs text-[#8C827A] flex flex-wrap items-center justify-between gap-2">
              <span>執筆・監修：Styling Salon Collet 代表 大平めぐみ</span>
              <a
                href={column.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#23201E] underline"
              >
                元のアメブロ記事を見る <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </article>

        {/* 関連するお悩み特集＆予約導線 */}
        <section className="rounded-3xl bg-[#23201E] text-white p-6 sm:p-8 flex flex-wrap items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <div className="text-xs font-semibold text-[#DFC6EC] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              あわせておすすめの特集・無料ガイド
            </div>
            <h3 className="font-serif-jp text-lg sm:text-xl font-semibold">
              {relatedLp.shortTitle}（公式LINE限定ガイド付）
            </h3>
            <p className="text-xs text-white/80 leading-relaxed">{relatedLp.subheadline}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href={`/lp/${relatedLp.slug}`}
              className="px-5 py-3 rounded-full bg-[#B485C9] text-white text-xs font-semibold hover:bg-[#9D6DB3]"
            >
              特集・無料ガイドを見る
            </Link>
            <Link
              href="/?tab=booking"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white text-[#23201E] text-xs font-semibold hover:bg-white/90"
            >
              <Calendar className="w-3.5 h-3.5" />
              対面診断を予約する
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
