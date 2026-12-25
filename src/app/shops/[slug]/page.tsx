import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { OpenStatus, Pic, ShopMenu } from '@/components/store';
import { SHOPS, gs, hoursText, shopById } from '@/lib/data';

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
        <div className="ph" style={gs(s)}>
          <Pic src={s.img} alt={s.n} emoji={s.e} pos="50% 12%" sizes="(max-width: 1080px) 100vw, 1080px" />
        </div>
        <div className="ci">
          <h1>{s.n}</h1>
          <div className="meta"><span>{s.c}</span><span>{s.t}</span>{s.r && <span>★ <em>{s.r}</em></span>}</div>
          <div className="meta"><OpenStatus s={s} />{s.hours && <span>{hoursText(s)}</span>}</div>
        </div>
      </section>
      <ShopMenu shopId={s.id} />
    </>
  );
}
