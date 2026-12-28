import { createHmac, timingSafeEqual } from 'crypto';
import { markPaid, paystackKey } from '@/lib/server/paystack';

// Paystack calls this after a payment. Only requests signed with your secret key are accepted.
export async function POST(req: Request) {
  const raw = await req.text();
  const sig = Buffer.from(req.headers.get('x-paystack-signature') ?? '');
  const expected = Buffer.from(createHmac('sha512', paystackKey()).update(raw).digest('hex'));
  if (sig.length !== expected.length || !timingSafeEqual(sig, expected)) {
    return new Response('Invalid signature', { status: 401 });
  }
  try {
    const evt = JSON.parse(raw) as { event?: string; data?: { reference?: string } };
    if (evt.event === 'charge.success' && evt.data?.reference) {
      await markPaid(evt.data.reference, new URL(req.url).origin);
    }
  } catch {}
  return new Response('ok');
}
