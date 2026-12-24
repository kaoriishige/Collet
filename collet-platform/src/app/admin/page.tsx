'use client';

import React, { useState } from 'react';
import { DemoTopBar } from '@/components/DemoTopBar';
import { useColletStore } from '@/context/ColletStoreContext';
import { MEMBERSHIP_PLANS, SALON_INFO } from '@/data/seedData';
import { INTEREST_LP_LIST } from '@/data/lpData';
import { ReservationStatus } from '@/types/collet';
import { AdminKarteManager, AdminAiConsultationManager } from '@/components/admin/AdminKarteAndAi';
import { AdminPartnersView } from '@/components/admin/AdminPartnersView';
import { AdminAnalyticsAndSim } from '@/components/admin/AdminAnalyticsAndSim';
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  Palette,
  Sparkles,
  Building2,
  BarChart3,
  Search,
  MapPin,
  CheckCircle2,
  CreditCard,
  Bell,
  Trash2,
} from 'lucide-react';

type AdminTab = 'dashboard' | 'reservations' | 'customers' | 'karte' | 'ai' | 'partners' | 'analytics';

const STATUS_OPTIONS: ReservationStatus[] = [
  '仮予約',
  '場所確認中',
  '決済待ち',
  '予約確定',
  'キャンセル',
  '完了',
];

export default function AdminDashboardPage() {
  const {
    customers,
    kartes,
    reservations,
    consultations,
    partners,
    notifications,
    updateReservation,
    completeDemoPayment,
    deleteReservation,
    deleteCustomer,
    clearNotifications,
  } = useColletStore();

  const [tab, setTab] = useState<AdminTab>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);

  // ダッシュボード集計
  const paidMembers = customers.filter((c) => c.plan !== 'free');
  const mrr = paidMembers.reduce(
    (s, c) => s + (MEMBERSHIP_PLANS.find((p) => p.id === c.plan)?.price || 0),
    0
  );
  const confirmedDiagRevenue = reservations
    .filter((r) => r.paymentStatus === '決済完了（デモ）')
    .reduce((s, r) => s + r.price, 0);
  const corpRevenue = partners.reduce((s, p) => s + p.revenueGenerated, 0);
  const monthlyTotal = confirmedDiagRevenue + mrr + corpRevenue;
  const repeaters = customers.filter((c) => c.purchaseHistory.length >= 2).length;
  const avgSpend =
    customers.length > 0
      ? Math.round(
          customers.reduce(
            (s, c) => s + c.purchaseHistory.reduce((ps, p) => ps + p.amount, 0),
            0
          ) / customers.length
        )
      : 0;

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.includes(searchQuery) ||
      c.kana.includes(searchQuery) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const detailCustomer = customers.find((c) => c.id === selectedCustomerId) || filteredCustomers[0];

  const tabs: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'ダッシュボード', icon: LayoutDashboard },
    { id: 'reservations', label: `予約管理 (${reservations.length})`, icon: CalendarCheck },
    { id: 'customers', label: `顧客管理 (${customers.length})`, icon: Users },
    { id: 'karte', label: '診断カルテ管理', icon: Palette },
    { id: 'ai', label: `AI相談管理 (${consultations.length})`, icon: Sparkles },
    { id: 'partners', label: `法人提携 (${partners.length})`, icon: Building2 },
    { id: 'analytics', label: '経営分析・試算', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F6]">
      <DemoTopBar />

      {/* 管理画面ヘッダー */}
      <header className="bg-white border-b border-[#E8E1DA] sticky top-[41px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-display text-lg sm:text-xl tracking-[0.12em] text-[#23201E]">
              COLLET OWNER CONSOLE
            </div>
            <div className="text-[11px] text-[#8C827A]">
              Styling Salon Collet 店舗管理・経営最適化ダッシュボード（大平めぐみ様用デモ）
            </div>
          </div>
          <nav className="flex flex-wrap gap-1.5">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#23201E] text-white font-medium'
                      : 'bg-[#FAF8F6] text-[#57504A] hover:bg-[#EFE9E2]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {t.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {tab === 'dashboard' && (
          <div className="space-y-6">
            {/* 主要KPI 8項目 */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: '今月の総売上（デモ合算）', value: `¥${monthlyTotal.toLocaleString()}`, sub: '診断＋月額＋法人' },
                { label: '診断・予約件数', value: `${reservations.length} 件`, sub: `確定済 ${reservations.filter((r) => r.status === '予約確定' || r.status === '完了').length}件` },
                { label: '新規顧客 / リピーター', value: `${customers.length}名 / ${repeaters}名`, sub: `平均客単価 ¥${avgSpend.toLocaleString()}` },
                { label: '月額会員 / 継続売上(仮)', value: `${paidMembers.length}名 / ¥${mrr.toLocaleString()}`, sub: 'AI会員＋専門家会員', highlight: true },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className={`rounded-2xl p-5 border shadow-sm ${
                    kpi.highlight
                      ? 'bg-gradient-to-br from-[#FCF7FF] to-white border-[#DFC6EC]'
                      : 'bg-white border-[#E8E1DA]'
                  }`}
                >
                  <div className="text-[11px] text-[#8C827A]">{kpi.label}</div>
                  <div className="font-display text-2xl font-semibold text-[#23201E] mt-1">
                    {kpi.value}
                  </div>
                  <div className="text-[11px] text-[#6E655F] mt-1">{kpi.sub}</div>
                </div>
              ))}
            </div>

            {/* 興味別LP 自動集客ファネル実績 */}
            <div className="bg-white rounded-3xl border border-[#E8E1DA] p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h2 className="font-serif-jp text-lg font-semibold">
                    興味別LP・無料体験→有料転換ファネル状況
                  </h2>
                  <p className="text-xs text-[#6E655F]">
                    各LPからの無料会員登録・AI無料体験・有料会員転換がリアルタイムで集計されます。
                  </p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {INTEREST_LP_LIST.map((lp) => {
                  const lpCustomers = customers.filter((c) => c.sourceLp === lp.slug);
                  const lpPaid = lpCustomers.filter((c) => c.plan !== 'free').length;
                  return (
                    <div
                      key={lp.slug}
                      className="p-4 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] text-xs space-y-1.5"
                    >
                      <div className="font-semibold text-[#23201E]">{lp.shortTitle}</div>
                      <div className="text-[11px] text-[#8C827A]">/lp/{lp.slug}</div>
                      <div className="flex items-center justify-between pt-2 border-t border-[#E8E1DA]">
                        <span>無料登録：{lpCustomers.length}名</span>
                        <span className="font-semibold text-[#7B4B94]">有料転換：{lpPaid}名</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid lg:grid-cols-5 gap-6">
              {/* 要対応の予約一覧 */}
              <div className="lg:col-span-3 bg-white rounded-3xl border border-[#E8E1DA] p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-serif-jp text-lg font-semibold">予約状況・入金ステータス</h2>
                  <button
                    type="button"
                    onClick={() => setTab('reservations')}
                    className="text-xs text-[#B485C9] hover:underline cursor-pointer"
                  >
                    すべて管理する →
                  </button>
                </div>
                <div className="space-y-3">
                  {reservations.map((r) => (
                    <div
                      key={r.id}
                      className="p-4 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] flex flex-wrap items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="font-semibold text-[#23201E]">
                          {r.customerName} 様 — {r.menuName}
                        </div>
                        <div className="text-[#6E655F] mt-0.5">
                          {r.date} {r.time} ／ ¥{r.price.toLocaleString()} ／ {r.paymentStatus}
                        </div>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                          r.status === '予約確定' || r.status === '完了'
                            ? 'bg-[#EAF6EE] text-[#2A683E]'
                            : r.status === '仮予約'
                            ? 'bg-[#FFF5E6] text-[#9A5B13]'
                            : 'bg-[#F6EFFA] text-[#7A4495]'
                        }`}
                      >
                        {r.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 自動通知ログ */}
              <div className="lg:col-span-2 bg-white rounded-3xl border border-[#E8E1DA] p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-serif-jp text-lg font-semibold flex items-center gap-2">
                    <Bell className="w-4 h-4 text-[#B485C9]" />
                    自動通知・業務ログ（デモ）
                  </h2>
                  {notifications.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm('通知ログをすべて削除しますか？')) clearNotifications();
                      }}
                      className="inline-flex items-center gap-1 text-[11px] text-[#A83232] hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      履歴クリア
                    </button>
                  )}
                </div>
                <div className="space-y-2.5 max-h-80 overflow-y-auto">
                  {notifications.map((n) => (
                    <div key={n.id} className="p-3 rounded-xl bg-[#FAF8F6] text-xs space-y-1">
                      <div className="flex justify-between text-[10px] text-[#8C827A]">
                        <span className="font-medium text-[#7B4B94]">{n.channel}</span>
                        <span>{n.timestamp}</span>
                      </div>
                      <div className="text-[#23201E] leading-relaxed">{n.message}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'reservations' && (
          <div className="bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-8 shadow-sm space-y-5">
            <div>
              <h2 className="font-serif-jp text-xl font-semibold">予約管理・レンタルサロン場所確定</h2>
              <p className="text-xs text-[#6E655F] mt-1">
                仮予約を確認し、レンタルサロン場所を確定して「決済待ち」またはテスト決済完了→「予約確定」へ進められます。
              </p>
            </div>

            <div className="space-y-4">
              {reservations.map((r) => (
                <div
                  key={r.id}
                  className="p-5 rounded-2xl bg-[#FAF8F6] border border-[#E8E1DA] space-y-3 text-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-[#8C827A]">{r.id}</span>
                        <span className="font-semibold text-sm text-[#23201E]">{r.customerName} 様</span>
                        {r.referralCode && (
                          <span className="px-2 py-0.5 rounded-full bg-[#F6EFFA] text-[#7B4B94] text-[10px]">
                            法人紹介：{r.referralCode}
                          </span>
                        )}
                      </div>
                      <div className="text-[#4D4640] mt-1">
                        {r.menuName}（¥{r.price.toLocaleString()} ／ {r.guests}名）
                      </div>
                      <div className="text-[#6E655F] mt-0.5">
                        希望日時：{r.date} {r.time} ／ 連絡先：{r.customerPhone} / {r.customerEmail}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={r.status}
                        onChange={(e) =>
                          updateReservation(r.id, { status: e.target.value as ReservationStatus })
                        }
                        className="px-3 py-1.5 rounded-full border border-[#D5C9BE] bg-white text-xs font-medium"
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>

                      {r.status === '仮予約' && (
                        <button
                          type="button"
                          onClick={() =>
                            updateReservation(r.id, {
                              status: '決済待ち',
                              confirmedLocation: r.preferredLocation,
                            })
                          }
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#23201E] text-white font-medium hover:bg-[#3A3430] cursor-pointer"
                        >
                          <MapPin className="w-3.5 h-3.5" />
                          場所確定→決済案内
                        </button>
                      )}

                      {r.paymentStatus === '未決済' && r.status !== 'キャンセル' && (
                        <button
                          type="button"
                          onClick={() => completeDemoPayment(r.id)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#B485C9] text-white font-medium hover:bg-[#9D6DB3] cursor-pointer"
                        >
                          <CreditCard className="w-3.5 h-3.5" />
                          決済完了（デモ再現）
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`予約「${r.customerName} 様（${r.menuName}）」を削除しますか？`)) {
                            deleteReservation(r.id);
                          }
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#E8C5C5] text-[#A83232] hover:bg-[#FDECEC] font-medium cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        削除
                      </button>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3 pt-2 border-t border-[#E8E1DA]">
                    <div>
                      <span className="text-[#8C827A] block mb-1">確定レンタルサロン場所</span>
                      <select
                        value={r.confirmedLocation || r.preferredLocation}
                        onChange={(e) =>
                          updateReservation(r.id, { confirmedLocation: e.target.value })
                        }
                        className="w-full px-3 py-1.5 rounded-xl border border-[#E8E1DA] bg-white text-xs"
                      >
                        {SALON_INFO.rentalLocations.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex items-end justify-between sm:justify-end gap-3">
                      <span className="inline-flex items-center gap-1 text-[#2A683E] font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        決済：{r.paymentStatus}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'customers' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-white rounded-3xl border border-[#E8E1DA] p-5 shadow-sm space-y-4">
              <div className="relative">
                <Search className="w-4 h-4 text-[#8C827A] absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="顧客名・フリガナ・メールで検索..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-full border border-[#E8E1DA] bg-[#FAF8F6] text-xs"
                />
              </div>

              <div className="space-y-2">
                {filteredCustomers.map((c) => {
                  const active = detailCustomer?.id === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedCustomerId(c.id)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#23201E] text-white border-[#23201E]'
                          : 'bg-[#FAF8F6] border-[#EFE9E2] hover:border-[#B485C9]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span>{c.name} 様</span>
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded-full ${
                            active ? 'bg-white/20 text-white' : 'bg-[#F6EFFA] text-[#7B4B94]'
                          }`}
                        >
                          {c.plan === 'free' ? '無料' : c.plan === 'ai_style' ? 'AI会員' : '専門家会員'}
                        </span>
                      </div>
                      <div className={`text-[11px] mt-1 ${active ? 'text-[#C9C0B8]' : 'text-[#8C827A]'}`}>
                        {kartes[c.id]?.personalColor16 || 'カルテ未登録'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E8E1DA] p-6 shadow-sm space-y-5">
              {detailCustomer ? (
                <>
                  <div className="pb-4 border-b border-[#EFE9E2] flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif-jp text-xl font-semibold">
                        {detailCustomer.name} 様（{detailCustomer.kana}）
                      </h3>
                      <p className="text-xs text-[#6E655F] mt-1">
                        {detailCustomer.email} ／ {detailCustomer.phone} ／ 登録日：{detailCustomer.createdAt}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={customers.length <= 1}
                      onClick={() => {
                        if (window.confirm(`顧客「${detailCustomer.name} 様」および紐づくカルテを削除しますか？`)) {
                          deleteCustomer(detailCustomer.id);
                          setSelectedCustomerId(null);
                        }
                      }}
                      title={customers.length <= 1 ? '最後の1名は削除できません' : 'この顧客を削除'}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-[#E8C5C5] text-[#A83232] hover:bg-[#FDECEC] text-xs font-medium disabled:opacity-40 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      この顧客を削除
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] text-xs space-y-1">
                    <div className="font-semibold text-[#B485C9]">診断カルテ概要</div>
                    {kartes[detailCustomer.id] ? (
                      <>
                        <div>16タイプPC：{kartes[detailCustomer.id].personalColor16}</div>
                        <div>
                          顔タイプ：{kartes[detailCustomer.id].faceType} ／ 骨格：
                          {kartes[detailCustomer.id].skeletonType}
                        </div>
                      </>
                    ) : (
                      <div className="text-[#8C827A]">まだ登録されていません</div>
                    )}
                  </div>

                  <div>
                    <div className="text-xs font-semibold mb-2">購入・利用履歴</div>
                    <div className="space-y-2">
                      {detailCustomer.purchaseHistory.map((p) => (
                        <div
                          key={p.id}
                          className="flex justify-between p-3 rounded-xl bg-[#FAF8F6] text-xs"
                        >
                          <span>
                            {p.date} — {p.item}
                          </span>
                          <strong>¥{p.amount.toLocaleString()}</strong>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-xs text-[#8C827A]">顧客を選択してください。</div>
              )}
            </div>
          </div>
        )}

        {tab === 'karte' && <AdminKarteManager />}
        {tab === 'ai' && <AdminAiConsultationManager />}
        {tab === 'partners' && <AdminPartnersView />}
        {tab === 'analytics' && <AdminAnalyticsAndSim />}
      </main>
    </div>
  );
}
