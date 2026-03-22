'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { ShoppingBag, Heart, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { formatPrice, badgeColors, cn } from '@/lib/utils';
import type { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
  index?: number; // for staggered animations
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();
  const [wished, setWished] = useState(false);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault(); // don't navigate to product page
    setAdding(true);
    addItem(product);
    await new Promise((r) => setTimeout(r, 800));
    setAdding(false);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link href={`/product/${product.id}`} className="group block">
        <div className="relative overflow-hidden bg-obsidian-50 dark:bg-obsidian-800 aspect-square">
          {/* Product image */}
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {/* Badge */}
          {product.badge && (
            <span className={cn('absolute top-3 left-3 text-xs font-semibold px-2 py-1 tracking-wide uppercase', badgeColors[product.badge])}>
              {product.badge === 'sale' && discount ? `-${discount}%` : product.badge}
            </span>
          )}

          {/* Wishlist */}
          <button
            onClick={(e) => { e.preventDefault(); setWished(!wished); }}
            className={cn(
              'absolute top-3 right-3 p-2 rounded-full bg-white/80 dark:bg-obsidian-900/80 backdrop-blur-sm transition-all duration-200',
              wished ? 'text-red-500' : 'text-obsidian-400 opacity-0 group-hover:opacity-100'
            )}
            aria-label="Wishlist"
          >
            <Heart size={16} fill={wished ? 'currentColor' : 'none'} />
          </button>

          {/* Quick add overlay */}
          <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleAddToCart}
              disabled={adding || product.stock === 0}
              className={cn(
                'w-full py-3 flex items-center justify-center gap-2 font-body font-semibold text-sm tracking-wide transition-colors duration-200',
                adding
                  ? 'bg-emerald-500 text-white'
                  : 'bg-obsidian-950 dark:bg-white text-white dark:text-obsidian-950 hover:bg-brand-600'
              )}
            >
              <ShoppingBag size={15} />
              {adding ? 'Added!' : product.stock === 0 ? 'Out of Stock' : 'Quick Add'}
            </button>
          </div>
        </div>

        {/* Product info */}
        <div className="mt-3 space-y-1">
          <p className="text-xs text-obsidian-400 dark:text-obsidian-500 uppercase tracking-wider font-body">
            {product.category}
          </p>
          <h3 className="font-body font-semibold text-obsidian-900 dark:text-obsidian-50 text-sm leading-snug line-clamp-1 group-hover:text-brand-600 transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-1">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-xs text-obsidian-500 dark:text-obsidian-400">
              {product.rating} ({product.reviewCount})
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-body font-bold text-obsidian-950 dark:text-white">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-obsidian-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
