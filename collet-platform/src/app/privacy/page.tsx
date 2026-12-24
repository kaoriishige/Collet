import React from 'react';
import Link from 'next/link';
import { DemoTopBar } from '@/components/DemoTopBar';
import { OFFICIAL_PRIVACY_POLICY } from '@/data/legalContent';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F6]">
      <DemoTopBar />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-10 space-y-6">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-[#6E655F] hover:text-[#23201E]">
          <ArrowLeft className="w-4 h-4" />
          Styling Salon Collet 公式HPへ戻る
        </Link>

        <article className="bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-10 shadow-sm space-y-6">
          <div className="pb-4 border-b border-[#E8E1DA]">
            <p className="font-display text-xs tracking-[0.2em] text-[#B485C9] uppercase">
              PRIVACY POLICY
            </p>
            <h1 className="font-serif-jp text-2xl sm:text-3xl font-semibold mt-1">
              プライバシーポリシー
            </h1>
          </div>

          <p className="text-sm text-[#3E3834] leading-relaxed">{OFFICIAL_PRIVACY_POLICY.intro}</p>

          <div className="space-y-6">
            {OFFICIAL_PRIVACY_POLICY.sections.map((sec) => (
              <section key={sec.title} className="space-y-2">
                <h2 className="font-semibold text-sm sm:text-base text-[#23201E]">{sec.title}</h2>
                <div className="space-y-1.5 text-xs sm:text-sm text-[#4D4640] leading-relaxed">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>
    </div>
  );
}
