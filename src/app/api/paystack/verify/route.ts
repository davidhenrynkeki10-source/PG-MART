import { markPaid } from '@/lib/server/paystack';

export async function POST(req: Request) {
  try {
    const { reference } = (await req.json()) as { reference?: string };
    if (!reference || !/^[\w.=-]{4,100}$/.test(reference)) return Response.json({ paid: false }, { status: 400 });
    return Response.json(await markPaid(reference, new URL(req.url).origin));
  } catch (e) {
    console.error('Payment check failed:', e);
    return Response.json({ paid: false, reason: 'error' }, { status: 500 });
  }
}
