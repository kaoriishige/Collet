'use client';

import React, { useState } from 'react';
import { useColletStore } from '@/context/ColletStoreContext';
import { OFFICIAL_MENUS, SALON_INFO } from '@/data/seedData';
import { Calendar, CreditCard, CheckCircle2, MapPin, ShieldCheck, AlertTriangle } from 'lucide-react';

export function ReservationFlowView({ initialMenuId }: { initialMenuId?: string }) {
  const { activeCustomer, reservations, createReservation, completeDemoPayment } = useColletStore();
  const [menuId, setMenuId] = useState(initialMenuId || OFFICIAL_MENUS[0].id);
  const [date, setDate] = useState('2027-01-25');
  const [time, setTime] = useState('10:00');
  const [guests, setGuests] = useState(1);
  const [preferredLocation, setPreferredLocation] = useState(SALON_INFO.rentalLocations[0]);
  const [customerName, setCustomerName] = useState(activeCustomer.name);
  const [customerEmail, setCustomerEmail] = useState(activeCustomer.email);
  const [customerPhone, setCustomerPhone] = useState(activeCustomer.phone);
  const [referralCode, setReferralCode] = useState(activeCustomer.referralCode || '');
  const [notes, setNotes] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [payingResId, setPayingResId] = useState<string | null>(null);

  const selectedMenu = OFFICIAL_MENUS.find((m) => m.id === menuId) || OFFICIAL_MENUS[0];
  const myReservations = reservations.filter(
    (r) => r.customerId === activeCustomer.id || r.customerEmail === customerEmail
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;
    const created = createReservation({
      customerId: activeCustomer.id,
      customerName,
      customerEmail,
      customerPhone,
      menuId: selectedMenu.id,
      menuName: selectedMenu.name,
      price: (selectedMenu.price || 0) * (selectedMenu.id.includes('pair') ? 1 : guests),
      date,
      time,
      guests,
      preferredLocation,
      referralCode: referralCode.trim() || undefined,
      notes: notes.trim() || undefined,
      agreedToPolicy: true,
    });
    setSubmittedId(created.id);
  };

  const handleDemoPay = async (resId: string) => {
    setPayingResId(resId);
    await fetch('/api/stripe/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'payment', reservationId: resId }),
    });
    completeDemoPayment(resId);
    setPayingResId(null);
  };

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-5 gap-6">
        {/* 予約フォーム */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-3 bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-8 space-y-5 shadow-sm"
        >
          <div>
            <p className="font-display text-xs tracking-[0.2em] text-[#B485C9] uppercase">
              Online Reservation
            </p>
            <h2 className="font-serif-jp text-2xl font-semibold mt-1">診断・アフターメニュー予約</h2>
            <p className="text-xs text-[#6E655F] mt-1">
              現在レンタルサロンにて営業中のため、お申し込み後に大平が場所を確定し、事前決済（デモ）のご案内をお送りします。
            </p>
          </div>

          {submittedId && (
            <div className="p-4 rounded-2xl bg-[#F2FAF4] border border-[#C3E5CC] text-xs text-[#235733] space-y-1">
              <div className="font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                仮予約（ID: {submittedId}）を受け付けました！
              </div>
              <p>
                上部の「店舗管理画面」→「予約管理」からレンタルサロンの場所確定・ステータス更新を行うと、右側の予約一覧からテスト決済へ進めます。
              </p>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[#6E655F] mb-1.5">診断・サービスメニュー</label>
            <select
              value={menuId}
              onChange={(e) => setMenuId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6] text-sm"
            >
              {OFFICIAL_MENUS.map((m) => (
                <option key={m.id} value={m.id}>
                  [{m.category}] {m.name}（{m.priceLabel} / {m.duration}）
                </option>
              ))}
            </select>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6E655F] mb-1.5">ご希望日</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6E655F] mb-1.5">ご希望時間</label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6] text-sm"
              >
                <option value="09:00">09:00（早朝相談枠）</option>
                <option value="10:00">10:00</option>
                <option value="10:30">10:30</option>
                <option value="13:00">13:00</option>
                <option value="14:00">14:00</option>
                <option value="15:00">15:00</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6E655F] mb-1.5">人数</label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6] text-sm"
              >
                <option value={1}>1名様</option>
                <option value={2}>2名様（ペア）</option>
                <option value={3}>3名様（グループ）</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#6E655F] mb-1.5">ご希望の場所</label>
            <select
              value={preferredLocation}
              onChange={(e) => setPreferredLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6] text-sm"
            >
              {SALON_INFO.rentalLocations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6E655F] mb-1.5">お名前</label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6E655F] mb-1.5">電話番号</label>
              <input
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6] text-sm"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#6E655F] mb-1.5">メールアドレス</label>
              <input
                type="email"
                required
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#6E655F] mb-1.5">
                法人紹介コード（お持ちの方のみ）
              </label>
              <input
                type="text"
                value={referralCode}
                onChange={(e) => setReferralCode(e.target.value)}
                placeholder="例：MARRIAGE-NASU-01"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#6E655F] mb-1.5">ご要望・事前共有事項</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="婚活・結婚式・お仕事の服装など、気になることがあればご記入ください"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E1DA] bg-[#FAF8F6] text-sm"
            />
          </div>

          {/* 公式キャンセル規定・注意事項 */}
          <div className="p-4 rounded-2xl bg-[#FAF8F6] border border-[#E8E1DA] text-xs text-[#57504A] space-y-1.5">
            <div className="font-semibold text-[#23201E] flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-[#BFA074]" />
              ご予約・キャンセル規定（公式サイト準拠）
            </div>
            <p>・日程変更は予約日の8日前まで無料です。7日を切った変更はレンタルサロン使用料等の実費をご負担いただく場合があります。</p>
            <p>・キャンセル料：7日〜3日前 30% ／ 前日 50% ／ 当日 100%（無断キャンセル不可）。</p>
            <p>・パーソナルカラー診断はノーメイク（カラコン外し）、顔タイプ診断は普段通りのメイクで行います。</p>
            <label className="flex items-center gap-2 pt-2 font-medium text-[#23201E] cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                required
                className="accent-[#B485C9] w-4 h-4"
              />
              上記の注意事項およびキャンセル規定に同意して仮予約を申し込む
            </label>
          </div>

          <button
            type="submit"
            disabled={!agreed}
            className="w-full py-3.5 rounded-full bg-[#23201E] text-white text-sm font-medium hover:bg-[#3A3430] disabled:opacity-40 transition-colors cursor-pointer"
          >
            仮予約を申し込む（{selectedMenu.priceLabel}）
          </button>
        </form>

        {/* 予約状況＆事前決済デモパネル */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-3xl border border-[#E8E1DA] p-6 shadow-sm">
            <h3 className="font-serif-jp text-lg font-semibold mb-1 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#B485C9]" />
              あなたの予約状況・テスト決済
            </h3>
            <p className="text-xs text-[#6E655F] mb-4">
              場所確定後（または仮予約のデモ検証として）、Stripe Checkout風のテスト決済を再現できます。
            </p>

            <div className="space-y-3">
              {myReservations.map((r) => (
                <div key={r.id} className="p-4 rounded-2xl bg-[#FAF8F6] border border-[#E8E1DA] text-xs space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#23201E]">{r.menuName}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        r.status === '予約確定' || r.status === '完了'
                          ? 'bg-[#EAF6EE] text-[#2A683E]'
                          : r.status === '決済待ち'
                          ? 'bg-[#F6EFFA] text-[#7A4495]'
                          : 'bg-[#FFF5E6] text-[#9A5B13]'
                      }`}
                    >
                      {r.status}
                    </span>
                  </div>
                  <div className="text-[#6E655F]">
                    日時：{r.date} {r.time}（{r.guests}名様）
                  </div>
                  <div className="text-[#6E655F] flex items-start gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#BFA074]" />
                    <span>{r.confirmedLocation || `${r.preferredLocation}（場所確認中）`}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-[#E8E1DA]">
                    <span className="font-semibold text-sm">¥{r.price.toLocaleString()}</span>
                    {r.paymentStatus === '未決済' && r.status !== 'キャンセル' ? (
                      <button
                        type="button"
                        disabled={payingResId === r.id}
                        onClick={() => handleDemoPay(r.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#B485C9] text-white font-medium hover:bg-[#9D6DB3] cursor-pointer"
                      >
                        <CreditCard className="w-3.5 h-3.5" />
                        {payingResId === r.id ? '処理中...' : '事前決済（デモ）'}
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#2A683E] font-medium">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {r.paymentStatus}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#23201E] text-[#FAF8F6] rounded-3xl p-5 text-xs space-y-2.5">
            <div className="font-semibold text-[#DFC6EC]">ご予約から当日までの流れ</div>
            <ol className="space-y-1.5 text-[#D8CFC8] leading-relaxed list-decimal list-inside">
              <li>フォームから仮予約をお申し込みいただきます。</li>
              <li>レンタルサロンの空き状況を確認し、公式LINEより確定場所をご案内します。</li>
              <li>事前のオンライン決済（または銀行振込）完了をもってご予約確定となります。</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
