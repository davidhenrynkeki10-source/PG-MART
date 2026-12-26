'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useAuth } from '@/components/auth';
import { fmt, shopById } from '@/lib/data';
import { getSupabase } from '@/lib/supabase';

type Item = { id: number; name: string; unit_price: number; qty: number };
type Order = {
  id: string; code: string; shop_id: string; status: string;
  subtotal: number; delivery_fee: number; service_charge: number; total: number;
  delivery_name: string | null; delivery_phone: string; delivery_address: string; notes: string | null;
  created_at: string; order_items: Item[];
};

const TABS = [
  { key: 'new', label: 'New', match: ['placed'] },
  { key: 'active', label: 'Active', match: ['accepted', 'picked_up'] },
  { key: 'done', label: 'Done', match: ['delivered', 'cancelled'] },
];

const ACTIONS: Record<string, { to: string; label: string; ghost?: boolean }[]> = {
  placed: [{ to: 'accepted', label: 'Confirm order' }, { to: 'cancelled', label: 'Cancel', ghost: true }],
  accepted: [{ to: 'picked_up', label: 'Picked up from shop' }, { to: 'cancelled', label: 'Cancel', ghost: true }],
  picked_up: [{ to: 'delivered', label: 'Delivered' }],
};

const NOTE: Record<string, string> = {
  accepted: 'Confirmed. Collect the food from the shop.',
  picked_up: 'On the way to the customer.',
  delivered: 'Delivered.',
  cancelled: 'Cancelled.',
};

function beep() {
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const c = new AC();
    const o = c.createOscillator();
    const g = c.createGain();
    o.connect(g);
    g.connect(c.destination);
    o.frequency.value = 880;
    g.gain.value = 0.2;
    o.start();
    o.stop(c.currentTime + 0.35);
  } catch {}
}

export default function RiderPage() {
  const { session, ready, role, signOut } = useAuth();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [tab, setTab] = useState('new');
  const [err, setErr] = useState('');
  const [sound, setSound] = useState(false);
  const soundRef = useRef(false);
  const seen = useRef<Set<string> | null>(null);
  const allowed = role === 'rider' || role === 'admin';

  useEffect(() => { soundRef.current = sound; }, [sound]);

  const load = useCallback(async () => {
    const sb = getSupabase();
    if (!sb) return;
    const { data, error } = await sb.from('orders').select('*, order_items(*)').order('created_at', { ascending: false }).limit(100);
    if (error) { setErr(error.message); return; }
    const list = (data as Order[] | null) ?? [];
    const placed = new Set(list.filter((o) => o.status === 'placed').map((o) => o.id));
    const before = seen.current;
    if (before && soundRef.current && Array.from(placed).some((id) => !before.has(id))) beep();
    seen.current = placed;
    setOrders(list);
  }, []);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb || !allowed) return;
    const t0 = setTimeout(load, 0);
    const t = setInterval(load, 15000);
    const ch = sb.channel('rider-orders')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => load())
      .subscribe();
    return () => { clearTimeout(t0); clearInterval(t); sb.removeChannel(ch); };
  }, [allowed, load]);

  async function act(id: string, status: string) {
    if (status === 'cancelled' && !window.confirm('Cancel this order?')) return;
    const sb = getSupabase();
    if (!sb) return;
    setErr('');
    const { error } = await sb.rpc('rider_set_status', { p_order: id, p_status: status });
    if (error) setErr(error.message);
    load();
  }

  if (!ready) return <div className="empty">Loading…</div>;
  if (!session) {
    return <div className="empty"><h3>Rider login required</h3><p><Link href="/login?next=/rider" className="lnk">Sign in</Link></p></div>;
  }
  if (!role) return <div className="empty">Loading your account…</div>;
  if (!allowed) return <div className="empty"><h3>This account is not a rider account</h3></div>;

  const current = TABS.find((x) => x.key === tab) ?? TABS[0];
  const list = orders?.filter((o) => current.match.includes(o.status)) ?? [];
  const count = (m: string[]) => orders?.filter((o) => m.includes(o.status)).length ?? 0;

  return (
    <div className="pg">
      <div className="ln">
        <h1>Deliveries</h1>
        <button className="chip" onClick={() => { if (!sound) beep(); setSound(!sound); }}>{sound ? '🔔 Alerts on' : '🔕 Turn on alerts'}</button>
      </div>
      <div className="tabs">
        {TABS.map((x) => (
          <button key={x.key} className={'chip' + (x.key === tab ? ' on' : '')} onClick={() => setTab(x.key)}>
            {x.label} <em>{count(x.match)}</em>
          </button>
        ))}
      </div>
      {err && <p className="msg">{err}</p>}
      {orders === null && <div className="empty">Loading…</div>}
      {orders && list.length === 0 && <div className="empty">No orders here right now.</div>}
      {list.map((o) => (
        <div className="card" key={o.id} style={{ marginBottom: 12 }}>
          <div className="ci">
            <div className="ln">
              <b>{o.code} · {((shopById(o.shop_id) as Record<string, unknown> | undefined)?.name as string | undefined) ?? o.shop_id}</b>
              <span className="mu">{new Date(o.created_at).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            <p className="stt">{o.delivery_name} · <a href={'tel:' + o.delivery_phone} className="lnk">{o.delivery_phone}</a></p>
            <p className="mu">{o.delivery_address}</p>
            {o.notes && <p className="note">Note: {o.notes}</p>}
            {o.order_items.map((i) => <div className="ln" key={i.id}><span>{i.qty} × {i.name}</span><span>{fmt(i.unit_price * i.qty)}</span></div>)}
            <div className="ln"><span>Delivery fee</span><span>{fmt(o.delivery_fee)}</span></div>
            <div className="ln"><span>Service charge</span><span>{fmt(o.service_charge)}</span></div>
            <div className="ln tot"><span>Paid total</span><span>{fmt(o.total)}</span></div>
            {NOTE[o.status] && <p className="mu">{NOTE[o.status]}</p>}
            {ACTIONS[o.status] && (
              <div className="acts">
                {ACTIONS[o.status].map((a) => (
                  <button key={a.to} className={'btn' + (a.ghost ? ' ghost' : '')} onClick={() => act(o.id, a.to)}>{a.label}</button>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
      <button className="clr" onClick={() => signOut()}>Sign out</button>
    </div>
  );
}
