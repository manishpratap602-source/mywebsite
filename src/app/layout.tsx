import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { CallToActionPopup } from '@/components/layout/call-to-action-popup';
import { RunningDisclaimer } from '@/components/layout/running-disclaimer';

export const metadata: Metadata = {
  title: 'Stock Bazaar Insights | Expert Stock & Forex Advisory',
  description: 'Stock Bazaar provides expert advisory services for the stock market and forex markets. Leverage our insights for your financial growth.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('min-h-screen bg-background font-body antialiased')}>
        <Header />
        <main className="flex-1">{children}</main>
        <CallToActionPopup />
        <RunningDisclaimer />
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
