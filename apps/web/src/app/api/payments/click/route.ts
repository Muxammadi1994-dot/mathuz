import { NextResponse } from 'next/server';
import { handleClick } from '@/lib/payments/click';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Click SHOP API endpoint: both the "Prepare URL" and the "Complete URL" of the service. */
export async function POST(req: Request) {
  const form = new URLSearchParams((await req.text()).slice(0, 20_000));
  return NextResponse.json(await handleClick(Object.fromEntries(form)));
}
