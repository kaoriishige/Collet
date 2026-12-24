'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { DemoTopBar } from '@/components/DemoTopBar';
import { InterestLpConfig, INTEREST_LP_LIST } from '@/data/lpData';
import { useColletStore } from '@/context/ColletStoreContext';
import { AiStylistReply } from '@/types/collet';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Crown,
  Calendar,
  Mail,
  ShieldCheck,
  AlertCircle,
  Lock,
} from 'lucide-react';

export function InterestLpPage({ config }: { config: InterestLpConfig }) {
  const router = useRouter();
  const { registerCustomer, updateCustomerFunnelStage, changeMembershipPlan, addAiConsultation } =
    useColletStore();

  // 自動ファネルの4段階状態
  const [step, setStep] = useState<'check' | 'register' | 'trial' | 'converted'>('check');
  const [answers, setAnswers] = useState<Record<string, { label: string; tag: string; score: number }>>({});

  // 無料登録フォーム
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [registeredCustomerId, setRegisteredCustomerId] = useState<string | null>(null);

  // AI無料お試し体験
  const [trialLoading, setTrialLoading] = useState(false);
  const [trialReply, setTrialReply] = useState<AiStylistReply | null>(null);
  const [convertedType, setConvertedType] = useState<'ai_style' | 'expert_support' | null>(null);

  const allAnswered = config.questions.every((q) => Boolean(answers[q.id]));
  const totalScore = Object.values(answers).reduce((s, a) => s + a.score, 0);
  const selectedTags = Object.values(answers).map((a) => a.tag);

  const handleRegisterAndStartTrial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const newCustomer = registerCustomer({
      name: name.trim(),
      kana: name.trim(),
      email: email.trim(),
      phone: phone.trim() || '090-0000-0000',
      referralCode: referralCode.trim() || undefined,
      sourceLp: config.slug,
      funnelStage: '無料体験登録',
    });
    setRegisteredCustomerId(newCustomer.id);
    setStep('trial');

    // 無料登録完了と同時に、AIスタイリスト1回無料体験を自動実行！
    setTrialLoading(true);
    try {
      const res = await fetch('/api/ai-stylist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: `${config.aiTrialPrompt}（セルフチェック傾向：${selectedTags.join('・')}）`,
          scene: config.aiTrialScene,
          budget: 'ご予算に合わせて提案',
        }),
      });
      const reply = (await res.json()) as AiStylistReply;
      setTrialReply(reply);
      addAiConsultation({
        customerId: newCustomer.id,
        customerName: newCustomer.name,
        question: `【${config.shortTitle} 無料体験】${config.aiTrialPrompt}`,
        scene: config.aiTrialScene,
        reply,
      });
      updateCustomerFunnelStage(newCustomer.id, 'AI体験済');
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
    <div className="min-h-screen flex flex-col bg-[#FAF8F6]">
      <DemoTopBar />

      {/* LP専用ミニヘッダー（離脱を防ぐシンプル構成＋他LP切替） */}
      <header className="bg-white/95 backdrop-blur border-b border-[#E8E1DA] sticky top-[41px] z-40">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          <Link href="/" className="font-display text-lg tracking-[0.14em] text-[#23201E]">
            Styling Salon Collet
          </Link>
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {INTEREST_LP_LIST.map((lp) => (
              <Link
                key={lp.slug}
                href={`/lp/${lp.slug}`}
                className={`text-[11px] px-3 py-1 rounded-full whitespace-nowrap transition-colors ${
                  lp.slug === config.slug
                    ? 'bg-[#23201E] text-white font-medium'
                    : 'bg-[#FAF8F6] text-[#6E655F] hover:bg-[#EFE9E2]'
                }`}
              >
                {lp.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8 sm:py-12 space-y-10">
        {/* 1. 興味別ヒーロー */}
        <section
          className="rounded-[2rem] border border-[#E8E1DA] p-7 sm:p-12 shadow-sm"
          style={{ background: `linear-gradient(135deg, ${config.accentFrom} 0%, ${config.accentTo} 100%)` }}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#DFC6EC] text-[11px] font-medium text-[#7B4B94] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            {config.badge}
          </span>
          <h1 className="font-serif-jp text-2xl sm:text-4xl font-semibold leading-[1.45] text-[#23201E] whitespace-pre-line">
            {config.headline}
          </h1>
          <p className="text-sm sm:text-base text-[#57504A] mt-4 leading-relaxed max-w-2xl">
            {config.subheadline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#free-funnel"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#23201E] text-white text-xs sm:text-sm font-medium hover:bg-[#3A3430] transition-colors"
            >
              無料で30秒セルフチェック＆AI体験を始める
              <ArrowRight className="w-4 h-4" />
            </a>
            <span className="text-xs text-[#6E655F]">※登録無料・クレカ不要・30秒で完了</span>
          </div>
        </section>

        {/* 2. 共感＆Colletが選ばれる理由 */}
        <section className="grid md:grid-cols-2 gap-5">
          <div className="bg-white rounded-3xl border border-[#E8E1DA] p-6">
            <div className="text-[11px] font-semibold text-[#B485C9] tracking-wider mb-2">
              CHECK LIST
            </div>
            <h2 className="font-serif-jp text-lg font-semibold mb-3">こんなお悩みはありませんか？</h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#4D4640]">
              {config.painPoints.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#B485C9] shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#23201E] text-[#FAF8F6] rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <div className="text-[11px] font-semibold text-[#DFC6EC] tracking-wider mb-2">
                WHY COLLET
              </div>
              <h2 className="font-serif-jp text-lg font-semibold mb-3">
                Styling Salon Collet が選ばれる理由
              </h2>
              <p className="text-xs sm:text-sm text-[#E2D9D1] leading-relaxed">
                {config.colletStrength}
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-white/15 text-[11px] text-[#DFC6EC]">
              無料体験 → 無料カルテ会員 → AIスタイリスト → 有料会員 / 対面診断までシームレスにご案内
            </div>
          </div>
        </section>

        {/* 3. 自動ファネル本体（STEP 1〜4） */}
        <section
          id="free-funnel"
          className="bg-white rounded-[2rem] border-2 border-[#DFC6EC] p-6 sm:p-9 shadow-md space-y-6"
        >
          {/* ファネル進捗バー */}
          <div className="grid grid-cols-4 gap-2 text-[11px] text-center">
            {[
              { id: 'check', label: '1. 無料チェック' },
              { id: 'register', label: '2. 無料会員登録' },
              { id: 'trial', label: '3. AI無料体験' },
              { id: 'converted', label: '4. 有料プランへ' },
            ].map((s, idx) => {
              const order = ['check', 'register', 'trial', 'converted'];
              const currentIdx = order.indexOf(step);
              const active = idx <= currentIdx;
              return (
                <div
                  key={s.id}
                  className={`py-2 px-1 rounded-xl font-medium transition-colors ${
                    active
                      ? 'bg-[#23201E] text-white'
                      : 'bg-[#FAF8F6] text-[#968D86] border border-[#EFE9E2]'
                  }`}
                >
                  {s.label}
                </div>
              );
            })}
          </div>

          {/* STEP 1: 30秒セルフチェック */}
          {step === 'check' && (
            <div className="space-y-6">
              <div>
                <span className="text-[11px] font-semibold text-[#B485C9]">STEP 1 / 無料体験</span>
                <h2 className="font-serif-jp text-xl sm:text-2xl font-semibold mt-1">
                  {config.freeOfferTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[#6E655F] mt-1">{config.freeOfferDesc}</p>
              </div>

              <div className="space-y-5">
                {config.questions.map((q, qIdx) => (
                  <div key={q.id} className="p-4 sm:p-5 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2]">
                    <div className="text-xs font-semibold text-[#B485C9] mb-1">Q{qIdx + 1}</div>
                    <div className="font-medium text-sm text-[#23201E] mb-3">{q.question}</div>
                    <div className="space-y-2">
                      {q.options.map((opt) => {
                        const selected = answers[q.id]?.label === opt.label;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                            className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer ${
                              selected
                                ? 'bg-[#23201E] text-white border-[#23201E] font-medium'
                                : 'bg-white border-[#E8E1DA] text-[#3E3834] hover:border-[#B485C9]'
                            }`}
                          >
                            {opt.label}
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
                className="w-full py-4 rounded-full bg-[#B485C9] text-white text-sm font-semibold hover:bg-[#9D6DB3] disabled:opacity-40 transition-colors cursor-pointer"
              >
                診断結果を見て、AIスタイリストを無料体験する →
              </button>
            </div>
          )}

          {/* STEP 2: 無料カルテ会員登録（リード獲得） */}
          {step === 'register' && (
            <form onSubmit={handleRegisterAndStartTrial} className="space-y-5">
              <div className="p-5 rounded-2xl bg-[#FAF3FD] border border-[#DFC6EC] space-y-2">
                <div className="text-xs font-semibold text-[#7B4B94]">
                  セルフチェック分析完了（改善ポテンシャル：{totalScore >= 7 ? '非常に高い ★' : '高い'}）
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-white text-[#23201E] border border-[#DFC6EC]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-[#4D4640] leading-relaxed pt-1">
                  お名前とメールアドレスを登録（無料カルテ会員）すると、<strong>あなた専用のAIスタイリスト無料お試し提案</strong>が今すぐ表示されます。
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <label className="block text-xs font-medium text-[#6E655F] mb-1">
                    お名前 <span className="text-[#B485C9]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="例：山田 花子"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6E655F] mb-1">
                    メールアドレス <span className="text-[#B485C9]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="example@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6E655F] mb-1">
                    電話番号（任意）
                  </label>
                  <input
                    type="tel"
                    placeholder="090-1234-5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6]"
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
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#23201E] text-white text-sm font-semibold hover:bg-[#3A3430] transition-colors cursor-pointer"
              >
                無料カルテ会員に登録してAI提案を受け取る（¥0）
              </button>
              <p className="text-center text-[11px] text-[#8C827A] flex items-center justify-center gap-1">
                <Lock className="w-3 h-3" />
                登録と同時に自動フォロー配信（デモ）が開始され、管理画面の顧客リストにも自動登録されます。
              </p>
            </form>
          )}

          {/* STEP 3: AIスタイリスト無料体験 → 有料プラン＆対面診断へ自動オファー */}
          {step === 'trial' && (
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-[#F2FAF4] border border-[#C3E5CC] text-xs text-[#235733] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  <strong>{name} 様、無料カルテ会員登録が完了しました！</strong>（流入元：{config.shortTitle} として管理画面へ自動記録済）
                </span>
              </div>

              <div className="rounded-2xl bg-[#FAF8F6] border border-[#E8E1DA] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#B485C9] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    AIスタイリスト 無料お試し提案（1回分）
                  </span>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-white border border-[#E8E1DA] text-[#6E655F]">
                    無料体験結果
                  </span>
                </div>

                {trialLoading || !trialReply ? (
                  <p className="text-sm text-[#6E655F] py-6 text-center">
                    あなたの回答傾向をもとにAIスタイリストが提案を作成しています...
                  </p>
                ) : (
                  <div className="space-y-3 text-xs sm:text-sm text-[#3E3834]">
                    <p className="font-medium text-[#23201E] leading-relaxed">{trialReply.summary}</p>
                    <div className="grid sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-white border border-[#EFE9E2]">
                        <strong className="text-[#B485C9] block mb-1">色のポイント</strong>
                        {trialReply.colorMatch}
                      </div>
                      <div className="p-3 rounded-xl bg-white border border-[#EFE9E2]">
                        <strong className="text-[#BFA074] block mb-1">シルエットのポイント</strong>
                        {trialReply.silhouetteAdvice}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-white border border-[#EFE9E2] text-xs">
                      <strong className="block mb-1">おすすめコーディネート例</strong>
                      {trialReply.coordExamples.map((ex, i) => (
                        <div key={i}>・{ex}</div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 有料化への自動オファー2択 */}
              <div className="pt-2 space-y-3">
                <div className="text-center">
                  <span className="text-[11px] font-semibold text-[#B485C9]">NEXT STEP / 有料プランご案内</span>
                  <h3 className="font-serif-jp text-lg sm:text-xl font-semibold mt-0.5">
                    次のステップをお選びください
                  </h3>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {/* 有料ルートA：月額AIスタイル会員 */}
                  <div className="rounded-2xl border-2 border-[#B485C9] bg-gradient-to-b from-[#FCF7FF] to-white p-5 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#B485C9] text-white font-semibold">
                        まず気軽に続ける（全国オンライン対応）
                      </span>
                      <h4 className="font-serif-jp text-lg font-semibold mt-2">
                        AIスタイル会員
                      </h4>
                      <div className="font-display text-2xl font-semibold mt-1">
                        ¥1,980 <span className="text-xs font-sans text-[#6E655F]">/ 月（仮料金・デモ）</span>
                      </div>
                      <p className="text-xs text-[#6E655F] mt-2 leading-relaxed">
                        洋服の写真をアップロードして「これ似合う？」を毎日相談可能。いつでも解約OK。
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleUpgradeToPaid('ai_style')}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-3 rounded-full bg-[#B485C9] text-white text-xs font-semibold hover:bg-[#9D6DB3] cursor-pointer"
                    >
                      <Crown className="w-4 h-4" />
                      AIスタイル会員に申し込む（デモ）
                    </button>
                  </div>

                  {/* 有料ルートB：プロによる対面診断 */}
                  <div className="rounded-2xl border border-[#E8E1DA] bg-[#FAF8F6] p-5 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#23201E] text-white font-semibold">
                        大平めぐみ氏が直接正確に診断
                      </span>
                      <h4 className="font-serif-jp text-lg font-semibold mt-2">
                        {config.recommendedMenuLabel}
                      </h4>
                      <div className="font-display text-xl font-semibold mt-1">
                        {config.recommendedMenuPrice}
                      </div>
                      <p className="text-xs text-[#6E655F] mt-2 leading-relaxed">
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
                      className="w-full inline-flex items-center justify-center gap-1.5 py-3 rounded-full bg-[#23201E] text-white text-xs font-semibold hover:bg-[#3A3430] cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" />
                      対面診断の予約画面へ進む
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: 有料転換完了 */}
          {step === 'converted' && (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#EAF6EE] text-[#2A683E] flex items-center justify-center mx-auto">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="font-serif-jp text-2xl font-semibold">
                {convertedType === 'ai_style' ? 'AIスタイル会員' : '専門家サポート会員'}へのご登録が完了しました（デモ）
              </h3>
              <p className="text-xs sm:text-sm text-[#6E655F] max-w-lg mx-auto leading-relaxed">
                {name} 様のアカウントは「無料体験 → 有料会員」へ自動転換され、店舗管理画面の顧客数・月額継続売上（MRR）にも即時反映されています。
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Link
                  href="/"
                  className="px-6 py-3 rounded-full bg-[#23201E] text-white text-xs font-medium hover:bg-[#3A3430]"
                >
                  マイページ・AIスタイリストを使う
                </Link>
                <Link
                  href="/admin"
                  className="px-6 py-3 rounded-full bg-[#B485C9] text-white text-xs font-medium hover:bg-[#9D6DB3]"
                >
                  店舗管理画面で反映を確認する
                </Link>
              </div>
            </div>
          )}
        </section>

        {/* 4. 大平氏向け解説：裏側で回る自動ステップ配信（LINE / メール） */}
        <section className="bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <div className="text-[11px] font-semibold text-[#BFA074] flex items-center gap-1">
                <Mail className="w-3.5 h-3.5" />
                AUTO FOLLOW-UP SCENARIO（システム自動化イメージ）
              </div>
              <h3 className="font-serif-jp text-lg font-semibold mt-0.5">
                無料登録後、即決しなかったお客様も自動で有料へ導くステップ配信
              </h3>
            </div>
            <span className="text-[10px] px-2.5 py-1 rounded-full bg-[#FAF8F6] border border-[#E8E1DA] text-[#6E655F]">
              LINE Messaging API 連携設計
            </span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {config.stepEmails.map((st) => (
              <div key={st.day} className="p-4 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] space-y-1.5">
                <div className="font-semibold text-[#B485C9]">{st.day}</div>
                <div className="font-medium text-[#23201E] leading-snug">{st.title}</div>
                <div className="text-[11px] text-[#8C827A]">目的：{st.goal}</div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
