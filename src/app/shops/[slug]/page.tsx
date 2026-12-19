import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Qty, Reveal } from '@/components/store';
import { PRODUCTS, SHOPS, fmt, gs, shopById } from '@/lib/data';

export function generateStaticParams() {
  return SHOPS.map((s) => ({ slug: s.id }));
}

export default async function ShopPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = shopById(slug);
  if (!s) notFound();
  return (
    <>
      <Link href="/" className="back">← All shops</Link>
      <section className="sh">
        <div className="ph" style={gs(s)}>{s.e}</div>
        <div className="ci">
          <h1>{s.n}</h1>
          <div className="meta"><span>{s.c}</span><span>{s.t}</span><span>Delivery <em>{fmt(s.f)}</em></span><span>★ <em>{s.r}</em></span></div>
        </div>
      </section>
      <div className="sec"><h2>Menu</h2></div>
      {PRODUCTS.filter((p) => p.s === s.id).map((p, i) => (
        <Reveal key={p.id} i={i}><div className="row">
          <div className="ph" style={gs(s)}>{p.e}</div>
          <div className="t"><b>{p.n}</b><div className="mu">{fmt(p.p)}</div></div>
          <Qty id={p.id} />
        </div></Reveal>
      ))}
    </>
  );
}
