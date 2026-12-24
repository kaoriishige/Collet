import { NextRequest, NextResponse } from 'next/server';

/**
 * Stripe Checkout Session 作成API（本番移行設計＋デモモード対応）
 * - 本番では STRIPE_SECRET_KEY をサーバーサイド環境変数に設定し、Stripe SDK でセッションを作成します。
 * - デモモードでは実課金を行わず、テスト決済フロー用のレスポンスを返します。
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { mode = 'payment', itemName, amount, reservationId, planId } = body;

    const stripeKey = process.env.STRIPE_SECRET_KEY;
    const isDemo = !stripeKey || process.env.NEXT_PUBLIC_DEMO_MODE !== 'false';

    if (isDemo) {
      return NextResponse.json({
        demo: true,
        sessionId: `cs_demo_${Date.now()}`,
        mode,
        itemName,
        amount,
        reservationId,
        planId,
        message: 'DEMO MODE: 実際のStripe課金は実行されていません。テスト決済として処理可能です。',
      });
    }

    // 本番環境用 Stripe Checkout Session 作成処理のテンプレート
    return NextResponse.json(
      {
        error: '本番Stripe連携を有効にするには、Stripe SDKと価格ID（Price ID）の設定を完了してください。',
      },
      { status: 501 }
    );
  } catch {
    return NextResponse.json({ error: '決済セッションの作成に失敗しました。' }, { status: 400 });
  }
}
