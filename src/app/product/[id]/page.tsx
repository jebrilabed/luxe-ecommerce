'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ShoppingBag, Star, ChevronLeft, Minus, Plus, Check, Truck, RotateCcw, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getProductById, getRelatedProducts } from '@/data/products';
import { useCart } from '@/context/CartContext';
import ProductCard from '@/components/product/ProductCard';
import { formatPrice, badgeColors, cn } from '@/lib/utils';

interface PageProps {
  params: { id: string };
}

export default function ProductDetailPage({ params }: PageProps) {
  const { id } = params;
  const product = getProductById(Number(id));

  if (!product) notFound();

  const { addItem, items } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const related = getRelatedProducts(product);
  const inCart = items.find((i) => i.product.id === product.id);

  const handleAddToCart = async () => {
    setAdding(true);
    for (let i = 0; i < quantity; i++) addItem(product);
    await new Promise((r) => setTimeout(r, 600));
    setAdding(false);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-obsidian-400 dark:text-obsidian-500 hover:text-brand-600 font-body text-sm mb-10 transition-colors"
        >
          <ChevronLeft size={14} /> Back to Products
        </Link>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          {/* ── Image Gallery ──────────────────────────────── */}
          <div>
            {/* Main image */}
            <motion.div
              key={selectedImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative aspect-square bg-obsidian-50 dark:bg-obsidian-800 overflow-hidden mb-4"
            >
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {product.badge && (
                <span className={cn('absolute top-4 left-4 text-xs font-semibold px-3 py-1.5 tracking-wide uppercase', badgeColors[product.badge])}>
                  {product.badge === 'sale' && discount ? `${discount}% OFF` : product.badge}
                </span>
              )}
            </motion.div>

            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={cn(
                      'relative w-20 h-20 flex-shrink-0 overflow-hidden transition-all duration-200',
                      i === selectedImage ? 'ring-2 ring-obsidian-950 dark:ring-white' : 'opacity-60 hover:opacity-100'
                    )}
                  >
                    <Image src={img} alt={`View ${i + 1}`} fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Product Info ───────────────────────────────── */}
          <div className="flex flex-col justify-start pt-2">
            {/* Category + name */}
            <p className="text-brand-500 font-body text-xs font-semibold tracking-widest uppercase mb-2">
              {product.category}
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-obsidian-950 dark:text-white leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mt-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    className={cn(i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-obsidian-200 fill-obsidian-200')}
                  />
                ))}
              </div>
              <span className="font-body text-sm text-obsidian-500 dark:text-obsidian-400">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mt-6">
              <span className="font-display text-4xl font-bold text-obsidian-950 dark:text-white">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="font-body text-xl text-obsidian-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="bg-brand-100 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400 text-sm font-semibold px-2 py-0.5">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="mt-6 text-obsidian-500 dark:text-obsidian-400 font-body leading-relaxed">
              {product.longDescription}
            </p>

            {/* Features */}
            <div className="mt-6 grid grid-cols-1 gap-2">
              {product.features.map((f) => (
                <div key={f} className="flex items-center gap-3 text-obsidian-700 dark:text-obsidian-300 font-body text-sm">
                  <Check size={14} className="text-brand-500 flex-shrink-0" />
                  {f}
                </div>
              ))}
            </div>

            {/* Quantity + Add to Cart */}
            <div className="mt-8 flex gap-4 items-center">
              {/* Quantity selector */}
              <div className="flex items-center border border-obsidian-200 dark:border-obsidian-700">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 hover:bg-obsidian-50 dark:hover:bg-obsidian-800 transition-colors text-obsidian-600 dark:text-obsidian-400"
                >
                  <Minus size={14} />
                </button>
                <span className="px-5 py-3 font-body font-semibold text-sm min-w-[50px] text-center text-obsidian-900 dark:text-white">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                  className="px-4 py-3 hover:bg-obsidian-50 dark:hover:bg-obsidian-800 transition-colors text-obsidian-600 dark:text-obsidian-400 disabled:opacity-30"
                >
                  <Plus size={14} />
                </button>
              </div>

              {/* Add to cart */}
              <button
                onClick={handleAddToCart}
                disabled={adding || product.stock === 0}
                className={cn(
                  'flex-1 py-4 flex items-center justify-center gap-2 font-body font-semibold text-sm tracking-wide transition-all duration-300',
                  added
                    ? 'bg-emerald-500 text-white'
                    : 'bg-obsidian-950 dark:bg-white text-white dark:text-obsidian-950 hover:bg-brand-600 dark:hover:bg-brand-100'
                )}
              >
                <AnimatePresence mode="wait">
                  {added ? (
                    <motion.span key="done" initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2">
                      <Check size={16} /> Added to Cart
                    </motion.span>
                  ) : (
                    <motion.span key="add" className="flex items-center gap-2">
                      <ShoppingBag size={16} />
                      {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>

            {inCart && (
              <p className="mt-2 text-xs text-obsidian-400 font-body">
                {inCart.quantity} already in your cart —{' '}
                <Link href="/cart" className="text-brand-500 hover:underline">View cart</Link>
              </p>
            )}

            {/* Stock warning */}
            {product.stock > 0 && product.stock <= 10 && (
              <p className="mt-3 text-xs text-amber-600 dark:text-amber-400 font-body font-semibold">
                Only {product.stock} left in stock
              </p>
            )}

            {/* Service icons */}
            <div className="mt-8 pt-8 border-t border-obsidian-100 dark:border-obsidian-800 grid grid-cols-3 gap-4">
              {[
                { icon: Truck, label: 'Free Shipping', sub: 'Over $100' },
                { icon: RotateCcw, label: 'Easy Returns', sub: '30 days' },
                { icon: Shield, label: 'Secure', sub: 'SSL checkout' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="text-center">
                  <Icon size={20} className="mx-auto text-obsidian-400 mb-1" />
                  <p className="font-body text-xs font-semibold text-obsidian-700 dark:text-obsidian-300">{label}</p>
                  <p className="font-body text-xs text-obsidian-400">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Related Products ──────────────────────────── */}
        {related.length > 0 && (
          <div className="mt-24">
            <h2 className="section-title mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
