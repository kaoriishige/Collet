'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DemoTopBar } from '@/components/DemoTopBar';
import { InterestLpConfig, INTEREST_LP_LIST } from '@/data/lpData';
import { EXCLUSIVE_GUIDES } from '@/data/exclusiveGuides';
import { OFFICIAL_SITE_CONTENT, SALON_INFO } from '@/data/seedData';
import { useColletStore } from '@/context/ColletStoreContext';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Crown,
  Calendar,
  Lock,
  Quote,
  XCircle,
  Star,
  MapPin,
  Clock,
  HelpCircle,
  Award,
} from 'lucide-react';

export function InterestLpPage({ config }: { config: InterestLpConfig }) {
  const router = useRouter();
  const { registerCustomer, updateCustomerFunnelStage } = useColletStore();

  const { theme } = config;
  const exclusiveGuide = EXCLUSIVE_GUIDES[config.slug];

  // 2段階ステップ（公式LINE登録 → 限定ガイド受取＆予約案内）
  const [step, setStep] = useState<'register' | 'guide'>('register');

  // LINE連携登録フォーム（メール不要・LINEファースト）
  const [lineName, setLineName] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [registeredCustomerId, setRegisteredCustomerId] = useState<string | null>(null);

  const handleLineConnect = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = lineName.trim() || 'LINEゲスト';

    const newCustomer = registerCustomer({
      name: displayName,
      kana: displayName,
      email: `line_${Date.now().toString().slice(-5)}@line-demo.collet`,
      phone: 'LINE連携（電話番号任意）',
      referralCode: referralCode.trim() || undefined,
      sourceLp: config.slug,
      funnelStage: '無料体験登録',
    });
    setRegisteredCustomerId(newCustomer.id);
    setStep('guide');
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: theme.pageBg }}>
      <DemoTopBar />

      {/* エディトリアルLP専用ヘッダー */}
      <header className="bg-white/90 backdrop-blur-md border-b border-black/5 sticky top-[41px] z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: theme.mainColor }}
            />
            <span className="font-display text-lg sm:text-xl tracking-[0.16em] text-[#23201E]">
              Styling Salon Collet
            </span>
          </Link>

          <div className="flex items-center gap-1.5 overflow-x-auto">
            {INTEREST_LP_LIST.map((lp) => {
              const active = lp.slug === config.slug;
              return (
                <Link
                  key={lp.slug}
                  href={`/lp/${lp.slug}`}
                  className="text-[11px] px-3 py-1.5 rounded-full whitespace-nowrap transition-all"
                  style={
                    active
                      ? { backgroundColor: theme.mainColor, color: '#fff', fontWeight: 600 }
                      : { backgroundColor: '#F4F0EC', color: '#5E5650' }
                  }
                >
                  {lp.shortTitle}
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      {/* =====================================================
          1. FULL-BLEED 雑誌表紙風 ファーストビュー（FV）
      ===================================================== */}
      <section className="relative overflow-hidden" style={{ backgroundColor: theme.darkSurface }}>
        {/* 背景エディトリアル写真 */}
        <div className="absolute inset-0">
          <img
            src={theme.heroImage}
            alt={config.shortTitle}
            className="w-full h-full object-cover object-center opacity-85"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(100deg, ${theme.darkSurface}F2 0%, ${theme.darkSurface}CC 42%, ${theme.darkSurface}40 78%, ${theme.darkSurface}20 100%)`,
            }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs text-white tracking-wider">
              <Sparkles className="w-3.5 h-3.5" style={{ color: theme.goldAccent }} />
              <span>{config.badge}</span>
            </div>

            <div
              className="font-display text-xs sm:text-sm tracking-[0.28em] uppercase"
              style={{ color: theme.goldAccent }}
            >
              {theme.enTagline}
            </div>

            <h1 className="font-serif-jp text-3xl sm:text-5xl font-semibold leading-[1.35] text-white whitespace-pre-line drop-shadow-sm">
              {config.headline}
            </h1>

            <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
              {config.subheadline}
            </p>

            {/* もらえる限定ガイドの中身を一目で明示 */}
            <div className="p-4 rounded-2xl bg-white/12 backdrop-blur-md border border-white/25 space-y-2 max-w-xl">
              <div className="flex items-center gap-2 text-[11px] font-bold" style={{ color: theme.goldAccent }}>
                <span>公式LINEご登録で無料プレゼント</span>
                <span className="text-white/75 font-normal">（{exclusiveGuide.readTime}）</span>
              </div>
              <div className="font-serif-jp text-sm sm:text-base font-semibold text-white leading-snug">
                『{exclusiveGuide.title}』
              </div>
              <div className="flex flex-wrap gap-1.5 pt-0.5 text-[11px] text-white/90">
                <span className="px-2.5 py-0.5 rounded-full bg-white/15">やりがちなNG例3選と解決法</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15">現場のプロの実践ルール</span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15">そのまま使えるチェックリスト</span>
              </div>
            </div>

            {/* 強いコントラストのCTAボタン */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#free-funnel"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-white text-sm font-semibold shadow-xl transition-transform hover:-translate-y-0.5"
                style={{
                  background: `linear-gradient(135deg, ${theme.accentCta} 0%, ${theme.mainColor} 100%)`,
                  boxShadow: `0 12px 30px ${theme.accentCta}66`,
                }}
              >
                <Sparkles className="w-4 h-4" />
                この保存版ガイドを無料で受け取る（30秒）
                <ArrowRight className="w-4 h-4" />
              </a>
              <span className="text-xs text-white/85">
                ※公式LINE登録無料・メール入力不要
              </span>
            </div>

            {/* 実績・ベネフィット KPI バー */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5 pt-6 border-t border-white/20 max-w-lg">
              {config.metrics.map((m) => (
                <div key={m.label}>
                  <div
                    className="font-display text-2xl sm:text-3xl font-semibold"
                    style={{ color: theme.goldAccent }}
                  >
                    {m.num}
                  </div>
                  <div className="text-[11px] text-white/80 mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* シグネチャーカラー・パレットリボン */}
      <div className="bg-white border-b border-black/5 py-4 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <span className="font-display text-xs tracking-[0.22em] text-[#7A716A] uppercase">
            Signature Color Direction — Styling Salon Collet
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {theme.swatches.map((sw) => (
              <div key={sw.name} className="flex items-center gap-1.5">
                <span
                  className="w-5 h-5 rounded-full border border-black/10 shadow-sm"
                  style={{ backgroundColor: sw.hex }}
                />
                <span className="text-[11px] text-[#57504A]">{sw.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-14">
        {/* =====================================================
            2. 共感セクション（エディトリアル番号カード）
        ===================================================== */}
        <section className="space-y-6">
          <div className="text-center space-y-2">
            <span
              className="font-display text-xs tracking-[0.26em] uppercase font-semibold"
              style={{ color: theme.mainColor }}
            >
              DO YOU HAVE THESE CONCERNS?
            </span>
            <h2 className="font-serif-jp text-2xl sm:text-3xl font-semibold text-[#23201E]">
              こんなお悩みはありませんか？
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {config.painPoints.map((p, idx) => (
              <div
                key={p}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-black/5 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow"
              >
                <span
                  className="font-display text-2xl font-semibold leading-none shrink-0"
                  style={{ color: theme.mainColor }}
                >
                  0{idx + 1}
                </span>
                <p className="text-sm text-[#352F2B] leading-relaxed">{p}</p>
              </div>
            ))}
          </div>
        </section>

        {/* =====================================================
            3. BEFORE / AFTER 変化ストーリー
        ===================================================== */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-[#EFECE9] border border-[#DFD8D0] p-6 sm:p-8 space-y-4">
            <span className="inline-block text-[11px] font-semibold tracking-wider px-3 py-1 rounded-full bg-white text-[#7A716A]">
              BEFORE
            </span>
            <h3 className="font-serif-jp text-lg font-semibold text-[#4A433E]">
              {config.beforeAfter.beforeTitle}
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-[#635B55]">
              {config.beforeAfter.beforePoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-[#A89F97] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rounded-3xl p-6 sm:p-8 space-y-4 text-white shadow-lg relative overflow-hidden"
            style={{
              background: `linear-gradient(140deg, ${theme.darkSurface} 0%, ${theme.mainColor} 145%)`,
            }}
          >
            <span
              className="inline-block text-[11px] font-semibold tracking-wider px-3 py-1 rounded-full text-[#23201E]"
              style={{ backgroundColor: theme.goldAccent }}
            >
              AFTER WITH COLLET
            </span>
            <h3 className="font-serif-jp text-lg font-semibold text-white">
              {config.beforeAfter.afterTitle}
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-white/90">
              {config.beforeAfter.afterPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 mt-0.5"
                    style={{ color: theme.goldAccent }}
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* =====================================================
            4. 信頼獲得：代表・大平めぐみ氏 実写真プロフィール＆経歴・資格・お客様の声
        ===================================================== */}
        <section
          className="rounded-[2rem] p-6 sm:p-10 border border-black/5 space-y-8"
          style={{ backgroundColor: theme.mainSoft }}
        >
          {/* 代表プロフィールカード（実写真＋14年現場経験＋資格） */}
          <div className="bg-white rounded-3xl overflow-hidden border border-black/5 shadow-sm grid lg:grid-cols-12">
            <div className="lg:col-span-4 relative min-h-[300px]">
              <img
                src={OFFICIAL_SITE_CONTENT.ownerImage}
                alt="Styling Salon Collet 代表 大平めぐみ"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="lg:col-span-8 p-6 sm:p-8 space-y-4">
              <div>
                <div
                  className="font-display text-xs tracking-[0.24em] uppercase font-semibold"
                  style={{ color: theme.mainColor }}
                >
                  PROFILE &amp; CREDIBILITY
                </div>
                <h2 className="font-serif-jp text-xl sm:text-2xl font-semibold text-[#23201E] mt-1">
                  担当イメージコンサルタント：{SALON_INFO.owner}
                  <span className="font-display text-sm text-[#8C827A] ml-2">
                    - {SALON_INFO.ownerEn} -
                  </span>
                </h2>
                <p className="text-xs text-[#6E655F] mt-1">
                  那須塩原在住 ／ {SALON_INFO.ownerProfile.pc} ／ 顔タイプ：{SALON_INFO.ownerProfile.faceType} ／ 骨格：{SALON_INFO.ownerProfile.skeleton}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#433C38] leading-relaxed">{config.colletStrength}</p>

              {/* 経歴・資格 */}
              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] space-y-1">
                  <div className="font-bold text-[#23201E] flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" style={{ color: theme.mainColor }} />
                    現場経歴（ブライダル計14年）
                  </div>
                  {SALON_INFO.ownerProfile.career.map((c) => (
                    <div key={c} className="text-[#4D4640]">・{c}</div>
                  ))}
                </div>
                <div className="p-3.5 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] space-y-1">
                  <div className="font-bold text-[#23201E]">保有資格</div>
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {SALON_INFO.ownerProfile.qualifications.map((q) => (
                      <span
                        key={q}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#E8E1DA] text-[#4D4640]"
                      >
                        {q}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 選ばれる理由の詳細 */}
              <div className="p-4 rounded-2xl border border-black/5 space-y-1.5" style={{ backgroundColor: theme.pageBg }}>
                <p className="text-xs text-[#6E655F] leading-relaxed">
                  <strong>よくあるお悩み：</strong>
                  {config.because.competitorLimit}
                </p>
                <p
                  className="text-xs sm:text-sm font-medium leading-relaxed pt-1.5 border-t border-black/5"
                  style={{ color: theme.darkSurface }}
                >
                  {config.because.statement}
                </p>
              </div>
            </div>
          </div>

          {/* お客様の声（イメージ事例） */}
          <div className="space-y-3">
            <div className="text-xs font-bold tracking-wider text-center" style={{ color: theme.mainColor }}>
              VOICE（ご感想イメージ）
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {config.voices.map((v, i) => (
                <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-black/5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold" style={{ color: theme.mainColor }}>
                      {v.tag}
                    </span>
                    <span className="flex items-center gap-0.5" style={{ color: theme.goldAccent }}>
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#3E3834] leading-relaxed flex items-start gap-1.5">
                    <Quote className="w-4 h-4 shrink-0 opacity-40 mt-0.5" />
                    <span>{v.comment}</span>
                  </p>
                  <div className="text-[11px] text-[#8C827A] text-right">{v.profile}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            5. はじめての方も安心のFAQ＆サロン案内（高額オファーはLINE登録後にのみ案内）
        ===================================================== */}
        <section className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-3xl border border-black/5 p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <span
                className="inline-block text-[11px] font-bold px-3 py-1 rounded-full text-white"
                style={{ backgroundColor: theme.mainColor }}
              >
                まずは無料でお試しください
              </span>
              <h3 className="font-serif-jp text-lg sm:text-xl font-semibold text-[#23201E]">
                いきなり予約する必要はありません
              </h3>
              <p className="text-xs sm:text-sm text-[#5E5650] leading-relaxed">
                まずは公式LINEで無料保存版ガイドをお読みいただき、「参考になった」「一度相談してみたい」と感じたタイミングでご連絡いただければ大丈夫です。
              </p>
              <p className="text-xs text-[#5E5650] leading-relaxed">
                強引な勧誘や不要な売り込みは一切行っておりません。
              </p>
            </div>
            <div className="pt-3 border-t border-black/5 text-xs text-[#5E5650] space-y-1.5">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: theme.mainColor }} />
                <span>栃木県那須塩原市（完全予約制プライベートサロン）</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: theme.mainColor }} />
                <span>営業時間：{SALON_INFO.hours}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl border border-black/5 p-6 sm:p-7 shadow-sm space-y-4">
            <h3 className="font-serif-jp text-lg font-semibold text-[#23201E] flex items-center gap-2">
              <HelpCircle className="w-5 h-5" style={{ color: theme.mainColor }} />
              よくあるご質問（はじめての方もご安心ください）
            </h3>
            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] space-y-1">
                <div className="font-semibold text-[#23201E]">
                  Q. 公式LINEに登録すると費用はかかりますか？
                </div>
                <p className="text-[#5E5650] leading-relaxed">
                  A. いいえ、公式LINEのご登録および限定ガイドのお受け取りは完全無料です。不要であればいつでもブロック可能です。
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] space-y-1">
                <div className="font-semibold text-[#23201E]">
                  Q. しつこい営業メッセージが来ませんか？
                </div>
                <p className="text-[#5E5650] leading-relaxed">
                  A. 強引な勧誘は一切行いません。お役に立つ着こなしのヒントや空き枠のご案内のみをお届けします。
                </p>
              </div>
              {OFFICIAL_SITE_CONTENT.officialFaq.slice(0, 2).map((item) => (
                <div key={item.q} className="p-3.5 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] space-y-1">
                  <div className="font-semibold text-[#23201E]">Q. {item.q}</div>
                  <p className="text-[#5E5650] leading-relaxed">A. {item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            5. 無料体験 → 無料会員登録 → AI体験 → 有料転換 自動ファネル
        ===================================================== */}
        <section
          id="free-funnel"
          className="bg-white rounded-[2rem] p-6 sm:p-10 shadow-xl space-y-6 border-2"
          style={{ borderColor: theme.mainColor }}
        >
          {/* 進捗ステップバー（無駄のない2ステップ） */}
          <div className="grid grid-cols-2 gap-2 text-xs text-center">
            {[
              { id: 'register', label: 'STEP 1. 公式LINE登録（無料）' },
              { id: 'guide', label: 'STEP 2. 限定ガイド受取＆ご予約' },
            ].map((s, idx) => {
              const order = ['register', 'guide'];
              const currentIdx = order.indexOf(step);
              const active = idx <= currentIdx;
              return (
                <div
                  key={s.id}
                  className="py-2.5 px-2 rounded-xl font-semibold transition-all"
                  style={
                    active
                      ? { backgroundColor: theme.mainColor, color: '#fff' }
                      : { backgroundColor: theme.mainSoft, color: '#8C827A' }
                  }
                >
                  {s.label}
                </div>
              );
            })}
          </div>

          {/* STEP 1: 限定ガイド中身確認 → 公式LINE登録（1アクション） */}
          {step === 'register' && (
            <form onSubmit={handleLineConnect} className="space-y-6">
              <div
                className="rounded-2xl p-5 sm:p-6 border space-y-3"
                style={{ backgroundColor: theme.mainSoft, borderColor: `${theme.mainColor}44` }}
              >
                <div className="text-[11px] font-bold tracking-wider" style={{ color: theme.mainColor }}>
                  公式LINEご登録で今すぐ読める限定小冊子（PDF保存可・無料）
                </div>
                <h2 className="font-serif-jp text-lg sm:text-xl font-semibold text-[#23201E] leading-snug">
                  『{exclusiveGuide.title}』
                </h2>
                <p className="text-xs text-[#4D4640] leading-relaxed">{exclusiveGuide.subtitle}</p>
                <div className="grid sm:grid-cols-2 gap-2 pt-1 text-xs text-[#23201E]">
                  {exclusiveGuide.worstMistakes.map((m, i) => (
                    <div key={m.mistake} className="bg-white/90 rounded-xl px-3.5 py-2.5 border border-black/5">
                      <span className="font-bold mr-1.5" style={{ color: theme.accentCta }}>
                        収録{i + 1}.
                      </span>
                      {m.mistake}
                    </div>
                  ))}
                  <div className="bg-white/90 rounded-xl px-3.5 py-2.5 border border-black/5">
                    <span className="font-bold mr-1.5" style={{ color: theme.mainColor }}>
                      特典.
                    </span>
                    {exclusiveGuide.checklistTitle}
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5 text-sm">
                <div>
                  <label className="block text-xs font-medium text-[#6E655F] mb-1">
                    LINE表示名（ニックネーム可） <span className="text-[#06C755]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="例：みさき / 山田 花子"
                    value={lineName}
                    onChange={(e) => setLineName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#E5DDD5] bg-[#FAF8F6]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6E655F] mb-1">
                    法人・紹介コード（お持ちの方のみ）
                  </label>
                  <input
                    type="text"
                    placeholder="例：MARRIAGE-NASU-01"
                    value={referralCode}
                    onChange={(e) => setReferralCode(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#E5DDD5] bg-[#FAF8F6]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#06C755] hover:bg-[#05B34C] text-white text-sm sm:text-base font-bold shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white text-[#06C755] text-[10px] font-extrabold">
                  LINE
                </span>
                公式LINE（@664oqite）に登録してこの限定ガイドを読む（無料）
              </button>
              <p className="text-center text-[11px] text-[#8C827A] flex items-center justify-center gap-1">
                <Lock className="w-3 h-3" />
                ※正確なパーソナルカラー・骨格診断は対面で行います。まずはLINE限定ガイドをお役立てください。
              </p>
            </form>
          )}

          {/* STEP 2: 限定ガイド受取＆対面診断予約案内 */}
          {step === 'guide' && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-[#EBF9F0] border border-[#AEE5C1] text-xs text-[#195E32] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[#06C755]" />
                <span>
                  <strong>{lineName || 'お客様'}、公式LINEへのご登録ありがとうございます！</strong>限定ガイドをご用意しました。
                </span>
              </div>

              {/* ★ LINE登録特典：本物の保存版ガイド */}
              <div
                className="rounded-3xl p-6 text-white shadow-lg space-y-4"
                style={{
                  background: `linear-gradient(135deg, ${theme.darkSurface} 0%, ${theme.mainColor} 140%)`,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="text-[11px] font-bold px-3 py-1 rounded-full text-[#23201E]"
                    style={{ backgroundColor: theme.goldAccent }}
                  >
                    公式LINEご登録プレゼント
                  </span>
                  <span className="text-[11px] text-white/80">{exclusiveGuide.readTime}</span>
                </div>
                <h3 className="font-serif-jp text-lg sm:text-xl font-semibold leading-snug">
                  {exclusiveGuide.title}
                </h3>
                <p className="text-xs text-white/85 leading-relaxed">
                  {exclusiveGuide.subtitle}（NG例3選・現場ルール・そのまま使える実践チェックリスト収録）
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href={`/guides/${config.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#23201E] text-xs sm:text-sm font-bold hover:bg-white/90 shadow"
                  >
                    <Sparkles className="w-4 h-4" style={{ color: theme.mainColor }} />
                    限定ガイド全文を読む / PDF保存する
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      if (registeredCustomerId) {
                        updateCustomerFunnelStage(registeredCustomerId, '診断予約済');
                      }
                      router.push('/?tab=booking');
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white/15 border border-white/30 text-white text-xs font-semibold hover:bg-white/25 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    対面診断を予約する
                  </button>
                </div>
              </div>

              {/* 次のステップ案内：対面診断→診断後のデジタルカルテ＆AIサポート */}
              <div className="grid md:grid-cols-2 gap-4 pt-2">
                <div
                  className="rounded-2xl p-6 flex flex-col justify-between space-y-4 text-white shadow-md"
                  style={{ backgroundColor: theme.darkSurface }}
                >
                  <div>
                    <span
                      className="text-[10px] px-2.5 py-1 rounded-full text-[#23201E] font-semibold"
                      style={{ backgroundColor: theme.goldAccent }}
                    >
                      まずは正確に「自分の似合う軸」を知る
                    </span>
                    <h4 className="font-serif-jp text-lg font-semibold mt-3 text-white">
                      {config.recommendedMenuLabel}
                    </h4>
                    <div
                      className="font-display text-2xl font-semibold mt-1"
                      style={{ color: theme.goldAccent }}
                    >
                      {config.recommendedMenuPrice}
                    </div>
                    <p className="text-xs text-white/80 mt-2 leading-relaxed">
                      大平めぐみ氏が対面で正確に診断し、スマホでいつでも見返せる専用デジタルカルテを発行します。
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (registeredCustomerId) {
                        updateCustomerFunnelStage(registeredCustomerId, '診断予約済');
                      }
                      router.push('/?tab=booking');
                    }}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-3.5 rounded-full bg-white text-[#23201E] text-xs font-semibold hover:bg-white/90 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    Web予約フォームへ進む
                  </button>
                </div>

                <div
                  className="rounded-2xl border p-6 flex flex-col justify-between space-y-4"
                  style={{ borderColor: `${theme.mainColor}44`, backgroundColor: theme.mainSoft }}
                >
                  <div>
                    <span
                      className="text-[10px] px-2.5 py-1 rounded-full text-white font-semibold"
                      style={{ backgroundColor: theme.mainColor }}
                    >
                      対面診断のあとに使える継続サポート
                    </span>
                    <h4 className="font-serif-jp text-lg font-semibold mt-3 text-[#23201E]">
                      専用デジタルカルテ × AIスタイリスト
                    </h4>
                    <p className="text-xs text-[#4D4640] mt-2 leading-relaxed">
                      対面診断で確定したカルテを登録したあとは、お買い物の前にスマホで相談できる月額サポート（¥1,980/月 仮）やショッピング同行でずっと伴走します。
                    </p>
                  </div>
                  <Link
                    href="/mypage"
                    className="w-full inline-flex items-center justify-center gap-1.5 py-3.5 rounded-full bg-[#23201E] text-white text-xs font-semibold hover:bg-[#3A3430]"
                  >
                    <Crown className="w-4 h-4" />
                    診断後の会員マイページを見る
                  </Link>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* サロン基本情報フッター（信頼・運営元明記） */}
      <footer className="border-t border-black/5 bg-white py-8 px-4 text-center text-xs text-[#6E655F] space-y-2">
        <div className="font-display text-base tracking-[0.16em] text-[#23201E]">
          Styling Salon Collet
        </div>
        <p>
          代表：{SALON_INFO.owner} ／ {SALON_INFO.address} ／ 公式LINE：{SALON_INFO.lineId}
        </p>
        <div className="pt-1 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className="underline hover:text-[#23201E]">
            サロン公式HP・全メニュー
          </Link>
          <Link href="/privacy" className="underline hover:text-[#23201E]">
            プライバシーポリシー
          </Link>
          <Link href="/tokushoho" className="underline hover:text-[#23201E]">
            特定商取引法に基づく表記
          </Link>
        </div>
      </footer>
    </div>
  );
}
