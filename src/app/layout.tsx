import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import './globals.css';
import { AnalyticsProvider } from '@/components/AnalyticsProvider';

export const metadata: Metadata = {
  title: 'Atomly — 原則的原子',
  description: '從每日新聞萃取永恆的思考工具。Mental models toolkit for Chinese-speaking knowledge workers.',
  keywords: ['mental models', 'mental models 工具', '萬維鋼', '精英日課', 'Stratechery', 'Charlie Munger', 'Naval', '第一性原理', '深度學習', '知識工具'],
  authors: [{ name: 'Atomly' }],
  metadataBase: new URL('https://atomly.app'),
  openGraph: {
    title: 'Atomly — 原則的原子',
    description: '從每日新聞萃取永恆的思考工具',
    url: 'https://atomly.app',
    siteName: 'Atomly',
    locale: 'zh_TW',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atomly — 原則的原子',
    description: '從每日新聞萃取永恆的思考工具',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FFFFFF',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant">
      <body className="font-sans bg-white text-black antialiased">
        {children}
        <Suspense>
          <AnalyticsProvider />
        </Suspense>
      </body>
    </html>
  );
}
