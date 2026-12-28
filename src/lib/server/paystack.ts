import { createClient } from '@supabase/supabase-js';

// Server-only helpers (used by the /api/paystack routes). Never import this file in a page or component.
const clean = (v?: string) => v?.trim().replace(/^["']|["']$/g, '');
const naira = (n: number) => '₦' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

export function admin() {
  const url = clean(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const key = clean(process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (!url || !key) throw new Error('The server is missing the Supabase keys');
  return createClient(new URL(url).origin, key, { auth: { persistSession: false } });
}

export function paystackKey() {
  const k = clean(process.env.PAYSTACK_SECRET_KEY);
  if (!k) throw new Error('The server is missing the Paystack key');
  return k;
}

// Sends a message to the rider's Telegram. Does nothing if Telegram is not set up.
async function notifyRider(text: string) {
  const token = clean(process.env.TELEGRAM_BOT_TOKEN);
  const chat = clean(process.env.TELEGRAM_CHAT_ID);
  if (!token || !chat) return;
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text }),
    });
  } catch {}
}

// Sends a push notification through the free ntfy app. Does nothing if NTFY_TOPIC is not set.
async function notifyNtfy(title: string, body: string, click: string) {
  const topic = clean(process.env.NTFY_TOPIC);
  if (!topic) return;
  try {
    await fetch(`https://ntfy.sh/${encodeURIComponent(topic)}`, {
      method: 'POST',
      headers: { Title: title, Click: click, Tags: 'shopping_cart', Priority: 'high' },
      body,
    });
  } catch {}
}

type Verify = {
  status: boolean;
  message?: string;
  data?: { status: string; amount: number; currency: string; fees?: number; requested_amount?: number; metadata?: { order_id?: string } };
};

// Asks Paystack whether the payment really succeeded, then marks the order paid (once) and notifies the rider.
export async function markPaid(reference: string, origin: string): Promise<{ paid: boolean; reason?: string }> {
  const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${paystackKey()}` },
    cache: 'no-store',
  });
  const v = (await res.json()) as Verify;
  if (!v.status) {
    console.error('Paystack verify failed:', v.message ?? res.status);
    return { paid: false, reason: 'error' };
  }
  if (v.data?.status !== 'success') {
    console.warn(`Paystack says ${reference} is "${v.data?.status ?? 'unknown'}", not paid`);
    return { paid: false, reason: 'not_paid' };
  }
  const orderId = v.data.metadata?.order_id;
  if (!orderId) {
    console.error('Paystack payment has no order id in its metadata:', reference);
    return { paid: false, reason: 'error' };
  }

  const db = admin();
  const { data: o } = await db.from('orders').select('*, order_items(*)').eq('id', orderId).single();
  if (!o) {
    console.error('Order not found for payment', reference);
    return { paid: false, reason: 'error' };
  }
  // Paystack can add its own fee on top of the order amount, so compare what was REQUESTED, not what was charged.
  const net = v.data.requested_amount ?? v.data.amount - (v.data.fees ?? 0);
  if (v.data.currency !== 'NGN' || net < o.total * 100) {
    console.error(`Payment ${reference}: ${net} ${v.data.currency} received, order total is ${o.total * 100} NGN`);
    return { paid: false, reason: 'error' };
  }

  const { data: changed } = await db
    .from('orders')
    .update({ payment_status: 'paid', payment_ref: reference })
    .eq('id', o.id)
    .neq('payment_status', 'paid')
    .select('id');

  if (changed && changed.length > 0) {
    const { data: shop } = await db.from('shops').select('name').eq('id', o.shop_id).single();
    const items = (o.order_items as { name: string; qty: number }[]).map((i) => `${i.qty} × ${i.name}`);
    const full = [
      `🆕 New paid order ${o.code}`,
      shop?.name ?? o.shop_id,
      '',
      ...items,
      '',
      `Total paid: ${naira(o.total)}`,
      `${o.delivery_name ?? ''} · ${o.delivery_phone}`,
      o.delivery_address,
      o.notes ? `Note: ${o.notes}` : '',
      '',
      `Open the rider screen: ${origin}/rider`,
    ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
    // The phone alert leaves out the customer's phone number and address; tap it to open the rider screen.
    const short = [shop?.name ?? o.shop_id, ...items, `Total paid: ${naira(o.total)}`, 'Tap to open the rider screen'].join('\n');
    await Promise.all([notifyRider(full), notifyNtfy(`New paid order ${o.code}`, short, `${origin}/rider`)]);
  }
  return { paid: true };
}
