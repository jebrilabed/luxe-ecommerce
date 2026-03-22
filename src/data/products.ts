// Mock product data — in a real app, this would come from an API or database

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  badge?: 'new' | 'sale' | 'bestseller' | 'limited';
  features: string[];
  tags: string[];
}

export const categories = [
  { id: 'all', label: 'All Products', icon: '✦' },
  { id: 'electronics', label: 'Electronics', icon: '◈' },
  { id: 'clothing', label: 'Clothing', icon: '◇' },
  { id: 'accessories', label: 'Accessories', icon: '○' },
  { id: 'home', label: 'Home & Living', icon: '□' },
  { id: 'beauty', label: 'Beauty', icon: '◎' },
];

export const products: Product[] = [
  {
    id: 1,
    name: 'Obsidian Wireless Headphones',
    price: 299,
    originalPrice: 399,
    category: 'electronics',
    description: 'Premium noise-cancelling headphones with 40-hour battery life.',
    longDescription:
      'Experience sound in its purest form. The Obsidian Wireless Headphones combine cutting-edge active noise cancellation with audiophile-grade drivers for an unparalleled listening experience. Crafted from aerospace-grade aluminum and premium leather, these headphones are as beautiful as they sound.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80',
      'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?w=600&q=80',
    ],
    rating: 4.8,
    reviewCount: 342,
    stock: 15,
    badge: 'sale',
    features: ['40-hour battery', 'Active Noise Cancellation', 'Hi-Res Audio', 'Foldable design', 'Multipoint connection'],
    tags: ['wireless', 'audio', 'premium'],
  },
  {
    id: 2,
    name: 'Merino Wool Crewneck',
    price: 145,
    category: 'clothing',
    description: 'Luxuriously soft 100% merino wool sweater for all seasons.',
    longDescription:
      'Made from the finest New Zealand merino wool, this crewneck sweater offers unmatched softness and temperature regulation. Ethically sourced and sustainably produced, it\'s the last sweater you\'ll ever need.',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
    ],
    rating: 4.6,
    reviewCount: 128,
    stock: 32,
    badge: 'bestseller',
    features: ['100% Merino Wool', 'Temperature regulating', 'Anti-odor', 'Machine washable', 'Ethically sourced'],
    tags: ['wool', 'sweater', 'sustainable'],
  },
  {
    id: 3,
    name: 'Arc Minimalist Watch',
    price: 485,
    originalPrice: 550,
    category: 'accessories',
    description: 'Swiss-movement timepiece with sapphire crystal glass.',
    longDescription:
      'The Arc watch strips time-telling down to its essentials. A Swiss automatic movement beats beneath a scratch-resistant sapphire crystal, housed in a 38mm brushed stainless steel case. Water resistant to 50m, it transitions seamlessly from boardroom to weekend.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
      'https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=600&q=80',
    ],
    rating: 4.9,
    reviewCount: 87,
    stock: 8,
    badge: 'limited',
    features: ['Swiss automatic movement', 'Sapphire crystal', '50m water resistance', '38mm case', '42-hour power reserve'],
    tags: ['watch', 'swiss', 'luxury'],
  },
  {
    id: 4,
    name: 'Ceramic Pour-Over Set',
    price: 89,
    category: 'home',
    description: 'Hand-thrown ceramic pour-over brewer with matching mug.',
    longDescription:
      'Each piece in this pour-over set is individually hand-thrown by our studio ceramicists, making every set unique. The precision-drilled filter cone ensures optimal extraction, while the hand-glazed finish develops a beautiful patina over time.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80',
    ],
    rating: 4.7,
    reviewCount: 213,
    stock: 24,
    badge: 'new',
    features: ['Hand-thrown ceramic', 'Precision-drilled filter', 'Lead-free glaze', 'Dishwasher safe', 'Includes 40 filters'],
    tags: ['coffee', 'ceramic', 'kitchen'],
  },
  {
    id: 5,
    name: 'Vitamin C Serum',
    price: 68,
    category: 'beauty',
    description: '20% Vitamin C brightening serum with hyaluronic acid.',
    longDescription:
      'Our stabilized 20% L-Ascorbic Acid formula penetrates deep to neutralize free radicals, fade dark spots, and stimulate collagen production. Combined with hyaluronic acid and Vitamin E for maximum efficacy and hydration.',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80',
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=80',
    ],
    rating: 4.5,
    reviewCount: 456,
    stock: 50,
    badge: 'bestseller',
    features: ['20% Vitamin C', 'Hyaluronic acid', 'Vitamin E', 'Dermatologist tested', 'Cruelty-free'],
    tags: ['skincare', 'vitamin c', 'brightening'],
  },
  {
    id: 6,
    name: 'Canvas Tote Bag',
    price: 55,
    category: 'accessories',
    description: 'Heavy-duty waxed canvas tote with leather handles.',
    longDescription:
      'Built to last a lifetime. Our waxed canvas tote features reinforced stitching, vegetable-tanned leather handles, and an interior pocket. The wax treatment makes it water-resistant while developing a beautiful character with use.',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80',
    ],
    rating: 4.4,
    reviewCount: 178,
    stock: 40,
    features: ['Waxed canvas', 'Leather handles', 'Interior pocket', 'Water-resistant', '15L capacity'],
    tags: ['bag', 'canvas', 'everyday'],
  },
  {
    id: 7,
    name: 'Smart Desk Lamp',
    price: 129,
    category: 'home',
    description: 'Tunable LED lamp with wireless charging base.',
    longDescription:
      'The perfect desk companion. With 1000 lumens of tunable white light (2700K-6500K), built-in wireless charging pad, USB-A port, and smart home compatibility, this lamp does more than illuminate.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80',
      'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=600&q=80',
    ],
    rating: 4.6,
    reviewCount: 94,
    stock: 18,
    badge: 'new',
    features: ['1000 lumens', 'Tunable white 2700K-6500K', 'Wireless charging', 'USB-A port', 'Smart home compatible'],
    tags: ['lamp', 'smart home', 'desk'],
  },
  {
    id: 8,
    name: 'Running Sneakers Pro',
    price: 175,
    originalPrice: 210,
    category: 'clothing',
    description: 'Carbon-fiber plate running shoe for maximum energy return.',
    longDescription:
      'Engineered for speed. The carbon-fiber plate propulsion system delivers 87% energy return with each stride. The breathable knit upper conforms to your foot while the dual-density foam midsole absorbs impact without sacrificing responsiveness.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
      'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80',
    ],
    rating: 4.7,
    reviewCount: 267,
    stock: 22,
    badge: 'sale',
    features: ['Carbon-fiber plate', '87% energy return', 'Knit upper', 'Dual-density foam', 'Reflective details'],
    tags: ['running', 'shoes', 'sport'],
  },
  {
    id: 9,
    name: 'Mechanical Keyboard',
    price: 220,
    category: 'electronics',
    description: 'Compact 65% keyboard with hot-swappable switches.',
    longDescription:
      'A keyboard for those who care about every keystroke. The aluminum case provides satisfying heft and resonance, while hot-swappable PCB lets you experiment with switches without soldering. PBT keycaps resist shine for years of use.',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80',
      'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&q=80',
    ],
    rating: 4.8,
    reviewCount: 156,
    stock: 12,
    features: ['65% compact layout', 'Hot-swappable switches', 'Aluminum case', 'PBT keycaps', 'USB-C & Bluetooth'],
    tags: ['keyboard', 'mechanical', 'typing'],
  },
  {
    id: 10,
    name: 'Linen Shirt',
    price: 95,
    category: 'clothing',
    description: 'Relaxed-fit stonewashed linen shirt for effortless style.',
    longDescription:
      'Crafted from Portuguese stonewashed linen, this shirt softens further with every wash. The relaxed cut works as well at a beach lunch as it does over evening drinks. Mother-of-pearl buttons and clean seam finishing elevate the details.',
    image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80',
    ],
    rating: 4.5,
    reviewCount: 189,
    stock: 35,
    features: ['100% Linen', 'Stonewashed', 'Mother-of-pearl buttons', 'Relaxed fit', 'Machine washable'],
    tags: ['linen', 'shirt', 'summer'],
  },
  {
    id: 11,
    name: 'Face Moisturizer SPF 50',
    price: 52,
    category: 'beauty',
    description: 'Lightweight daily moisturizer with broad-spectrum SPF 50.',
    longDescription:
      'The daily essential that does it all. Our mineral SPF 50 formula sits invisibly under makeup, delivers 48-hour hydration via hyaluronic acid, and protects against UVA/UVB rays. No white cast, no greasy finish.',
    image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?w=600&q=80',
    ],
    rating: 4.6,
    reviewCount: 523,
    stock: 60,
    badge: 'bestseller',
    features: ['SPF 50 broad spectrum', 'Mineral formula', '48-hour hydration', 'No white cast', 'Fragrance-free'],
    tags: ['sunscreen', 'moisturizer', 'daily'],
  },
  {
    id: 12,
    name: 'Leather Bifold Wallet',
    price: 78,
    category: 'accessories',
    description: 'Full-grain leather wallet, slim profile with RFID blocking.',
    longDescription:
      'Slim, functional, and built to last decades. Full-grain vegetable-tanned leather develops a rich patina with age. The RFID-blocking inner lining protects your cards, while 6 card slots and 2 bill compartments keep you organized without bulk.',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80',
    ],
    rating: 4.7,
    reviewCount: 312,
    stock: 45,
    features: ['Full-grain leather', 'RFID blocking', '6 card slots', 'Vegetable tanned', 'Slim profile'],
    tags: ['wallet', 'leather', 'accessories'],
  },
];

// Helper: get products by category
export const getProductsByCategory = (category: string) =>
  category === 'all' ? products : products.filter((p) => p.category === category);

// Helper: get product by id
export const getProductById = (id: number) => products.find((p) => p.id === id);

// Helper: get featured products
export const getFeaturedProducts = () => products.filter((p) => p.badge === 'bestseller' || p.badge === 'sale').slice(0, 4);

// Helper: get related products
export const getRelatedProducts = (product: Product, limit = 4) =>
  products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, limit);
