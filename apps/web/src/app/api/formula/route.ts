import { NextResponse, type NextRequest } from 'next/server';
import { texToSvg } from '@/lib/formula-svg';

export const runtime = 'nodejs';

/** LaTeX → standalone SVG (MathJax, no external fonts) for inserting formulas on the whiteboard. */
export function GET(req: NextRequest) {
  const tex = req.nextUrl.searchParams.get('tex') ?? '';
  if (!tex || tex.length > 500) return NextResponse.json({ error: 'bad_request' }, { status: 400 });
  const color = /^#[0-9a-f]{6}$/i.test(req.nextUrl.searchParams.get('color') ?? '')
    ? req.nextUrl.searchParams.get('color')!
    : '#1e1e1e';
  try {
    return new NextResponse(texToSvg(tex, color), {
      headers: { 'content-type': 'image/svg+xml', 'cache-control': 'public, max-age=86400' },
    });
  } catch {
    return NextResponse.json({ error: 'bad_tex' }, { status: 400 });
  }
}
