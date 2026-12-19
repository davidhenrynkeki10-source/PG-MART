import type { CSSProperties } from 'react';

export type Shop = { id: string; n: string; c: string; e: string; t: string; f: number; r: number; g: [string, string] };
export type Product = { id: string; s: string; n: string; p: number; e: string };

export const CATS = ['All', 'Groceries', 'Pharmacy', 'Food', 'Drinks', 'Household'];

export const CAT_ICON: Record<string, string> = { All: '✨', Groceries: '🥬', Pharmacy: '💊', Food: '🍲', Drinks: '🥤', Household: '🧴' };

export const SHOPS: Shop[] = [
  { id: 'fresh', n: 'Pearl Fresh Market', c: 'Groceries', e: '🥬', t: '15–25 min', f: 300, r: 4.8, g: ['#d9f2dc', '#a9e0b3'] },
  { id: 'pharm', n: 'Gardens Pharmacy', c: 'Pharmacy', e: '💊', t: '10–20 min', f: 250, r: 4.7, g: ['#dcebff', '#b3d2ff'] },
  { id: 'mama', n: 'Mama Put Kitchen', c: 'Food', e: '🍲', t: '25–35 min', f: 400, r: 4.6, g: ['#ffe3cf', '#ffc19a'] },
  { id: 'chill', n: 'Chill Zone Drinks', c: 'Drinks', e: '🥤', t: '15–20 min', f: 300, r: 4.5, g: ['#e4dcff', '#c8b8ff'] },
  { id: 'home', n: 'HomeCare Stores', c: 'Household', e: '🧴', t: '20–30 min', f: 350, r: 4.4, g: ['#fff3c9', '#ffe18a'] },
];

export const PRODUCTS: Product[] = [
  { id: 'p1', s: 'fresh', n: 'Fresh tomatoes (1 kg)', p: 1800, e: '🍅' },
  { id: 'p2', s: 'fresh', n: 'Long grain rice (5 kg)', p: 9500, e: '🍚' },
  { id: 'p3', s: 'fresh', n: 'Eggs (crate of 30)', p: 4200, e: '🥚' },
  { id: 'p4', s: 'pharm', n: 'Paracetamol (16 tablets)', p: 700, e: '💊' },
  { id: 'p5', s: 'pharm', n: 'Vitamin C (60 tablets)', p: 3500, e: '🍊' },
  { id: 'p6', s: 'pharm', n: 'Hand sanitizer (250 ml)', p: 1500, e: '🧼' },
  { id: 'p7', s: 'mama', n: 'Jollof rice and chicken', p: 3800, e: '🍛' },
  { id: 'p8', s: 'mama', n: 'Pepper soup (catfish)', p: 4500, e: '🍲' },
  { id: 'p9', s: 'mama', n: 'Suya wrap', p: 2500, e: '🌯' },
  { id: 'p10', s: 'chill', n: 'Zobo (1 litre)', p: 1200, e: '🥤' },
  { id: 'p11', s: 'chill', n: 'Bottled water (12 pack)', p: 2200, e: '💧' },
  { id: 'p12', s: 'chill', n: 'Chapman (500 ml)', p: 1800, e: '🍹' },
  { id: 'p13', s: 'home', n: 'Laundry detergent (2 kg)', p: 4800, e: '🧺' },
  { id: 'p14', s: 'home', n: 'Dish soap (750 ml)', p: 1400, e: '🫧' },
  { id: 'p15', s: 'home', n: 'Toilet tissue (10 rolls)', p: 3200, e: '🧻' },
];

export const shopById = (id: string) => SHOPS.find((s) => s.id === id);
export const fmt = (n: number) => '₦' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const gs = (s: Shop) => ({ '--g1': s.g[0], '--g2': s.g[1] }) as CSSProperties;
