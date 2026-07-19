import type { Metadata } from 'next';
import { Inter, Libre_Baskerville, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { getSiteUrl, siteConfig } from '@/lib/site';

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
});

const libreBaskerville = Libre_Baskerville({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['400'],
});

const cormorant = Cormorant_Garamond({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.defaultOgImage,
        width: 512,
        height: 512,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.defaultOgImage],
  },
};

import { AuthProvider } from '@/components/AuthProvider';
import { MotionProvider } from '@/components/MotionProvider';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${libreBaskerville.variable} ${cormorant.variable} antialiased bg-ivory text-charcoal min-h-screen flex flex-col font-sans`}
      >
        <AuthProvider>
          <MotionProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="flex-grow">
            {children}
          </main>
          <Footer />
          </MotionProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
