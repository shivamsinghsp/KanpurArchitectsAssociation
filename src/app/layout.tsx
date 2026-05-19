import type { Metadata } from 'next';
import { Poppins, Bruno_Ace_SC, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
});

const brunoAce = Bruno_Ace_SC({
  variable: '--font-bruno',
  subsets: ['latin'],
  weight: ['400'],
});

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: 'Kanpur Architects',
  description: "Kanpur's premier platform for discovering exceptional architects, designers, and urban planners.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} ${brunoAce.variable} ${cormorant.variable} antialiased bg-ivory text-charcoal min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
