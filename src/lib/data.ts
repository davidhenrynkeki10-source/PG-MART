import type { CSSProperties } from 'react';

export type Shop = { id: string; n: string; c: string; e: string; t: string; f: number; r?: number; img?: string; g: [string, string] };
export type Product = { id: string; s: string; c: string; n: string; p: number; e: string };

export const CAT_ICON: Record<string, string> = { All: '✨', Food: '🍲', Groceries: '🥬', Pharmacy: '💊', Drinks: '🥤', Household: '🧴', Bakery: '🥐', Fashion: '👗', Beauty: '💄', Electronics: '🔌' };

export const SHOPS: Shop[] = [
  { id: 'utalia', n: 'Utalia Food & Grill', c: 'Food', e: '🍗', t: '10–15 min', f: 1000, img: '/shops/utalia.jpg', g: ['#ffe9b8', '#ffc857'] },
];

// Chips on the home page: one per shop type (the shop's `c` value), built automatically from SHOPS.
export const CATS = ['All', ...Array.from(new Set(SHOPS.map((s) => s.c)))];

export const PRODUCTS: Product[] = [
  { id: 'u1', s: 'utalia', c: 'Shawarma', n: 'Chicken shawarma (1 wrap)', p: 6000, e: '🌯' },
  { id: 'u2', s: 'utalia', c: 'Shawarma', n: 'Beef shawarma (1 wrap)', p: 5000, e: '🌯' },
  { id: 'u3', s: 'utalia', c: 'Small chops', n: 'Small chops snack pack', p: 3500, e: '🍢' },
  { id: 'u4', s: 'utalia', c: 'Small chops', n: 'Chicken popcorn (cup or box)', p: 3000, e: '🍗' },
  { id: 'u5', s: 'utalia', c: 'Small chops', n: 'Avocado toast', p: 4000, e: '🥑' },
  { id: 'u6', s: 'utalia', c: 'Small chops', n: 'French toast', p: 3000, e: '🍞' },
  { id: 'u7', s: 'utalia', c: 'Rice & pasta', n: 'Smokey jollof rice (takeout pack)', p: 1500, e: '🍛' },
  { id: 'u8', s: 'utalia', c: 'Rice & pasta', n: 'Special fried rice (takeout pack)', p: 4000, e: '🍚' },
  { id: 'u9', s: 'utalia', c: 'Rice & pasta', n: 'Chinese rice (takeout pack)', p: 4000, e: '🍚' },
  { id: 'u10', s: 'utalia', c: 'Rice & pasta', n: 'Asun rice (takeout pack)', p: 3000, e: '🍚' },
  { id: 'u11', s: 'utalia', c: 'Rice & pasta', n: 'Ofada rice and sauce (plate pack)', p: 5500, e: '🍛' },
  { id: 'u12', s: 'utalia', c: 'Rice & pasta', n: 'White rice and signature stew', p: 1500, e: '🍚' },
  { id: 'u13', s: 'utalia', c: 'Rice & pasta', n: 'Stir-fry pasta (takeout pack)', p: 1500, e: '🍝' },
  { id: 'u14', s: 'utalia', c: 'Rice & pasta', n: 'Coconut pasta (takeout pack)', p: 2000, e: '🍝' },
  { id: 'u15', s: 'utalia', c: 'Pastries', n: 'Puff puff (1 piece)', p: 120, e: '🧆' },
  { id: 'u16', s: 'utalia', c: 'Pastries', n: 'Beef pie (1 piece)', p: 1450, e: '🥧' },
  { id: 'u17', s: 'utalia', c: 'Pastries', n: 'Chicken pie (1 piece)', p: 1500, e: '🥧' },
  { id: 'u18', s: 'utalia', c: 'Pastries', n: 'Doughnut (1 piece)', p: 600, e: '🍩' },
  { id: 'u19', s: 'utalia', c: 'Grills & sides', n: 'Grilled chicken wings (7 pcs)', p: 5000, e: '🍗' },
  { id: 'u20', s: 'utalia', c: 'Grills & sides', n: 'Grilled turkey (1 piece)', p: 8000, e: '🍗' },
  { id: 'u21', s: 'utalia', c: 'Grills & sides', n: 'Chicken kebab (4 pcs)', p: 4000, e: '🍢' },
  { id: 'u22', s: 'utalia', c: 'Grills & sides', n: 'Beef kebab (3 pcs)', p: 3000, e: '🍢' },
  { id: 'u23', s: 'utalia', c: 'Grills & sides', n: 'Peppered chicken', p: 5000, e: '🍗' },
  { id: 'u24', s: 'utalia', c: 'Grills & sides', n: 'Peppered turkey (big piece)', p: 7000, e: '🍗' },
  { id: 'u25', s: 'utalia', c: 'Grills & sides', n: 'Asun (1 spoon)', p: 2000, e: '🌶️' },
  { id: 'u26', s: 'utalia', c: 'Grills & sides', n: 'Stewed beef (1 piece)', p: 1000, e: '🥩' },
  { id: 'u27', s: 'utalia', c: 'Grills & sides', n: 'Stewed ponmo (1 piece)', p: 500, e: '🥩' },
  { id: 'u28', s: 'utalia', c: 'Grills & sides', n: 'Boiled egg', p: 500, e: '🥚' },
  { id: 'u29', s: 'utalia', c: 'Grills & sides', n: 'Creamy coleslaw (takeout pack)', p: 1500, e: '🥗' },
  { id: 'u30', s: 'utalia', c: 'Grills & sides', n: 'Grilled chicken salad (takeout pack)', p: 2500, e: '🥗' },
  { id: 'u31', s: 'utalia', c: 'Barbecue', n: 'Barbecue croaker fish (standard size)', p: 20000, e: '🐟' },
  { id: 'u32', s: 'utalia', c: 'Barbecue', n: 'Barbecue wings with a side and sauce', p: 7800, e: '🍗' },
  { id: 'u33', s: 'utalia', c: 'Barbecue', n: 'Barbecue chicken drumstick', p: 5000, e: '🍗' },
  { id: 'u34', s: 'utalia', c: 'Barbecue', n: 'Barbecue turkey', p: 8000, e: '🍗' },
  { id: 'u35', s: 'utalia', c: 'Drinks', n: 'Signature zobo (1 bottle)', p: 2000, e: '🥤' },
  { id: 'u36', s: 'utalia', c: 'Drinks', n: 'Tiger nuts drink (1 bottle)', p: 2500, e: '🥛' },
  { id: 'u37', s: 'utalia', c: 'Drinks', n: 'Parfait (cup or bowl)', p: 4000, e: '🍨' },
  { id: 'u38', s: 'utalia', c: 'Drinks', n: 'Fresh juice (bottle or cup)', p: 2000, e: '🧃' },
  { id: 'u39', s: 'utalia', c: 'Drinks', n: 'Fresh smoothie (bottle or cup)', p: 3500, e: '🥤' },
  { id: 'u40', s: 'utalia', c: 'Drinks', n: 'Mio Mio (takeout pack)', p: 1200, e: '🍽️' },
];

export const SERVICE_CHARGE = 500;

// Menu photos: save a .jpg named after the item id (for example public/menu/u1.jpg). Items without a file keep their emoji.
export const photo = (id: string) => `/menu/${id}.jpg`;

export const shopById = (id: string) => SHOPS.find((s) => s.id === id);
export const fmt = (n: number) => '₦' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const gs = (s: Shop) => ({ '--g1': s.g[0], '--g2': s.g[1] }) as CSSProperties;
