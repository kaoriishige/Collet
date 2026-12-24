'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DemoTopBar } from '@/components/DemoTopBar';
import { useColletStore } from '@/context/ColletStoreContext';
import { DigitalKarteView } from '@/components/customer/DigitalKarteView';
import { AiStylistView } from '@/components/customer/AiStylistView';
import { MembershipView, ShopSelectView } from '@/components/customer/MembershipAndShopView';
import { MyPageView } from '@/components/customer/MyPageView';
import {
  Palette,
  Sparkles,
  Crown,
  ShoppingBag,
  User,
  Calendar,
  ArrowLeft,
} from 'lucide-react';

type MemberTab = 'karte' | 'ai' | 'plans' | 'shop' | 'account';

const MEMBER_TABS: { id: MemberTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'karte', label: 'デジタルカルテ', icon: Palette },
  { id: 'ai', label: 'AIスタイリスト', icon: Sparkles },
  { id: 'plans', label: '月額プラン', icon: Crown },
  { id: 'shop', label: 'おすすめ商品', icon: ShoppingBag },
  { id: 'account', label: '会員情報・履歴', icon: User },
];

export default function MemberMyPage() {
  const { activeCustomer, activeKarte } = useColletStore();
  const [tab, setTab] = useState<MemberTab>('karte');

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F6]">
      <DemoTopBar />

      {/* 会員マイページ専用ヘッダー */}
      <header className="bg-white border-b border-[#E8E1DA] sticky top-[41px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-lg sm:text-xl tracking-[0.12em] text-[#23201E]">
                  COLLET MY PAGE
                </span>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#F6EFFA] text-[#7B4B94] font-semibold">
                  診断後・会員専用
                </span>
              </div>
              <div className="text-xs text-[#6E655F]">
                {activeCustomer.name} 様（
                {activeCustomer.plan === 'free'
                  ? '無料カルテ会員'
                  : activeCustomer.plan === 'ai_style'
                  ? 'AIスタイル会員'
                  : '専門家サポート会員'}
                ）
                {activeKarte ? ` ／ ${activeKarte.personalColor16}` : ''}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {MEMBER_TABS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#23201E] text-white font-medium'
                      : 'bg-[#FAF8F6] text-[#57504A] hover:bg-[#EFE9E2]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
            <Link
              href="/?tab=booking"
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#B485C9] text-white text-xs font-medium hover:bg-[#9D6DB3]"
            >
              <Calendar className="w-3.5 h-3.5" />
              予約する
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {tab === 'karte' && (
          <DigitalKarteView
            onGoAi={() => setTab('ai')}
            onGoBooking={() => {
              window.location.href = '/?tab=booking';
            }}
          />
        )}
        {tab === 'ai' && <AiStylistView onGoPlans={() => setTab('plans')} />}
        {tab === 'plans' && <MembershipView />}
        {tab === 'shop' && <ShopSelectView />}
        {tab === 'account' && (
          <MyPageView
            onGoKarte={() => setTab('karte')}
            onGoAi={() => setTab('ai')}
            onGoPlans={() => setTab('plans')}
          />
        )}
      </main>

      <footer className="border-t border-[#E8E1DA] bg-white py-6 px-4 text-center text-xs text-[#8C827A]">
        <Link href="/" className="inline-flex items-center gap-1 text-[#57504A] hover:text-[#23201E]">
          <ArrowLeft className="w-3.5 h-3.5" />
          Styling Salon Collet 公式HPへ戻る
        </Link>
      </footer>
    </div>
  );
}
