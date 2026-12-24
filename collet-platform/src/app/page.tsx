'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { DemoTopBar } from '@/components/DemoTopBar';
import { OFFICIAL_MENUS, OFFICIAL_SITE_CONTENT, SALON_INFO } from '@/data/seedData';
import { INTEREST_LP_LIST } from '@/data/lpData';
import { REAL_ACHIEVEMENTS, SALON_COLUMNS } from '@/data/salonColumns';
import { useColletStore } from '@/context/ColletStoreContext';
import { ReservationFlowView } from '@/components/customer/ReservationFlowView';
import {
  Sparkles,
  Calendar,
  User,
  Home,
  Award,
  ArrowRight,
  Bell,
  Clock,
  MapPin,
  Menu,
  X,
  CheckCircle2,
  ExternalLink,
  Shield,
  FileText,
} from 'lucide-react';

type PublicTab = 'home' | 'menu' | 'booking';

const NAV_ITEMS: { id: PublicTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'サロントップ', icon: Home },
  { id: 'menu', label: '診断メニュー・料金', icon: Award },
  { id: 'booking', label: 'Web予約・事前決済', icon: Calendar },
];

export default function SalonHomePage() {
  const { announcements } = useColletStore();
  const [activeTab, setActiveTab] = useState<PublicTab>('home');
  const [selectedMenuId, setSelectedMenuId] = useState<string | undefined>();
  const [menuCategory, setMenuCategory] = useState<string>('すべて');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'tokushoho' | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');
    if (tabParam === 'booking' || tabParam === 'menu' || tabParam === 'home') {
      setActiveTab(tabParam);
    }
  }, []);

  const openBookingWithMenu = (menuId: string) => {
    setSelectedMenuId(menuId);
    setActiveTab('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories = ['すべて', '診断メニュー', 'アフターメニュー', 'ウェディング', 'メンズ', 'グループ・出張'];
  const filteredMenus =
    menuCategory === 'すべて'
      ? OFFICIAL_MENUS
      : OFFICIAL_MENUS.filter((m) => m.category === menuCategory);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F6]">
      <DemoTopBar />

      {/* サロンヘッダー */}
      <header className="bg-white/95 backdrop-blur-md border-b border-[#E8E1DA] sticky top-[41px] z-40">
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
              栃木・那須塩原 パーソナルカラー診断® / 顔タイプ診断® / 骨格診断
            </div>
          </button>

          {/* PCナビ */}
          <nav className="hidden md:flex items-center gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs transition-colors cursor-pointer ${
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
            <Link
              href="/mypage"
              className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#B485C9] text-[#7B4B94] hover:bg-[#F6EFFA] text-xs font-semibold transition-colors"
            >
              <User className="w-3.5 h-3.5" />
              会員マイページ
            </Link>
          </nav>

          {/* モバイルメニューボタン */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-xl border border-[#E8E1DA] text-[#23201E] cursor-pointer"
            aria-label="メニューを開く"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* モバイルドロワー */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E8E1DA] bg-white px-4 py-3 grid grid-cols-2 gap-2">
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
            <Link
              href="/mypage"
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs bg-[#F6EFFA] text-[#7B4B94] font-semibold"
            >
              <User className="w-4 h-4" />
              会員マイページ
            </Link>
          </div>
        )}
      </header>

      {/* メインコンテンツ */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {activeTab === 'home' && (
          <div className="space-y-12">
            {/* 1. 公式実写真ヒーロー */}
            <section className="rounded-[2rem] overflow-hidden border border-[#E8E1DA] shadow-md relative bg-[#23201E]">
              <img
                src={OFFICIAL_SITE_CONTENT.heroImage}
                alt="Styling Salon Collet"
                className="w-full h-[420px] sm:h-[480px] object-cover opacity-75"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(95deg, rgba(35,32,30,0.88) 0%, rgba(35,32,30,0.62) 55%, rgba(35,32,30,0.2) 100%)',
                }}
              />
              <div className="absolute inset-0 flex items-center p-7 sm:p-12">
                <div className="max-w-2xl space-y-5 text-white">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur border border-white/25 text-xs text-[#F4E6FA]">
                    <Sparkles className="w-3.5 h-3.5 text-[#DFC6EC]" />
                    栃木・那須塩原｜LINEお問い合わせ受付 {SALON_INFO.lineHours}
                  </span>
                  <h1 className="font-serif-jp text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.35]">
                    パーソナルカラーや顔タイプ・骨格診断で<br />
                    あなたの魅力を見つけませんか？
                  </h1>
                  <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                    年齢や性別に関係なくオシャレを楽しんでほしい。今よりもっと輝きたいあなたを、対面診断＋専用デジタルカルテ＆AIスタイリストで応援します。
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('booking')}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#B485C9] text-white text-xs sm:text-sm font-semibold hover:bg-[#9D6DB3] transition-colors cursor-pointer shadow-lg"
                    >
                      Web予約へ進む
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <a
                      href={SALON_INFO.lineUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#06C755] text-white text-xs sm:text-sm font-semibold hover:bg-[#05B34C] transition-colors"
                    >
                      公式LINEで問い合わせ（{SALON_INFO.lineId}）
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveTab('menu')}
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/15 backdrop-blur border border-white/30 text-white text-xs sm:text-sm font-medium hover:bg-white/25 cursor-pointer"
                    >
                      全メニュー・料金を見る
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. ABOUT US（公式サイト実写真＋コンセプト＋こんな方におすすめ♡10項目） */}
            <section className="bg-white rounded-3xl border border-[#E8E1DA] overflow-hidden shadow-sm">
              <div className="grid lg:grid-cols-12">
                <div className="lg:col-span-5 relative min-h-[280px]">
                  <img
                    src={OFFICIAL_SITE_CONTENT.aboutImage}
                    alt="Styling Salon Collet について"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-7 sm:p-10 space-y-6">
                  <div>
                    <p className="font-display text-xs tracking-[0.22em] text-[#B485C9] uppercase">
                      ABOUT US
                    </p>
                    <h2 className="font-serif-jp text-2xl font-semibold mt-1 text-[#23201E]">
                      何気ない毎日を、ウキウキした気持ちで過ごしてほしい
                    </h2>
                    <div className="mt-3 space-y-2.5 text-sm text-[#4D4640] leading-relaxed">
                      {OFFICIAL_SITE_CONTENT.aboutText.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2]">
                    <div className="text-xs font-bold text-[#B485C9] mb-3">こんな方におすすめ♡</div>
                    <div className="grid sm:grid-cols-2 gap-2 text-xs text-[#352F2B]">
                      {OFFICIAL_SITE_CONTENT.recommendedFor.map((item) => (
                        <div key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#B485C9] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. お悩み・シーン別特集（LINE限定ガイド付） */}
            <section className="bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-8 shadow-sm space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-display text-xs tracking-[0.2em] text-[#B485C9] uppercase">
                    RECOMMENDED BY SCENE
                  </p>
                  <h2 className="font-serif-jp text-xl sm:text-2xl font-semibold mt-1">
                    お悩み・目的から探すスタイル特集
                  </h2>
                </div>
                <Link href="/lp" className="text-xs font-medium text-[#B485C9] hover:underline">
                  特集一覧を見る →
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                {INTEREST_LP_LIST.map((lp) => (
                  <Link
                    key={lp.slug}
                    href={`/lp/${lp.slug}`}
                    className="group rounded-2xl border border-black/5 bg-white overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                  >
                    <div className="relative h-32 overflow-hidden">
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
                      <div className="absolute bottom-2 left-3 right-3 text-white">
                        <div className="font-serif-jp font-semibold text-sm">{lp.shortTitle}</div>
                      </div>
                    </div>
                    <div className="p-3 flex flex-col justify-between flex-1">
                      <p className="text-[11px] text-[#5E5650] leading-relaxed">{lp.badge}</p>
                      <span
                        className="inline-flex items-center gap-1 text-[11px] font-bold mt-2"
                        style={{ color: lp.theme.accentCta }}
                      >
                        詳しく見る <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* 4. 人気・主要メニューダイジェスト（公式実写真付き） */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-display text-xs tracking-[0.2em] text-[#B485C9] uppercase">
                    PICKUP MENU
                  </p>
                  <h2 className="font-serif-jp text-2xl font-semibold mt-1">
                    人気メニュー
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('menu')}
                  className="text-xs font-semibold text-[#B485C9] hover:underline cursor-pointer"
                >
                  すべてのメニュー・料金を見る →
                </button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {OFFICIAL_MENUS.filter((m) =>
                  ['total-diagnosis', 'wedding-pair', 'shopping-preview', 'mens-16'].includes(m.id)
                ).map((m) => (
                  <div
                    key={m.id}
                    className="bg-white rounded-3xl border border-[#E8E1DA] overflow-hidden shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      {m.image && (
                        <div className="h-44 overflow-hidden relative">
                          <img
                            src={m.image}
                            alt={m.name}
                            className="w-full h-full object-cover"
                          />
                          {m.popular && (
                            <span className="absolute top-3 left-3 text-[10px] px-2.5 py-0.5 rounded-full bg-[#B485C9] text-white font-semibold">
                              人気メニュー
                            </span>
                          )}
                        </div>
                      )}
                      <div className="p-5 space-y-2">
                        <div className="text-[11px] text-[#8C827A]">{m.category}</div>
                        <h3 className="font-serif-jp text-sm font-semibold text-[#23201E] leading-snug">
                          {m.name}
                        </h3>
                        <div className="font-display text-xl font-semibold text-[#23201E]">
                          {m.priceLabel}
                          <span className="text-[11px] font-sans text-[#8C827A] ml-1">/ {m.duration}</span>
                        </div>
                        <p className="text-xs text-[#6E655F] leading-relaxed">{m.description}</p>
                      </div>
                    </div>
                    <div className="px-5 pb-5">
                      <button
                        type="button"
                        onClick={() => openBookingWithMenu(m.id)}
                        className="w-full py-2.5 rounded-full bg-[#23201E] text-white text-xs font-medium hover:bg-[#3A3430] cursor-pointer"
                      >
                        このメニューを予約する
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. STAFF 大平めぐみ氏（公式実プロフィール写真）＆アクセス・お知らせ */}
            <section className="grid lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E8E1DA] overflow-hidden shadow-sm">
                <div className="grid sm:grid-cols-5 h-full">
                  <div className="sm:col-span-2 relative min-h-[280px]">
                    <img
                      src={OFFICIAL_SITE_CONTENT.ownerImage}
                      alt="代表 大平めぐみ"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="sm:col-span-3 p-6 sm:p-7 space-y-4">
                    <div>
                      <p className="font-display text-xs tracking-[0.2em] text-[#B485C9] uppercase">
                        STAFF / IMAGE CONSULTANT
                      </p>
                      <h2 className="font-serif-jp text-2xl font-semibold mt-1">
                        {SALON_INFO.owner}{' '}
                        <span className="font-display text-sm text-[#8C827A]">
                          - {SALON_INFO.ownerEn} -
                        </span>
                      </h2>
                      <p className="text-xs text-[#6E655F] mt-1">
                        {SALON_INFO.ownerProfile.pc} ／ 顔タイプ：{SALON_INFO.ownerProfile.faceType} ／ 骨格：{SALON_INFO.ownerProfile.skeleton}
                      </p>
                      <p className="text-xs text-[#6E655F] mt-1">
                        那須塩原在住 ／ 趣味：{OFFICIAL_SITE_CONTENT.ownerHobby}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] text-xs space-y-1">
                      <div className="font-semibold text-[#23201E]">経歴</div>
                      {SALON_INFO.ownerProfile.career.map((c) => (
                        <div key={c} className="text-[#4D4640]">・{c}</div>
                      ))}
                    </div>

                    <div>
                      <div className="text-xs font-semibold text-[#23201E] mb-1.5">資格</div>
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
              </div>

              <div className="lg:col-span-5 bg-white rounded-3xl border border-[#E8E1DA] p-6 shadow-sm flex flex-col justify-between space-y-5">
                <div>
                  <h3 className="font-serif-jp text-lg font-semibold mb-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#B485C9]" />
                    ACCESS / お問い合わせ
                  </h3>
                  <div className="space-y-2 text-xs text-[#4D4640] leading-relaxed">
                    <div><strong>店舗名：</strong>{SALON_INFO.name}</div>
                    <div><strong>所在地：</strong>{SALON_INFO.address}</div>
                    <div><strong>営業時間：</strong>{SALON_INFO.hours}</div>
                    <div><strong>定休日：</strong>{SALON_INFO.holiday}</div>
                    <div><strong>公式LINE：</strong>{SALON_INFO.lineId}（受付 {SALON_INFO.lineHours}）</div>
                    <div><strong>メール：</strong>{SALON_INFO.email}</div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    <a
                      href={SALON_INFO.lineUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#06C755] text-white text-xs font-semibold"
                    >
                      公式LINE <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={OFFICIAL_SITE_CONTENT.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#FAF8F6] border border-[#E8E1DA] text-xs font-medium hover:bg-[#F3EDE7]"
                    >
                      Instagram ({SALON_INFO.instagram}) <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={OFFICIAL_SITE_CONTENT.amebloUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#FAF8F6] border border-[#E8E1DA] text-xs font-medium hover:bg-[#F3EDE7]"
                    >
                      Amebloブログ <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#EFE9E2]">
                  <div className="text-xs font-semibold mb-2 flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5 text-[#B485C9]" /> お知らせ
                  </div>
                  <div className="space-y-2">
                    {announcements.slice(0, 2).map((a) => (
                      <div key={a.id} className="text-xs text-[#5E5650]">
                        <span className="text-[10px] text-[#8C827A] mr-2">{a.date}</span>
                        <span className="font-medium text-[#23201E]">{a.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* 5.5 自治体・法人・イベント実績（アメブロ確認済みの実在実績） */}
            <section className="bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-display text-xs tracking-[0.2em] text-[#BFA074] uppercase">
                    ACHIEVEMENTS &amp; EVENTS
                  </p>
                  <h2 className="font-serif-jp text-xl sm:text-2xl font-semibold mt-1">
                    自治体・企業イベント・セミナー実績
                  </h2>
                  <p className="text-xs text-[#6E655F] mt-1">
                    個人サロンでの対面診断に加え、自治体婚活・保険会社様イベント・地元商工会など地域に根ざした活動を行っています。
                  </p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {REAL_ACHIEVEMENTS.map((ach) => (
                  <a
                    key={ach.title}
                    href={ach.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] hover:border-[#B485C9] transition-colors space-y-1.5 block"
                  >
                    <span className="inline-block text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-[#E8E1DA] text-[#7B4B94]">
                      {ach.category}
                    </span>
                    <div className="font-serif-jp text-sm font-semibold text-[#23201E]">
                      {ach.title}
                    </div>
                    <p className="text-xs text-[#5E5650] leading-relaxed">{ach.detail}</p>
                  </a>
                ))}
              </div>
            </section>

            {/* 5.6 お役立ちコラム（アメブロ厳選記事の公式HP統合版） */}
            <section className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-display text-xs tracking-[0.2em] text-[#B485C9] uppercase">
                    STYLE COLUMN
                  </p>
                  <h2 className="font-serif-jp text-xl sm:text-2xl font-semibold mt-1">
                    お役立ちコラム・診断事例
                  </h2>
                  <p className="text-xs text-[#6E655F] mt-1">
                    色選び・ウェディング・成人式・ママのセレモニー服など、日々の装いに役立つ記事をまとめています。
                  </p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {SALON_COLUMNS.map((col) => (
                  <Link
                    key={col.slug}
                    href={`/columns/${col.slug}`}
                    className="group bg-white rounded-3xl border border-[#E8E1DA] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-40 overflow-hidden relative">
                        <img
                          src={col.image}
                          alt={col.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 text-[10px] px-2.5 py-0.5 rounded-full bg-white/90 text-[#7B4B94] font-semibold">
                          {col.category}
                        </span>
                      </div>
                      <div className="p-5 space-y-2">
                        <h3 className="font-serif-jp text-sm font-semibold text-[#23201E] leading-snug group-hover:text-[#7B4B94] transition-colors">
                          {col.title}
                        </h3>
                        <p className="text-xs text-[#6E655F] leading-relaxed line-clamp-3">
                          {col.summary}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5 text-xs font-semibold text-[#B485C9] inline-flex items-center gap-1">
                      記事を読む <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* 6. よくあるご質問（公式サイト準拠） */}
            <section className="bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-8 shadow-sm space-y-4">
              <div>
                <p className="font-display text-xs tracking-[0.2em] text-[#BFA074] uppercase">
                  FAQ
                </p>
                <h2 className="font-serif-jp text-xl sm:text-2xl font-semibold mt-1">
                  よくあるご質問
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {OFFICIAL_SITE_CONTENT.officialFaq.map((item) => (
                  <div key={item.q} className="p-4 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] space-y-1.5">
                    <div className="text-xs font-semibold text-[#23201E]">Q. {item.q}</div>
                    <p className="text-xs text-[#5E5650] leading-relaxed">A. {item.a}</p>
                  </div>
                ))}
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
                  全診断メニュー・アフター・出張・グループ・ウェディング・メンズ
                </h2>
                <p className="text-xs text-[#6E655F] mt-1">
                  Styling Salon Collet 公式サイト掲載のすべてのメニュー・写真・料金を網羅しています。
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

            {/* ペア割案内バナー（公式サイト掲載リンク） */}
            <div className="p-4 rounded-2xl bg-[#F6EFFA] border border-[#DFC6EC] flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="text-[#4D2E5C]">
                <strong>ペアでご来店の方に割引特典あります！</strong>
                （詳細はサロン公式ブログにてご確認いただけます）
              </div>
              <a
                href={OFFICIAL_SITE_CONTENT.pairDiscountBlogUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#B485C9] text-white font-semibold hover:bg-[#9D6DB3]"
              >
                ペア割を確認する <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredMenus.map((m) => (
                <div
                  key={m.id}
                  className={`bg-white rounded-3xl overflow-hidden flex flex-col justify-between border shadow-sm ${
                    m.popular ? 'border-2 border-[#B485C9]' : 'border-[#E8E1DA]'
                  }`}
                >
                  <div>
                    {m.image && (
                      <div className="h-44 overflow-hidden relative">
                        <img
                          src={m.image}
                          alt={m.name}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 text-[10px] px-2.5 py-0.5 rounded-full bg-white/90 text-[#57504A] font-medium">
                          {m.category}
                        </span>
                        {m.popular && (
                          <span className="absolute top-3 right-3 text-[10px] px-2.5 py-0.5 rounded-full bg-[#B485C9] text-white font-semibold">
                            人気メニュー
                          </span>
                        )}
                      </div>
                    )}
                    <div className="p-6">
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
                  </div>

                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => openBookingWithMenu(m.id)}
                      className="w-full py-2.5 rounded-full bg-[#23201E] text-white text-xs font-medium hover:bg-[#3A3430] transition-colors cursor-pointer"
                    >
                      このメニューを予約する
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'booking' && <ReservationFlowView initialMenuId={selectedMenuId} />}
      </main>

      {/* フッター（特商法・プライバシーポリシー全文モーダル付） */}
      <footer className="border-t border-[#E8E1DA] bg-white py-8 px-4 text-center text-xs text-[#8C827A] space-y-3">
        <div className="font-display text-base tracking-[0.15em] text-[#23201E]">
          Styling Salon Collet
        </div>
        <p>
          〒325-0026 栃木県那須塩原市上厚崎419（レンタルサロン営業） ／ 公式LINE：{SALON_INFO.lineId} ／ {SALON_INFO.email}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
          <button
            type="button"
            onClick={() => setLegalModal('privacy')}
            className="inline-flex items-center gap-1 hover:text-[#23201E] underline cursor-pointer"
          >
            <Shield className="w-3.5 h-3.5" />
            プライバシーポリシー
          </button>
          <button
            type="button"
            onClick={() => setLegalModal('tokushoho')}
            className="inline-flex items-center gap-1 hover:text-[#23201E] underline cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            特定商取引法に基づく表記・キャンセル規定
          </button>
        </div>
        <p className="text-[11px] text-[#A89F97]">
          © Styling Salon Collet / COLLET STYLE PLATFORM（プレゼンテーション用DEMO版）
        </p>
      </footer>

      {/* 特商法・プライバシーポリシーモーダル */}
      {legalModal && (
        <div className="fixed inset-0 z-[100] bg-black/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E8E1DA]">
              <h3 className="font-serif-jp text-lg font-semibold">
                {legalModal === 'privacy'
                  ? 'プライバシーポリシー'
                  : '特定商取引法に基づく表記・キャンセル規定'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1.5 rounded-full hover:bg-[#FAF8F6] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {legalModal === 'privacy' ? (
              <p className="text-xs sm:text-sm text-[#4D4640] leading-relaxed">
                {OFFICIAL_SITE_CONTENT.privacyPolicySummary}
              </p>
            ) : (
              <div className="space-y-2.5 text-xs">
                {OFFICIAL_SITE_CONTENT.tokushoho.map((row) => (
                  <div key={row.label} className="grid sm:grid-cols-3 gap-1 pb-2 border-b border-[#EFE9E2]">
                    <div className="font-semibold text-[#23201E]">{row.label}</div>
                    <div className="sm:col-span-2 text-[#4D4640] leading-relaxed">{row.value}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-5 py-2 rounded-full bg-[#23201E] text-white text-xs font-medium cursor-pointer"
              >
                閉じる
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
