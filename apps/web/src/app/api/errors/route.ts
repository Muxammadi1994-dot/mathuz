import type { NextRequest } from 'next/server';
import { z } from 'zod';
import { recordError } from '@/lib/errors';
import { clientIp, rateLimit } from '@/lib/rate-limit';

export const runtime = 'nodejs';

const MAX_BODY = 8_000;
const schema = z.object({
  message: z.string().min(1).max(500),
  stack: z.string().max(3000).default(''),
  path: z.string().max(500).default(''),
});

/** Errors in visitors' browsers (sent by the script in lib/client-errors.ts). Always answers 204. */
export async function POST(req: NextRequest) {
  const done = new Response(null, { status: 204 });
  // only from our own pages, and not many from one address
  const origin = req.headers.get('origin');
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host');
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return done;
  if (!rateLimit(`errors:${clientIp(req.headers)}`, 30, 3_600_000)) return done;
  const text = await req.text().catch(() => '');
  if (text.length > MAX_BODY) return done;
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return done;
  }
  const d = schema.safeParse(json);
  if (d.success)
    await recordError({
      source: 'client',
      error: { message: d.data.message, stack: d.data.stack },
      path: d.data.path,
    });
  return done;
}
