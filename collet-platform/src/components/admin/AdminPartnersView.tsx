'use client';

import React, { useState } from 'react';
import { useColletStore } from '@/context/ColletStoreContext';
import { ContractType, PartnerCategory } from '@/types/collet';
import { Building2, Plus, Copy, Check, Trash2 } from 'lucide-react';

export function AdminPartnersView() {
  const { partners, addCorporatePartner, deleteCorporatePartner } = useColletStore();
  const [showForm, setShowForm] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<PartnerCategory>('結婚式場');
  const [contactPerson, setContactPerson] = useState('');
  const [area, setArea] = useState('那須塩原市');
  const [contractType, setContractType] = useState<ContractType>('紹介契約');
  const [commissionRate, setCommissionRate] = useState(10);
  const [monthlyFee, setMonthlyFee] = useState(0);
  const [serviceMenu, setServiceMenu] = useState('新郎新婦ペア診断・ドレス選びサポート');

  const totalReferred = partners.reduce((s, p) => s + p.referredCount, 0);
  const totalCorpRevenue = partners.reduce((s, p) => s + p.revenueGenerated, 0);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addCorporatePartner({
      name,
      category,
      contactPerson: contactPerson || 'ご担当者様',
      area,
      contractType,
      commissionRate,
      monthlyFee,
      serviceMenu,
    });
    setName('');
    setContactPerson('');
    setShowForm(false);
  };

  const copyCode = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-[#E8E1DA] p-5">
          <div className="text-[11px] text-[#8C827A]">登録法人パートナー数</div>
          <div className="font-display text-3xl font-semibold mt-1">{partners.length} 社</div>
          <div className="text-[11px] text-[#6E655F] mt-1">式場・相談所・写真館・企業</div>
        </div>
        <div className="bg-white rounded-2xl border border-[#E8E1DA] p-5">
          <div className="text-[11px] text-[#8C827A]">法人紹介 累計顧客数（デモ）</div>
          <div className="font-display text-3xl font-semibold text-[#7B4B94] mt-1">{totalReferred} 名</div>
          <div className="text-[11px] text-[#6E655F] mt-1">紹介コード経由の登録・予約</div>
        </div>
        <div className="bg-white rounded-2xl border border-[#E8E1DA] p-5">
          <div className="text-[11px] text-[#8C827A]">法人経由 累計売上（デモ・仮）</div>
          <div className="font-display text-3xl font-semibold mt-1">
            ¥{totalCorpRevenue.toLocaleString()}
          </div>
          <div className="text-[11px] text-[#6E655F] mt-1">紹介料・契約額はすべて仮設定</div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-[#E8E1DA] p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-serif-jp text-xl font-semibold flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#B485C9]" />
              法人パートナー・紹介コード管理
            </h3>
            <p className="text-xs text-[#6E655F] mt-1">
              ※紹介料率および月額契約料金はすべて仮設定（未承認）です。発行した紹介コードを顧客画面の会員登録・予約フォームに入力すると売上が連動します。
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#23201E] text-white text-xs font-medium hover:bg-[#3A3430] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            法人を新規登録＆コード発行
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleAdd} className="p-5 rounded-2xl bg-[#FAF8F6] border border-[#E8E1DA] space-y-3 text-xs">
            <div className="font-semibold text-[#23201E]">新規法人パートナー登録（紹介コードを自動発行）</div>
            <div className="grid sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="法人名（例：那須ブライダルハウス）"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#E8E1DA] bg-white"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as PartnerCategory)}
                className="px-3 py-2 rounded-xl border border-[#E8E1DA] bg-white"
              >
                <option value="結婚式場">結婚式場</option>
                <option value="結婚相談所">結婚相談所</option>
                <option value="写真館">写真館</option>
                <option value="ドレスショップ">ドレスショップ</option>
                <option value="アパレル事業者">アパレル事業者</option>
                <option value="企業・接客事業者">企業・接客事業者</option>
              </select>
              <select
                value={contractType}
                onChange={(e) => setContractType(e.target.value as ContractType)}
                className="px-3 py-2 rounded-xl border border-[#E8E1DA] bg-white"
              >
                <option value="紹介契約">紹介契約</option>
                <option value="イベント開催">イベント開催</option>
                <option value="一括購入">一括購入</option>
                <option value="継続契約">継続契約</option>
              </select>
            </div>
            <div className="grid sm:grid-cols-4 gap-3">
              <input
                type="text"
                placeholder="担当者名"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#E8E1DA] bg-white"
              />
              <input
                type="text"
                placeholder="エリア"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#E8E1DA] bg-white"
              />
              <input
                type="number"
                placeholder="仮紹介料率(%)"
                value={commissionRate}
                onChange={(e) => setCommissionRate(Number(e.target.value) || 0)}
                className="px-3 py-2 rounded-xl border border-[#E8E1DA] bg-white"
              />
              <input
                type="number"
                placeholder="仮月額契約料(円)"
                value={monthlyFee}
                onChange={(e) => setMonthlyFee(Number(e.target.value) || 0)}
                className="px-3 py-2 rounded-xl border border-[#E8E1DA] bg-white"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="提携サービス内容"
                value={serviceMenu}
                onChange={(e) => setServiceMenu(e.target.value)}
                className="flex-1 px-3 py-2 rounded-xl border border-[#E8E1DA] bg-white"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#B485C9] text-white font-medium hover:bg-[#9D6DB3] cursor-pointer"
              >
                登録して紹介コードを発行
              </button>
            </div>
          </form>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E8E1DA] text-[#8C827A]">
                <th className="py-3 px-3">法人名・業種</th>
                <th className="py-3 px-3">契約形態・状態</th>
                <th className="py-3 px-3">紹介コード</th>
                <th className="py-3 px-3">仮条件</th>
                <th className="py-3 px-3 text-right">紹介数</th>
                <th className="py-3 px-3 text-right">法人経由売上（デモ）</th>
                <th className="py-3 px-3 text-right">操作</th>
              </tr>
            </thead>
            <tbody>
              {partners.map((p) => (
                <tr key={p.id} className="border-b border-[#EFE9E2] hover:bg-[#FAF8F6]">
                  <td className="py-3.5 px-3">
                    <div className="font-semibold text-[#23201E]">{p.name}</div>
                    <div className="text-[11px] text-[#8C827A]">
                      {p.category} ／ {p.area} ／ {p.contactPerson}
                    </div>
                    <div className="text-[11px] text-[#6E655F] mt-0.5">{p.serviceMenu}</div>
                  </td>
                  <td className="py-3.5 px-3">
                    <div className="font-medium">{p.contractType}</div>
                    <span className="inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full bg-[#F6EFFA] text-[#7B4B94]">
                      {p.contractStatus}
                    </span>
                  </td>
                  <td className="py-3.5 px-3">
                    <button
                      type="button"
                      onClick={() => copyCode(p.referralCode)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF8F6] border border-[#D5C9BE] font-mono text-[11px] hover:border-[#B485C9] cursor-pointer"
                    >
                      {p.referralCode}
                      {copiedCode === p.referralCode ? (
                        <Check className="w-3 h-3 text-[#2A683E]" />
                      ) : (
                        <Copy className="w-3 h-3 text-[#8C827A]" />
                      )}
                    </button>
                  </td>
                  <td className="py-3.5 px-3 text-[#6E655F]">
                    {p.commissionRate > 0 && <div>紹介料：{p.commissionRate}%（仮）</div>}
                    {p.monthlyFee > 0 && <div>月額：¥{p.monthlyFee.toLocaleString()}（仮）</div>}
                  </td>
                  <td className="py-3.5 px-3 text-right font-semibold">{p.referredCount}名</td>
                  <td className="py-3.5 px-3 text-right font-semibold text-[#23201E]">
                    ¥{p.revenueGenerated.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`法人「${p.name}」を削除しますか？`)) {
                          deleteCorporatePartner(p.id);
                        }
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#E8C5C5] text-[#A83232] hover:bg-[#FDECEC] text-[11px] cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      削除
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
