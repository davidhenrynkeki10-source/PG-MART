'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useAuth } from '@/components/auth';
import { SHOPS, shopById } from '@/lib/data';
import { getSupabase } from '@/lib/supabase';

type Row = {
  id: string; shop_id: string; code: string; status: string; created_at: string;
  notes: string | null; customer: string; items: { name: string; qty: number }[];
};

const TABS = [
  { key: 'active', label: 'Active', match: ['placed', 'accepted'] },
  { key: 'done', label: 'Done', match: ['picked_up', 'delivered', 'cancelled'] },
];

const NOTE: Record<string, string> = {
  placed: 'Waiting for the rider to confirm',
  accepted: 'Confirmed. Please prepare this order.',
  picked_up: 'Picked up by the rider',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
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

export default function VendorPage() {
  const { session, ready, role, signOut } = useAuth();
  const [orders, setOrders] = useState<Row[] | null>(null);
  const [tab, setTab] = useState('active');
  const [err, setErr] = useState('');
  const [sound, setSound] = useState(false);
  const soundRef = useRef(false);
  const seen = useRef<Set<string> | null>(null);
  const allowed = role === 'vendor' || role === 'admin';

  useEffect(() => { soundRef.current = sound; }, [sound]);

  const load = useCallback(async () => {
    const sb = getSupabase();
    if (!sb) return;
    const { data: staff } = await sb.from('shop_staff').select('shop_id');
    let ids = (staff ?? []).map((s) => s.shop_id as string);
    if (!ids.length && role === 'admin') ids = SHOPS.map((s) => s.id);
    const results = await Promise.all(ids.map((id) => sb.rpc('shop_orders', { p_shop: id })));
    const failed = results.find((r) => r.error);
    if (failed?.error) { setErr(failed.error.message); return; }
    setErr('');
    const list = results
      .flatMap((r) => (r.data as Row[] | null) ?? [])
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
    const confirmed = new Set(list.filter((o) => o.status === 'accepted').map((o) => o.id));
    const before = seen.current;
    if (before && soundRef.current && Array.from(confirmed).some((id) => !before.has(id))) beep();
    seen.current = confirmed;
    setOrders(list);
  }, [role]);

  useEffect(() => {
    if (!allowed) return;
    const t0 = setTimeout(load, 0);
    const t = setInterval(load, 10000);
    return () => { clearTimeout(t0); clearInterval(t); };
  }, [allowed, load]);

  if (!ready) return <div className="empty">Loading…</div>;
  if (!session) {
    return <div className="empty"><h3>Shop login required</h3><p><Link href="/login?next=/vendor" className="lnk">Sign in</Link></p></div>;
  }
  if (!role) return <div className="empty">Loading your account…</div>;
  if (!allowed) return <div className="empty"><h3>This account is not a shop account</h3></div>;

  const current = TABS.find((x) => x.key === tab) ?? TABS[0];
  const list = orders?.filter((o) => current.match.includes(o.status)) ?? [];
  const count = (m: string[]) => orders?.filter((o) => m.includes(o.status)).length ?? 0;

  return (
    <div className="pg">
      <div className="ln">
        <h1>Orders</h1>
        <button className="chip" onClick={() => { if (!sound) beep(); setSound(!sound); }}>{sound ? '🔔 Alerts on' : '🔕 Turn on alerts'}</button>
      </div>
      <p className="mu">View only. The rider confirms each order, and you prepare it once it says Confirmed.</p>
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
            <p className={'stt' + (o.status === 'accepted' ? ' ok' : '')}>{NOTE[o.status] ?? o.status}</p>
            {o.customer && <p className="mu">For {o.customer}</p>}
            {o.notes && <p className="note">Note: {o.notes}</p>}
            {o.items.map((i, n) => <div className="ln" key={n}><span>{i.qty} × {i.name}</span></div>)}
          </div>
        </div>
      ))}
      <button className="clr" onClick={() => signOut()}>Sign out</button>
    </div>
  );
}
