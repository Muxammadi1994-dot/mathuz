import 'server-only';
import { env } from './env';

/**
 * Re-computes a numeric result with the SymPy verifier.
 * true/false — it agrees or not; null — not checkable (no number, no verifier, expression not understood).
 */
export async function checkNumeric(verify: string, numeric: string): Promise<boolean | null> {
  const url = env().VERIFIER_URL;
  if (!url || !verify.trim() || !numeric.trim()) return null;
  try {
    const r = await fetch(`${url}/verify`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        verify: verify.slice(0, 300),
        expected: numeric.trim(),
        tolerance: 1e-3,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!r.ok) return null;
    return ((await r.json()) as { match: boolean }).match;
  } catch {
    return null;
  }
}

/** The facts SymPy rejects, as repair notes for the writer. */
export async function rejectedFacts(
  facts: { what: string; value: string; verify: string }[] | undefined,
): Promise<string[]> {
  if (!facts?.length) return [];
  const checks = await Promise.all(
    facts.slice(0, 30).map(async (f) => ({ f, ok: await checkNumeric(f.verify, f.value) })),
  );
  return checks
    .filter((c) => c.ok === false)
    .map(
      (c) =>
        `math check failed — ${c.f.what}: the lesson says ${c.f.value}, but SymPy computes "${c.f.verify}" differently; recompute it and fix the lesson (and the fact)`,
    );
}
