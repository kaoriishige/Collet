'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DemoTopBar } from '@/components/DemoTopBar';
import { InterestLpConfig, INTEREST_LP_LIST } from '@/data/lpData';
import { EXCLUSIVE_GUIDES } from '@/data/exclusiveGuides';
import { useColletStore } from '@/context/ColletStoreContext';
import { AiStylistReply } from '@/types/collet';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Crown,
  Calendar,
  ShieldCheck,
  AlertCircle,
  Lock,
  Quote,
  XCircle,
  Star,
  Upload,
  Image as ImageIcon,
  Send,
} from 'lucide-react';

export function InterestLpPage({ config }: { config: InterestLpConfig }) {
  const router = useRouter();
  const { registerCustomer, updateCustomerFunnelStage, changeMembershipPlan, addAiConsultation } =
    useColletStore();

  const { theme } = config;
  const exclusiveGuide = EXCLUSIVE_GUIDES[config.slug];

  // 自動ファネルの4段階状態
  const [step, setStep] = useState<'check' | 'register' | 'trial' | 'converted'>('check');
  const [answers, setAnswers] = useState<Record<string, { label: string; tag: string; score: number }>>({});

  // LINE連携登録フォーム（メール不要・LINEファースト）
  const [lineName, setLineName] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [registeredCustomerId, setRegisteredCustomerId] = useState<string | null>(null);

  // AI無料お試し体験（LINE連携後に写真＆相談内容を入力して実行）
  const [trialQuestion, setTrialQuestion] = useState(config.aiTrialPrompt);
  const [trialBudget, setTrialBudget] = useState('2〜3万円以内');
  const [trialImageDataUrl, setTrialImageDataUrl] = useState<string | undefined>();
  const [trialImageName, setTrialImageName] = useState<string | undefined>();
  const [trialLoading, setTrialLoading] = useState(false);
  const [trialReply, setTrialReply] = useState<AiStylistReply | null>(null);
  const [convertedType, setConvertedType] = useState<'ai_style' | 'expert_support' | null>(null);

  const allAnswered = config.questions.every((q) => Boolean(answers[q.id]));
  const totalScore = Object.values(answers).reduce((s, a) => s + a.score, 0);
  const selectedTags = Object.values(answers).map((a) => a.tag);

  const handleTrialImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setTrialImageName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setTrialImageDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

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
    setStep('trial');
  };

  const handleRunAiTrial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trialQuestion.trim() || trialLoading) return;
    setTrialLoading(true);
    try {
      const res = await fetch('/api/ai-stylist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: `${trialQuestion}（お悩み傾向：${selectedTags.join('・')}）`,
          scene: config.aiTrialScene,
          budget: trialBudget,
          imageName: trialImageName,
        }),
      });
      const reply = (await res.json()) as AiStylistReply;
      setTrialReply(reply);
      if (registeredCustomerId) {
        addAiConsultation({
          customerId: registeredCustomerId,
          customerName: lineName.trim() || 'LINEゲスト',
          question: `【${config.shortTitle} LINE無料体験】${trialQuestion}`,
          budget: trialBudget,
          scene: config.aiTrialScene,
          imageDataUrl: trialImageDataUrl,
          imageName: trialImageName,
          reply,
        });
        updateCustomerFunnelStage(registeredCustomerId, 'AI体験済');
      }
    } finally {
      setTrialLoading(false);
    }
  };

  const handleUpgradeToPaid = (planId: 'ai_style' | 'expert_support') => {
    if (!registeredCustomerId) return;
    changeMembershipPlan(registeredCustomerId, planId);
    setConvertedType(planId);
    setStep('converted');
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
            4. 専門家の信頼＆イメージ事例（お客様の声）
        ===================================================== */}
        <section
          className="rounded-[2rem] p-7 sm:p-10 border border-black/5 space-y-6"
          style={{ backgroundColor: theme.mainSoft }}
        >
          <div className="grid lg:grid-cols-5 gap-6 items-center">
            <div className="lg:col-span-3 space-y-3">
              <div
                className="font-display text-xs tracking-[0.24em] uppercase font-semibold"
                style={{ color: theme.mainColor }}
              >
                EXPERT CREDIBILITY
              </div>
              <h2 className="font-serif-jp text-xl sm:text-2xl font-semibold text-[#23201E]">
                Styling Salon Collet が選ばれる理由
              </h2>
              <p className="text-sm text-[#433C38] leading-relaxed">{config.colletStrength}</p>

              {/* 選ばれる理由の詳細 */}
              <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-white border border-black/5 shadow-xs space-y-2.5">
                <p className="text-xs text-[#6E655F] leading-relaxed">
                  <strong>よくあるお悩み：</strong>
                  {config.because.competitorLimit}
                </p>
                <p
                  className="text-xs sm:text-sm font-medium leading-relaxed pt-2 border-t border-black/5"
                  style={{ color: theme.darkSurface }}
                >
                  {config.because.statement}
                </p>
              </div>
            </div>
            <div className="lg:col-span-2 grid gap-3">
              {config.voices.map((v, i) => (
                <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-black/5 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold" style={{ color: theme.mainColor }}>
                      {v.tag}
                    </span>
                    <span className="flex items-center gap-0.5" style={{ color: theme.goldAccent }}>
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                    </span>
                  </div>
                  <p className="text-xs text-[#3E3834] leading-relaxed flex items-start gap-1.5">
                    <Quote className="w-3.5 h-3.5 shrink-0 opacity-40 mt-0.5" />
                    <span>{v.comment}</span>
                  </p>
                  <div className="text-[10px] text-[#8C827A] text-right">{v.profile}</div>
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
          {/* ファネル進捗ステップバー */}
          <div className="grid grid-cols-4 gap-2 text-[11px] text-center">
            {[
              { id: 'check', label: '1. お悩み整理' },
              { id: 'register', label: '2. 公式LINE登録' },
              { id: 'trial', label: '3. 無料ガイド＆相談' },
              { id: 'converted', label: '4. 診断予約・継続' },
            ].map((s, idx) => {
              const order = ['check', 'register', 'trial', 'converted'];
              const currentIdx = order.indexOf(step);
              const active = idx <= currentIdx;
              return (
                <div
                  key={s.id}
                  className="py-2.5 px-1 rounded-xl font-semibold transition-all"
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

          {/* STEP 1: お悩み整理＋もらえる限定ガイドの中身プレビュー */}
          {step === 'check' && (
            <div className="space-y-6">
              {/* 限定ガイドの中身紹介カード */}
              <div
                className="rounded-2xl p-5 sm:p-6 border space-y-3"
                style={{ backgroundColor: theme.mainSoft, borderColor: `${theme.mainColor}44` }}
              >
                <div className="text-[11px] font-bold tracking-wider" style={{ color: theme.mainColor }}>
                  公式LINEご登録で今すぐ読める限定小冊子（PDF保存可）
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

              <div className="text-center max-w-2xl mx-auto">
                <span
                  className="text-xs font-semibold tracking-wider"
                  style={{ color: theme.mainColor }}
                >
                  STEP 1 / 30秒お悩み整理
                </span>
                <h3 className="font-serif-jp text-xl font-semibold mt-1 text-[#23201E]">
                  まずは今の状況を3つ選んでください
                </h3>
              </div>

              <div className="space-y-4">
                {config.questions.map((q, qIdx) => (
                  <div
                    key={q.id}
                    className="p-5 rounded-2xl border border-black/5"
                    style={{ backgroundColor: theme.pageBg }}
                  >
                    <div
                      className="text-xs font-bold mb-1"
                      style={{ color: theme.mainColor }}
                    >
                      QUESTION 0{qIdx + 1}
                    </div>
                    <div className="font-medium text-sm sm:text-base text-[#23201E] mb-3">
                      {q.question}
                    </div>
                    <div className="grid gap-2">
                      {q.options.map((opt) => {
                        const selected = answers[q.id]?.label === opt.label;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                            className="w-full text-left px-4 py-3.5 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-between gap-2"
                            style={
                              selected
                                ? {
                                    backgroundColor: theme.darkSurface,
                                    color: '#fff',
                                    borderColor: theme.darkSurface,
                                    fontWeight: 600,
                                  }
                                : {
                                    backgroundColor: '#fff',
                                    color: '#352F2B',
                                    borderColor: '#E5DDD5',
                                  }
                            }
                          >
                            <span>{opt.label}</span>
                            {selected && <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: theme.goldAccent }} />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2 text-[11px] text-[#8C827A]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>
                  本チェックは現状のお悩み整理のための無料体験であり、正式なパーソナルカラー・骨格・顔タイプ診断ではありません。
                </span>
              </div>

              <button
                type="button"
                disabled={!allAnswered}
                onClick={() => setStep('register')}
                className="w-full py-4 rounded-full text-white text-sm font-semibold shadow-lg disabled:opacity-40 transition-all cursor-pointer"
                style={{
                  background: `linear-gradient(135deg, ${theme.accentCta} 0%, ${theme.mainColor} 100%)`,
                }}
              >
                お悩み整理を完了して、公式LINE限定ガイドへ進む →
              </button>
            </div>
          )}

          {/* STEP 2: 公式LINE友だち追加＆1タップ連携（無料AI体験チケット解放） */}
          {step === 'register' && (
            <form onSubmit={handleLineConnect} className="space-y-5">
              <div
                className="p-5 rounded-2xl border space-y-2.5"
                style={{ backgroundColor: theme.mainSoft, borderColor: `${theme.mainColor}44` }}
              >
                <div className="text-xs font-bold" style={{ color: theme.mainColor }}>
                  お悩み整理完了（改善ポテンシャル：{totalScore >= 7 ? '非常に高い ★' : '高い'}）
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-3 py-1 rounded-full bg-white text-[#23201E] font-medium shadow-xs"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-[#433C38] leading-relaxed pt-1">
                  <strong>Styling Salon Collet 公式LINE（@664oqite）</strong>と連携すると、次の画面で<strong>相談したい洋服の写真や希望条件を送って「AIスタイリスト1回無料体験」</strong>をご利用いただけます。
                </p>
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
                公式LINE（@664oqite）に登録して限定ガイドを受け取る（デモ）
              </button>
              <p className="text-center text-[11px] text-[#8C827A] flex items-center justify-center gap-1">
                <Lock className="w-3 h-3" />
                ※正確なパーソナルカラー・骨格診断は対面で行います。まずはLINEで失敗しない選び方と予約案内をお届けします。
              </p>
            </form>
          )}

          {/* STEP 3: 写真アップロード＆相談内容入力 → AIスタイリスト無料体験 → 有料オファー */}
          {step === 'trial' && (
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
                      router.push('/');
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white/15 border border-white/30 text-white text-xs font-semibold hover:bg-white/25 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    対面診断を予約する
                  </button>
                </div>
              </div>

              {/* まだAI回答前：お客様から写真と相談内容を受け取るフォーム */}
              {!trialReply ? (
                <form
                  onSubmit={handleRunAiTrial}
                  className="rounded-2xl p-5 sm:p-6 space-y-4 border"
                  style={{ backgroundColor: theme.pageBg, borderColor: `${theme.mainColor}44` }}
                >
                  <div>
                    <span
                      className="text-xs font-bold flex items-center gap-1.5"
                      style={{ color: theme.mainColor }}
                    >
                      <Sparkles className="w-4 h-4" />
                      AIスタイリスト 1回無料体験（洋服の写真＆ご相談を入力）
                    </span>
                    <p className="text-xs text-[#5E5650] mt-1 leading-relaxed">
                      試着中の写真や気になる通販アイテムのスクリーンショット、または具体的なお悩みを入力してください。お送りいただいた情報をもとにAIがアドバイスします。
                    </p>
                  </div>

                  {/* 写真アップロード枠 */}
                  <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-white border border-dashed border-[#D5C9BE]">
                    <div className="flex items-center gap-3">
                      {trialImageDataUrl ? (
                        <img
                          src={trialImageDataUrl}
                          alt="相談用写真"
                          className="w-16 h-16 object-cover rounded-xl border border-black/10"
                        />
                      ) : (
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center"
                          style={{ backgroundColor: theme.mainSoft, color: theme.mainColor }}
                        >
                          <ImageIcon className="w-5 h-5" />
                        </div>
                      )}
                      <div>
                        <div className="text-xs font-semibold text-[#23201E]">
                          洋服・コーディネート写真をアップロード
                        </div>
                        <div className="text-[11px] text-[#8C827A]">
                          {trialImageName
                            ? `選択済：${trialImageName}`
                            : '※写真なしでもテキスト条件だけで相談できます'}
                        </div>
                      </div>
                    </div>

                    <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF8F6] border border-[#D5C9BE] text-xs font-medium hover:bg-[#EFE9E2] cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      写真を選ぶ
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleTrialImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block font-medium text-[#6E655F] mb-1">ご予算の目安</label>
                      <input
                        type="text"
                        value={trialBudget}
                        onChange={(e) => setTrialBudget(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5DDD5] bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-[#6E655F] mb-1">着用シーン</label>
                      <input
                        type="text"
                        readOnly
                        value={config.aiTrialScene}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5DDD5] bg-[#F5F2EE] text-[#6E655F]"
                      />
                    </div>
                  </div>

                  <div className="text-xs">
                    <label className="block font-medium text-[#6E655F] mb-1">
                      具体的なご相談内容 <span style={{ color: theme.accentCta }}>*</span>
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={trialQuestion}
                      onChange={(e) => setTrialQuestion(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5DDD5] bg-white text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={trialLoading || !trialQuestion.trim()}
                    className="w-full py-3.5 rounded-full text-white text-sm font-semibold shadow-md flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                    style={{
                      background: `linear-gradient(135deg, ${theme.accentCta} 0%, ${theme.mainColor} 100%)`,
                    }}
                  >
                    <Send className="w-4 h-4" />
                    {trialLoading ? '入力データ・お写真を分析中...' : 'この内容でAIスタイリストに相談する（無料）'}
                  </button>
                </form>
              ) : (
                <div
                  className="rounded-2xl p-5 sm:p-6 space-y-3 border"
                  style={{ backgroundColor: theme.pageBg, borderColor: `${theme.mainColor}33` }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="text-xs font-bold flex items-center gap-1.5"
                      style={{ color: theme.mainColor }}
                    >
                      <Sparkles className="w-4 h-4" />
                      AIスタイリスト 回答（お送りいただいた内容に基づく提案）
                    </span>
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-white border border-black/10 text-[#6E655F]">
                      対面診断前のお試し回答
                    </span>
                  </div>

                  {trialImageDataUrl && (
                    <img
                      src={trialImageDataUrl}
                      alt="相談写真"
                      className="max-h-40 rounded-xl border border-black/10 object-contain"
                    />
                  )}

                  <div className="space-y-3 text-xs sm:text-sm text-[#3E3834]">
                    <p className="font-medium text-[#23201E] leading-relaxed">{trialReply.summary}</p>
                    <div className="grid sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3.5 rounded-xl bg-white border border-black/5">
                        <strong className="block mb-1" style={{ color: theme.mainColor }}>
                          色のポイント
                        </strong>
                        {trialReply.colorMatch}
                      </div>
                      <div className="p-3.5 rounded-xl bg-white border border-black/5">
                        <strong className="block mb-1" style={{ color: theme.goldAccent }}>
                          シルエットのポイント
                        </strong>
                        {trialReply.silhouetteAdvice}
                      </div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white border border-black/5 text-xs">
                      <strong className="block mb-1">おすすめコーディネート例</strong>
                      {trialReply.coordExamples.map((ex, i) => (
                        <div key={i}>・{ex}</div>
                      ))}
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#EFE1C6] text-xs text-[#6B5435]">
                      <strong>さらに精度を高めるには：</strong>
                      現在はお送りいただいた内容に基づく一般的なご提案です。大平めぐみ氏の対面診断で「16タイプPC・顔タイプ®・骨格」のデジタルカルテを登録すると、あなた専用の精密なAI提案へ進化します。
                    </div>
                  </div>
                </div>
              )}

              {/* 有料オファー2択（AI体験後に表示） */}
              {trialReply && (
                <div className="pt-2 space-y-4">
                  <div className="text-center">
                    <span
                      className="text-xs font-bold tracking-wider"
                      style={{ color: theme.mainColor }}
                    >
                      NEXT STEP / SPECIAL OFFER
                    </span>
                    <h3 className="font-serif-jp text-xl font-semibold mt-0.5">
                      あなたに最適な次のステップをお選びください
                    </h3>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div
                      className="rounded-2xl border-2 p-6 flex flex-col justify-between space-y-4 shadow-md"
                      style={{ borderColor: theme.mainColor, backgroundColor: theme.mainSoft }}
                    >
                      <div>
                        <span
                          className="text-[10px] px-2.5 py-1 rounded-full text-white font-semibold"
                          style={{ backgroundColor: theme.accentCta }}
                        >
                          まず気軽に続ける（全国オンライン対応）
                        </span>
                        <h4 className="font-serif-jp text-xl font-semibold mt-3 text-[#23201E]">
                          AIスタイル会員
                        </h4>
                        <div className="font-display text-3xl font-semibold mt-1 text-[#23201E]">
                          ¥1,980 <span className="text-xs font-sans text-[#6E655F]">/ 月（仮料金・デモ）</span>
                        </div>
                        <p className="text-xs text-[#4D4640] mt-2 leading-relaxed">
                          洋服の写真をアップロードして「これ似合う？」を毎日相談可能。いつでも解約OK。
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleUpgradeToPaid('ai_style')}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-3.5 rounded-full text-white text-xs font-semibold shadow-md cursor-pointer"
                        style={{
                          background: `linear-gradient(135deg, ${theme.accentCta} 0%, ${theme.mainColor} 100%)`,
                        }}
                      >
                        <Crown className="w-4 h-4" />
                        AIスタイル会員に申し込む（デモ）
                      </button>
                    </div>

                    <div
                      className="rounded-2xl p-6 flex flex-col justify-between space-y-4 text-white shadow-md"
                      style={{ backgroundColor: theme.darkSurface }}
                    >
                      <div>
                        <span
                          className="text-[10px] px-2.5 py-1 rounded-full text-[#23201E] font-semibold"
                          style={{ backgroundColor: theme.goldAccent }}
                        >
                          大平めぐみ氏が直接正確に診断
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
                          プロによる正確な診断＋専用デジタルカルテ発行で、AIスタイリストの精度も最高レベルに。
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (registeredCustomerId) {
                            updateCustomerFunnelStage(registeredCustomerId, '診断予約済');
                          }
                          router.push('/');
                        }}
                        className="w-full inline-flex items-center justify-center gap-1.5 py-3.5 rounded-full bg-white text-[#23201E] text-xs font-semibold hover:bg-white/90 cursor-pointer"
                      >
                        <Calendar className="w-4 h-4" />
                        対面診断の予約画面へ進む
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: 有料転換完了 */}
          {step === 'converted' && (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#EAF6EE] text-[#2A683E] flex items-center justify-center mx-auto">
                <ShieldCheck className="w-9 h-9" />
              </div>
              <h3 className="font-serif-jp text-2xl font-semibold">
                {convertedType === 'ai_style' ? 'AIスタイル会員' : '専門家サポート会員'}へのご登録が完了しました（デモ）
              </h3>
              <p className="text-xs sm:text-sm text-[#6E655F] max-w-lg mx-auto leading-relaxed">
                {lineName || 'お客様'}のご登録を受け付けました。下のボタンから会員マイページをご利用いただけます。
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Link
                  href="/mypage"
                  className="px-6 py-3 rounded-full text-white text-xs font-semibold"
                  style={{ backgroundColor: theme.darkSurface }}
                >
                  会員マイページへ進む
                </Link>
                <Link
                  href="/"
                  className="px-6 py-3 rounded-full text-white text-xs font-semibold"
                  style={{ backgroundColor: theme.mainColor }}
                >
                  サロン公式HPを見る
                </Link>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
