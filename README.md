# Styling Salon Collet｜ビジネスモデル説明書 ＆ 経営最適化システム（DEMO）

那須塩原市のイメージコンサルティングサロン **Styling Salon Collet（代表：大平めぐみ氏）** のための、新ビジネスモデル説明書（HTML / PDF）および経営最適化Webアプリ デモ版 **COLLET STYLE PLATFORM** です。

## 1. 成果物一覧

| 成果物 | パス | 内容 |
|---|---|---|
| ビジネスモデル説明書（HTML） | `COLLET_BUSINESS_MODEL.html` | 8章構成＋リアルタイム売上・利益シミュレーター内蔵・印刷/PDF出力対応 |
| ビジネスモデル説明書（PDF） | `COLLET_BUSINESS_MODEL.pdf` | プレゼン・配布用のA4レイアウトPDF |
| Webアプリ デモ版 | `collet-platform/` | Next.js（App Router / TypeScript / Tailwind CSS）製の顧客画面＋店舗管理画面 |
| Firebase Security Rules | `collet-platform/firestore.rules`, `storage.rules` | 本人・管理者限定アクセス制御および画像アップロード制限 |
| Netlify 設定 | `collet-platform/netlify.toml` | Netlify公開用ビルド＆セキュリティヘッダー設定 |

---

## 2. 環境構築・ローカル起動手順

```bash
cd collet-platform
npm install
cp .env.example .env.local
npm run dev
```

ブラウザで `http://localhost:3000` を開くと顧客向け画面が表示されます。
画面最上部の **DEMO MODE バー** から **「興味別LP(集客)（`/lp`）」⇔「顧客画面（`/`）」⇔「店舗管理画面（`/admin`）」** をワンクリックで切り替えられます。

### 興味別ランディングページ（無料体験 → 有料 自動ファネル）
- `/lp`：興味別LP一覧ハブ
- `/lp/konkatsu`：婚活ファッション・第一印象アップLP
- `/lp/wedding`：ウェディング・ドレス＆タキシード選びLP
- `/lp/furisode`：成人式・振袖選び失敗回避LP（母娘ペア向け）
- `/lp/style`：垢抜け・お洋服迷子卒業LP
- `/lp/business`：ビジネス印象アップ・メンズ対応LP

各LPで **30秒お悩み整理 → 公式LINE（`@664oqite`）連携 → 洋服写真のアップロード＆相談内容入力 → AIスタイリスト1回無料体験 → 有料会員（¥1,980仮）または対面診断予約** まで自動で回り、流入元LPと転換状況が管理画面ダッシュボードに即時集計されます。

---

## 3. デモモードの仕様と安全設計

- デフォルトでは `DEMO MODE` で動作し、**実際のStripe課金・実際のLINE配信・実際のメール送信は一切行われません**。
- デモデータはブラウザの `localStorage` に保存されるため、予約・決済・カルテ登録・月額会員変更・法人紹介コード連携が顧客画面と管理画面でリアルタイムに連動します。
- 上部バーの「リセット」アイコンからいつでも初期状態へ戻せます。

### プレゼン用デモ操作シナリオ（全5ステップ）

1. **シナリオ1（予約→場所確定→決済デモ→予約確定）**
   顧客画面「予約・事前決済」から診断を申し込む → 管理画面「予約管理」でレンタルサロン場所確定＆「決済待ち」へ → 顧客画面または管理画面で「事前決済（デモ）」を実行 → 「予約確定」＆通知ログ反映。
2. **シナリオ2（カルテ登録→マイページ確認→AIスタイリスト相談）**
   管理画面「診断カルテ管理」で顧客の診断結果を登録・編集 → 顧客画面「デジタルカルテ」へ即時反映 → 「AIスタイリスト」で写真アップロードや洋服相談を実行。
3. **シナリオ3（月額会員加入→継続売上MRR反映）**
   顧客画面「月額プラン」で「AIスタイル会員（¥1,980/月 仮）」等に加入 → 管理画面ダッシュボードの月額会員数・月額継続売上に即反映。
4. **シナリオ4（法人紹介コード連携）**
   紹介コード（例：`MARRIAGE-NASU-01` または `NASU-WEDDING-01`）を入力して新規会員登録または予約・決済 → 管理画面「法人提携」ダッシュボードの紹介数・法人経由売上に加算。
5. **シナリオ5（リアルタイム売上・利益シミュレーション）**
   管理画面「経営分析・試算」タブ（または `COLLET_BUSINESS_MODEL.html` 第7章）で診断人数・月額会員数・法人契約数・経費を調整し、売上・変動費・固定費・営業利益の変化をリアルタイム確認。

---

## 4. 本番移行・API接続ガイド

### APIキー管理ルール
- **秘密鍵（`STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `GEMINI_API_KEY`, `OPENAI_API_KEY`, `LINE_CHANNEL_ACCESS_TOKEN`）は絶対に `NEXT_PUBLIC_` を付けず、サーバーサイド環境変数（Netlify Environment Variables）のみに設定します。**

### Firebase 設定
1. Firebaseプロジェクトを作成し、Authentication（メール/パスワード等）、Firestore、Storageを有効化。
2. 管理者アカウント（大平氏）に Custom Claims `{ role: "admin" }` を付与。
3. `firebase deploy --only firestore:rules,storage` で同梱のセキュリティルールを適用。

### Stripe 設定（単発決済 & 月額課金）
1. Stripeダッシュボードで各診断メニューおよび月額プラン（Stripe Billing）の Price ID を作成。
2. Webhook エンドポイントに `https://<your-domain>/api/stripe/webhook` を登録し、`checkout.session.completed` / `customer.subscription.*` を購読。
3. 本プロジェクトの `/api/stripe/webhook` は HMAC-SHA256 による `stripe-signature` 署名検証を必須としています。

### Netlify 公開手順
1. 本リポジトリを GitHub へプッシュ。
2. Netlify で「Import from Git」を選択し、Base directory を `collet-platform` に設定。
3. `netlify.toml` に基づき自動ビルド・公開されます（環境変数に `NEXT_PUBLIC_DEMO_MODE=true` を設定すればそのままデモ版として公開可能）。

---

## 5. 個人情報・写真・診断情報の取り扱い方針（本番運用時）

- **利用目的**：予約管理、診断結果のデジタルカルテ提供、AIスタイリストによるコーディネート提案、アフターサポートおよびお客様への連絡のみに利用します。
- **アクセス制限**：Firebase Security Rules により、診断カルテ・顔写真・洋服写真は「お客様ご本人」および「許可されたサロン管理者」のみが閲覧可能とします。
- **保存・削除方針**：お客様からの削除要請・退会手続きがあった場合、Firestoreの顧客レコードおよびFirebase Storageの関連写真を速やかに完全削除する運用とします。AI相談時に送信される画像データはモデル学習に使用しないAPI設定（有料ティア / 学習オプトアウト）で運用します。
