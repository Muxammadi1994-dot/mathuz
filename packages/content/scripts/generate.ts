/**
 * AI content generation pipeline (SPEC §4):
 *   1. Claude (AI_MODEL_CONTENT) writes questions for a skill as structured JSON.
 *   2. The verifier service recomputes each answer with SymPy (`verify` expression).
 *   3. Mismatches are dropped and regenerated (up to --rounds).
 *   4. Passing questions are saved with review_status="auto_verified" into data/generated/<skill>.json;
 *      `pnpm db:seed` imports them and they appear in the admin review queue.
 *
 * Usage: pnpm --filter @mathuz/content generate -- --skill sat-alg-systems --count 5 --difficulty 3
 * Works with MOCK_AI=true (uses the template generator as the "model").
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { generateQuestions, getAiProvider, type AiGeneratedQuestion } from '@mathuz/ai';
import { Rng } from '../src/gen/rng';
import type { Draft, Level } from '../src/gen/types';
import { allSatSkills } from '../src/sat';
import { grade6Unit } from '../src/tracks/grade6';
import type { Question } from '../src/schema';
import { parseNumber } from '../src/check';

const { values } = parseArgs({
  options: {
    skill: { type: 'string' },
    count: { type: 'string', default: '5' },
    difficulty: { type: 'string', default: '3' },
    rounds: { type: 'string', default: '3' },
    'allow-unverified': { type: 'boolean', default: false },
  },
});

const skills = [...allSatSkills, ...grade6Unit.topics.flatMap((t) => t.skills)];
const skill = skills.find((s) => s.id === values.skill);
if (!skill) {
  console.error(`Unknown --skill. Available: ${skills.map((s) => s.id).join(', ')}`);
  process.exit(1);
}
const count = Number(values.count);
const difficulty = Number(values.difficulty);
const level: Level = difficulty <= 2 ? 'easy' : difficulty >= 4 ? 'hard' : 'medium';
const verifierUrl = process.env.VERIFIER_URL || 'http://localhost:8001';

function mockSample(): AiGeneratedQuestion[] {
  const seed = Date.now();
  return Array.from({ length: count }, (_, i) => {
    const d = skill!.templates[level](new Rng(`${seed}:${i}`), level) as Draft & {
      verify?: string;
      verifyTarget?: string;
    };
    const letters = ['A', 'B', 'C', 'D'] as const;
    return {
      type: d.type === 'stepwise' ? 'numeric' : d.type,
      difficulty,
      stem: d.stem,
      choices: d.options?.map((o, k) => ({ id: letters[k]!, text: o })),
      answer: d.type === 'multiple_choice' ? 'A' : d.answer,
      verify: d.verify ?? (d.check.kind === 'numeric' ? String(d.check.value) : '0'),
      solutionSteps: d.steps,
      hints: d.hints,
      ...(d.verifyTarget ? { _target: d.verifyTarget } : {}),
    } as AiGeneratedQuestion;
  });
}

async function verify(q: AiGeneratedQuestion): Promise<boolean | undefined> {
  if (q.type === 'expression') return true; // checked by the equivalence checker at answer time
  const expected =
    q.type === 'multiple_choice'
      ? ((q as unknown as { _target?: string })._target ??
        q.choices?.find((c) => c.id === q.answer)?.text.replace(/\$/g, ''))
      : q.answer;
  if (!expected) return false;
  try {
    const res = await fetch(`${verifierUrl}/verify`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ verify: q.verify, expected, tolerance: 1e-3 }),
    });
    if (!res.ok) return false;
    return ((await res.json()) as { match: boolean }).match;
  } catch {
    return undefined; // verifier unreachable
  }
}

function toQuestion(q: AiGeneratedQuestion, idx: number, verified: boolean): Question {
  const num = parseNumber(q.answer) ?? Number.NaN;
  return {
    id: `${skill!.id}-ai-${Date.now().toString(36)}-${idx}`,
    skillId: skill!.id,
    difficulty: q.difficulty,
    type: q.type,
    stem: q.stem,
    choices: q.choices,
    answer: q.answer,
    answerCheck:
      q.type === 'multiple_choice'
        ? { kind: 'choice', value: q.answer }
        : q.type === 'expression'
          ? { kind: 'expression', value: q.answer, variables: ['x'] }
          : { kind: 'numeric', value: num, tolerance: Number.isInteger(num) ? 1e-6 : 0.001 },
    solutionSteps: q.solutionSteps,
    hints: q.hints,
    tags: ['ai'],
    source: 'generated',
    reviewStatus: verified ? 'auto_verified' : 'draft',
  };
}

async function main() {
  const ai = getAiProvider();
  const accepted: Question[] = [];
  for (let round = 1; round <= Number(values.rounds) && accepted.length < count; round++) {
    const res = await generateQuestions(ai, {
      skillId: skill!.id,
      skillTitle: skill!.title.en,
      track: skill!.id.startsWith('sat') ? 'SAT Math' : 'Grade 6',
      count: count - accepted.length,
      difficulty,
      mockSample,
    });
    for (const q of res.data.questions) {
      const ok = await verify(q);
      if (ok === undefined && !values['allow-unverified']) {
        console.error(
          `Verifier unreachable at ${verifierUrl}. Start it (pnpm verifier) or pass --allow-unverified.`,
        );
        process.exit(2);
      }
      if (ok === false) {
        console.warn(`✗ rejected (answer mismatch): ${q.stem.en.slice(0, 70)}`);
        continue;
      }
      accepted.push(toQuestion(q, accepted.length, ok === true));
      if (accepted.length >= count) break;
    }
    console.log(
      `round ${round}: accepted ${accepted.length}/${count} (${res.usage.model}, ${res.usage.outputTokens} output tokens)`,
    );
  }
  const out = join(
    dirname(fileURLToPath(import.meta.url)),
    '..',
    'data',
    'generated',
    `${skill!.id}.json`,
  );
  mkdirSync(dirname(out), { recursive: true });
  const prev: Question[] = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : [];
  writeFileSync(out, JSON.stringify([...prev, ...accepted], null, 1) + '\n');
  console.log(`saved ${accepted.length} questions -> ${out}`);
}

void main();
