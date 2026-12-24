'use client';

import React, { useState } from 'react';
import { useColletStore } from '@/context/ColletStoreContext';
import { DEMO_PRODUCTS, MEMBERSHIP_PLANS } from '@/data/seedData';
import { Check, Crown, ShoppingBag, ExternalLink, Sparkles } from 'lucide-react';

export function MembershipView() {
  const { activeCustomer, changeMembershipPlan } = useColletStore();
  const [message, setMessage] = useState<string | null>(null);

  const handleSelectPlan = (planId: 'free' | 'ai_style' | 'expert_support', planName: string) => {
    changeMembershipPlan(activeCustomer.id, planId);
    setMessage(`会員プランを「${planName}」へ更新しました（デモ処理・実課金なし）。管理画面の月額継続売上にも即時反映されています。`);
  };

  return (
    <div className="space-y-6">
      <div className="text-center max-w-2xl mx-auto">
        <p className="font-display text-xs tracking-[0.2em] text-[#B485C9] uppercase">
          Monthly Membership（Demo）
        </p>
        <h2 className="font-serif-jp text-2xl sm:text-3xl font-semibold mt-1">
          診断後もずっと寄り添う月額会員プラン
        </h2>
        <p className="text-xs sm:text-sm text-[#6E655F] mt-2">
          ※下記料金はテスト販売用の仮設定です。本番では Stripe Billing による自動継続課金・プラン変更・解約に対応します。
        </p>
      </div>

      {message && (
        <div className="max-w-3xl mx-auto p-4 rounded-2xl bg-[#F2FAF4] border border-[#C3E5CC] text-xs text-[#235733] text-center">
          {message}
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-5">
        {MEMBERSHIP_PLANS.map((plan) => {
          const isCurrent = activeCustomer.plan === plan.id;
          return (
            <div
              key={plan.id}
              className={`rounded-3xl p-6 flex flex-col justify-between border transition-all ${
                plan.featured
                  ? 'bg-gradient-to-b from-[#FCF7FF] to-white border-2 border-[#B485C9] shadow-md'
                  : 'bg-white border-[#E8E1DA] shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F6EFFA] text-[#7B4B94]">
                    {plan.badge}
                  </span>
                  {isCurrent && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2A683E] bg-[#EAF6EE] px-2.5 py-0.5 rounded-full">
                      <Crown className="w-3 h-3" />
                      現在ご契約中
                    </span>
                  )}
                </div>
                <h3 className="font-serif-jp text-xl font-semibold text-[#23201E]">{plan.name}</h3>
                <div className="font-display text-3xl font-semibold text-[#23201E] mt-2">
                  {plan.priceLabel}
                </div>
                <p className="text-xs text-[#6E655F] mt-2 leading-relaxed">{plan.description}</p>

                <ul className="mt-5 space-y-2.5 text-xs text-[#3E3834]">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#B485C9] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#EFE9E2] space-y-3">
                <p className="text-[11px] text-[#8C827A]">{plan.limitNote}</p>
                {isCurrent ? (
                  <button
                    type="button"
                    disabled
                    className="w-full py-2.5 rounded-full bg-[#EFE9E2] text-[#8C827A] text-xs font-medium"
                  >
                    現在ご利用中のプラン
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan.id, plan.name)}
                    className={`w-full py-2.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      plan.featured
                        ? 'bg-[#B485C9] text-white hover:bg-[#9D6DB3]'
                        : 'bg-[#23201E] text-white hover:bg-[#3A3430]'
                    }`}
                  >
                    {plan.id === 'free' ? '無料プランへダウングレード（解約デモ）' : 'このプランに変更・加入（デモ）'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ShopSelectView() {
  const { activeKarte } = useColletStore();
  const [onlyMatched, setOnlyMatched] = useState(false);

  const products = onlyMatched && activeKarte
    ? DEMO_PRODUCTS.filter((p) =>
        p.targetTypes.some(
          (t) =>
            activeKarte.firstSeason.includes(t) ||
            activeKarte.secondSeason.includes(t) ||
            activeKarte.faceType.includes(t) ||
            activeKarte.skeletonType.includes(t)
        )
      )
    : DEMO_PRODUCTS;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-display text-xs tracking-[0.2em] text-[#B485C9] uppercase">
            Collet Curated Select（Demo Samples）
          </p>
          <h2 className="font-serif-jp text-2xl font-semibold mt-1">
            診断タイプ別 おすすめアイテム紹介
          </h2>
          <p className="text-xs text-[#6E655F] mt-1">
            ※掲載商品はすべてプレゼン用の「デモ用サンプル」です。本番では提携EC・アフィリエイト・厳選商品を掲載します。
          </p>
        </div>

        {activeKarte && (
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E8E1DA] text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={onlyMatched}
              onChange={(e) => setOnlyMatched(e.target.checked)}
              className="accent-[#B485C9]"
            />
            <Sparkles className="w-3.5 h-3.5 text-[#B485C9]" />
            自分の診断タイプに合う商品だけ表示
          </label>
        )}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-3xl border border-[#E8E1DA] overflow-hidden flex flex-col justify-between shadow-sm"
          >
            <div>
              <div
                className="h-40 flex flex-col items-center justify-center p-4 relative"
                style={{
                  background: `linear-gradient(135deg, ${p.accentHex}55 0%, #FAF8F6 100%)`,
                }}
              >
                <span className="absolute top-3 left-3 text-[10px] px-2.5 py-0.5 rounded-full bg-[#23201E]/85 text-white">
                  デモ用サンプル
                </span>
                <span className="absolute top-3 right-3 text-[10px] px-2.5 py-0.5 rounded-full bg-white/90 text-[#6E655F]">
                  {p.category}
                </span>
                <ShoppingBag className="w-10 h-10 text-[#23201E]/60 mb-2" />
                <span className="text-[11px] font-display tracking-widest text-[#6E655F] uppercase">
                  {p.brand}
                </span>
              </div>

              <div className="p-5 space-y-2.5">
                <h3 className="font-serif-jp font-semibold text-sm text-[#23201E] leading-snug">
                  {p.name}
                </h3>
                <div className="font-display text-xl font-semibold text-[#23201E]">
                  ¥{p.price.toLocaleString()}
                  <span className="text-[11px] font-sans text-[#8C827A] ml-1">（参考価格・デモ）</span>
                </div>
                <p className="text-xs text-[#6E655F] leading-relaxed">{p.features}</p>
                <div className="p-3 rounded-xl bg-[#FAF8F6] text-[11px] text-[#4D4640]">
                  <strong className="text-[#B485C9]">おすすめ理由：</strong>
                  {p.reason}
                </div>
                <div className="flex flex-wrap gap-1 pt-1">
                  {p.targetTypes.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-[#F6EFFA] text-[#7B4B94]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-5 pb-5">
              <button
                type="button"
                onClick={() =>
                  window.alert(
                    `【デモ用サンプル】\n「${p.name}」の外部販売・紹介リンクを想定しています。本番では提携ECやアフィリエイトリンクへ遷移します。`
                  )
                }
                className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full border border-[#23201E] text-[#23201E] hover:bg-[#23201E] hover:text-white text-xs font-medium transition-colors cursor-pointer"
              >
                商品詳細・購入リンク（デモ）
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
