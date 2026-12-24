'use client';

import React, { useState } from 'react';
import { useColletStore } from '@/context/ColletStoreContext';
import { AiStylistReply } from '@/types/collet';
import {
  Sparkles,
  Upload,
  Send,
  AlertCircle,
  CheckCircle2,
  MessageSquareHeart,
  Image as ImageIcon,
  Lock,
} from 'lucide-react';

const PRESET_QUESTIONS = [
  '自分に似合う冬服を知りたい',
  '3万円以内でコートを選びたい',
  'この服は自分に似合うか知りたい',
  '結婚式に着ていく服を選びたい',
  '婚活用のプロフィール写真に合う服を知りたい',
  '仕事で好印象を与える服を選びたい',
  '春に向けたコーディネートを考えたい',
];

export function AiStylistView({ onGoPlans }: { onGoPlans: () => void }) {
  const { activeCustomer, activeKarte, consultations, addAiConsultation } = useColletStore();
  const [question, setQuestion] = useState('');
  const [budget, setBudget] = useState(activeKarte?.budgetRange?.split('／')[0] || '3万円以内');
  const [scene, setScene] = useState('通勤・お出かけ');
  const [imageDataUrl, setImageDataUrl] = useState<string | undefined>();
  const [imageName, setImageName] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  const myConsultations = consultations.filter((c) => c.customerId === activeCustomer.id);
  const isFreePlan = activeCustomer.plan === 'free';

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || loading) return;
    setLoading(true);
    try {
      const res = await fetch('/api/ai-stylist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          budget,
          scene,
          imageName,
          karte: activeKarte,
        }),
      });
      const reply = (await res.json()) as AiStylistReply;
      addAiConsultation({
        customerId: activeCustomer.id,
        customerName: activeCustomer.name,
        question,
        budget,
        scene,
        imageDataUrl,
        imageName,
        reply,
      });
      setQuestion('');
      setImageDataUrl(undefined);
      setImageName(undefined);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* ヘッダー */}
      <div className="rounded-3xl bg-gradient-to-r from-[#23201E] via-[#342938] to-[#23201E] text-white p-6 sm:p-8 shadow-md">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-display tracking-widest text-[#DFC6EC] uppercase mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Collet AI Stylist（DEMO）
            </div>
            <h2 className="font-serif-jp text-2xl font-semibold mb-2">
              あなたの診断カルテに寄り添うAIスタイリスト
            </h2>
            <p className="text-xs sm:text-sm text-[#D8CFC8] max-w-2xl leading-relaxed">
              {activeKarte
                ? `${activeCustomer.name}様の診断データ（1st: ${activeKarte.firstSeason} / 顔タイプ: ${activeKarte.faceType} / 骨格: ${activeKarte.skeletonType}）を参照して、色・シルエット・素材・コーデ・小物までアドバイスします。`
                : '診断カルテを登録すると、よりパーソナライズされた提案が受けられます。'}
            </p>
          </div>
          <div className="bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-xs">
            <div className="text-[#DFC6EC] font-medium mb-0.5">現在のプラン</div>
            <div className="font-semibold">
              {activeCustomer.plan === 'free'
                ? '無料カルテ会員（デモ体験可）'
                : activeCustomer.plan === 'ai_style'
                ? 'AIスタイル会員（¥1,980/月 仮）'
                : '専門家サポート会員（¥4,980/月 仮）'}
            </div>
          </div>
        </div>

        {/* 重要注意書き */}
        <div className="mt-5 flex items-start gap-2.5 bg-white/10 border border-[#DFC6EC]/30 rounded-xl p-3.5 text-xs text-[#EFE8F2]">
          <AlertCircle className="w-4 h-4 text-[#DFC6EC] shrink-0 mt-0.5" />
          <span>
            <strong>ご注意：</strong>
            AIスタイリストは正式なパーソナルカラー診断・骨格診断・顔タイプ診断を行う機能ではありません。大平めぐみ氏による診断結果をもとに、日々の洋服選びやコーディネートを支える補助機能です。
          </span>
        </div>
      </div>

      {isFreePlan && (
        <div className="bg-[#FFF9F0] border border-[#ECD6B5] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-[#6B4A1B]">
            <Lock className="w-4 h-4 shrink-0" />
            <span>
              無料カルテ会員ですが、<strong>デモモードのためAIスタイリストを今すぐお試しいただけます</strong>。本番ではAIスタイル会員以上で利用可能です。
            </span>
          </div>
          <button
            type="button"
            onClick={onGoPlans}
            className="px-3.5 py-1.5 rounded-full bg-[#23201E] text-white font-medium cursor-pointer"
          >
            月額プランを見る
          </button>
        </div>
      )}

      {/* 相談フォーム */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#E8E1DA] p-6 space-y-5 shadow-sm">
        <div>
          <label className="block text-xs font-semibold text-[#6E655F] mb-2">
            よくある相談例（クリックで入力）
          </label>
          <div className="flex flex-wrap gap-2">
            {PRESET_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setQuestion(q)}
                className="text-xs px-3 py-1.5 rounded-full bg-[#FAF8F6] hover:bg-[#F6EFFA] border border-[#E8E1DA] hover:border-[#D2A1E6] text-[#3E3834] transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#6E655F] mb-1.5">ご予算の目安</label>
            <input
              type="text"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="例：3万円以内"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6] text-sm focus:outline-none focus:border-[#B485C9]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#6E655F] mb-1.5">着用シーン</label>
            <select
              value={scene}
              onChange={(e) => setScene(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6] text-sm focus:outline-none focus:border-[#B485C9]"
            >
              <option value="通勤・お出かけ">通勤・お出かけ</option>
              <option value="婚活・プロフィール撮影">婚活・プロフィール撮影</option>
              <option value="結婚式・お呼ばれ">結婚式・お呼ばれ</option>
              <option value="仕事・商談で好印象">仕事・商談で好印象</option>
              <option value="季節のワードローブ更新">季節のワードローブ更新</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#6E655F] mb-1.5">
            ご相談内容 <span className="text-[#B485C9]">*</span>
          </label>
          <textarea
            rows={3}
            required
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="例：このアイスグレーのコートは私に似合いますか？仕事でも休日でも着回したいです。"
            className="w-full px-4 py-3 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6] text-sm focus:outline-none focus:border-[#B485C9]"
          />
        </div>

        {/* 写真アップロード */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#FAF8F6] border border-dashed border-[#D5C9BE]">
          <div className="flex items-center gap-3">
            {imageDataUrl ? (
              <img
                src={imageDataUrl}
                alt="アップロード写真"
                className="w-14 h-14 object-cover rounded-lg border border-[#E8E1DA]"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-white border border-[#E8E1DA] flex items-center justify-center text-[#B485C9]">
                <ImageIcon className="w-5 h-5" />
              </div>
            )}
            <div>
              <div className="text-xs font-medium text-[#23201E]">
                洋服・コーディネート写真をアップロード（任意）
              </div>
              <div className="text-[11px] text-[#8C827A]">
                {imageName ? `選択中：${imageName}` : '試着写真やECサイトのスクリーンショットに対応'}
              </div>
            </div>
          </div>

          <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#D5C9BE] text-xs font-medium hover:bg-[#F3EDE7] cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            写真を選ぶ
            <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </label>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#23201E] text-white text-sm font-medium hover:bg-[#3A3430] disabled:opacity-50 transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            {loading ? '診断カルテを分析中...' : 'AIスタイリストに相談する'}
          </button>
        </div>
      </form>

      {/* 相談履歴 */}
      <div className="space-y-4">
        <h3 className="font-serif-jp text-lg font-semibold flex items-center gap-2">
          <MessageSquareHeart className="w-5 h-5 text-[#B485C9]" />
          相談履歴（{myConsultations.length}件）
        </h3>

        {myConsultations.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E8E1DA] p-8 text-center text-sm text-[#8C827A]">
            まだ相談履歴がありません。上のフォームから最初の相談をお試しください。
          </div>
        ) : (
          myConsultations.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-[#E8E1DA] p-6 space-y-4 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[#EFE9E2]">
                <div>
                  <div className="text-[11px] text-[#8C827A]">
                    {item.createdAt} ／ シーン：{item.scene || '指定なし'} ／ ご予算：{item.budget || '指定なし'}
                  </div>
                  <div className="font-medium text-sm text-[#23201E] mt-1">
                    Q. {item.question}
                  </div>
                </div>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#F6EFFA] text-[#7B4B94] border border-[#DFC6EC]">
                  {item.reply.mode === 'demo' ? 'DEMO AI 回答' : `${item.reply.mode.toUpperCase()} 回答`}
                </span>
              </div>

              {item.imageDataUrl && (
                <div>
                  <img
                    src={item.imageDataUrl}
                    alt={item.imageName || '相談写真'}
                    className="max-h-48 rounded-xl border border-[#E8E1DA] object-contain"
                  />
                </div>
              )}

              <div className="bg-[#FAF8F6] rounded-xl p-4 text-sm text-[#23201E] leading-relaxed">
                {item.reply.summary}
              </div>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl border border-[#EFE9E2]">
                  <div className="font-semibold text-[#B485C9] mb-1">1. 色の相性</div>
                  <p className="text-[#4D4640] leading-relaxed">{item.reply.colorMatch}</p>
                </div>
                <div className="p-3.5 rounded-xl border border-[#EFE9E2]">
                  <div className="font-semibold text-[#B485C9] mb-1">2. シルエット</div>
                  <p className="text-[#4D4640] leading-relaxed">{item.reply.silhouetteAdvice}</p>
                </div>
                <div className="p-3.5 rounded-xl border border-[#EFE9E2]">
                  <div className="font-semibold text-[#BFA074] mb-1">3. 素材のポイント</div>
                  <p className="text-[#4D4640] leading-relaxed">{item.reply.materialAdvice}</p>
                </div>
                <div className="p-3.5 rounded-xl border border-[#EFE9E2]">
                  <div className="font-semibold text-[#BFA074] mb-1">4. アクセサリー・小物提案</div>
                  <p className="text-[#4D4640] leading-relaxed">{item.reply.accessoryTips}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF8F6] border border-[#EFE9E2] text-xs">
                <div className="font-semibold text-[#23201E] mb-2">5. コーディネート例</div>
                <ul className="space-y-1.5 text-[#4D4640]">
                  {item.reply.coordExamples.map((ex, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#B485C9] shrink-0 mt-0.5" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FFFDF9] border border-[#EFE2CE] text-xs text-[#6B5435]">
                <strong>6. 購入時の注意点：</strong>
                {item.reply.buyingCautions}
              </div>

              {item.expertNote && (
                <div className="p-4 rounded-xl bg-[#23201E] text-[#FAF8F6] text-xs">
                  <div className="text-[#DFC6EC] font-semibold mb-1">
                    大平めぐみ様からの専門家補足（{item.expertReviewedAt}）
                  </div>
                  <p className="leading-relaxed text-[#E8E1DA]">{item.expertNote}</p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
