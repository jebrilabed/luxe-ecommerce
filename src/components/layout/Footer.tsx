import Link from 'next/link';
import { Instagram, Twitter, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-obsidian-950 dark:bg-black text-obsidian-200 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <span className="font-display text-3xl font-bold text-white tracking-tight">LUXE</span>
            <p className="mt-4 text-obsidian-400 text-sm leading-relaxed max-w-xs">
              Curated products for the discerning buyer. We source only what earns its place — quality over quantity, always.
            </p>
            <div className="flex items-center gap-4 mt-6">
              {[Instagram, Twitter, Github].map((Icon, i) => (
                <a key={i} href="#" className="text-obsidian-500 hover:text-white transition-colors duration-200">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-body font-semibold text-white text-sm tracking-wide uppercase mb-4">Shop</h4>
            <ul className="space-y-3">
              {['All Products', 'Electronics', 'Clothing', 'Accessories', 'Home & Living'].map((item) => (
                <li key={item}>
                  <Link href="/products" className="text-obsidian-400 hover:text-white text-sm transition-colors duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-body font-semibold text-white text-sm tracking-wide uppercase mb-4">Info</h4>
            <ul className="space-y-3">
              {['About Us', 'Sustainability', 'Shipping Policy', 'Returns', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-obsidian-400 hover:text-white text-sm transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-obsidian-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-obsidian-500 text-xs">© {new Date().getFullYear()} LUXE. All rights reserved.</p>
          <p className="text-obsidian-600 text-xs">Built with Next.js + Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
