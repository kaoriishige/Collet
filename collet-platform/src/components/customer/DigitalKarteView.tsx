'use client';

import React from 'react';
import { useColletStore } from '@/context/ColletStoreContext';
import { Palette, Sparkles, Check, User, Heart, Wallet, Compass, ShoppingBag } from 'lucide-react';

export function DigitalKarteView({ onGoAi, onGoBooking }: { onGoAi: () => void; onGoBooking: () => void }) {
  const { activeCustomer, activeKarte } = useColletStore();

  if (!activeKarte) {
    return (
      <div className="bg-white rounded-2xl border border-[#E8E1DA] p-8 text-center">
        <Palette className="w-10 h-10 text-[#B485C9] mx-auto mb-3" />
        <h3 className="font-serif-jp text-lg font-semibold mb-2">
          {activeCustomer.name} 様のデジタル診断カルテはまだ登録されていません
        </h3>
        <p className="text-sm text-[#6E655F] mb-5 max-w-md mx-auto">
          サロンでの診断完了後、大平めぐみ氏が管理画面から診断結果を登録すると、こちらに専用のデジタルカルテが表示されます。
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={onGoBooking}
            className="px-5 py-2.5 rounded-full bg-[#23201E] text-white text-xs font-medium hover:bg-[#3B3531] cursor-pointer"
          >
            診断メニューを予約する
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* カルテヘッダーカード */}
      <div className="rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#FAF3FD] to-[#F4ECE4] border border-[#E8E1DA] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#E8E1DA]">
          <div>
            <p className="font-display text-xs tracking-[0.2em] text-[#B485C9] uppercase mb-1">
              Collet Digital Style Karte
            </p>
            <h2 className="font-serif-jp text-2xl sm:text-3xl font-semibold text-[#23201E]">
              {activeCustomer.name} 様 専用カルテ
            </h2>
            <p className="text-xs text-[#6E655F] mt-1">
              診断日：{activeKarte.diagnosedAt} ／ 担当：大平 めぐみ（Styling Salon Collet）
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onGoAi}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#B485C9] text-white text-xs font-medium hover:bg-[#9E6FB5] transition-colors cursor-pointer shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              このカルテでAIに相談する
            </button>
          </div>
        </div>

        {/* 診断4軸 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mt-6">
          <div className="bg-white/90 rounded-2xl p-4 border border-[#E8E1DA]">
            <div className="text-[11px] text-[#8C827A] mb-1">16タイプパーソナルカラー</div>
            <div className="font-serif-jp font-semibold text-sm sm:text-base text-[#23201E]">
              {activeKarte.personalColor16}
            </div>
          </div>
          <div className="bg-white/90 rounded-2xl p-4 border border-[#E8E1DA]">
            <div className="text-[11px] text-[#8C827A] mb-1">1st / 2nd シーズン</div>
            <div className="text-xs sm:text-sm font-medium text-[#23201E]">
              <div>1st：{activeKarte.firstSeason}</div>
              <div className="text-[#6E655F] mt-0.5">2nd：{activeKarte.secondSeason}</div>
            </div>
          </div>
          <div className="bg-white/90 rounded-2xl p-4 border border-[#E8E1DA]">
            <div className="text-[11px] text-[#8C827A] mb-1">顔タイプ診断®</div>
            <div className="font-serif-jp font-semibold text-sm sm:text-base text-[#23201E]">
              {activeKarte.faceType}
            </div>
          </div>
          <div className="bg-white/90 rounded-2xl p-4 border border-[#E8E1DA]">
            <div className="text-[11px] text-[#8C827A] mb-1">骨格タイプ</div>
            <div className="font-serif-jp font-semibold text-sm sm:text-base text-[#23201E]">
              {activeKarte.skeletonType}
            </div>
          </div>
        </div>
      </div>

      {/* カラーパレット＆素材・シルエット */}
      <div className="grid lg:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl border border-[#E8E1DA] p-6">
          <h3 className="font-serif-jp text-base font-semibold mb-4 flex items-center gap-2">
            <Palette className="w-4 h-4 text-[#B485C9]" />
            似合うカラーパレット
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {activeKarte.bestColors.map((c) => (
              <div
                key={c.name + c.hex}
                className="flex items-center gap-2.5 p-2 rounded-xl bg-[#FAF8F6] border border-[#EFE9E2]"
              >
                <span
                  className="w-8 h-8 rounded-full shrink-0 border-2 border-white shadow-sm"
                  style={{ backgroundColor: c.hex }}
                />
                <div className="min-w-0">
                  <div className="text-xs font-medium truncate">{c.name}</div>
                  <div className="text-[10px] text-[#8C827A] uppercase">{c.hex}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8E1DA] p-6">
          <h3 className="font-serif-jp text-base font-semibold mb-4">似合う素材・シルエット</h3>
          <div className="mb-4">
            <div className="text-[11px] font-semibold text-[#B485C9] mb-2">おすすめ素材</div>
            <div className="flex flex-wrap gap-1.5">
              {activeKarte.bestMaterials.map((m) => (
                <span
                  key={m}
                  className="text-xs px-2.5 py-1 rounded-full bg-[#FAF8F6] border border-[#E8E1DA] text-[#3E3834]"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-semibold text-[#BFA074] mb-2">似合うシルエット</div>
            <ul className="space-y-1.5 text-xs text-[#57504A]">
              {activeKarte.bestSilhouettes.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#BFA074] shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E8E1DA] p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-serif-jp text-base font-semibold mb-3">診断記録ビジュアル</h3>
            {activeKarte.photoDataUrl ? (
              <img
                src={activeKarte.photoDataUrl}
                alt="診断記録写真"
                className="w-full h-44 object-cover rounded-xl border border-[#E8E1DA]"
              />
            ) : (
              <div className="w-full h-44 rounded-xl bg-gradient-to-br from-[#F6EFFA] via-[#FAF8F6] to-[#F2E9DF] border border-[#E8E1DA] flex flex-col items-center justify-center p-4 text-center">
                <div className="flex -space-x-2 mb-3">
                  {activeKarte.bestColors.slice(0, 4).map((c) => (
                    <span
                      key={c.hex}
                      className="w-9 h-9 rounded-full border-2 border-white shadow"
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
                <div className="text-xs font-medium text-[#23201E]">
                  {activeKarte.photoLabel || 'ドレーピング＆スタイル分析カード'}
                </div>
                <div className="text-[11px] text-[#8C827A] mt-1">
                  管理画面から診断写真をアップロード可能
                </div>
              </div>
            )}
          </div>
          <p className="text-[11px] text-[#8C827A] mt-3">
            ※診断写真・カルテデータは本人と許可された管理者のみ閲覧できます。
          </p>
        </div>
      </div>

      {/* 嗜好・ライフスタイル情報（AI参照データ） */}
      <div className="bg-white rounded-2xl border border-[#E8E1DA] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="font-serif-jp text-base font-semibold">
            パーソナルプロファイル（AIスタイリスト参照情報）
          </h3>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#F6EFFA] text-[#7B4B94] border border-[#DFC6EC]">
            AI提案に自動反映
          </span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#FAF8F6]">
            <div className="flex items-center gap-1.5 text-[#8C827A] mb-1">
              <Heart className="w-3.5 h-3.5 text-[#B485C9]" /> 好きなファッション・色
            </div>
            <div className="text-[#23201E] leading-relaxed">
              {activeKarte.favoriteFashion}（色：{activeKarte.favoriteColors}）
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FAF8F6]">
            <div className="flex items-center gap-1.5 text-[#8C827A] mb-1">
              <User className="w-3.5 h-3.5 text-[#8C827A]" /> 苦手なファッション
            </div>
            <div className="text-[#23201E] leading-relaxed">{activeKarte.dislikedFashion}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FAF8F6]">
            <div className="flex items-center gap-1.5 text-[#8C827A] mb-1">
              <Wallet className="w-3.5 h-3.5 text-[#BFA074]" /> ご予算の目安
            </div>
            <div className="text-[#23201E] leading-relaxed">{activeKarte.budgetRange}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FAF8F6]">
            <div className="flex items-center gap-1.5 text-[#8C827A] mb-1">
              <Compass className="w-3.5 h-3.5 text-[#B485C9]" /> ライフスタイル
            </div>
            <div className="text-[#23201E] leading-relaxed">{activeKarte.lifestyle}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#FAF8F6] sm:col-span-2">
            <div className="flex items-center gap-1.5 text-[#8C827A] mb-1">
              <ShoppingBag className="w-3.5 h-3.5 text-[#BFA074]" /> 購入したい商品・目標
            </div>
            <div className="text-[#23201E] leading-relaxed">{activeKarte.wishlistItems}</div>
          </div>
        </div>
      </div>

      {/* 専門家アドバイス＆コメント */}
      <div className="grid md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-[#E8E1DA] p-6">
          <div className="text-[11px] font-semibold text-[#BFA074] tracking-wider mb-1">
            STYLING ADVICE
          </div>
          <h3 className="font-serif-jp text-base font-semibold mb-2">ファッションアドバイス</h3>
          <p className="text-sm text-[#4D4640] leading-relaxed">{activeKarte.fashionAdvice}</p>
        </div>
        <div className="bg-[#23201E] text-[#FAF8F6] rounded-2xl p-6">
          <div className="text-[11px] font-semibold text-[#DFC6EC] tracking-wider mb-1">
            MESSAGE FROM MEGUMI OHIRA
          </div>
          <h3 className="font-serif-jp text-base font-semibold mb-2">大平めぐみ様からのコメント</h3>
          <p className="text-sm text-[#E8E1DA] leading-relaxed">{activeKarte.expertComment}</p>
        </div>
      </div>
    </div>
  );
}
