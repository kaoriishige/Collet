'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DemoTopBar } from '@/components/DemoTopBar';
import { INTEREST_LP_LIST } from '@/data/lpData';
import { COLLET_BECAUSE_SLOTS, OFFICIAL_AI_FAQ } from '@/data/becauseMatrix';
import { OFFICIAL_MENUS, SALON_INFO } from '@/data/seedData';
import { useColletStore } from '@/context/ColletStoreContext';
import { DigitalKarteView } from '@/components/customer/DigitalKarteView';
import { AiStylistView } from '@/components/customer/AiStylistView';
import { ReservationFlowView } from '@/components/customer/ReservationFlowView';
import { MembershipView, ShopSelectView } from '@/components/customer/MembershipAndShopView';
import { MyPageView } from '@/components/customer/MyPageView';
import {
  Sparkles,
  Calendar,
  Palette,
  Crown,
  ShoppingBag,
  User,
  Home,
  Award,
  ArrowRight,
  Bell,
  Clock,
  MapPin,
  Menu,
  X,
} from 'lucide-react';

type CustomerTab = 'home' | 'menu' | 'booking' | 'karte' | 'ai' | 'plans' | 'shop' | 'mypage';

const NAV_ITEMS: { id: CustomerTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'トップ', icon: Home },
  { id: 'menu', label: '診断メニュー・料金', icon: Award },
  { id: 'booking', label: '予約・事前決済', icon: Calendar },
  { id: 'karte', label: 'デジタルカルテ', icon: Palette },
  { id: 'ai', label: 'AIスタイリスト', icon: Sparkles },
  { id: 'plans', label: '月額プラン', icon: Crown },
  { id: 'shop', label: 'おすすめ商品', icon: ShoppingBag },
  { id: 'mypage', label: 'マイページ', icon: User },
];

export default function CustomerPlatformPage() {
  const { announcements } = useColletStore();
  const [activeTab, setActiveTab] = useState<CustomerTab>('home');
  const [selectedMenuId, setSelectedMenuId] = useState<string | undefined>();
  const [menuCategory, setMenuCategory] = useState<string>('すべて');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openBookingWithMenu = (menuId: string) => {
    setSelectedMenuId(menuId);
    setActiveTab('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories = ['すべて', '診断メニュー', 'アフターメニュー', 'ウェディング', 'メンズ'];
  const filteredMenus =
    menuCategory === 'すべて'
      ? OFFICIAL_MENUS
      : OFFICIAL_MENUS.filter((m) => m.category === menuCategory);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F6]">
      <DemoTopBar />

      {/* サロンヘッダー */}
      <header className="bg-white/90 backdrop-blur-md border-b border-[#E8E1DA] sticky top-[41px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="text-left cursor-pointer"
          >
            <div className="font-display text-xl sm:text-2xl tracking-[0.14em] text-[#23201E] leading-none">
              Styling Salon Collet
            </div>
            <div className="text-[10px] tracking-widest text-[#8C827A] mt-0.5">
              NASUSHIOBARA IMAGE CONSULTING &amp; STYLE PARTNER
            </div>
          </button>

          {/* PCナビ */}
          <nav className="hidden xl:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#23201E] text-white font-medium'
                      : 'text-[#57504A] hover:bg-[#F3EDE7]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* モバイルメニューボタン */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="xl:hidden p-2 rounded-xl border border-[#E8E1DA] text-[#23201E] cursor-pointer"
            aria-label="メニューを開く"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* モバイルドロワー */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-[#E8E1DA] bg-white px-4 py-3 grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs cursor-pointer ${
                    active
                      ? 'bg-[#23201E] text-white font-medium'
                      : 'bg-[#FAF8F6] text-[#3E3834]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* メインコンテンツ */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {activeTab === 'home' && (
          <div className="space-y-10">
            {/* ヒーロー */}
            <section className="rounded-[2rem] bg-gradient-to-br from-[#FFFFFF] via-[#F9F2FC] to-[#EFE6DC] border border-[#E8E1DA] p-7 sm:p-12 shadow-sm relative overflow-hidden">
              <div className="max-w-3xl relative z-10">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#DFC6EC] text-[11px] font-medium text-[#7B4B94] mb-5">
                  <Sparkles className="w-3.5 h-3.5" />
                  栃木・那須塩原｜16タイプパーソナルカラー・顔タイプ®・骨格診断
                </span>
                <h1 className="font-serif-jp text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.4] text-[#23201E]">
                  自分の「似合う軸」を知り、<br />
                  毎日をウキウキと輝かせる。
                </h1>
                <p className="text-sm sm:text-base text-[#5E5650] mt-4 leading-relaxed max-w-2xl">
                  診断で終わらない、新しいスタイルパートナー体験へ。対面での精密なイメージコンサルティングと、専用デジタルカルテ＆AIスタイリストで、お買い物・婚活・ウェディング・毎日の装いをずっと支えます。
                </p>

                <div className="flex flex-wrap gap-3 mt-7">
                  <button
                    type="button"
                    onClick={() => setActiveTab('booking')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#23201E] text-white text-xs sm:text-sm font-medium hover:bg-[#3A3430] transition-colors cursor-pointer"
                  >
                    診断を予約する
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('ai')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#B485C9] text-white text-xs sm:text-sm font-medium hover:bg-[#9D6DB3] transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    AIスタイリストを体験
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('karte')}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white border border-[#D8CEC4] text-[#23201E] text-xs sm:text-sm font-medium hover:bg-[#F3EDE7] transition-colors cursor-pointer"
                  >
                    デジタルカルテを見る
                  </button>
                </div>
              </div>
            </section>

            {/* お悩み・興味別LP（無料体験→有料自動ファネル入口） */}
            <section className="bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-display text-xs tracking-[0.2em] text-[#B485C9] uppercase">
                    Free Trial Funnel by Interest
                  </p>
                  <h2 className="font-serif-jp text-xl sm:text-2xl font-semibold mt-1">
                    お悩み・目的別の無料体験ページから始める
                  </h2>
                  <p className="text-xs text-[#6E655F] mt-1">
                    30秒セルフチェック → 無料カルテ会員登録 → AIスタイリスト無料体験 → 有料プラン・診断予約へスムーズにご案内します。
                  </p>
                </div>
                <Link
                  href="/lp"
                  className="text-xs font-medium text-[#B485C9] hover:underline"
                >
                  LP一覧を見る →
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {INTEREST_LP_LIST.map((lp) => (
                  <Link
                    key={lp.slug}
                    href={`/lp/${lp.slug}`}
                    className="group rounded-2xl border border-black/5 bg-white overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                  >
                    <div className="relative h-36 overflow-hidden">
                      <img
                        src={lp.theme.heroImage}
                        alt={lp.shortTitle}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background: `linear-gradient(180deg, transparent 20%, ${lp.theme.darkSurface}DD 100%)`,
                        }}
                      />
                      <div className="absolute bottom-2.5 left-3 right-3 text-white">
                        <span
                          className="text-[10px] font-semibold block"
                          style={{ color: lp.theme.goldAccent }}
                        >
                          {lp.badge}
                        </span>
                        <div className="font-serif-jp font-semibold text-sm">{lp.shortTitle}</div>
                      </div>
                    </div>
                    <div className="p-3.5 flex flex-col justify-between flex-1">
                      <p className="text-[11px] text-[#5E5650] leading-relaxed">
                        {lp.freeOfferTitle}
                      </p>
                      <span
                        className="inline-flex items-center gap-1 text-[11px] font-bold mt-2.5"
                        style={{ color: lp.theme.accentCta }}
                      >
                        無料体験を開く <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* クイック体験カード */}
            <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  title: '人気No.1 トータル診断',
                  sub: '約4時間 ¥35,000（公式確認済）',
                  desc: '16タイプPC・骨格・顔タイプ®を1日で網羅。',
                  action: () => openBookingWithMenu('total-diagnosis'),
                },
                {
                  title: 'デジタル診断カルテ',
                  sub: 'スマホでいつでも確認',
                  desc: '似合う色見本・素材・専門家コメントを常時閲覧。',
                  action: () => setActiveTab('karte'),
                },
                {
                  title: 'AIスタイリスト相談',
                  sub: '写真アップロード対応',
                  desc: '診断データをもとに洋服の相性やコーデを24時間提案。',
                  action: () => setActiveTab('ai'),
                },
                {
                  title: 'ショッピング同行申込',
                  sub: '那須アウトレット / 宇都宮',
                  desc: '下見有り¥25,000〜。婚活・仕事・私服をプロと選ぶ。',
                  action: () => openBookingWithMenu('shopping-preview'),
                },
              ].map((card) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={card.action}
                  className="text-left bg-white rounded-2xl border border-[#E8E1DA] p-5 hover:border-[#B485C9] hover:shadow-md transition-all cursor-pointer group"
                >
                  <div className="text-[11px] font-semibold text-[#B485C9] mb-1">{card.sub}</div>
                  <div className="font-serif-jp font-semibold text-base text-[#23201E] group-hover:text-[#7B4B94] transition-colors">
                    {card.title}
                  </div>
                  <p className="text-xs text-[#6E655F] mt-2 leading-relaxed">{card.desc}</p>
                </button>
              ))}
            </section>

            {/* Colletが選ばれる5つの理由（ビコーズマトリクス） */}
            <section className="bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-8 shadow-sm space-y-5">
              <div>
                <p className="font-display text-xs tracking-[0.2em] text-[#B485C9] uppercase">
                  5 Reasons to Choose Collet（Because Matrix）
                </p>
                <h2 className="font-serif-jp text-xl sm:text-2xl font-semibold mt-1">
                  無料診断や大型サロンではなく、Colletが選ばれる5つの理由
                </h2>
                <p className="text-xs text-[#6E655F] mt-1">
                  『ビコーズ・フレームワーク』に基づき、大手・自己流では満たせない不満をCollet固有の事実と専門性で解決します。
                </p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {COLLET_BECAUSE_SLOTS.map((slot) => (
                  <div
                    key={slot.id}
                    className="p-5 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xl font-semibold text-[#B485C9]">
                          {slot.num}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#E8E1DA] text-[#6E655F]">
                          {slot.role.split('・')[0]}
                        </span>
                      </div>
                      <h3 className="font-serif-jp text-sm font-semibold text-[#23201E]">
                        {slot.title}
                      </h3>
                      <p className="text-[11px] text-[#6E655F] leading-relaxed">
                        <strong>よくある不満：</strong>
                        {slot.friction}
                      </p>
                      <p className="text-[11px] text-[#23201E] leading-relaxed pt-1 border-t border-[#E8E1DA]">
                        <strong className="text-[#7B4B94]">なぜなら：</strong>
                        {slot.evidence}
                      </p>
                    </div>
                    {slot.lpSlug && (
                      <Link
                        href={`/lp/${slot.lpSlug}`}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#B485C9] hover:underline"
                      >
                        関連する無料体験LPを見る <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* AI検索・お客様向け 公式一次情報FAQ */}
            <section className="bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-8 shadow-sm space-y-4">
              <div>
                <p className="font-display text-xs tracking-[0.2em] text-[#BFA074] uppercase">
                  Official FAQ（AI Search Ready）
                </p>
                <h2 className="font-serif-jp text-xl sm:text-2xl font-semibold mt-1">
                  よくあるご質問（公式一次情報）
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-3.5">
                {OFFICIAL_AI_FAQ.map((item) => (
                  <div key={item.q} className="p-4 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] space-y-1.5">
                    <div className="text-xs font-semibold text-[#23201E]">Q. {item.q}</div>
                    <p className="text-xs text-[#5E5650] leading-relaxed">A. {item.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 大平氏プロフィール＆お知らせ */}
            <section className="grid lg:grid-cols-5 gap-6">
              <div className="lg:col-span-3 bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-8 shadow-sm">
                <p className="font-display text-xs tracking-[0.2em] text-[#B485C9] uppercase">
                  Image Consultant
                </p>
                <h2 className="font-serif-jp text-2xl font-semibold mt-1">
                  {SALON_INFO.owner} <span className="font-display text-base text-[#8C827A] ml-1">{SALON_INFO.ownerEn}</span>
                </h2>
                <p className="text-xs text-[#6E655F] mt-1">
                  {SALON_INFO.ownerProfile.pc} ／ 顔タイプ：{SALON_INFO.ownerProfile.faceType} ／ 骨格：{SALON_INFO.ownerProfile.skeleton}
                </p>

                <div className="mt-4 space-y-3 text-xs sm:text-sm text-[#4D4640] leading-relaxed">
                  <div className="p-4 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2]">
                    <div className="font-semibold text-[#23201E] mb-1.5">経歴（ブライダル現場 計14年）</div>
                    <ul className="space-y-1">
                      {SALON_INFO.ownerProfile.career.map((c) => (
                        <li key={c}>・{c}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="font-semibold text-[#23201E] mb-1.5">保有資格</div>
                    <div className="flex flex-wrap gap-1.5">
                      {SALON_INFO.ownerProfile.qualifications.map((q) => (
                        <span
                          key={q}
                          className="text-[11px] px-2.5 py-1 rounded-full bg-[#FAF8F6] border border-[#E8E1DA]"
                        >
                          {q}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2 bg-white rounded-3xl border border-[#E8E1DA] p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <h3 className="font-serif-jp text-lg font-semibold mb-4 flex items-center gap-2">
                    <Bell className="w-4 h-4 text-[#B485C9]" />
                    サロンからのお知らせ
                  </h3>
                  <div className="space-y-3">
                    {announcements.map((a) => (
                      <div key={a.id} className="p-3.5 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] text-xs">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F6EFFA] text-[#7B4B94] font-medium">
                            {a.tag}
                          </span>
                          <span className="text-[#8C827A]">{a.date}</span>
                        </div>
                        <div className="font-semibold text-[#23201E] mb-1">{a.title}</div>
                        <p className="text-[#6E655F] leading-relaxed">{a.body}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-[#EFE9E2] text-[11px] text-[#6E655F] space-y-1">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#BFA074]" />
                    営業時間：{SALON_INFO.hours}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#BFA074]" />
                    那須塩原市（レンタルサロンにて完全予約制）
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'menu' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-display text-xs tracking-[0.2em] text-[#B485C9] uppercase">
                  Official Menu &amp; Price
                </p>
                <h2 className="font-serif-jp text-2xl sm:text-3xl font-semibold mt-1">
                  診断メニュー・料金一覧
                </h2>
                <p className="text-xs text-[#6E655F] mt-1">
                  Styling Salon Collet 公式サイト掲載の正規メニュー・料金を反映しています（ペア割の詳細等は要確認）。
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setMenuCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs cursor-pointer transition-colors ${
                      menuCategory === cat
                        ? 'bg-[#23201E] text-white font-medium'
                        : 'bg-white border border-[#E8E1DA] text-[#57504A] hover:bg-[#F3EDE7]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredMenus.map((m) => (
                <div
                  key={m.id}
                  className={`bg-white rounded-3xl p-6 flex flex-col justify-between border shadow-sm ${
                    m.popular ? 'border-2 border-[#B485C9]' : 'border-[#E8E1DA]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#FAF8F6] border border-[#E8E1DA] text-[#6E655F]">
                        {m.category}
                      </span>
                      {m.popular && (
                        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#B485C9] text-white font-medium">
                          人気メニュー
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif-jp text-base font-semibold text-[#23201E] leading-snug">
                      {m.name}
                    </h3>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="font-display text-2xl font-semibold text-[#23201E]">
                        {m.priceLabel}
                      </span>
                      <span className="text-xs text-[#8C827A]">／ {m.duration}</span>
                    </div>
                    <p className="text-xs text-[#6E655F] mt-3 leading-relaxed">{m.description}</p>
                    <ul className="mt-3 space-y-1 text-xs text-[#4D4640]">
                      {m.details.map((d) => (
                        <li key={d}>・{d}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openBookingWithMenu(m.id)}
                    className="mt-5 w-full py-2.5 rounded-full bg-[#23201E] text-white text-xs font-medium hover:bg-[#3A3430] transition-colors cursor-pointer"
                  >
                    このメニューを予約する
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'booking' && <ReservationFlowView initialMenuId={selectedMenuId} />}
        {activeTab === 'karte' && (
          <DigitalKarteView
            onGoAi={() => setActiveTab('ai')}
            onGoBooking={() => setActiveTab('booking')}
          />
        )}
        {activeTab === 'ai' && <AiStylistView onGoPlans={() => setActiveTab('plans')} />}
        {activeTab === 'plans' && <MembershipView />}
        {activeTab === 'shop' && <ShopSelectView />}
        {activeTab === 'mypage' && (
          <MyPageView
            onGoKarte={() => setActiveTab('karte')}
            onGoAi={() => setActiveTab('ai')}
            onGoPlans={() => setActiveTab('plans')}
          />
        )}
      </main>

      <footer className="border-t border-[#E8E1DA] bg-white py-8 px-4 text-center text-xs text-[#8C827A]">
        <div className="font-display text-base tracking-[0.15em] text-[#23201E] mb-1">
          Styling Salon Collet
        </div>
        <p>
          〒325-0026 栃木県那須塩原市上厚崎419（レンタルサロン営業） ／ 公式LINE：{SALON_INFO.lineId} ／ {SALON_INFO.email}
        </p>
        <p className="mt-2 text-[11px] text-[#A89F97]">
          COLLET STYLE PLATFORM（プレゼンテーション用DEMO版）
        </p>
      </footer>
    </div>
  );
}
