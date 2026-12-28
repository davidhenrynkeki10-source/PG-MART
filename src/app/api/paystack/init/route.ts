import { admin, paystackKey } from '@/lib/server/paystack';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const { orderId, email } = (await req.json()) as { orderId?: string; email?: string };
    if (!orderId || !UUID.test(orderId)) return Response.json({ error: 'Invalid order' }, { status: 400 });

    const db = admin();
    const { data: o } = await db.from('orders').select('id, code, total, payment_status').eq('id', orderId).single();
    if (!o) return Response.json({ error: 'Order not found' }, { status: 404 });
    if (o.payment_status === 'paid') return Response.json({ paid: true });

    // The amount always comes from the database, never from the browser.
    const reference = `${o.code}-${Math.random().toString(36).slice(2, 8)}`;
    const origin = new URL(req.url).origin;
    const res = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: { Authorization: `Bearer ${paystackKey()}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email && EMAIL.test(email) ? email : `${String(o.code).toLowerCase()}@example.com`,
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
