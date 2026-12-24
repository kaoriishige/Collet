'use client';

import React, { useState } from 'react';
import { useColletStore } from '@/context/ColletStoreContext';
import { MEMBERSHIP_PLANS } from '@/data/seedData';
import { TrendingUp, Sparkles, Calculator, PieChart } from 'lucide-react';

export function AdminAnalyticsAndSim() {
  const { customers, partners, reservations } = useColletStore();

  // 実績デモデータからの集計
  const activePaidMembers = customers.filter((c) => c.plan !== 'free');
  const currentMrr = activePaidMembers.reduce((sum, c) => {
    const p = MEMBERSHIP_PLANS.find((m) => m.id === c.plan);
    return sum + (p?.price || 0);
  }, 0);
  const partnerRevenueTotal = partners.reduce((sum, p) => sum + p.revenueGenerated, 0);
  const confirmedResRevenue = reservations
    .filter((r) => r.paymentStatus === '決済完了（デモ）')
    .reduce((sum, r) => sum + r.price, 0);

  // リアルタイム売上・利益シミュレーター（すべて仮定値）
  const [diagCount, setDiagCount] = useState(12);
  const [diagPrice, setDiagPrice] = useState(28000);
  const [subCount, setSubCount] = useState(Math.max(30, activePaidMembers.length));
  const [subPrice, setSubPrice] = useState(2480);
  const [shopCount, setShopCount] = useState(4);
  const [shopPrice, setShopPrice] = useState(18000);
  const [prodCount, setProdCount] = useState(10);
  const [prodPrice, setProdPrice] = useState(8000);
  const [prodMargin, setProdMargin] = useState(25);
  const [corpCount, setCorpCount] = useState(2);
  const [corpPrice, setCorpPrice] = useState(60000);
  const [adCost, setAdCost] = useState(30000);
  const [feeRate, setFeeRate] = useState(3.6);
  const [otherExpense, setOtherExpense] = useState(55000); // レンタルサロン・AI・外注等

  const diagRev = diagCount * diagPrice;
  const subRev = subCount * subPrice;
  const shopRev = shopCount * shopPrice;
  const prodRev = prodCount * prodPrice;
  const corpRev = corpCount * corpPrice;
  const totalRev = diagRev + subRev + shopRev + prodRev + corpRev;

  const prodCost = prodRev * (1 - Math.min(100, Math.max(0, prodMargin)) / 100);
  const feeCost = totalRev * (feeRate / 100);
  const variableCost = prodCost + feeCost;
  const fixedCost = adCost + otherExpense;
  const operatingProfit = totalRev - variableCost - fixedCost;
  const profitMargin = totalRev > 0 ? (operatingProfit / totalRev) * 100 : 0;
  const recurringRatio = totalRev > 0 ? ((subRev + corpRev) / totalRev) * 100 : 0;

  const breakdown = [
    { label: 'イメージコンサルティング診断', value: diagRev, color: '#23201E' },
    { label: '月額会員（AI・専門家サポート）', value: subRev, color: '#B485C9' },
    { label: 'ショッピング同行・アフター', value: shopRev, color: '#BFA074' },
    { label: '商品販売・セレクト紹介', value: prodRev, color: '#8C827A' },
    { label: '法人契約・イベント', value: corpRev, color: '#6E5080' },
  ];

  return (
    <div className="space-y-6">
      {/* 現状デモデータ集計＋経営KPI */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-[#E8E1DA] p-5">
          <div className="text-[11px] text-[#8C827A]">デモ確定診断・同行売上</div>
          <div className="font-display text-2xl font-semibold mt-1">
            ¥{confirmedResRevenue.toLocaleString()}
          </div>
          <div className="text-[11px] text-[#6E655F] mt-1">決済完了（デモ）ベース</div>
        </div>
        <div className="bg-white rounded-2xl border border-[#E8E1DA] p-5">
          <div className="text-[11px] text-[#8C827A]">現在の月額継続売上（MRR・仮）</div>
          <div className="font-display text-2xl font-semibold text-[#7B4B94] mt-1">
            ¥{currentMrr.toLocaleString()}
          </div>
          <div className="text-[11px] text-[#6E655F] mt-1">有料会員：{activePaidMembers.length}名</div>
        </div>
        <div className="bg-white rounded-2xl border border-[#E8E1DA] p-5">
          <div className="text-[11px] text-[#8C827A]">法人提携 累計売上（デモ）</div>
          <div className="font-display text-2xl font-semibold mt-1">
            ¥{partnerRevenueTotal.toLocaleString()}
          </div>
          <div className="text-[11px] text-[#6E655F] mt-1">登録パートナー：{partners.length}社</div>
        </div>
        <div className="bg-white rounded-2xl border border-[#E8E1DA] p-5">
          <div className="text-[11px] text-[#8C827A]">推定リピート率 / 継続率（仮定）</div>
          <div className="font-display text-2xl font-semibold mt-1">66.7% / 88%</div>
          <div className="text-[11px] text-[#6E655F] mt-1">デジタルカルテ＋AI導入目標</div>
        </div>
      </div>

      {/* AI経営改善コメント */}
      <div className="rounded-3xl bg-gradient-to-r from-[#23201E] via-[#342938] to-[#23201E] text-white p-6">
        <div className="flex items-center gap-2 text-[#DFC6EC] text-xs font-semibold mb-2">
          <Sparkles className="w-4 h-4" />
          AI 経営改善アドバイス（現在のシミュレーション連動）
        </div>
        <p className="text-xs sm:text-sm text-[#EAE2DB] leading-relaxed">
          現在の試算では、月間総売上 <strong>¥{Math.round(totalRev).toLocaleString()}</strong>・営業利益{' '}
          <strong>¥{Math.round(operatingProfit).toLocaleString()}</strong>（利益率{' '}
          <strong>{profitMargin.toFixed(1)}%</strong>）です。
          {recurringRatio < 25
            ? ' まだ単発診断への依存度が高めです。診断当日に「AIスタイル会員（¥1,980仮）」の初月体験をご案内し、継続会員を30名以上に育てると、大平様の稼働を増やさず安定した収益基盤が作れます。'
            : ' 月額会員と法人契約が売上の' +
              recurringRatio.toFixed(1) +
              '%を占める理想的なバランスです。那須高原の式場・結婚相談所への紹介コード配布をさらに広げると、広告費を抑えながら高利益率を維持できます。'}
        </p>
      </div>

      {/* リアルタイム売上・利益シミュレーター */}
      <div className="bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EFE9E2] mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B485C9]">
              <Calculator className="w-4 h-4" />
              REALTIME PROFIT SIMULATOR
            </div>
            <h3 className="font-serif-jp text-xl font-semibold mt-0.5">
              売上・利益シミュレーション（すべて仮定値）
            </h3>
          </div>
          <span className="text-[11px] px-3 py-1 rounded-full bg-[#FFF6E8] text-[#9A5B13] border border-[#F0D5A8]">
            実績値ではなく事業検討用の仮定シミュレーションです
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* 入力コントロール */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] space-y-3">
              <div className="font-semibold text-[#23201E]">診断・アフター・物販（仮定）</div>
              <label className="block">
                <div className="flex justify-between mb-1">
                  <span>月間診断人数</span>
                  <strong>{diagCount}人</strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={30}
                  value={diagCount}
                  onChange={(e) => setDiagCount(Number(e.target.value))}
                  className="w-full accent-[#B485C9]"
                />
              </label>
              <label className="block">
                <span className="block mb-1">平均診断単価（円）</span>
                <input
                  type="number"
                  step={1000}
                  value={diagPrice}
                  onChange={(e) => setDiagPrice(Number(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#E8E1DA] bg-white text-right"
                />
              </label>
              <label className="block">
                <div className="flex justify-between mb-1">
                  <span>ショッピング同行件数</span>
                  <strong>{shopCount}件</strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={15}
                  value={shopCount}
                  onChange={(e) => setShopCount(Number(e.target.value))}
                  className="w-full accent-[#BFA074]"
                />
              </label>
              <label className="block">
                <span className="block mb-1">平均同行単価（円）</span>
                <input
                  type="number"
                  step={1000}
                  value={shopPrice}
                  onChange={(e) => setShopPrice(Number(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#E8E1DA] bg-white text-right"
                />
              </label>
              <div className="grid grid-cols-2 gap-2">
                <label>
                  <span className="block mb-1">商品販売件数</span>
                  <input
                    type="number"
                    value={prodCount}
                    onChange={(e) => setProdCount(Number(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E1DA] bg-white text-right"
                  />
                </label>
                <label>
                  <span className="block mb-1">商品粗利率(%)</span>
                  <input
                    type="number"
                    value={prodMargin}
                    onChange={(e) => setProdMargin(Number(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E1DA] bg-white text-right"
                  />
                </label>
              </div>
              <label className="block">
                <span className="block mb-1">商品平均単価（円）</span>
                <input
                  type="number"
                  step={500}
                  value={prodPrice}
                  onChange={(e) => setProdPrice(Number(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#E8E1DA] bg-white text-right"
                />
              </label>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF8F6] border border-[#EFE9E2] space-y-3">
              <div className="font-semibold text-[#23201E]">月額会員・法人・経費（仮定）</div>
              <label className="block">
                <div className="flex justify-between mb-1">
                  <span>月額会員数</span>
                  <strong>{subCount}名</strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={150}
                  value={subCount}
                  onChange={(e) => setSubCount(Number(e.target.value))}
                  className="w-full accent-[#B485C9]"
                />
              </label>
              <label className="block">
                <span className="block mb-1">月額会員 平均単価（円）</span>
                <input
                  type="number"
                  step={100}
                  value={subPrice}
                  onChange={(e) => setSubPrice(Number(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#E8E1DA] bg-white text-right"
                />
              </label>
              <label className="block">
                <div className="flex justify-between mb-1">
                  <span>法人契約・イベント数</span>
                  <strong>{corpCount}件</strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={corpCount}
                  onChange={(e) => setCorpCount(Number(e.target.value))}
                  className="w-full accent-[#6E5080]"
                />
              </label>
              <label className="block">
                <span className="block mb-1">法人契約 平均単価（円）</span>
                <input
                  type="number"
                  step={5000}
                  value={corpPrice}
                  onChange={(e) => setCorpPrice(Number(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#E8E1DA] bg-white text-right"
                />
              </label>
              <div className="grid grid-cols-2 gap-2">
                <label>
                  <span className="block mb-1">広告費（円）</span>
                  <input
                    type="number"
                    step={5000}
                    value={adCost}
                    onChange={(e) => setAdCost(Number(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E1DA] bg-white text-right"
                  />
                </label>
                <label>
                  <span className="block mb-1">決済手数料(%)</span>
                  <input
                    type="number"
                    step={0.1}
                    value={feeRate}
                    onChange={(e) => setFeeRate(Number(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-[#E8E1DA] bg-white text-right"
                  />
                </label>
              </div>
              <label className="block">
                <span className="block mb-1">その他経費（サロン費・AI・外注等）</span>
                <input
                  type="number"
                  step={5000}
                  value={otherExpense}
                  onChange={(e) => setOtherExpense(Number(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 rounded-lg border border-[#E8E1DA] bg-white text-right"
                />
              </label>
            </div>
          </div>

          {/* 結果パネル */}
          <div className="lg:col-span-5 bg-[#23201E] text-white rounded-3xl p-6 space-y-5">
            <div className="pb-4 border-b border-white/15">
              <div className="text-[11px] text-[#C9C0B8]">月間総売上（仮定）</div>
              <div className="font-display text-3xl sm:text-4xl font-semibold">
                ¥{Math.round(totalRev).toLocaleString()}
              </div>
              <div className="text-xs text-[#C9C0B8] mt-1">
                年商換算：¥{Math.round(totalRev * 12).toLocaleString()}
              </div>
            </div>

            <div className="pb-4 border-b border-white/15">
              <div className="text-[11px] text-[#DFC6EC]">月間営業利益（仮定）</div>
              <div className="font-display text-3xl sm:text-4xl font-semibold text-[#E8C8F7]">
                ¥{Math.round(operatingProfit).toLocaleString()}
              </div>
              <div className="text-xs text-[#DFC6EC] mt-1">
                営業利益率：{profitMargin.toFixed(1)}% ／ 年間利益換算：¥
                {Math.round(operatingProfit * 12).toLocaleString()}
              </div>
            </div>

            {/* サービス別構成バー */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-[#E8E1DA] flex items-center gap-1.5">
                <PieChart className="w-3.5 h-3.5 text-[#DFC6EC]" />
                サービス別売上構成
              </div>
              {breakdown.map((b) => {
                const pct = totalRev > 0 ? (b.value / totalRev) * 100 : 0;
                return (
                  <div key={b.label} className="text-xs">
                    <div className="flex justify-between mb-1 text-[#DDD5CE]">
                      <span>{b.label}</span>
                      <span>
                        ¥{Math.round(b.value).toLocaleString()} ({pct.toFixed(0)}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%`, backgroundColor: b.color === '#23201E' ? '#E8E1DA' : b.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/15 text-xs space-y-1 text-[#D8CFC8]">
              <div className="flex justify-between">
                <span>変動費（商品原価＋決済手数料）</span>
                <span className="text-[#F5B8B8]">-¥{Math.round(variableCost).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>固定費（広告費＋その他経費）</span>
                <span className="text-[#F5B8B8]">-¥{Math.round(fixedCost).toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-semibold text-white pt-1">
                <span className="flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5 text-[#DFC6EC]" />
                  継続＋法人売上比率
                </span>
                <span>{recurringRatio.toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
