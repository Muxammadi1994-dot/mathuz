import 'server-only';
import { checkAnswer, type AnswerCheck, type CheckResult } from '@mathuz/content';
import { env } from './env';
import { mapLimit } from './concurrency';

/**
 * Checks an answer with the SymPy verifier service; falls back to the built-in TypeScript checker
 * when the service is not configured or does not answer within the timeout.
 */
export async function verifyAnswer(
  check: AnswerCheck,
  response: string,
): Promise<CheckResult & { engine: 'sympy' | 'ts' }> {
  const url = env().VERIFIER_URL;
  if (url && check.kind !== 'choice') {
    try {
      const res = await fetch(`${url}/check`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ check, response: response.slice(0, 300) }),
        signal: AbortSignal.timeout(1500),
      });
      if (res.ok) return { ...((await res.json()) as CheckResult), engine: 'sympy' };
    } catch {
      // fall through to local checker
    }
  }
  return { ...checkAnswer(check, response), engine: 'ts' };
}

/** How many answers of one submission are checked by the verifier at the same time. */
export const GRADE_CONCURRENCY = 6;

/**
 * Grades many answers (exam / mock / homework submission) with bounded concurrency; results keep the input order.
 * An empty response is wrong without asking the verifier.
 */
export async function verifyResponses(
  items: { check: AnswerCheck; response: string }[],
  limit = GRADE_CONCURRENCY,
): Promise<boolean[]> {
  return mapLimit(items, limit, async ({ check, response }) =>
    response ? (await verifyAnswer(check, response)).correct : false,
  );
}
