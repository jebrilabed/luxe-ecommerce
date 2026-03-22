'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';

const SHIPPING_THRESHOLD = 100;
const TAX_RATE = 0.08;

// Dummy promo codes
const PROMO_CODES: Record<string, number> = {
  LUXE10: 10,
  SAVE20: 20,
  WELCOME: 15,
};

export default function CartPage() {
  const { items, removeItem, updateQuantity, cartTotal } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const [discount, setDiscount] = useState(0);

  const applyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setDiscount(PROMO_CODES[code]);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code');
      setDiscount(0);
    }
  };

  const shipping = cartTotal >= SHIPPING_THRESHOLD ? 0 : 12;
  const discountAmount = (cartTotal * discount) / 100;
  const tax = (cartTotal - discountAmount) * TAX_RATE;
  const total = cartTotal - discountAmount + tax + shipping;

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24 min-h-screen">
        <div className="max-w-lg mx-auto px-4 text-center">
          <div className="w-24 h-24 bg-obsidian-50 dark:bg-obsidian-900 rounded-full flex items-center justify-center mx-auto mb-8">
            <ShoppingBag size={36} className="text-obsidian-300" />
          </div>
          <h1 className="font-display text-4xl font-bold text-obsidian-950 dark:text-white mb-4">
            Your cart is empty
          </h1>
          <p className="section-subtitle mb-8">
            Looks like you haven&apos;t added anything yet. Explore our collection to find something you love.
          </p>
          <Link href="/products" className="btn-primary">
            Start Shopping <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-obsidian-950 dark:text-white mb-10">
          Your Cart
          <span className="ml-3 font-body text-2xl font-normal text-obsidian-400">({items.length})</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* ── Cart Items ───────────────────────────────── */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <motion.div
                  key={item.product.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-6 p-5 bg-white dark:bg-obsidian-900 border border-obsidian-100 dark:border-obsidian-800 shadow-soft"
                >
                  {/* Image */}
                  <Link href={`/product/${item.product.id}`} className="flex-shrink-0">
                    <div className="relative w-24 h-24 sm:w-32 sm:h-32 bg-obsidian-50 dark:bg-obsidian-800">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="128px"
                      />
                    </div>
                  </Link>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-obsidian-400 font-body uppercase tracking-wider mb-1">
                          {item.product.category}
                        </p>
                        <Link
                          href={`/product/${item.product.id}`}
                          className="font-body font-semibold text-obsidian-900 dark:text-white hover:text-brand-600 transition-colors line-clamp-2"
                        >
                          {item.product.name}
                        </Link>
                      </div>
                      <span className="font-body font-bold text-obsidian-950 dark:text-white text-lg whitespace-nowrap">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-obsidian-400 font-body">
                      {formatPrice(item.product.price)} each
                    </p>

                    {/* Quantity controls */}
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center border border-obsidian-200 dark:border-obsidian-700">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-3 py-2 hover:bg-obsidian-50 dark:hover:bg-obsidian-800 transition-colors text-obsidian-600 dark:text-obsidian-400"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="px-4 py-2 font-body text-sm font-semibold text-obsidian-900 dark:text-white min-w-[40px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                          className="px-3 py-2 hover:bg-obsidian-50 dark:hover:bg-obsidian-800 transition-colors text-obsidian-600 dark:text-obsidian-400 disabled:opacity-30"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="flex items-center gap-1.5 text-obsidian-400 hover:text-red-500 transition-colors font-body text-sm"
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <Link href="/products" className="inline-flex items-center gap-2 btn-ghost pl-0 mt-2">
              <ArrowRight size={14} className="rotate-180" /> Continue Shopping
            </Link>
          </div>

          {/* ── Order Summary ─────────────────────────── */}
          <div className="lg:col-span-1">
            <div className="bg-obsidian-50 dark:bg-obsidian-900 p-8 sticky top-28">
              <h2 className="font-display text-2xl font-bold text-obsidian-950 dark:text-white mb-6">
                Order Summary
              </h2>

              {/* Promo code */}
              <div className="mb-6">
                <label className="block text-xs font-semibold uppercase tracking-wide text-obsidian-500 mb-2">
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-obsidian-400" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => { setPromoCode(e.target.value); setPromoError(''); }}
                      onKeyDown={(e) => e.key === 'Enter' && applyPromo()}
                      placeholder="Enter code"
                      className="input-field pl-9 py-2 text-sm"
                    />
                  </div>
                  <button onClick={applyPromo} className="btn-secondary py-2 px-4 text-sm">
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-red-500 text-xs mt-1 font-body">{promoError}</p>}
                {discount > 0 && <p className="text-emerald-500 text-xs mt-1 font-body font-semibold">✓ {discount}% discount applied!</p>}
              </div>

              {/* Totals */}
              <div className="space-y-3 font-body text-sm">
                <div className="flex justify-between text-obsidian-600 dark:text-obsidian-400">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                    <span>Discount ({discount}%)</span>
                    <span>−{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-obsidian-600 dark:text-obsidian-400">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="text-emerald-600">Free</span> : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-obsidian-600 dark:text-obsidian-400">
                  <span>Tax (8%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="pt-3 border-t border-obsidian-200 dark:border-obsidian-700 flex justify-between font-bold text-base text-obsidian-950 dark:text-white">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              {cartTotal < SHIPPING_THRESHOLD && (
                <p className="mt-4 text-xs text-obsidian-500 font-body bg-obsidian-100 dark:bg-obsidian-800 px-3 py-2">
                  Add <strong>{formatPrice(SHIPPING_THRESHOLD - cartTotal)}</strong> more for free shipping
                </p>
              )}

              <Link href="/checkout" className="btn-primary w-full mt-6 text-center">
                Proceed to Checkout <ArrowRight size={16} />
              </Link>

              <p className="mt-4 text-center text-xs text-obsidian-400 font-body">
                🔒 Secure SSL checkout
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
