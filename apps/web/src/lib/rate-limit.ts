/**
 * Small in-memory fixed-window limiter (per server instance). Good enough to slow down password guessing;
 * for multi-instance deployments put a shared limiter (e.g. Upstash/Redis or Supabase) in front.
 */
const buckets = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  const b = buckets.get(key);
  if (!b || b.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    if (buckets.size > 10_000)
      for (const [k, v] of buckets) if (v.resetAt <= now) buckets.delete(k);
    return true;
  }
  b.count++;
  return b.count <= limit;
}

/** The visitor's IP behind Caddy (X-Forwarded-For / X-Real-IP), for per-IP limits. */
export function clientIp(h: Headers): string {
  return (h.get('x-forwarded-for')?.split(',')[0] ?? h.get('x-real-ip') ?? 'local').trim();
}
