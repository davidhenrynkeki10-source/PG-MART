'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useMinute, useStore, useTotals } from '@/components/store';
import { fmt, shopById, shopStatus } from '@/lib/data';
import { rememberOrder } from '@/lib/orders';
import { getSupabase } from '@/lib/supabase';

export default function CheckoutPage() {
  const { clear } = useStore();
  const t = useTotals();
  const router = useRouter();
  const [form, setForm] = useState({ name: '', phone: '', address: '', notes: '' });
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const now = useMinute();
  const shop = shopById(t.shops[0]);
  const status = shop && now ? shopStatus(shop, now) : null;
  const closed = status?.open === false;
  const closedMsg = `${shop?.n} is closed, so orders are not being taken right now.`;

  if (!t.items.length) {
    return <div className="empty"><h3>Your cart is empty</h3><p><Link href="/" className="lnk">Browse shops</Link></p></div>;
  }
  if (t.shops.length > 1) {
    return <div className="empty"><h3>One shop at a time</h3><p>Please order from one shop per checkout for now. Remove the items from the other shop in your cart.</p></div>;
  }

  async function place(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Checked again here, in case the shop closed while the form was open.
    if (shop && shopStatus(shop, new Date())?.open === false) { setMsg(closedMsg); return; }
    const sb = getSupabase();
    if (!sb) { setMsg('Ordering is not available right now. Please try again later.'); return; }
    setBusy(true);
    setMsg('');
    const { data, error } = await sb.rpc('place_order', {
      p_shop: t.shops[0],
      p_items: t.items.map(({ p, n }) => ({ id: p.id, qty: n })),
      p_name: form.name,
      p_phone: form.phone,
      p_address: form.address,
      p_notes: form.notes || null,
    });
    if (error) { setBusy(false); setMsg(error.message); return; }
    const orderId = typeof data === 'string' ? data : null;
    if (orderId) rememberOrder(orderId);
    if (orderId) {
      try {
        const r = await fetch('/api/paystack/init', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId }),
        });
        const j = (await r.json()) as { url?: string };
        if (j.url) { clear(); window.location.href = j.url; return; }
      } catch {}
    }
    // Payment could not start: the order is saved, and can be paid from My orders.
    clear();
    router.push('/orders');
  }

  return (
    <form className="form" onSubmit={place}>
      <h1>Checkout</h1>
      <input className="fi" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required autoComplete="name" />
      <input className="fi" placeholder="Phone number" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required autoComplete="tel" />
      <textarea className="fi ta" placeholder="Delivery address in Pearl Gardens (house number, street)" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
      <textarea className="fi ta" placeholder="Note for the shop or rider (optional)" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
      <div className="card"><div className="ci">
        {t.items.map(({ p, n }) => <div className="ln" key={p.id}><span>{n} × {p.n}</span><span>{fmt(p.p * n)}</span></div>)}
        <div className="ln"><span>Subtotal</span><span>{fmt(t.sub)}</span></div>
        <div className="ln"><span>Delivery fee</span><span>{fmt(t.fee)}</span></div>
        <div className="ln"><span>Service charge</span><span>{fmt(t.service)}</span></div>
        <div className="ln tot"><span>Total</span><span>{fmt(t.total)}</span></div>
      </div></div>
      {msg && <p className="msg">{msg}</p>}
      <p className="mu">You will pay securely with Paystack on the next screen.</p>
      {closed && <p className="msg">{closedMsg} {status?.label}.</p>}
      <button className="go" disabled={busy || closed}>{closed ? 'Shop closed' : busy ? 'Please wait…' : 'Pay ' + fmt(t.total)}</button>
    </form>
  );
}
