import { NextResponse, type NextRequest } from 'next/server';
import { MAX_TEX_LENGTH, texToSvg } from '@/lib/formula-svg';
import { rateLimit } from '@/lib/rate-limit';

export const runtime = 'nodejs';

/** The SVG is served same-origin, so it must never be able to run script or load anything. */
const SECURITY_HEADERS = {
  'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'",
  'x-content-type-options': 'nosniff',
};

function clientIp(req: NextRequest): string {
  return (
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip')?.trim() ||
    'unknown'
  );
}

function error(code: string, status: number) {
  return NextResponse.json({ error: code }, { status, headers: SECURITY_HEADERS });
}

/** LaTeX → standalone SVG (MathJax, no external fonts) for inserting formulas on the whiteboard. */
export function GET(req: NextRequest) {
  const tex = req.nextUrl.searchParams.get('tex') ?? '';
  if (!tex || tex.length > MAX_TEX_LENGTH) return error('bad_request', 400);
  if (!rateLimit(`formula:${clientIp(req)}`, 120, 60_000)) return error('too_many_requests', 429);
  const color = /^#[0-9a-f]{6}$/i.test(req.nextUrl.searchParams.get('color') ?? '')
    ? req.nextUrl.searchParams.get('color')!
    : '#1e1e1e';
  try {
    return new NextResponse(texToSvg(tex, color), {
      headers: {
        ...SECURITY_HEADERS,
        'content-type': 'image/svg+xml',
        'cache-control': 'public, max-age=86400',
      },
    });
  } catch {
    return error('bad_tex', 400);
  }
}
