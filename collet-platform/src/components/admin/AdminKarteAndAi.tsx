'use client';

import React, { useState } from 'react';
import { useColletStore } from '@/context/ColletStoreContext';
import { DigitalKarte } from '@/types/collet';
import { Palette, Save, CheckCircle2, Sparkles, Upload, Trash2 } from 'lucide-react';

export function AdminKarteManager() {
  const { customers, kartes, upsertKarte, deleteKarte } = useColletStore();
  const [selectedId, setSelectedId] = useState(customers[0]?.id || '');

  const currentKarte = kartes[selectedId];
  const [form, setForm] = useState<DigitalKarte>(() =>
    currentKarte || {
      customerId: selectedId,
      diagnosedAt: new Date().toISOString().slice(0, 10),
      personalColor16: 'Bright-Summer（ブライトサマー）',
      firstSeason: 'Bright-Summer（サマー）',
      secondSeason: 'Clear-Winter（ウィンター）',
      faceType: 'ソフトエレガント',
      skeletonType: 'ウェーブ',
      bestColors: [
        { name: 'ラベンダー', hex: '#D2A1E6' },
        { name: 'スカイブルー', hex: '#9EC5E8' },
        { name: 'オフホワイト', hex: '#F7F5F0' },
      ],
      bestMaterials: ['シフォン', 'ハイゲージニット', '軽めウール'],
      bestSilhouettes: ['Xライン', 'ノーカラー'],
      favoriteFashion: '上品なきれいめカジュアル',
      dislikedFashion: '重すぎる黒一色',
      favoriteColors: 'ラベンダー、ホワイト',
      budgetRange: '1万円〜3万円',
      lifestyle: 'オフィス勤務・休日お出かけ',
      wishlistItems: '季節の主役アイテム',
      fashionAdvice: '',
      expertComment: '',
    }
  );
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSelectCustomer = (custId: string) => {
    setSelectedId(custId);
    setSavedNotice(false);
    const existing = kartes[custId];
    if (existing) {
      setForm(existing);
    } else {
      setForm({
        customerId: custId,
        diagnosedAt: new Date().toISOString().slice(0, 10),
        personalColor16: 'Bright-Summer（ブライトサマー）',
        firstSeason: 'Bright-Summer（サマー）',
        secondSeason: 'Clear-Winter（ウィンター）',
        faceType: 'ソフトエレガント',
        skeletonType: 'ストレート',
        bestColors: [
          { name: 'ラベンダー', hex: '#D2A1E6' },
          { name: 'パステルローズ', hex: '#F0BBD0' },
          { name: 'ソフトネイビー', hex: '#44526D' },
        ],
        bestMaterials: ['上質コットン', 'ハイゲージニット'],
        bestSilhouettes: ['すっきりIライン', 'Vネック'],
        favoriteFashion: 'きれいめフェミニン',
        dislikedFashion: 'ラフすぎるカジュアル',
        favoriteColors: 'ピンク、ネイビー',
        budgetRange: '1〜3万円',
        lifestyle: '通勤・婚活',
        wishlistItems: 'ワンピース・アウター',
        fashionAdvice: '明るく澄んだ色味がお顔映りを引き立てます。',
        expertComment: 'ご来店ありがとうございました！日々のコーディネートをぜひ楽しんでくださいね。（大平）',
      });
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, photoDataUrl: reader.result as string, photoLabel: file.name }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    upsertKarte({ ...form, customerId: selectedId });
    setSavedNotice(true);
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-8 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EFE9E2]">
        <div>
          <h3 className="font-serif-jp text-xl font-semibold flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#B485C9]" />
            デジタル診断カルテ 登録・編集
          </h3>
          <p className="text-xs text-[#6E655F] mt-1">
            ここで保存した内容は、顧客画面「デジタルカルテ」および「AIスタイリスト」の参照データに即時反映されます。
          </p>
        </div>

        <select
          value={selectedId}
          onChange={(e) => handleSelectCustomer(e.target.value)}
          className="px-4 py-2 rounded-full border border-[#D5C9BE] bg-[#FAF8F6] text-xs font-medium"
        >
          {customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} 様（{kartes[c.id] ? 'カルテ済' : '未登録'}）
            </option>
          ))}
        </select>
      </div>

      {savedNotice && (
        <div className="p-3.5 rounded-xl bg-[#F2FAF4] border border-[#C3E5CC] text-xs text-[#235733] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          デジタル診断カルテを保存・発行しました！顧客画面のマイページとAIスタイリストへ即時反映されています。
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-4 text-xs">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <label>
            <span className="block text-[#6E655F] mb-1">診断日</span>
            <input
              type="date"
              value={form.diagnosedAt}
              onChange={(e) => setForm({ ...form, diagnosedAt: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6]"
            />
          </label>
          <label>
            <span className="block text-[#6E655F] mb-1">16タイプパーソナルカラー</span>
            <input
              type="text"
              value={form.personalColor16}
              onChange={(e) => setForm({ ...form, personalColor16: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6]"
            />
          </label>
          <label>
            <span className="block text-[#6E655F] mb-1">1stシーズン</span>
            <input
              type="text"
              value={form.firstSeason}
              onChange={(e) => setForm({ ...form, firstSeason: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6]"
            />
          </label>
          <label>
            <span className="block text-[#6E655F] mb-1">2ndシーズン</span>
            <input
              type="text"
              value={form.secondSeason}
              onChange={(e) => setForm({ ...form, secondSeason: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6]"
            />
          </label>
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          <label>
            <span className="block text-[#6E655F] mb-1">顔タイプ診断®</span>
            <input
              type="text"
              value={form.faceType}
              onChange={(e) => setForm({ ...form, faceType: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6]"
            />
          </label>
          <label>
            <span className="block text-[#6E655F] mb-1">骨格タイプ</span>
            <input
              type="text"
              value={form.skeletonType}
              onChange={(e) => setForm({ ...form, skeletonType: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6]"
            />
          </label>
          <label>
            <span className="block text-[#6E655F] mb-1">ご予算の目安</span>
            <input
              type="text"
              value={form.budgetRange}
              onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6]"
            />
          </label>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <label>
            <span className="block text-[#6E655F] mb-1">似合う素材（読点「、」区切り）</span>
            <input
              type="text"
              value={form.bestMaterials.join('、')}
              onChange={(e) =>
                setForm({
                  ...form,
                  bestMaterials: e.target.value.split(/[、,]/).map((s) => s.trim()).filter(Boolean),
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6]"
            />
          </label>
          <label>
            <span className="block text-[#6E655F] mb-1">似合うシルエット（読点「、」区切り）</span>
            <input
              type="text"
              value={form.bestSilhouettes.join('、')}
              onChange={(e) =>
                setForm({
                  ...form,
                  bestSilhouettes: e.target.value.split(/[、,]/).map((s) => s.trim()).filter(Boolean),
                })
              }
              className="w-full px-3 py-2 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6]"
            />
          </label>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <label>
            <span className="block text-[#6E655F] mb-1">ファッションアドバイス</span>
            <textarea
              rows={3}
              value={form.fashionAdvice}
              onChange={(e) => setForm({ ...form, fashionAdvice: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6]"
            />
          </label>
          <label>
            <span className="block text-[#6E655F] mb-1">大平めぐみ様からの専門家コメント</span>
            <textarea
              rows={3}
              value={form.expertComment}
              onChange={(e) => setForm({ ...form, expertComment: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6]"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF8F6] border border-[#D5C9BE] cursor-pointer hover:bg-[#F3EDE7]">
            <Upload className="w-3.5 h-3.5" />
            診断写真をアップロード（任意）
            <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
          </label>

          <div className="flex flex-wrap items-center gap-2">
            {kartes[selectedId] && (
              <button
                type="button"
                onClick={() => {
                  const target = customers.find((c) => c.id === selectedId);
                  if (window.confirm(`${target?.name || 'この顧客'}様の診断カルテを削除しますか？`)) {
                    deleteKarte(selectedId);
                    setSavedNotice(false);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#E8C5C5] text-[#A83232] hover:bg-[#FDECEC] font-medium cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                カルテを削除
              </button>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#23201E] text-white font-medium hover:bg-[#3A3430] cursor-pointer"
            >
              <Save className="w-4 h-4" />
              カルテを保存・発行する
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export function AdminAiConsultationManager() {
  const { consultations, addExpertNote, deleteConsultation } = useColletStore();
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  return (
    <div className="bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-8 shadow-sm space-y-5">
      <div>
        <h3 className="font-serif-jp text-xl font-semibold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#B485C9]" />
          AI相談履歴・専門家補足管理
        </h3>
        <p className="text-xs text-[#6E655F] mt-1">
          お客様とAIスタイリストの相談履歴を確認し、必要に応じて大平様が専門家の視点から補足・修正コメントを追記できます。
        </p>
      </div>

      <div className="space-y-4">
        {consultations.map((c) => (
          <div key={c.id} className="p-5 rounded-2xl bg-[#FAF8F6] border border-[#E8E1DA] space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-semibold text-sm text-[#23201E]">
                {c.customerName} 様 <span className="text-[#8C827A] font-normal text-xs ml-2">{c.createdAt}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#F6EFFA] text-[#7B4B94]">
                  {c.expertNote ? '専門家補足済' : 'AI回答のみ'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`「${c.customerName} 様」の相談履歴を削除しますか？`)) {
                      deleteConsultation(c.id);
                    }
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#E8C5C5] text-[#A83232] hover:bg-[#FDECEC] text-[11px] cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  削除
                </button>
              </div>
            </div>
            <div className="font-medium text-[#23201E]">相談内容：{c.question}</div>
            <div className="p-3 rounded-xl bg-white border border-[#EFE9E2] text-[#4D4640]">
              <strong>AI回答要約：</strong>
              {c.reply.summary}
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <input
                type="text"
                placeholder="大平様からの補足・修正コメントを入力..."
                value={drafts[c.id] ?? c.expertNote ?? ''}
                onChange={(e) => setDrafts({ ...drafts, [c.id]: e.target.value })}
                className="flex-1 px-3.5 py-2 rounded-xl border border-[#D5C9BE] bg-white text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  const text = (drafts[c.id] ?? c.expertNote ?? '').trim();
                  if (text) addExpertNote(c.id, text);
                }}
                className="px-4 py-2 rounded-full bg-[#23201E] text-white font-medium hover:bg-[#3A3430] cursor-pointer whitespace-nowrap"
              >
                補足コメントを送信
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
