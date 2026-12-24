import type { Metadata } from 'next';
import { Cormorant_Garamond, Noto_Sans_JP, Noto_Serif_JP } from 'next/font/google';
import './globals.css';
import { ColletStoreProvider } from '@/context/ColletStoreContext';

const notoSans = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-sans',
});

const notoSerif = Noto_Serif_JP({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'COLLET STYLE PLATFORM（DEMO）｜Styling Salon Collet 経営最適化システム',
  description:
    '那須塩原市のイメージコンサルティングサロン Styling Salon Collet の顧客体験・AIスタイリスト・デジタル診断カルテ・予約管理・法人提携・経営分析デモシステム',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSans.variable} ${notoSerif.variable} ${cormorant.variable}`}>
      <body className="min-h-screen bg-[#FAF8F6] text-[#23201E] antialiased">
        <ColletStoreProvider>{children}</ColletStoreProvider>
      </body>
    </html>
  );
}
