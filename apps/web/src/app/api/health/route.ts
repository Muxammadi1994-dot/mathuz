import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { WORKER_HEARTBEAT_KEY, WORKER_HEARTBEAT_MS } from '@/lib/jobs/queue';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Check = { ok: boolean; [k: string]: unknown };

async function verifier(): Promise<Check> {
  const url = process.env.VERIFIER_URL;
  if (!url) return { ok: true, status: 'not configured' };
  const t = Date.now();
  try {
    const r = await fetch(`${url}/health`, {
      signal: AbortSignal.timeout(2000),
      cache: 'no-store',
    });
    return { ok: r.ok, status: r.ok ? 'ok' : `http ${r.status}`, ms: Date.now() - t };
  } catch (e) {
    return { ok: false, status: e instanceof Error ? e.message : 'unreachable' };
  }
}

async function worker(): Promise<Check> {
  const row = await db.appSetting.findUnique({ where: { key: WORKER_HEARTBEAT_KEY } });
  // no worker has ever run here (e.g. a serverless deployment): nothing to report
  if (!row) return { ok: true, status: 'no heartbeat yet' };
  const ageS = Math.round((Date.now() - row.updatedAt.getTime()) / 1000);
  // a few missed beats are tolerated (restart, slow database)
  const ok = ageS * 1000 < WORKER_HEARTBEAT_MS * 6;
  return { ok, status: ok ? 'ok' : 'no heartbeat', lastHeartbeatAgoS: ageS };
}

/**
 * Liveness + dependency report (Docker, Caddy, deploy/update.sh and deploy/healthcheck.sh use it).
 * The status is 200 whenever the database answers — the site works then, even with a slow verifier
 * (answers fall back to the built-in checker) or a stopped worker; `ok: false` in the body flags those.
 */
export async function GET() {
  try {
    await db.$queryRaw`SELECT 1`;
  } catch {
    return NextResponse.json({ ok: false, db: { ok: false } }, { status: 503 });
  }
  const [v, w] = await Promise.all([
    verifier(),
    worker().catch((): Check => ({ ok: false, status: 'check failed' })),
  ]);
  return NextResponse.json({ ok: v.ok && w.ok, db: { ok: true }, verifier: v, worker: w });
}
