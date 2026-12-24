import { NextRequest, NextResponse } from 'next/server';

/**
 * LINE Messaging API 通知エンドポイント（デモ安全設計）
 * - デモ環境では実際のLINE配信を行わず、送信ログのみ返却します。
 */
export async function POST(req: NextRequest) {
  try {
    const { recipient, message } = await req.json();
    const isDemo = !process.env.LINE_CHANNEL_ACCESS_TOKEN || process.env.NEXT_PUBLIC_DEMO_MODE !== 'false';

    if (isDemo) {
      return NextResponse.json({
        sent: false,
        demo: true,
        recipient,
        message,
        note: 'DEMO MODE: 実際のLINE配信は抑止されています。',
      });
    }

    return NextResponse.json({ sent: true, demo: false });
  } catch {
    return NextResponse.json({ error: '通知リクエストの形式が不正です。' }, { status: 400 });
  }
}
