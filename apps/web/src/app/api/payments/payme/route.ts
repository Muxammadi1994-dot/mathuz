import { NextResponse } from 'next/server';
import { handlePayme } from '@/lib/payments/payme';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Payme Merchant API endpoint (set it as the cash desk's "Endpoint URL"). */
export async function POST(req: Request) {
  return NextResponse.json(
    await handlePayme((await req.text()).slice(0, 20_000), req.headers.get('authorization')),
  );
}
