import 'server-only';
import type { Prisma } from '@prisma/client';
import type { AiGeneratedQuestion } from '@mathuz/ai';
import type { Localized, Question } from '@mathuz/content';
import { localizeMath, parseNumber } from '@mathuz/content';
import { db } from '../db';
import { env } from '../env';

/**
 * Recomputes an AI question's answer with the SymPy verifier (SPEC 4).
 * Returns true/false, or null when no verifier is configured/reachable (→ the question stays a draft).
 */
export async function verifyGenerated(q: AiGeneratedQuestion): Promise<boolean | null> {
  if (q.type === 'expression') return true; // equivalence-checked at answer time
  const expected =
    q.type === 'multiple_choice'
      ? q.choices?.find((c) => c.id === q.answer)?.text.replace(/\$/g, '')
      : q.answer;
  if (!expected) return false;
  const url = env().VERIFIER_URL;
  if (!url) return null;
  try {
    const r = await fetch(`${url}/verify`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ verify: q.verify, expected, tolerance: 1e-3 }),
      signal: AbortSignal.timeout(5000),
    });
    if (!r.ok) return false;
    return ((await r.json()) as { match: boolean }).match;
  } catch {
    return null;
  }
}

const localizeL = (t: Localized): Localized => ({
  uz: localizeMath(t.uz, 'uz'),
  ru: localizeMath(t.ru, 'ru'),
  en: t.en,
});

/** A language-neutral choice text becomes a Localized one when uz / ru notation differs (as in the bank). */
function localizeChoice(text: string): string | Localized {
  const uz = localizeMath(text, 'uz');
  const ru = localizeMath(text, 'ru');
  return uz === text && ru === text ? text : { uz, ru, en: text };
}

/**
 * The bank's uz / ru notation for AI-written texts: tg / ctg, EKUB / НОД, decimal comma, "(2; -4)" tuples.
 * English is left unchanged; answers and answer checks stay in machine form.
 */
export function localizeGenerated(
  q: AiGeneratedQuestion,
): Pick<Question, 'stem' | 'choices' | 'solutionSteps' | 'hints'> {
  return {
    stem: localizeL(q.stem),
    choices: q.choices?.map((c) => ({ id: c.id, text: localizeChoice(c.text) })),
    solutionSteps: {
      uz: q.solutionSteps.uz.map((t) => localizeMath(t, 'uz')),
      ru: q.solutionSteps.ru.map((t) => localizeMath(t, 'ru')),
      en: q.solutionSteps.en,
    },
    hints: q.hints.map(localizeL),
  };
}

export function toQuestion(
  q: AiGeneratedQuestion,
  id: string,
  skillId: string,
  tags: string[],
  status: Question['reviewStatus'],
): Question {
  const num = parseNumber(q.answer) ?? Number.NaN;
  return {
    id,
    skillId,
    difficulty: q.difficulty,
    type: q.type,
    ...localizeGenerated(q),
    answer: q.answer,
    answerCheck:
      q.type === 'multiple_choice'
        ? { kind: 'choice', value: q.answer }
        : q.type === 'expression'
          ? { kind: 'expression', value: q.answer, variables: ['x'] }
          : { kind: 'numeric', value: num, tolerance: Number.isInteger(num) ? 1e-6 : 0.001 },
    tags,
    source: 'generated',
    reviewStatus: status,
  };
}

export async function insertQuestions(qs: Question[]) {
  for (const q of qs) {
    await db.question.create({
      data: {
        id: q.id,
        skillId: q.skillId,
        difficulty: q.difficulty,
        type: q.type,
        stem: q.stem as Prisma.InputJsonValue,
        choices: (q.choices ?? undefined) as Prisma.InputJsonValue | undefined,
        answer: q.answer,
        answerCheck: q.answerCheck as Prisma.InputJsonValue,
        solutionSteps: q.solutionSteps as Prisma.InputJsonValue,
        hints: q.hints as Prisma.InputJsonValue,
        tags: q.tags,
        source: 'generated',
        reviewStatus: q.reviewStatus,
      },
    });
  }
}

/** Verifies AI questions; mismatches are dropped, unverifiable ones become drafts. */
export async function acceptGenerated(
  qs: AiGeneratedQuestion[],
  skillId: string,
  idPrefix: string,
  tags: string[],
) {
  const out: Question[] = [];
  for (const [i, q] of qs.entries()) {
    const ok = await verifyGenerated(q);
    if (ok === false) continue;
    out.push(toQuestion(q, `${idPrefix}-${i}`, skillId, tags, ok ? 'auto_verified' : 'draft'));
  }
  await insertQuestions(out);
  return {
    accepted: out.length,
    dropped: qs.length - out.length,
    drafts: out.filter((q) => q.reviewStatus === 'draft').length,
  };
}
