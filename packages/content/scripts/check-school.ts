/**
 * Validates hand-authored school skills without touching shared data files.
 *   pnpm --filter @mathuz/content exec tsx scripts/check-school.ts [g5 g7 …]
 * Checks: 15 unique questions (5/level), 3 worked examples, checker self-consistency, MC options,
 * hints/steps in all languages, ids exist in base/school.ts, SymPy re-computation of `verify`, and the
 * methodology lint (scripts/lint-text.ts): \tan/\cot/\gcd/lcm in uz/ru, "(4)" / "+(-3)" / "1x"
 * template artifacts, a hint 1–2 that gives the answer away, options with equal values.
 * Program banks: pass e.g. programs/national-word programs/abituriyent (or `programs` for all of them).
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { generateSkillQuestions, generateWorkedExamples } from '../src/gen/build';
import { checkAnswer } from '../src/check';
import { questionSchema } from '../src/schema';
import { SCHOOL } from '../src/base/school';
import { PROGRAMS } from '../src/base/programs';
import { allSatSkills } from '../src/sat';
import type { SkillDef } from '../src/gen/types';
import { lintQuestion } from './lint-text';

const PROGRAM_FILES = [
  'programs/exam',
  'programs/ege',
  'programs/national-word',
  'programs/national-algebra',
  'programs/national-geometry',
  'programs/national-analysis',
  'programs/national-pairs',
  'programs/abituriyent',
];
const args = process.argv.slice(2).flatMap((a) => (a === 'programs' ? PROGRAM_FILES : [a]));
const files = args.length
  ? args
  : [
      'primary',
      'g5',
      'g6',
      'g7',
      'g8',
      'g9',
      'g10',
      'g11',
      'ext-g1-2',
      'ext-g3-4',
      'ext-g5-6',
      'ext-g7-8',
      'ext-g9-10',
      'ext-g11',
      'ext-dts-g7-8',
      'ext-dts-g9',
      'ext-dts-g10',
      'ext-dts-g11',
      'ext-ps-g4-5',
      'ext-ps-g6-7',
      'ext-ps-g8-9',
    ];
const known = new Set([
  ...Object.values(SCHOOL).flatMap((secs) => secs.flatMap((s) => s.concepts.map((c) => c[0]))),
  ...allSatSkills.map((s) => s.id),
  ...PROGRAMS.flatMap((p) =>
    p.stages.flatMap((st) => st.topics.flatMap((t) => (t.own ?? []).map((o) => o[0]))),
  ),
  'gre-u4-t3-s1',
  'gmat-u2-t1-s1',
]);
const errors: string[] = [];
const verifiable: { id: string; verify: string; expected: number | string; mc: boolean }[] = [];
let count = 0;
for (const f of files) {
  const mod = (await import(
    /^(programs|sat|tracks)\//.test(f) ? `../src/${f}.ts` : `../src/school/${f}.ts`
  )) as Record<string, SkillDef[]>;
  const skills = Object.values(mod).find(Array.isArray) ?? [];
  for (const s of skills) {
    count++;
    if (!known.has(s.id))
      errors.push(`${s.id}: not a known concept id (school.ts / programs.ts own)`);
    for (const l of ['uz', 'ru', 'en'] as const)
      if (!s.theory[l] || s.theory[l].length < 120) errors.push(`${s.id}: theory.${l} too short`);
    try {
      const qs = generateSkillQuestions(s);
      const ex = generateWorkedExamples(s, new Set(qs.map((q) => q.stem.en)));
      if (ex.length !== 3) errors.push(`${s.id}: examples`);
      for (const q of qs) {
        const p = questionSchema.safeParse(q);
        if (!p.success) errors.push(`${q.id}: schema ${p.error.message.slice(0, 200)}`);
        if (!checkAnswer(q.answerCheck, q.answer).correct)
          errors.push(`${q.id}: stored answer ${q.answer} fails its own check`);
        if (q.hints.length !== 3) errors.push(`${q.id}: hints`);
        for (const l of ['uz', 'ru', 'en'] as const)
          if (!q.solutionSteps[l].length) errors.push(`${q.id}: steps.${l}`);
        if (q.type === 'multiple_choice') {
          const t = q.choices!.map((c) => JSON.stringify(c.text));
          if (
            t.length !== (q.tags.some((x) => x.startsWith('set:')) ? 6 : 4) ||
            new Set(t).size !== t.length
          )
            errors.push(`${q.id}: options not distinct`);
        }
        errors.push(...lintQuestion(q));
        const text = JSON.stringify([q.stem, q.solutionSteps, q.hints, q.choices ?? []]);
        if ((text.match(/(?<!\\)\$/g) ?? []).length % 2) errors.push(`${q.id}: unbalanced $`);
        if (q.verify)
          verifiable.push({
            id: q.id,
            verify: q.verify,
            expected:
              q.type === 'multiple_choice' ? (q.verifyTarget ?? '') : Number(q.answerCheck.value),
            mc: q.type === 'multiple_choice',
          });
      }
      const ver = qs.filter((q) => q.verify).length;
      if (ver < 10 && !qs.some((q) => q.tags.includes('concept')))
        errors.push(`${s.id}: only ${ver}/15 questions have a verify expression`);
    } catch (e) {
      errors.push(`${s.id}: ${(e as Error).message}`);
    }
  }
}
const dir = mkdtempSync(join(tmpdir(), 'school-'));
writeFileSync(join(dir, 'q.json'), JSON.stringify(verifiable));
const py = `
import json, sys
sys.path.insert(0, ${JSON.stringify(resolve(import.meta.dirname, '../../../services/verifier'))})
from app.mathcore import compute, parse_value, to_number
bad = []
for q in json.load(open(${JSON.stringify(join(dir, 'q.json'))})):
    try:
        got = to_number(compute(q['verify']))
        exp = to_number(parse_value(q['expected'])) if q['mc'] else float(q['expected'])
        if abs(got - exp) > 1e-6 * max(1, abs(got)): bad.append(f"{q['id']}: sympy {got} != {exp} ({q['verify']})")
    except Exception as e:
        bad.append(f"{q['id']}: sympy error {e} ({q['verify']})")
print(json.dumps(bad))
`;
const bad = JSON.parse(execFileSync('python3', ['-c', py], { encoding: 'utf8' })) as string[];
errors.push(...bad);
console.log(`${count} skills, ${verifiable.length} verifiable questions`);
if (errors.length) {
  console.log(errors.slice(0, 60).join('\n'));
  console.log(`${errors.length} problem(s)`);
  process.exit(1);
}
console.log('OK');
