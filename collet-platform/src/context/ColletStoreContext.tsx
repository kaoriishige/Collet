'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AiConsultation,
  Announcement,
  CorporatePartner,
  Customer,
  DigitalKarte,
  LpSlug,
  MembershipPlanId,
  NotificationLog,
  PartnerCategory,
  ContractType,
  Reservation,
  ReservationStatus,
} from '@/types/collet';
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_CONSULTATIONS,
  INITIAL_CUSTOMERS,
  INITIAL_KARTES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PARTNERS,
  INITIAL_RESERVATIONS,
  MEMBERSHIP_PLANS,
} from '@/data/seedData';

const STORAGE_KEY = 'collet_style_platform_demo_v1';

interface ColletState {
  customers: Customer[];
  kartes: Record<string, DigitalKarte>;
  reservations: Reservation[];
  consultations: AiConsultation[];
  partners: CorporatePartner[];
  announcements: Announcement[];
  notifications: NotificationLog[];
  activeCustomerId: string;
}

interface ColletContextValue extends ColletState {
  activeCustomer: Customer;
  activeKarte: DigitalKarte | undefined;
  setActiveCustomerId: (id: string) => void;
  registerCustomer: (input: {
    name: string;
    kana: string;
    email: string;
    phone: string;
    referralCode?: string;
    sourceLp?: LpSlug;
    funnelStage?: Customer['funnelStage'];
  }) => Customer;
  updateCustomerFunnelStage: (customerId: string, stage: Customer['funnelStage']) => void;
  createReservation: (input: Omit<Reservation, 'id' | 'status' | 'paymentStatus' | 'createdAt'>) => Reservation;
  updateReservation: (
    id: string,
    patch: Partial<Pick<Reservation, 'status' | 'confirmedLocation' | 'date' | 'time' | 'paymentStatus'>>
  ) => void;
  completeDemoPayment: (reservationId: string) => void;
  upsertKarte: (karte: DigitalKarte) => void;
  addAiConsultation: (entry: Omit<AiConsultation, 'id' | 'createdAt'>) => AiConsultation;
  addExpertNote: (consultationId: string, note: string) => void;
  changeMembershipPlan: (customerId: string, newPlan: MembershipPlanId) => void;
  addCorporatePartner: (input: {
    name: string;
    category: PartnerCategory;
    contactPerson: string;
    area: string;
    contractType: ContractType;
    commissionRate: number;
    monthlyFee: number;
    serviceMenu: string;
  }) => CorporatePartner;
  deleteCustomer: (customerId: string) => void;
  deleteReservation: (reservationId: string) => void;
  deleteKarte: (customerId: string) => void;
  deleteConsultation: (consultationId: string) => void;
  deleteCorporatePartner: (partnerId: string) => void;
  clearNotifications: () => void;
  resetDemoData: () => void;
}

const defaultState: ColletState = {
  customers: INITIAL_CUSTOMERS,
  kartes: INITIAL_KARTES,
  reservations: INITIAL_RESERVATIONS,
  consultations: INITIAL_CONSULTATIONS,
  partners: INITIAL_PARTNERS,
  announcements: INITIAL_ANNOUNCEMENTS,
  notifications: INITIAL_NOTIFICATIONS,
  activeCustomerId: INITIAL_CUSTOMERS[0].id,
};

const ColletStoreContext = createContext<ColletContextValue | null>(null);

function nowStr() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function todayStr() {
  return nowStr().slice(0, 10);
}

export function ColletStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ColletState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ColletState;
        if (parsed && Array.isArray(parsed.customers) && parsed.customers.length > 0) {
          setState(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state, hydrated]);

  const activeCustomer =
    state.customers.find((c) => c.id === state.activeCustomerId) || state.customers[0];
  const activeKarte = state.kartes[activeCustomer.id];

  const setActiveCustomerId = (id: string) => {
    setState((prev) => ({ ...prev, activeCustomerId: id }));
  };

  const registerCustomer: ColletContextValue['registerCustomer'] = (input) => {
    const matchedPartner = input.referralCode
      ? state.partners.find(
          (p) => p.referralCode.toUpperCase() === input.referralCode?.trim().toUpperCase()
        )
      : undefined;

    const newCustomer: Customer = {
      id: `cust-${Date.now()}`,
      name: input.name,
      kana: input.kana || input.name,
      email: input.email,
      phone: input.phone,
      plan: 'free',
      referralCode: matchedPartner?.referralCode || input.referralCode?.trim() || undefined,
      partnerId: matchedPartner?.id,
      sourceLp: input.sourceLp,
      funnelStage: input.funnelStage || '無料体験登録',
      createdAt: todayStr(),
      purchaseHistory: [],
    };

    const lpLabelMap: Record<LpSlug, string> = {
      konkatsu: '婚活LP',
      wedding: 'ウェディングLP',
      furisode: '成人式・振袖LP',
      style: '垢抜け・トータル診断LP',
      business: 'ビジネス・メンズLP',
    };

    setState((prev) => ({
      ...prev,
      customers: [newCustomer, ...prev.customers],
      activeCustomerId: newCustomer.id,
      partners: matchedPartner
        ? prev.partners.map((p) =>
            p.id === matchedPartner.id ? { ...p, referredCount: p.referredCount + 1 } : p
          )
        : prev.partners,
      notifications: [
        {
          id: `noti-${Date.now()}`,
          timestamp: nowStr(),
          channel: 'LINE（デモ）',
          recipient: `${newCustomer.name} 様 / 管理者`,
          message: `${input.sourceLp ? `【${lpLabelMap[input.sourceLp]}】` : ''}無料体験登録：${newCustomer.name} 様${
            matchedPartner ? `（法人紹介：${matchedPartner.name}）` : ''
          }。自動フォロー配信（当日・3日後・7日後）をセットしました。`,
        },
        ...prev.notifications,
      ],
    }));

    return newCustomer;
  };

  const updateCustomerFunnelStage: ColletContextValue['updateCustomerFunnelStage'] = (
    customerId,
    stage
  ) => {
    setState((prev) => ({
      ...prev,
      customers: prev.customers.map((c) => (c.id === customerId ? { ...c, funnelStage: stage } : c)),
    }));
  };

  const createReservation: ColletContextValue['createReservation'] = (input) => {
    const matchedPartner = input.referralCode
      ? state.partners.find(
          (p) => p.referralCode.toUpperCase() === input.referralCode?.trim().toUpperCase()
        )
      : undefined;

    const res: Reservation = {
      ...input,
      id: `res-${Date.now().toString().slice(-4)}`,
      partnerId: matchedPartner?.id || input.partnerId,
      referralCode: matchedPartner?.referralCode || input.referralCode?.trim() || undefined,
      status: '仮予約',
      paymentStatus: '未決済',
      createdAt: nowStr(),
    };

    setState((prev) => ({
      ...prev,
      reservations: [res, ...prev.reservations],
      notifications: [
        {
          id: `noti-${Date.now()}`,
          timestamp: nowStr(),
          channel: 'LINE（デモ）',
          recipient: `${res.customerName} 様 / 管理者`,
          message: `仮予約を受け付けました：${res.menuName}（${res.date} ${res.time}）。レンタルサロン空き確認後、決済案内をお送りします。`,
        },
        ...prev.notifications,
      ],
    }));

    return res;
  };

  const updateReservation: ColletContextValue['updateReservation'] = (id, patch) => {
    setState((prev) => {
      const target = prev.reservations.find((r) => r.id === id);
      if (!target) return prev;
      const updated = { ...target, ...patch };
      const noteMsg =
        patch.status === '決済待ち'
          ? `場所が確定しました（${updated.confirmedLocation || updated.preferredLocation}）。事前決済（デモ）へお進みください。`
          : patch.status === '予約確定'
          ? `ご予約が確定しました：${updated.menuName}（${updated.date} ${updated.time}）`
          : `予約ステータスを「${updated.status}」へ更新しました。`;

      return {
        ...prev,
        reservations: prev.reservations.map((r) => (r.id === id ? updated : r)),
        notifications: [
          {
            id: `noti-${Date.now()}`,
            timestamp: nowStr(),
            channel: 'LINE（デモ）',
            recipient: `${updated.customerName} 様`,
            message: noteMsg,
          },
          ...prev.notifications,
        ],
      };
    });
  };

  const completeDemoPayment: ColletContextValue['completeDemoPayment'] = (reservationId) => {
    setState((prev) => {
      const target = prev.reservations.find((r) => r.id === reservationId);
      if (!target) return prev;

      const updatedReservations = prev.reservations.map((r) =>
        r.id === reservationId
          ? {
              ...r,
              status: '予約確定' as ReservationStatus,
              paymentStatus: '決済完了（デモ）' as const,
            }
          : r
      );

      const updatedPartners = target.partnerId
        ? prev.partners.map((p) =>
            p.id === target.partnerId
              ? {
                  ...p,
                  referredCount: p.referredCount + 1,
                  revenueGenerated: p.revenueGenerated + target.price,
                }
              : p
          )
        : prev.partners;

      const updatedCustomers = prev.customers.map((c) =>
        c.id === target.customerId
          ? {
              ...c,
              purchaseHistory: [
                {
                  id: `ph-${Date.now()}`,
                  date: todayStr(),
                  item: target.menuName,
                  amount: target.price,
                  category: (target.partnerId ? '法人経由' : '診断') as '法人経由' | '診断',
                },
                ...c.purchaseHistory,
              ],
            }
          : c
      );

      return {
        ...prev,
        reservations: updatedReservations,
        partners: updatedPartners,
        customers: updatedCustomers,
        notifications: [
          {
            id: `noti-${Date.now()}`,
            timestamp: nowStr(),
            channel: 'LINE（デモ）',
            recipient: `${target.customerName} 様`,
            message: `【予約確定通知】事前決済（デモ）が完了し、${target.menuName}（${target.date} ${target.time}）のご予約が確定しました！`,
          },
          ...prev.notifications,
        ],
      };
    });
  };

  const upsertKarte: ColletContextValue['upsertKarte'] = (karte) => {
    setState((prev) => {
      const cust = prev.customers.find((c) => c.id === karte.customerId);
      return {
        ...prev,
        kartes: { ...prev.kartes, [karte.customerId]: karte },
        notifications: [
          {
            id: `noti-${Date.now()}`,
            timestamp: nowStr(),
            channel: 'LINE（デモ）',
            recipient: `${cust?.name || 'お客様'} 様`,
            message: `デジタル診断カルテが更新・発行されました！マイページからいつでも診断結果とAIスタイリストをご利用いただけます。`,
          },
          ...prev.notifications,
        ],
      };
    });
  };

  const addAiConsultation: ColletContextValue['addAiConsultation'] = (entry) => {
    const newItem: AiConsultation = {
      ...entry,
      id: `ai-${Date.now()}`,
      createdAt: nowStr(),
    };
    setState((prev) => ({
      ...prev,
      consultations: [newItem, ...prev.consultations],
    }));
    return newItem;
  };

  const addExpertNote: ColletContextValue['addExpertNote'] = (consultationId, note) => {
    setState((prev) => {
      const target = prev.consultations.find((c) => c.id === consultationId);
      return {
        ...prev,
        consultations: prev.consultations.map((c) =>
          c.id === consultationId
            ? { ...c, expertNote: note, expertReviewedAt: nowStr() }
            : c
        ),
        notifications: target
          ? [
              {
                id: `noti-${Date.now()}`,
                timestamp: nowStr(),
                channel: 'LINE（デモ）',
                recipient: `${target.customerName} 様`,
                message: `AIスタイリスト相談に大平めぐみ様から補足アドバイスが追加されました。`,
              },
              ...prev.notifications,
            ]
          : prev.notifications,
      };
    });
  };

  const changeMembershipPlan: ColletContextValue['changeMembershipPlan'] = (customerId, newPlan) => {
    const planInfo = MEMBERSHIP_PLANS.find((p) => p.id === newPlan)!;
    setState((prev) => {
      const cust = prev.customers.find((c) => c.id === customerId);
      if (!cust) return prev;
      return {
        ...prev,
        customers: prev.customers.map((c) =>
          c.id === customerId
            ? {
                ...c,
                plan: newPlan,
                planStartedAt: todayStr(),
                funnelStage: newPlan !== 'free' ? '有料会員' : c.funnelStage,
                purchaseHistory:
                  planInfo.price > 0
                    ? [
                        {
                          id: `ph-${Date.now()}`,
                          date: todayStr(),
                          item: `${planInfo.name}（月額・デモ）`,
                          amount: planInfo.price,
                          category: '月額会員',
                        },
                        ...c.purchaseHistory,
                      ]
                    : c.purchaseHistory,
              }
            : c
        ),
        notifications: [
          {
            id: `noti-${Date.now()}`,
            timestamp: nowStr(),
            channel: 'メール（デモ）',
            recipient: `${cust.name} 様`,
            message: `会員プランを「${planInfo.name}（${planInfo.priceLabel}）」へ変更しました（デモ処理・実課金なし）。`,
          },
          ...prev.notifications,
        ],
      };
    });
  };

  const addCorporatePartner: ColletContextValue['addCorporatePartner'] = (input) => {
    const codePrefix =
      input.category === '結婚式場'
        ? 'WED'
        : input.category === '結婚相談所'
        ? 'MAR'
        : input.category === '写真館'
        ? 'PHO'
        : 'CORP';
    const referralCode = `${codePrefix}-${Math.floor(100 + Math.random() * 900)}`;
    const newPartner: CorporatePartner = {
      id: `partner-${Date.now()}`,
      ...input,
      contractStatus: 'トライアル中',
      referralCode,
      referredCount: 0,
      revenueGenerated: input.monthlyFee,
    };

    setState((prev) => ({
      ...prev,
      partners: [newPartner, ...prev.partners],
      notifications: [
        {
          id: `noti-${Date.now()}`,
          timestamp: nowStr(),
          channel: 'システム',
          recipient: '管理者（大平様）',
          message: `法人パートナーを登録しました：${newPartner.name}（紹介コード：${referralCode}）`,
        },
        ...prev.notifications,
      ],
    }));

    return newPartner;
  };

  const deleteCustomer = (customerId: string) => {
    setState((prev) => {
      const nextCustomers = prev.customers.filter((c) => c.id !== customerId);
      const nextKartes = { ...prev.kartes };
      delete nextKartes[customerId];
      const nextActiveId =
        prev.activeCustomerId === customerId
          ? nextCustomers[0]?.id || ''
          : prev.activeCustomerId;
      return {
        ...prev,
        customers: nextCustomers,
        kartes: nextKartes,
        activeCustomerId: nextActiveId,
      };
    });
  };

  const deleteReservation = (reservationId: string) => {
    setState((prev) => ({
      ...prev,
      reservations: prev.reservations.filter((r) => r.id !== reservationId),
    }));
  };

  const deleteKarte = (customerId: string) => {
    setState((prev) => {
      const nextKartes = { ...prev.kartes };
      delete nextKartes[customerId];
      return { ...prev, kartes: nextKartes };
    });
  };

  const deleteConsultation = (consultationId: string) => {
    setState((prev) => ({
      ...prev,
      consultations: prev.consultations.filter((c) => c.id !== consultationId),
    }));
  };

  const deleteCorporatePartner = (partnerId: string) => {
    setState((prev) => ({
      ...prev,
      partners: prev.partners.filter((p) => p.id !== partnerId),
    }));
  };

  const clearNotifications = () => {
    setState((prev) => ({ ...prev, notifications: [] }));
  };

  const resetDemoData = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setState(defaultState);
  };

  return (
    <ColletStoreContext.Provider
      value={{
        ...state,
        activeCustomer,
        activeKarte,
        setActiveCustomerId,
        registerCustomer,
        updateCustomerFunnelStage,
        createReservation,
        updateReservation,
        completeDemoPayment,
        upsertKarte,
        addAiConsultation,
        addExpertNote,
        changeMembershipPlan,
        addCorporatePartner,
        deleteCustomer,
        deleteReservation,
        deleteKarte,
        deleteConsultation,
        deleteCorporatePartner,
        clearNotifications,
        resetDemoData,
      }}
    >
      {children}
    </ColletStoreContext.Provider>
  );
}

export function useColletStore() {
  const ctx = useContext(ColletStoreContext);
  if (!ctx) {
    throw new Error('useColletStore must be used inside ColletStoreProvider');
  }
  return ctx;
}
