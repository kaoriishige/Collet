import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

/**
 * Stripe Webhook 受信API（署名検証必須設計）
 * - 本番では必ず `stripe-signature` ヘッダーと STRIPE_WEBHOOK_SECRET を用いて署名検証を行います。
 */
function verifyStripeSignature(payload: string, sigHeader: string, secret: string): boolean {
  const parts = sigHeader.split(',').reduce<Record<string, string>>((acc, part) => {
    const [k, v] = part.split('=');
    if (k && v) acc[k] = v;
    return acc;
  }, {});

  const timestamp = parts['t'];
  const signature = parts['v1'];
  if (!timestamp || !signature) return false;

  const signedPayload = `${timestamp}.${payload}`;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(signedPayload, 'utf8')
    .digest('hex');

  try {
    return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const sigHeader = req.headers.get('stripe-signature');
  const rawBody = await req.text();

  if (!webhookSecret) {
    return NextResponse.json(
      {
        received: false,
        demo: true,
        message: 'STRIPE_WEBHOOK_SECRET が未設定のためデモモード待機中です。',
      },
      { status: 200 }
    );
  }

  if (!sigHeader || !verifyStripeSignature(rawBody, sigHeader, webhookSecret)) {
    return NextResponse.json({ error: 'Invalid Stripe webhook signature' }, { status: 400 });
  }

  const event = JSON.parse(rawBody);
  // 本番ではここで checkout.session.completed / customer.subscription.updated / deleted をFirestoreへ反映
  return NextResponse.json({ received: true, type: event.type });
}
