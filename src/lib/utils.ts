import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Merge Tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format price as USD currency string */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);
}

/** Generate star rating display */
export function getRatingStars(rating: number): string {
  return '★'.repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? '½' : '') + '☆'.repeat(5 - Math.ceil(rating));
}

/** Simulate async delay (for loading states) */
export const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Badge color map */
export const badgeColors: Record<string, string> = {
  new: 'bg-emerald-500 text-white',
  sale: 'bg-brand-500 text-white',
  bestseller: 'bg-amber-500 text-white',
  limited: 'bg-purple-600 text-white',
};
