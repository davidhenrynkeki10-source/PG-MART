'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { CAT_ICON, CATS, PRODUCTS, SERVICE_CHARGE, photo, shopStatus, SHOPS, fmt, gs, shopById, type Product, type Shop } from '@/lib/data';

type Cart = Record<string, number>;
type Store = {
  cart: Cart; add: (id: string, d: number) => void; clear: () => void;
  q: string; setQ: (v: string) => void; cat: string; setCat: (v: string) => void;
  open: boolean; setOpen: (v: boolean) => void;
};
const Ctx = createContext<Store | null>(null);

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error('Wrap the app in StoreProvider');
  return c;
}

export function useTotals() {
  const { cart } = useStore();
  const items = Object.entries(cart).flatMap(([id, n]) => {
    const p = PRODUCTS.find((x) => x.id === id);
    return p && n > 0 ? [{ p, n }] : [];
  });
  const sub = items.reduce((a, x) => a + x.p.p * x.n, 0);
  const count = items.reduce((a, x) => a + x.n, 0);
  const shops = Array.from(new Set(items.map((x) => x.p.s)));
  const fee = shops.reduce((a, id) => a + (shopById(id)?.f ?? 0), 0);
  const service = items.length ? SERVICE_CHARGE : 0;
  return { items, sub, count, shops, fee, service, total: sub + fee + service };
}

export function Reveal({ children, i = 0 }: { children: ReactNode; i?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect(); }
    }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={'rv' + (on ? ' in' : '')} style={{ transitionDelay: `${Math.min(i, 5) * 70}ms` }}>{children}</div>;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>({});
  const [ready, setReady] = useState(false);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const s = localStorage.getItem('pgmart');
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (s) setCart(JSON.parse(s));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem('pgmart', JSON.stringify(cart)); } catch {}
  }, [cart, ready]);

  const add = (id: string, d: number) =>
    setCart((c) => {
      const n = Math.max(0, (c[id] ?? 0) + d);
      const next = { ...c };
      if (n) next[id] = n; else delete next[id];
      return next;
    });

  return (
    <Ctx.Provider value={{ cart, add, clear: () => setCart({}), q, setQ, cat, setCat, open, setOpen }}>
      {children}
      <CartDrawer />
      <CartBar />
    </Ctx.Provider>
  );
}

export function Pic({ src, alt, emoji, pos = 'center', sizes = '(max-width: 720px) 50vw, 320px' }: { src?: string; alt: string; emoji: string; pos?: string; sizes?: string }) {
  const [bad, setBad] = useState(false);
  if (!src || bad) return <>{emoji}</>;
  return <Image src={src} alt={alt} fill sizes={sizes} style={{ objectFit: 'cover', objectPosition: pos }} onError={() => setBad(true)} />;
}

export function Qty({ id }: { id: string }) {
  const { cart, add } = useStore();
  const n = cart[id] ?? 0;
  if (!n) return <button className="add" aria-label="Add one" onClick={() => add(id, 1)}>+</button>;
  return (
    <span className="st">
      <button aria-label="Remove one" onClick={() => add(id, -1)}>−</button>
      <i key={n}>{n}</i>
      <button aria-label="Add one" onClick={() => add(id, 1)}>+</button>
    </span>
  );
}

export function Header() {
  const { q, setQ, cat, setCat, setOpen } = useStore();
  const { count } = useTotals();
  const router = useRouter();
  const path = usePathname();
  const [sm, setSm] = useState(false);
  useEffect(() => {
    const f = () => setSm(window.scrollY > 24);
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  const goHome = () => { if (path !== '/') router.push('/'); };
  return (
    <header className={'hd' + (sm ? ' sm' : '')}>
      <div className="wrap">
        <div className="top">
          <div className="loc"><small>Delivering to</small><b>📍 Pearl Gardens Estate</b></div>
          <div className="act">
            <Link href="/orders" className="cb" aria-label="My orders">🧾</Link>
            <button className="cb" aria-label="Open cart" onClick={() => setOpen(true)}>
              🛍{count > 0 && <i key={count}>{count}</i>}
            </button>
          </div>
        </div>
        <input className="sr" type="search" value={q} placeholder="Search shops, products, meals…" aria-label="Search"
          onChange={(e) => { setQ(e.target.value); goHome(); }} />
        <div className="chips">
          {CATS.map((c) => (
            <button key={c} className={'chip' + (c === cat ? ' on' : '')} onClick={() => { setCat(c); goHome(); }}><span>{CAT_ICON[c] ?? '🏪'}</span>{c}</button>
          ))}
        </div>
      </div>
    </header>
  );
}

export function useMinute() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const t0 = setTimeout(tick, 0);
    const t = setInterval(tick, 30000);
    return () => { clearTimeout(t0); clearInterval(t); };
  }, []);
  return now;
}

export function OpenStatus({ s }: { s: Shop }) {
  const now = useMinute();
  const st = now ? shopStatus(s, now) : null;
  if (!st) return null;
  return <span className={'stat ' + (st.open ? 'on' : 'off')}>{st.label}</span>;
}

export function ShopMenu({ shopId }: { shopId: string }) {
  const shop = shopById(shopId);
  const items = PRODUCTS.filter((p) => p.s === shopId);
  const sections = Array.from(new Set(items.map((p) => p.c)));
  const [sec, setSec] = useState(sections[0]);
  if (!shop) return null;
  return (
    <>
      <div className="tabs">
        {sections.map((c) => (
          <button key={c} className={'chip' + (c === sec ? ' on' : '')} onClick={() => setSec(c)}>
            {c} <em>{items.filter((p) => p.c === c).length}</em>
          </button>
        ))}
      </div>
      {items.filter((p) => p.c === sec).map((p, i) => (
        <Reveal key={p.id} i={i}>
          <div className="row">
            <div className="ph" style={gs(shop)}><Pic src={photo(p.id)} alt={p.n} emoji={p.e} /></div>
            <div className="t"><b>{p.n}</b>{p.d && <div className="mu">{p.d}</div>}<div className="mu">{fmt(p.p)}</div></div>
            <Qty id={p.id} />
          </div>
        </Reveal>
      ))}
    </>
  );
}

function ShopCard({ s }: { s: Shop }) {
  return (
    <Link href={`/shops/${s.id}`} className="card">
      <div className="ph" style={gs(s)}>
        {s.img ? <Pic src={s.img} alt={s.n} emoji={s.e} pos="50% 12%" /> : <span className="em">{s.e}</span>}
        <span className="pill l">{s.t}</span>
        {s.r && <span className="pill r">★ {s.r}</span>}
      </div>
      <div className="ci">
        <b>{s.n}</b>
        <div className="meta"><span>{s.c}</span><OpenStatus s={s} /></div>
      </div>
    </Link>
  );
}

function ProductCard({ p }: { p: Product }) {
  const s = shopById(p.s)!;
  return (
    <div className="card pc">
      <div className="ph" style={gs(s)}><Pic src={photo(p.id)} alt={p.n} emoji={p.e} /></div>
      <div className="ci">
        <b>{p.n}</b><small>{s.n}</small>{p.d && <small>{p.d}</small>}
        <div className="pr"><span>{fmt(p.p)}</span><Qty id={p.id} /></div>
      </div>
    </div>
  );
}

export function HomeView() {
  const { q, cat } = useStore();
  const t = q.trim().toLowerCase();
  const m = (x: string) => x.toLowerCase().includes(t);
  const shops = SHOPS.filter((s) =>
    (cat === 'All' || s.c === cat) && (!t || m(s.n + ' ' + s.c) || PRODUCTS.some((p) => p.s === s.id && m(p.n))));
  const prods = t ? PRODUCTS.filter((p) => (cat === 'All' || shopById(p.s)?.c === cat) && m(p.n + ' ' + (shopById(p.s)?.n ?? ''))) : [];
  return (
    <>
      {!t && (
        <section className="ban">
          <h1>Everything you need, delivered in the estate.</h1>
          <p>Groceries, meals, and pharmacy items from shops right here in Pearl Gardens.</p>
          <a className="cta" href="#shops">Browse shops</a>
        </section>
      )}
      {!shops.length && !prods.length && (
        <div className="empty"><h3>No matches found</h3><p>Try a different word, or clear the search to see all shops.</p></div>
      )}
      {shops.length > 0 && (
        <>
          <div className="sec" id="shops"><h2>Shops near you</h2><span>{shops.length} open now</span></div>
          <div className="gd">{shops.map((s, i) => <Reveal key={s.id} i={i}><ShopCard s={s} /></Reveal>)}</div>
        </>
      )}
      {prods.length > 0 && (
        <>
          <div className="sec"><h2>Matching items</h2><span>{prods.length} items</span></div>
          <div className="gd">{prods.map((p, i) => <Reveal key={p.id} i={i}><ProductCard p={p} /></Reveal>)}</div>
        </>
      )}
    </>
  );
}

function CartDrawer() {
  const { open, setOpen, clear } = useStore();
  const t = useTotals();
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, setOpen]);
  return (
    <>
      <div className={'ov' + (open ? ' open' : '')} onClick={() => setOpen(false)} />
      <aside className={'dr' + (open ? ' open' : '')} aria-label="Cart">
        <div className="dh"><h2>Your cart</h2><button className="x" aria-label="Close cart" onClick={() => setOpen(false)}>✕</button></div>
        <div className="db">
          {t.items.length === 0 && (
            <div className="empty"><h3>Your cart is empty</h3><p>Add items from any shop and they will show up here.</p></div>
          )}
          {t.items.map(({ p, n }) => {
            const s = shopById(p.s)!;
            return (
              <div className="row" key={p.id}>
                <div className="ph" style={gs(s)}><Pic src={photo(p.id)} alt={p.n} emoji={p.e} /></div>
                <div className="t"><b>{p.n}</b><div className="mu">{s.n} · {fmt(p.p * n)}</div></div>
                <Qty id={p.id} />
              </div>
            );
          })}
        </div>
        {t.items.length > 0 && (
          <div className="df">
            <div className="ln"><span>Subtotal</span><span>{fmt(t.sub)}</span></div>
            <div className="ln"><span>Delivery fee</span><span>{fmt(t.fee)}</span></div>
            <div className="ln"><span>Service charge</span><span>{fmt(t.service)}</span></div>
            <div className="ln tot"><span>Total</span><span>{fmt(t.total)}</span></div>
            <Link href="/checkout" className="go" onClick={() => setOpen(false)}>Checkout</Link>
            <button className="clr" onClick={clear}>Clear cart</button>
          </div>
        )}
      </aside>
    </>
  );
}

function CartBar() {
  const { open, setOpen } = useStore();
  const { count, sub } = useTotals();
  return (
    <button className={'bar' + (count > 0 && !open ? ' show' : '')} onClick={() => setOpen(true)}>
      <span>{count} {count === 1 ? 'item' : 'items'} · View cart</span><span>{fmt(sub)}</span>
    </button>
  );
}
