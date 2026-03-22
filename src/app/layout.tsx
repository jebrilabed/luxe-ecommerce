import type { Metadata } from 'next';
import { Playfair_Display, DM_Sans } from 'next/font/google';
import { CartProvider } from '@/context/CartContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import './globals.css';

// Distinctive font pairing: editorial serif display + clean sans body
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: 'LUXE — Modern Commerce', template: '%s | LUXE' },
  description: 'Curated products for the discerning buyer. Quality over quantity.',
  keywords: ['ecommerce', 'luxury', 'curated', 'shopping'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${dmSans.variable} font-body bg-white dark:bg-obsidian-950 text-obsidian-900 dark:text-obsidian-50 antialiased`}>
        <CartProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
