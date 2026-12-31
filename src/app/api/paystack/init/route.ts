import { shopStatus } from '@/lib/data';
import { admin, paystackKey } from '@/lib/server/paystack';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(req: Request) {
  try {
    const { orderId } = (await req.json()) as { orderId?: string };
    if (!orderId || !UUID.test(orderId)) return Response.json({ error: 'Invalid order' }, { status: 400 });

    const db = admin();
    const { data: o } = await db.from('orders').select('id, code, total, payment_status, shop_id').eq('id', orderId).single();
    if (!o) return Response.json({ error: 'Order not found' }, { status: 404 });
    if (o.payment_status === 'paid') return Response.json({ paid: true });

    // No payment while the shop is closed. Hours come from the database and the clock is the server's.
    const { data: shop } = await db.from('shops').select('name, opens, closes, is_active').eq('id', o.shop_id).single();
    if (!shop) throw new Error('Could not check the shop opening hours');
    const hours = { open: String(shop.opens).slice(0, 5), close: String(shop.closes).slice(0, 5) };
    const status = shopStatus({ id: o.shop_id, n: shop.name, c: '', e: '', t: '', f: 0, g: ['', ''], hours }, new Date());
    if (!shop.is_active || !status?.open) {
      return Response.json({ error: `${shop.name} is closed. Please try again when it is open.` }, { status: 409 });
    }

    // The amount always comes from the database, never from the browser.
    const reference = `${o.code}-${Math.random().toString(36).slice(2, 8)}`;
    const origin = new URL(req.url).origin;
    const res = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: { Authorization: `Bearer ${paystackKey()}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        // Paystack requires an email address; customers are not asked for one.
        email: `${String(o.code).toLowerCase()}@example.com`,
        amount: o.total * 100,
        currency: 'NGN',
        reference,
        callback_url: `${origin}/orders`,
        metadata: { order_id: o.id, code: o.code },
      }),
    });
    const j = (await res.json()) as { status: boolean; message?: string; data?: { authorization_url: string } };
    if (!j.status || !j.data) return Response.json({ error: j.message ?? 'Could not start payment' }, { status: 502 });
    return Response.json({ url: j.data.authorization_url });
  } catch (e) {
    console.error('Could not start the payment:', e);
    return Response.json({ error: e instanceof Error ? e.message : 'Payment error' }, { status: 500 });
  }
}
