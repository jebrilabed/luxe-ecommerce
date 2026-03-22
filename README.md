# LUXE — Modern E-Commerce App

A production-grade e-commerce storefront built with **Next.js 14**, **React 18**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Homepage (hero, categories, featured)
│   ├── products/page.tsx   # Shop page (search, filter, sort)
│   ├── product/[id]/       # Product detail page
│   ├── cart/page.tsx       # Shopping cart
│   ├── checkout/page.tsx   # Multi-step checkout with validation
│   ├── layout.tsx          # Root layout + providers
│   └── globals.css         # Global styles + Tailwind
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── product/            # ProductCard
│   └── ui/                 # Skeletons, shared UI
├── context/
│   └── CartContext.tsx     # Global cart + dark mode state
├── data/
│   └── products.ts         # Mock product data (12 products)
└── lib/
    └── utils.ts            # Helpers (cn, formatPrice, etc.)
```

## ✨ Features

- **Homepage** — Hero, category browser, featured products, editorial banner, trust badges
- **Products Page** — Search, category filter, price range filter, sort (price/rating/newest)
- **Product Detail** — Image gallery, quantity selector, add to cart, related products
- **Cart** — Quantity management, promo codes (try `LUXE10`, `SAVE20`, `WELCOME`), order summary
- **Checkout** — 3-step form (Contact → Shipping → Payment) with full validation + order confirmation
- **Dark Mode** — Toggle in navbar, persisted to localStorage
- **Loading Skeletons** — Shimmer placeholders on all async views
- **Animations** — Framer Motion throughout (page transitions, cart badge, image gallery)
- **Responsive** — Mobile-first, works on all screen sizes

## 🎨 Design System

- **Fonts**: Playfair Display (display) + DM Sans (body) via Google Fonts
- **Colors**: Obsidian neutrals + Brand orange accent
- **Dark mode**: `class` strategy via Tailwind

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 | Framework (App Router) |
| React 18 | UI library |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| Context API + useReducer | State management |
