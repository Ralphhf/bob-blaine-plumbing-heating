import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'Bob Blaine Plumbing & Heating | Professional Plumbing Services',
  description:
    'Reliable, licensed experts for all your plumbing needs. Family-owned with 12 years of experience serving North Brunswick Township, NJ.',
  keywords: [
    'plumbing',
    'heating',
    'plumber',
    'North Brunswick',
    'New Jersey',
    'pipe repair',
    'drain cleaning',
    'water heater',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
