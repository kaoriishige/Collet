'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useColletStore } from '@/context/ColletStoreContext';
import {
  Sparkles,
  LayoutDashboard,
  UserCheck,
  RotateCcw,
  FileText,
  Magnet,
} from 'lucide-react';

export function DemoTopBar() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const isLp = pathname?.startsWith('/lp') || pathname?.startsWith('/guides');
  const isMyPage = pathname?.startsWith('/mypage');
  const isHome = !isAdmin && !isLp && !isMyPage;
  const { customers, activeCustomer, setActiveCustomerId, resetDemoData } = useColletStore();

  return (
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
          {/* お悩み別LP ⇔ 公式HP・予約 ⇔ 会員マイページ ⇔ 店舗管理 */}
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
              お悩み別LP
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
  );
}
