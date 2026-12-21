import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Pic, Qty, Reveal } from '@/components/store';
import { PRODUCTS, SHOPS, fmt, gs, photo, shopById } from '@/lib/data';

export function generateStaticParams() {
  return SHOPS.map((s) => ({ slug: s.id }));
}

export default function ShopPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="empty">Loading menu…</div>}>
      <ShopContent params={params} />
    </Suspense>
  );
}

async function ShopContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = shopById(slug);
  if (!s) notFound();
  return (
    <>
      <Link href="/" className="back">← All shops</Link>
      <section className="sh">
        <div className="ph" style={gs(s)}><Pic src={s.img} alt={s.n} emoji={s.e} pos="50% 12%" sizes="(max-width: 1080px) 100vw, 1080px" /></div>
        <div className="ci">
          <h1>{s.n}</h1>
          <div className="meta"><span>{s.c}</span><span>{s.t}</span>{s.r && <span>★ <em>{s.r}</em></span>}</div>
        </div>
      </section>
      {PRODUCTS.filter((p) => p.s === s.id).map((p, i, a) => (
        <Reveal key={p.id} i={i}>{(i === 0 || a[i - 1].c !== p.c) && <div className="sec"><h2>{p.c}</h2></div>}<div className="row">
          <div className="ph" style={gs(s)}><Pic src={photo(p.id)} alt={p.n} emoji={p.e} /></div>
          <div className="t"><b>{p.n}</b><div className="mu">{fmt(p.p)}</div></div>
          <Qty id={p.id} />
        </div></Reveal>
      ))}
    </>
  );
}
