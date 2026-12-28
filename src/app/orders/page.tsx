'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useCallback, useEffect, useState } from 'react';
import { fmt, shopById } from '@/lib/data';
import { readOrderIds } from '@/lib/orders';
import { getSupabase } from '@/lib/supabase';

type Order = {
  id: string; code: string; shop_id: string; status: string; payment_status: string;
  subtotal: number; delivery_fee: number; service_charge: number; total: number;
  delivery_address: string; created_at: string;
  order_items: { id: number; name: string; unit_price: number; qty: number }[];
};

const LABEL: Record<string, string> = {
  placed: 'Order placed', accepted: 'Order confirmed', preparing: 'Being prepared',
  ready: 'Ready for pickup', picked_up: 'On the way', delivered: 'Delivered', cancelled: 'Cancelled',
};

function Orders() {
  const router = useRouter();
  const params = useSearchParams();
  const reference = params.get('reference') || params.get('trxref');
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [note, setNote] = useState('');
  const [paying, setPaying] = useState<string | null>(null);

  const load = useCallback(async () => {
    const sb = getSupabase();
    const ids = readOrderIds();
    if (!sb || !ids.length) { setOrders([]); return; }
    const { data } = await sb.rpc('track_orders', { p_ids: ids });
    setOrders((data as Order[] | null) ?? []);
  }, []);

  useEffect(() => {
    const t0 = setTimeout(load, 0);
    const t = setInterval(load, 10000);
    return () => { clearTimeout(t0); clearInterval(t); };
  }, [load]);

  // Back from Paystack: confirm the payment with the server, then refresh.
  useEffect(() => {
    if (!reference) return;
    fetch('/api/paystack/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reference }),
    })
      .then((r) => r.json())
      .then((j: { paid?: boolean; reason?: string }) =>
        setNote(
          j.paid ? 'Payment received. Thank you!'
          : j.reason === 'not_paid' ? 'The payment was not completed. Tap Pay now to try again.'
          : 'We could not confirm your payment right now. If you were charged, this page will update shortly.',
        ))
      .catch(() => {})
      .finally(() => { load(); router.replace('/orders'); });
  }, [reference, load, router]);

  async function pay(id: string) {
    setPaying(id);
    setNote('');
    try {
      const r = await fetch('/api/paystack/init', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: id }),
      });
      const j = (await r.json()) as { url?: string; paid?: boolean; error?: string };
      if (j.url) { window.location.href = j.url; return; }
      if (j.paid) load(); else setNote(j.error ?? 'Could not start the payment. Please try again.');
    } catch {
      setNote('Could not start the payment. Please try again.');
    }
    setPaying(null);
  }

  return (
    <div className="pg">
      <h1>My orders</h1>
      {note && <p className="note">{note}</p>}
      {orders === null && <div className="empty">Loading…</div>}
      {orders?.length === 0 && <div className="empty"><h3>No orders on this device yet</h3><p><Link href="/" className="lnk">Browse shops</Link></p></div>}
      {orders?.map((o) => (
        <div className="card" key={o.id} style={{ marginBottom: 12 }}>
          <div className="ci">
            <div className="ln"><b>{o.code} · {shopById(o.shop_id)?.n ?? o.shop_id}</b><span className={'badge ' + (o.payment_status === 'paid' ? 'ok' : 'warn')}>{o.payment_status === 'paid' ? 'Paid' : 'Awaiting payment'}</span></div>
            <p className="mu">{new Date(o.created_at).toLocaleString('en-NG', { dateStyle: 'medium', timeStyle: 'short' })}</p>
            <p className="stt">{LABEL[o.status] ?? o.status}</p>
            {o.order_items.map((i) => <div className="ln" key={i.id}><span>{i.qty} × {i.name}</span><span>{fmt(i.unit_price * i.qty)}</span></div>)}
            <div className="ln"><span>Delivery fee</span><span>{fmt(o.delivery_fee)}</span></div>
            <div className="ln"><span>Service charge</span><span>{fmt(o.service_charge)}</span></div>
            <div className="ln tot"><span>Total</span><span>{fmt(o.total)}</span></div>
            <p className="mu">Deliver to: {o.delivery_address}</p>
            {o.payment_status !== 'paid' && o.status !== 'cancelled' && (
              <div className="acts"><button className="btn" disabled={paying === o.id} onClick={() => pay(o.id)}>{paying === o.id ? 'Please wait…' : 'Pay now · ' + fmt(o.total)}</button></div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={<div className="empty">Loading…</div>}>
      <Orders />
    </Suspense>
  );
}
