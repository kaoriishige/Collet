import React from 'react';
import Link from 'next/link';
import { DemoTopBar } from '@/components/DemoTopBar';
import { OFFICIAL_TOKUSHOHO } from '@/data/legalContent';
import { ArrowLeft } from 'lucide-react';

export default function TokushohoPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F6]">
      <DemoTopBar />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-10 space-y-6">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-[#6E655F] hover:text-[#23201E]">
          <ArrowLeft className="w-4 h-4" />
          Styling Salon Collet 公式HPへ戻る
        </Link>

        <article className="bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-10 shadow-sm space-y-8">
          <div className="pb-4 border-b border-[#E8E1DA]">
            <p className="font-display text-xs tracking-[0.2em] text-[#B485C9] uppercase">
              ACT ON SPECIFIED COMMERCIAL TRANSACTIONS
            </p>
            <h1 className="font-serif-jp text-2xl sm:text-3xl font-semibold mt-1">
              特定商取引法に基づく表記
            </h1>
          </div>

          <div className="divide-y divide-[#EFE9E2] text-xs sm:text-sm">
            {OFFICIAL_TOKUSHOHO.items.map((row) => (
              <div key={row.label} className="py-3.5 grid sm:grid-cols-3 gap-2">
                <div className="font-semibold text-[#23201E]">{row.label}</div>
                <div className="sm:col-span-2 text-[#4D4640] whitespace-pre-line leading-relaxed">
                  {row.value}
                </div>
              </div>
            ))}
          </div>

          <section className="p-5 sm:p-6 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] space-y-4 text-xs sm:text-sm text-[#4D4640]">
            <h2 className="font-serif-jp text-base sm:text-lg font-semibold text-[#23201E]">
              【ご予約の変更・キャンセルに関して】
            </h2>
            <p className="leading-relaxed">{OFFICIAL_TOKUSHOHO.cancelPolicyIntro}</p>

            <div className="space-y-1">
              <div className="font-semibold text-[#23201E]">◆ 日程変更について</div>
              <p className="leading-relaxed">{OFFICIAL_TOKUSHOHO.rescheduleRule}</p>
            </div>

            <div className="space-y-1">
              <div className="font-semibold text-[#23201E]">◆ キャンセル料</div>
              {OFFICIAL_TOKUSHOHO.cancelFees.map((f) => (
                <div key={f}>{f}</div>
              ))}
            </div>

            <div className="space-y-1">
              <div className="font-semibold text-[#23201E]">【注意事項】</div>
              {OFFICIAL_TOKUSHOHO.notes.map((n) => (
                <div key={n}>{n}</div>
              ))}
            </div>

            <div className="space-y-2 pt-2 border-t border-[#E8E1DA]">
              <div className="font-semibold text-[#23201E]">【キャンセル料の返金方法】</div>
              {OFFICIAL_TOKUSHOHO.refundMethods.map((rm) => (
                <div key={rm.title} className="space-y-0.5">
                  <div className="font-semibold text-[#23201E]">{rm.title}</div>
                  <p className="leading-relaxed">{rm.text}</p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}
