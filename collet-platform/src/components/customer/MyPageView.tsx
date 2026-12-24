'use client';

import React, { useState } from 'react';
import { useColletStore } from '@/context/ColletStoreContext';
import { UserPlus, Crown, History, Bell, Sparkles, Palette, CheckCircle2 } from 'lucide-react';

export function MyPageView({
  onGoKarte,
  onGoAi,
  onGoPlans,
}: {
  onGoKarte: () => void;
  onGoAi: () => void;
  onGoPlans: () => void;
}) {
  const { activeCustomer, activeKarte, consultations, notifications, registerCustomer } = useColletStore();
  const [showRegister, setShowRegister] = useState(false);
  const [name, setName] = useState('');
  const [kana, setKana] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [regSuccess, setRegSuccess] = useState<string | null>(null);

  const myConsultations = consultations.filter((c) => c.customerId === activeCustomer.id);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    const created = registerCustomer({ name, kana, email, phone, referralCode });
    setRegSuccess(
      `${created.name} 様の会員登録が完了しました！${
        created.partnerId ? '法人紹介コードが正常に紐付けられました。' : ''
      }`
    );
    setName('');
    setKana('');
    setEmail('');
    setPhone('');
    setReferralCode('');
    setShowRegister(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-display text-xs tracking-[0.2em] text-[#B485C9] uppercase">
              Member My Page
            </p>
            <h2 className="font-serif-jp text-2xl font-semibold mt-1">
              {activeCustomer.name} 様のマイページ
            </h2>
            <p className="text-xs text-[#6E655F] mt-1">
              {activeCustomer.email} ／ {activeCustomer.phone}
              {activeCustomer.referralCode && (
                <span className="ml-2 px-2 py-0.5 rounded-full bg-[#F6EFFA] text-[#7B4B94]">
                  紹介コード：{activeCustomer.referralCode}
                </span>
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowRegister((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#23201E] text-xs font-medium hover:bg-[#23201E] hover:text-white transition-colors cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            {showRegister ? '登録フォームを閉じる' : '新規会員登録（デモ）'}
          </button>
        </div>

        {regSuccess && (
          <div className="mt-4 p-3.5 rounded-xl bg-[#F2FAF4] border border-[#C3E5CC] text-xs text-[#235733] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {regSuccess}
          </div>
        )}

        {showRegister && (
          <form
            onSubmit={handleRegister}
            className="mt-5 p-5 rounded-2xl bg-[#FAF8F6] border border-[#E8E1DA] space-y-3"
          >
            <div className="text-xs font-semibold text-[#23201E]">
              新規会員登録（法人紹介コードのテストにもご利用いただけます）
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="お名前（例：中村 花子）"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-3.5 py-2 rounded-xl border border-[#E8E1DA] bg-white text-sm"
              />
              <input
                type="text"
                placeholder="フリガナ（例：ナカムラ ハナコ）"
                value={kana}
                onChange={(e) => setKana(e.target.value)}
                className="px-3.5 py-2 rounded-xl border border-[#E8E1DA] bg-white text-sm"
              />
              <input
                type="email"
                required
                placeholder="メールアドレス"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-3.5 py-2 rounded-xl border border-[#E8E1DA] bg-white text-sm"
              />
              <input
                type="tel"
                required
                placeholder="電話番号"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="px-3.5 py-2 rounded-xl border border-[#E8E1DA] bg-white text-sm"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-3 items-center">
              <input
                type="text"
                placeholder="法人紹介コード（任意：例 MARRIAGE-NASU-01）"
                value={referralCode}
                onChange={(e) => setReferralCode(e.target.value)}
                className="px-3.5 py-2 rounded-xl border border-[#E8E1DA] bg-white text-sm"
              />
              <button
                type="submit"
                className="py-2.5 rounded-full bg-[#B485C9] text-white text-xs font-medium hover:bg-[#9D6DB3] cursor-pointer"
              >
                テスト会員登録を完了する
              </button>
            </div>
          </form>
        )}

        {/* ステータスカード */}
        <div className="grid sm:grid-cols-3 gap-4 mt-6">
          <div className="p-4 rounded-2xl bg-[#FAF8F6] border border-[#E8E1DA]">
            <div className="text-[11px] text-[#8C827A] flex items-center gap-1 mb-1">
              <Crown className="w-3.5 h-3.5 text-[#B485C9]" /> 現在の会員プラン
            </div>
            <div className="font-serif-jp font-semibold text-base">
              {activeCustomer.plan === 'free'
                ? '無料カルテ会員'
                : activeCustomer.plan === 'ai_style'
                ? 'AIスタイル会員（¥1,980仮）'
                : '専門家サポート会員（¥4,980仮）'}
            </div>
            <button
              type="button"
              onClick={onGoPlans}
              className="mt-2 text-xs text-[#B485C9] hover:underline cursor-pointer"
            >
              プラン変更・詳細を見る →
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F6] border border-[#E8E1DA]">
            <div className="text-[11px] text-[#8C827A] flex items-center gap-1 mb-1">
              <Palette className="w-3.5 h-3.5 text-[#BFA074]" /> 診断カルテ
            </div>
            <div className="font-serif-jp font-semibold text-base">
              {activeKarte ? activeKarte.personalColor16 : '未登録'}
            </div>
            <button
              type="button"
              onClick={onGoKarte}
              className="mt-2 text-xs text-[#B485C9] hover:underline cursor-pointer"
            >
              デジタルカルテを開く →
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF8F6] border border-[#E8E1DA]">
            <div className="text-[11px] text-[#8C827A] flex items-center gap-1 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-[#B485C9]" /> AI相談履歴
            </div>
            <div className="font-serif-jp font-semibold text-base">{myConsultations.length} 件</div>
            <button
              type="button"
              onClick={onGoAi}
              className="mt-2 text-xs text-[#B485C9] hover:underline cursor-pointer"
            >
              AIスタイリストに相談する →
            </button>
          </div>
        </div>
      </div>

      {/* 購入履歴＆通知ログ */}
      <div className="grid md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-[#E8E1DA] p-6">
          <h3 className="font-serif-jp text-base font-semibold mb-4 flex items-center gap-2">
            <History className="w-4 h-4 text-[#BFA074]" />
            ご利用・購入履歴
          </h3>
          {activeCustomer.purchaseHistory.length === 0 ? (
            <p className="text-xs text-[#8C827A]">まだご利用履歴はありません。</p>
          ) : (
            <div className="space-y-2.5">
              {activeCustomer.purchaseHistory.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#FAF8F6] text-xs"
                >
                  <div>
                    <div className="text-[10px] text-[#8C827A]">
                      {p.date} ／ {p.category}
                    </div>
                    <div className="font-medium text-[#23201E]">{p.item}</div>
                  </div>
                  <div className="font-semibold whitespace-nowrap">¥{p.amount.toLocaleString()}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-[#E8E1DA] p-6">
          <h3 className="font-serif-jp text-base font-semibold mb-4 flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#B485C9]" />
            最近の通知・LINE連携ログ（デモ）
          </h3>
          <div className="space-y-2.5 max-h-64 overflow-y-auto">
            {notifications.slice(0, 6).map((n) => (
              <div key={n.id} className="p-3 rounded-xl bg-[#FAF8F6] text-xs space-y-1">
                <div className="flex items-center justify-between text-[10px] text-[#8C827A]">
                  <span>{n.channel}</span>
                  <span>{n.timestamp}</span>
                </div>
                <div className="text-[#23201E] leading-relaxed">{n.message}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
