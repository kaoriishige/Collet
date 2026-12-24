'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useColletStore } from '@/context/ColletStoreContext';
import {
  Sparkles,
  LayoutDashboard,
  UserCheck,
  RotateCcw,
  BookOpen,
  X,
  FileText,
  CheckCircle2,
  Magnet,
} from 'lucide-react';

export function DemoTopBar() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const isLp = pathname?.startsWith('/lp') || pathname?.startsWith('/guides');
  const isMyPage = pathname?.startsWith('/mypage');
  const isHome = !isAdmin && !isLp && !isMyPage;
  const { customers, activeCustomer, setActiveCustomerId, resetDemoData } = useColletStore();
  const [showGuide, setShowGuide] = useState(false);

  return (
    <>
      <div className="sticky top-0 z-50 bg-[#23201E] text-[#FAF8F6] border-b border-[#3A3430] px-3 sm:px-5 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#B485C9] text-white font-semibold tracking-wider text-[10px]">
              <Sparkles className="w-3 h-3" />
              DEMO MODE
            </span>
            <span className="hidden md:inline text-[#C9C0B8]">
              プレゼン用デモ環境（実課金・実LINE送信・実メール送信なし）
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* 興味別LP ⇔ 公式HP ⇔ 会員マイページ ⇔ 店舗管理 */}
            <div className="inline-flex rounded-full bg-[#332E2B] p-0.5 border border-[#47403B]">
              <Link
                href="/lp"
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition-colors ${
                  isLp
                    ? 'bg-[#BFA074] text-white font-medium'
                    : 'text-[#C9C0B8] hover:text-white'
                }`}
              >
                <Magnet className="w-3.5 h-3.5" />
                お悩み別特集
              </Link>
              <Link
                href="/"
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition-colors ${
                  isHome
                    ? 'bg-[#FAF8F6] text-[#23201E] font-medium'
                    : 'text-[#C9C0B8] hover:text-white'
                }`}
              >
                公式HP・予約
              </Link>
              <Link
                href="/mypage"
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition-colors ${
                  isMyPage
                    ? 'bg-[#D2A1E6] text-[#23201E] font-semibold'
                    : 'text-[#C9C0B8] hover:text-white'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                会員マイページ
              </Link>
              <Link
                href="/admin"
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full transition-colors ${
                  isAdmin
                    ? 'bg-[#B485C9] text-white font-medium'
                    : 'text-[#C9C0B8] hover:text-white'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                店舗管理
              </Link>
            </div>

            {/* 会員マイページ表示中のみ、テスト会員切替を表示 */}
            {isMyPage && (
              <div className="flex items-center gap-1.5 bg-[#332E2B] border border-[#47403B] rounded-full px-2.5 py-1">
                <span className="text-[#A89F97] hidden sm:inline">会員切替:</span>
                <select
                  aria-label="デモ会員切替"
                  value={activeCustomer.id}
                  onChange={(e) => setActiveCustomerId(e.target.value)}
                  className="bg-transparent text-[#FAF8F6] outline-none cursor-pointer text-xs"
                >
                  {customers.map((c) => (
                    <option key={c.id} value={c.id} className="bg-[#23201E] text-white">
                      {c.name} 様（{c.plan === 'free' ? '無料' : c.plan === 'ai_style' ? 'AI会員' : '専門家会員'}）
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#332E2B] hover:bg-[#47403B] text-[#E8D5F2] border border-[#5B4B63] transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">デモ手順</span>
            </button>

            <a
              href="/COLLET_BUSINESS_MODEL.html"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#332E2B] hover:bg-[#47403B] text-[#E6D5BE] border border-[#5E5242] transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">説明書</span>
            </a>

            <button
              type="button"
              onClick={() => {
                if (window.confirm('デモデータを初期状態に戻しますか？')) {
                  resetDemoData();
                }
              }}
              title="デモデータを初期化"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[#A89F97] hover:text-white hover:bg-[#332E2B] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* デモシナリオガイドモーダル */}
      {showGuide && (
        <div className="fixed inset-0 z-[100] bg-black/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF8F6] text-[#23201E] rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-[#E8E1DA] p-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E1DA]">
              <div>
                <p className="text-[11px] font-display tracking-widest text-[#B485C9] uppercase">
                  Presentation Guide
                </p>
                <h2 className="font-serif-jp text-lg font-semibold">
                  大平氏向け デモ操作シナリオ（全5ステップ）
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="p-1.5 rounded-full hover:bg-[#F3EDE7] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3.5 mt-4 text-sm">
              {[
                {
                  num: 'シナリオ 1',
                  title: '新規予約 → レンタルサロン場所確定 → 事前決済デモ → 予約確定',
                  desc: '顧客画面「予約・決済」から診断を申し込むと管理画面に「仮予約」が表示されます。管理画面「予約管理」で場所確定→「決済待ち」へ進め、顧客画面または管理画面からテスト決済を完了すると予約確定通知が届きます。',
                },
                {
                  num: 'シナリオ 2',
                  title: '診断結果のカルテ登録 → マイページ閲覧 → AIスタイリスト相談',
                  desc: '管理画面「診断カルテ管理」で顧客の16タイプPC・顔タイプ・骨格・コメントを登録/編集すると、顧客画面「デジタルカルテ」に即時反映されます。そのまま「AIスタイリスト」で写真アップロードや服の相談をお試しください。',
                },
                {
                  num: 'シナリオ 3',
                  title: '月額AIスタイル会員への加入 → 管理画面の継続売上へ即時反映',
                  desc: '顧客画面「月額プラン」で「AIスタイル会員（¥1,980/月 仮）」へ加入・変更すると、会員ステータスが切り替わり、店舗管理画面ダッシュボードの月額会員数・月額継続売上に即反映されます。',
                },
                {
                  num: 'シナリオ 4',
                  title: '結婚相談所などの紹介コード連携 → 法人経由売上として管理',
                  desc: '紹介コード（例：MARRIAGE-NASU-01 や NASU-WEDDING-01）を入力して会員登録または予約・決済を行うと、管理画面「法人提携」ダッシュボードの紹介件数・法人経由売上に自動加算されます。',
                },
                {
                  num: 'シナリオ 5',
                  title: '経営ダッシュボードのリアルタイム売上・利益シミュレーション',
                  desc: '管理画面「経営分析・試算」タブで診断人数・月額会員数・法人契約数・経費などを動かすと、売上・変動費・固定費・営業利益がリアルタイムに更新されます。',
                },
              ].map((s) => (
                <div
                  key={s.num}
                  className="bg-white rounded-xl border border-[#E8E1DA] p-4 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#B485C9] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[11px] font-semibold text-[#B485C9]">{s.num}</div>
                    <div className="font-medium text-[#23201E] mb-1">{s.title}</div>
                    <p className="text-xs text-[#6E655F] leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="px-5 py-2 rounded-full bg-[#23201E] text-white text-xs font-medium hover:bg-[#3A3430] cursor-pointer"
              >
                デモ画面へ戻る
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
