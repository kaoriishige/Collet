export type MembershipPlanId = 'free' | 'ai_style' | 'expert_support';

export type ReservationStatus =
  | '仮予約'
  | '場所確認中'
  | '決済待ち'
  | '予約確定'
  | 'キャンセル'
  | '完了';

export type PartnerCategory =
  | '結婚式場'
  | '結婚相談所'
  | '写真館'
  | 'ドレスショップ'
  | 'アパレル事業者'
  | '企業・接客事業者';

export type ContractType = '紹介契約' | 'イベント開催' | '一括購入' | '継続契約';

export interface MenuItem {
  id: string;
  category: '診断メニュー' | 'アフターメニュー' | 'ウェディング' | 'メンズ' | 'グループ・出張';
  name: string;
  price: number | null;
  priceLabel: string;
  duration: string;
  popular?: boolean;
  description: string;
  details: string[];
  image?: string;
  confirmed: boolean;
}

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface DigitalKarte {
  customerId: string;
  diagnosedAt: string;
  personalColor16: string;
  firstSeason: string;
  secondSeason: string;
  faceType: string;
  skeletonType: string;
  bestColors: ColorSwatch[];
  bestMaterials: string[];
  bestSilhouettes: string[];
  favoriteFashion: string;
  dislikedFashion: string;
  favoriteColors: string;
  budgetRange: string;
  lifestyle: string;
  wishlistItems: string;
  fashionAdvice: string;
  expertComment: string;
  photoLabel?: string;
  photoDataUrl?: string;
}

export type LpSlug = 'konkatsu' | 'wedding' | 'furisode' | 'style' | 'business';

export interface Customer {
  id: string;
  name: string;
  kana: string;
  email: string;
  phone: string;
  age?: number;
  plan: MembershipPlanId;
  planStartedAt?: string;
  referralCode?: string;
  partnerId?: string;
  sourceLp?: LpSlug;
  funnelStage?: '無料体験登録' | 'AI体験済' | '有料会員' | '診断予約済';
  createdAt: string;
  purchaseHistory: {
    id: string;
    date: string;
    item: string;
    amount: number;
    category: '診断' | '月額会員' | 'ショッピング同行' | '商品販売' | '法人経由';
  }[];
}

export interface Reservation {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  menuId: string;
  menuName: string;
  price: number;
  date: string;
  time: string;
  guests: number;
  preferredLocation: string;
  confirmedLocation?: string;
  notes?: string;
  referralCode?: string;
  partnerId?: string;
  agreedToPolicy: boolean;
  status: ReservationStatus;
  paymentStatus: '未決済' | '決済完了（デモ）' | '返金済（デモ）';
  createdAt: string;
}

export interface AiStylistReply {
  summary: string;
  colorMatch: string;
  silhouetteAdvice: string;
  materialAdvice: string;
  coordExamples: string[];
  accessoryTips: string;
  buyingCautions: string;
  mode: 'demo' | 'gemini' | 'openai';
}

export interface AiConsultation {
  id: string;
  customerId: string;
  customerName: string;
  createdAt: string;
  question: string;
  budget?: string;
  scene?: string;
  imageDataUrl?: string;
  imageName?: string;
  reply: AiStylistReply;
  expertNote?: string;
  expertReviewedAt?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  category: 'アウター' | 'トップス' | 'ワンピース' | 'コスメ' | 'アクセサリー';
  price: number;
  features: string;
  reason: string;
  targetTypes: string[];
  accentHex: string;
  isDemoSample: true;
}

export interface CorporatePartner {
  id: string;
  name: string;
  category: PartnerCategory;
  contactPerson: string;
  area: string;
  contractType: ContractType;
  contractStatus: '契約中（仮）' | '商談中' | 'トライアル中';
  referralCode: string;
  commissionRate: number; // 仮設定 %
  monthlyFee: number; // 仮設定 円
  serviceMenu: string;
  referredCount: number;
  revenueGenerated: number;
}

export interface Announcement {
  id: string;
  date: string;
  tag: string;
  title: string;
  body: string;
}

export interface NotificationLog {
  id: string;
  timestamp: string;
  channel: 'LINE（デモ）' | 'メール（デモ）' | 'システム';
  recipient: string;
  message: string;
}
