'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Check, CreditCard, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { formatPrice, cn } from '@/lib/utils';
import Image from 'next/image';

// ─── Types ───────────────────────────────────────────────────────────────────

interface FormData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  cardNumber: string;
  cardName: string;
  expiry: string;
  cvv: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

const STEPS = ['Contact', 'Shipping', 'Payment'];

// ─── Validators ──────────────────────────────────────────────────────────────

const validate = (step: number, data: FormData): FormErrors => {
  const errors: FormErrors = {};
  if (step >= 0) {
    if (!data.email) errors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'Invalid email address';
  }
  if (step >= 1) {
    if (!data.firstName.trim()) errors.firstName = 'First name is required';
    if (!data.lastName.trim()) errors.lastName = 'Last name is required';
    if (!data.address.trim()) errors.address = 'Address is required';
    if (!data.city.trim()) errors.city = 'City is required';
    if (!data.state.trim()) errors.state = 'State is required';
    if (!data.zip.trim()) errors.zip = 'ZIP code is required';
    else if (!/^\d{5}(-\d{4})?$/.test(data.zip)) errors.zip = 'Invalid ZIP code';
  }
  if (step >= 2) {
    if (!data.cardNumber.trim()) errors.cardNumber = 'Card number is required';
    else if (data.cardNumber.replace(/\s/g, '').length !== 16) errors.cardNumber = 'Must be 16 digits';
    if (!data.cardName.trim()) errors.cardName = 'Name on card is required';
    if (!data.expiry.trim()) errors.expiry = 'Expiry is required';
    else if (!/^\d{2}\/\d{2}$/.test(data.expiry)) errors.expiry = 'Format: MM/YY';
    if (!data.cvv.trim()) errors.cvv = 'CVV is required';
    else if (!/^\d{3,4}$/.test(data.cvv)) errors.cvv = '3-4 digits';
  }
  return errors;
};

// ─── Input field component ───────────────────────────────────────────────────

function Field({
  label, name, value, onChange, error, type = 'text', placeholder, format,
}: {
  label: string; name: keyof FormData; value: string; onChange: (name: keyof FormData, value: string) => void;
  error?: string; type?: string; placeholder?: string;
  format?: (v: string) => string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wide text-obsidian-500 dark:text-obsidian-400 mb-1.5">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(name, format ? format(e.target.value) : e.target.value)}
        placeholder={placeholder}
        className={cn('input-field', error && 'border-red-400 focus:border-red-500')}
      />
      {error && <p className="text-red-500 text-xs mt-1 font-body">{error}</p>}
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function CheckoutPage() {
  const router = useRouter();
  const { items, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState<FormData>({
    email: '', firstName: '', lastName: '', address: '', city: '',
    state: '', zip: '', country: 'US',
    cardNumber: '', cardName: '', expiry: '', cvv: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const shipping = cartTotal >= 100 ? 0 : 12;
  const tax = cartTotal * 0.08;
  const total = cartTotal + tax + shipping;

  const update = (name: keyof FormData, value: string) => {
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const nextStep = () => {
    const errs = validate(step, form);
    const relevant = step === 0
      ? { email: errs.email }
      : step === 1
      ? { firstName: errs.firstName, lastName: errs.lastName, address: errs.address, city: errs.city, state: errs.state, zip: errs.zip }
      : errs;
    const filtered = Object.fromEntries(Object.entries(relevant).filter(([, v]) => v));
    if (Object.keys(filtered).length > 0) { setErrors(filtered); return; }
    setStep((s) => s + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    const errs = validate(2, form);
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 2000)); // simulate API call
    setSubmitting(false);
    setSuccess(true);
    clearCart();
  };

  // ── Success screen ──────────────────────────────────────────────────────
  if (success) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full mx-auto px-4 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <Check size={36} className="text-emerald-600 dark:text-emerald-400" />
          </motion.div>
          <h1 className="font-display text-4xl font-bold text-obsidian-950 dark:text-white mb-4">
            Order Confirmed!
          </h1>
          <p className="section-subtitle mb-4">
            Thank you for your order. We&apos;ve sent a confirmation to <strong>{form.email}</strong>.
          </p>
          <p className="text-obsidian-400 font-body text-sm mb-8">
            Order #LX-{Math.floor(Math.random() * 90000) + 10000} · Estimated delivery: 3–5 business days
          </p>
          <Link href="/" className="btn-primary">
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24 text-center">
        <p className="section-title mb-4">Your cart is empty</p>
        <Link href="/products" className="btn-primary">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back */}
        <Link href="/cart" className="inline-flex items-center gap-2 text-obsidian-400 hover:text-brand-600 font-body text-sm mb-8 transition-colors">
          <ChevronLeft size={14} /> Back to Cart
        </Link>

        {/* Step indicator */}
        <div className="flex items-center justify-center gap-0 mb-12">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center">
              <button
                onClick={() => i < step && setStep(i)}
                disabled={i > step}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 font-body text-sm font-semibold transition-colors',
                  i === step ? 'text-obsidian-950 dark:text-white' : i < step ? 'text-brand-500 cursor-pointer' : 'text-obsidian-300 dark:text-obsidian-600'
                )}
              >
                <span className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold',
                  i < step ? 'bg-brand-500 text-white' : i === step ? 'bg-obsidian-950 dark:bg-white text-white dark:text-obsidian-950' : 'bg-obsidian-100 dark:bg-obsidian-800 text-obsidian-400'
                )}>
                  {i < step ? <Check size={12} /> : i + 1}
                </span>
                {s}
              </button>
              {i < STEPS.length - 1 && (
                <div className={cn('w-12 h-px', i < step ? 'bg-brand-400' : 'bg-obsidian-200 dark:bg-obsidian-700')} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* ── Form ──────────────────────────────────────────── */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {/* Step 0: Contact */}
              {step === 0 && (
                <motion.div key="contact" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="font-display text-2xl font-bold text-obsidian-950 dark:text-white mb-6">Contact Information</h2>
                  <div className="space-y-4">
                    <Field label="Email Address" name="email" value={form.email} onChange={update} error={errors.email} type="email" placeholder="you@example.com" />
                  </div>
                  <button onClick={nextStep} className="btn-primary mt-8 w-full">
                    Continue to Shipping
                  </button>
                </motion.div>
              )}

              {/* Step 1: Shipping */}
              {step === 1 && (
                <motion.div key="shipping" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="font-display text-2xl font-bold text-obsidian-950 dark:text-white mb-6">Shipping Address</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="First Name" name="firstName" value={form.firstName} onChange={update} error={errors.firstName} placeholder="Jane" />
                      <Field label="Last Name" name="lastName" value={form.lastName} onChange={update} error={errors.lastName} placeholder="Smith" />
                    </div>
                    <Field label="Street Address" name="address" value={form.address} onChange={update} error={errors.address} placeholder="123 Main St" />
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="City" name="city" value={form.city} onChange={update} error={errors.city} placeholder="New York" />
                      <Field label="State" name="state" value={form.state} onChange={update} error={errors.state} placeholder="NY" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="ZIP Code" name="zip" value={form.zip} onChange={update} error={errors.zip} placeholder="10001" />
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wide text-obsidian-500 mb-1.5">Country</label>
                        <select value={form.country} onChange={(e) => update('country', e.target.value)} className="input-field">
                          <option value="US">United States</option>
                          <option value="CA">Canada</option>
                          <option value="GB">United Kingdom</option>
                          <option value="AU">Australia</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <button onClick={nextStep} className="btn-primary mt-8 w-full">
                    Continue to Payment
                  </button>
                </motion.div>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="font-display text-2xl font-bold text-obsidian-950 dark:text-white mb-2">Payment</h2>
                  <div className="flex items-center gap-2 text-obsidian-400 text-xs font-body mb-6">
                    <Lock size={12} /> <span>Your payment info is encrypted and secure</span>
                  </div>
                  <div className="space-y-4">
                    <Field
                      label="Card Number"
                      name="cardNumber"
                      value={form.cardNumber}
                      onChange={update}
                      error={errors.cardNumber}
                      placeholder="1234 5678 9012 3456"
                      format={(v) => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()}
                    />
                    <Field label="Name on Card" name="cardName" value={form.cardName} onChange={update} error={errors.cardName} placeholder="Jane Smith" />
                    <div className="grid grid-cols-2 gap-4">
                      <Field
                        label="Expiry Date"
                        name="expiry"
                        value={form.expiry}
                        onChange={update}
                        error={errors.expiry}
                        placeholder="MM/YY"
                        format={(v) => {
                          const d = v.replace(/\D/g, '').slice(0, 4);
                          return d.length >= 3 ? d.slice(0, 2) + '/' + d.slice(2) : d;
                        }}
                      />
                      <Field label="CVV" name="cvv" value={form.cvv} onChange={update} error={errors.cvv} placeholder="123" format={(v) => v.replace(/\D/g, '').slice(0, 4)} />
                    </div>
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="btn-primary mt-8 w-full relative"
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Processing…
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <CreditCard size={16} /> Place Order · {formatPrice(total)}
                      </span>
                    )}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── Order Summary ──────────────────────────────── */}
          <div className="lg:col-span-2">
            <div className="bg-obsidian-50 dark:bg-obsidian-900 p-6 sticky top-28">
              <h3 className="font-display text-xl font-bold text-obsidian-950 dark:text-white mb-6">Order Summary</h3>

              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div className="relative w-14 h-14 flex-shrink-0 bg-obsidian-100 dark:bg-obsidian-800">
                      <Image src={item.product.image} alt={item.product.name} fill className="object-cover" sizes="56px" />
                      <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-obsidian-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-sm font-semibold text-obsidian-900 dark:text-white line-clamp-1">{item.product.name}</p>
                    </div>
                    <p className="font-body text-sm font-bold text-obsidian-950 dark:text-white whitespace-nowrap">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-obsidian-200 dark:border-obsidian-700 pt-4 space-y-2 font-body text-sm">
                <div className="flex justify-between text-obsidian-600 dark:text-obsidian-400">
                  <span>Subtotal</span><span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-obsidian-600 dark:text-obsidian-400">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="text-emerald-600">Free</span> : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-obsidian-600 dark:text-obsidian-400">
                  <span>Tax</span><span>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between font-bold text-base text-obsidian-950 dark:text-white pt-2 border-t border-obsidian-200 dark:border-obsidian-700">
                  <span>Total</span><span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
