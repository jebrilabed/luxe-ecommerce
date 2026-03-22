import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles } from 'lucide-react';
import { categories, getFeaturedProducts, products } from '@/data/products';
import ProductCard from '@/components/product/ProductCard';

export const metadata = {
  title: 'LUXE — Modern Commerce',
  description: 'Curated products for the discerning buyer.',
};

export default function HomePage() {
  const featured = getFeaturedProducts();
  const newArrivals = products.filter((p) => p.badge === 'new');

  return (
    <div className="pt-16 md:pt-20">
      {/* ── Hero Section ────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-obsidian-950">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80"
            alt="Hero background"
            fill
            className="object-cover opacity-40 dark:opacity-25"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian-950 via-obsidian-950/70 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 text-brand-400 font-body text-sm font-semibold tracking-widest uppercase mb-6">
              <Sparkles size={14} />
              <span>New Season Collection</span>
            </div>

            {/* Heading */}
            <h1 className="font-display text-6xl md:text-8xl font-bold text-white leading-[0.95] tracking-tight">
              Crafted
              <br />
              <span className="text-brand-400">for the</span>
              <br />
              discerning.
            </h1>

            <p className="mt-8 text-obsidian-300 text-lg leading-relaxed max-w-lg font-body">
              We don&apos;t carry everything — just the things worth carrying. Each product earns its place through quality, craft, and purpose.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-obsidian-950 font-body font-semibold text-sm tracking-wide transition-all duration-200 hover:bg-brand-500 hover:text-white group"
              >
                Shop Collection
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/products?category=electronics"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/30 text-white font-body font-semibold text-sm tracking-wide transition-all duration-200 hover:border-white hover:bg-white/10"
              >
                New Arrivals
              </Link>
            </div>
          </div>
        </div>

        {/* Floating stat pills */}
        <div className="absolute bottom-12 right-8 hidden lg:flex flex-col gap-3">
          {[
            { value: '500+', label: 'Curated Products' },
            { value: '4.8★', label: 'Average Rating' },
            { value: '24hr', label: 'Fast Shipping' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/10 backdrop-blur-sm border border-white/20 px-5 py-3 text-right">
              <div className="text-white font-display text-xl font-bold">{stat.value}</div>
              <div className="text-obsidian-400 font-body text-xs">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Category Strip ──────────────────────────────────────── */}
      <section className="py-16 bg-obsidian-50 dark:bg-obsidian-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="section-title text-2xl md:text-3xl">Browse Categories</h2>
            <Link href="/products" className="btn-ghost text-sm">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {categories.filter((c) => c.id !== 'all').map((cat) => (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                className="group relative bg-white dark:bg-obsidian-800 p-6 text-center transition-all duration-300 hover:bg-obsidian-950 dark:hover:bg-white hover:shadow-lifted border border-transparent hover:border-obsidian-950 dark:hover:border-white"
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-200">
                  {cat.icon}
                </div>
                <p className="font-body font-semibold text-sm text-obsidian-800 dark:text-obsidian-100 group-hover:text-white dark:group-hover:text-obsidian-950 transition-colors">
                  {cat.label}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ───────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-brand-500 font-body text-sm font-semibold tracking-widest uppercase mb-2">
                Handpicked for You
              </p>
              <h2 className="section-title">Featured Products</h2>
            </div>
            <Link href="/products" className="hidden md:flex btn-ghost">
              All products <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Editorial Banner ────────────────────────────────────── */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-brand-500 p-12 md:p-20">
            <div className="relative z-10 max-w-xl">
              <p className="font-body text-white/70 text-sm font-semibold tracking-widest uppercase mb-4">
                Our Promise
              </p>
              <h2 className="font-display text-4xl md:text-6xl font-bold text-white leading-tight">
                Less, but better.
              </h2>
              <p className="mt-4 text-white/80 font-body leading-relaxed">
                We curate with intention. Every product in our catalog has been tested, lived with, and deemed worthy. No filler, no compromises.
              </p>
              <Link
                href="/products"
                className="mt-8 inline-flex items-center gap-2 bg-white text-brand-600 px-7 py-3 font-body font-semibold text-sm tracking-wide hover:bg-obsidian-950 hover:text-white transition-colors"
              >
                Explore the Collection <ArrowRight size={15} />
              </Link>
            </div>
            {/* Decorative */}
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/10 rounded-full" />
            <div className="absolute -right-8 bottom-0 w-48 h-48 bg-white/5 rounded-full" />
          </div>
        </div>
      </section>

      {/* ── New Arrivals ────────────────────────────────────────── */}
      {newArrivals.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-brand-500 font-body text-sm font-semibold tracking-widest uppercase mb-2">
                  Just In
                </p>
                <h2 className="section-title">New Arrivals</h2>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {newArrivals.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Trust Badges ────────────────────────────────────────── */}
      <section className="py-12 border-t border-obsidian-100 dark:border-obsidian-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: '🚚', title: 'Free Shipping', desc: 'On orders over $100' },
              { icon: '↩', title: 'Easy Returns', desc: '30-day return policy' },
              { icon: '🔒', title: 'Secure Payment', desc: 'SSL encrypted checkout' },
              { icon: '✦', title: 'Expert Curation', desc: 'Every product is vetted' },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h4 className="font-body font-semibold text-obsidian-900 dark:text-white text-sm">{item.title}</h4>
                <p className="text-obsidian-400 text-xs mt-1 font-body">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
