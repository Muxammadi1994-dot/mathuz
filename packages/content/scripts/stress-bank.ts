/**
 * Stress test for program practice banks: runs every template with many seeds and re-computes each
 * answer with the SymPy mathcore (services/verifier). Also runs the methodology lint
 * (scripts/lint-text.ts); with random seeds an answer can coincide with a number a hint needs, so
 * "hint gives the answer" findings are reported as warnings here (they fail check-school, which
 * checks the stored questions).
 *   pnpm --filter @mathuz/content exec tsx scripts/stress-bank.ts programs/national-word [N]
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { Rng } from '../src/gen/rng';
import { draftToQuestions, LEVELS } from '../src/gen/build';
import { checkAnswer } from '../src/check';
import type { SkillDef } from '../src/gen/types';
import { lintQuestion } from './lint-text';

const args = process.argv.slice(2);
const N = /^\d+$/.test(args[args.length - 1] ?? '') ? Number(args.pop()) : 200;
const errors: string[] = [];
const warnings: string[] = [];
const ver: { id: string; verify: string; expected: number | string; mc: boolean }[] = [];
for (const f of args) {
  const mod = (await import(`../src/${f}.ts`)) as Record<string, SkillDef[]>;
  const skills = Object.values(mod).find(Array.isArray) ?? [];
  for (const s of skills)
    for (const [level, template, kind] of LEVELS.flatMap((l) =>
      [s.templates[l], ...(s.extra?.[l] ?? [])].map((t, k) => [l, t, k] as const),
    )) {
      const stems = new Set<string>();
      for (let i = 0; i < N; i++) {
        const id = `${s.id}:${level}${kind || ''}:${i}`;
        try {
          const rng = new Rng(`stress:${id}`);
          const d = template(rng, level);
          stems.add(d.stem.en);
          for (const q of draftToQuestions(d, s.id, level, i, rng)) {
            if (!checkAnswer(q.answerCheck, q.answer).correct) errors.push(`${id}: self-check`);
            if (q.type === 'multiple_choice') {
              const t = q.choices!.map((c) => JSON.stringify(c.text));
              if (
                t.length !== (q.tags.some((x) => x.startsWith('set:')) ? 6 : 4) ||
                new Set(t).size !== t.length
              )
                errors.push(`${id}: options not distinct ${t.join(' | ')}`);
            }
            for (const e of lintQuestion(q))
              (/ hint[12] contains the answer/.test(e) ? warnings : errors).push(`${id}: ${e}`);
            const text = JSON.stringify([q.stem, q.solutionSteps, q.hints, q.choices ?? []]);
            if ((text.match(/(?<!\\)\$/g) ?? []).length % 2) errors.push(`${id}: unbalanced $`);
            if (/NaN|undefined|Infinity|\[object|\$\{/.test(text))
              errors.push(`${id}: bad text ${q.stem.en}`);
            for (const l of ['uz', 'ru', 'en'] as const)
              for (const st of q.solutionSteps[l]) if (!st.trim()) errors.push(`${id}: empty step`);
            // older SAT base templates are conceptual, like the drafts tagged 'concept'; every other one must be verifiable
            if (!q.verify)
              ((s.extra && !kind) || d.tags?.includes('concept') ? warnings : errors).push(
                `${id}: no verify`,
              );
            else
              ver.push({
                id: `${id} [${q.stem.en.slice(0, 70)}]`,
                verify: q.verify,
                expected:
                  q.type === 'multiple_choice'
                    ? (q.verifyTarget ?? '')
                    : Number(q.answerCheck.value),
                mc: q.type === 'multiple_choice',
              });
          }
        } catch (e) {
          errors.push(`${id}: ${(e as Error).message}`);
        }
      }
      if (stems.size < 8)
        errors.push(`${s.id}:${level}${kind || ''}: only ${stems.size} distinct stems`);
      console.log(`${s.id} ${level}${kind || ''}: ${stems.size} distinct stems / ${N}`);
    }
}
const dir = mkdtempSync(join(tmpdir(), 'bank-'));
writeFileSync(join(dir, 'q.json'), JSON.stringify(ver));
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
errors.push(
  ...(JSON.parse(
    execFileSync('python3', ['-c', py], { encoding: 'utf8', maxBuffer: 1 << 28 }),
  ) as string[]),
);
console.log(`${ver.length} verified answers`);
if (warnings.length) {
  console.log(warnings.slice(0, 10).join('\n'));
  console.log(
    `${warnings.length} warning(s): a hint 1–2 shows a number equal to the answer, or no verify`,
  );
}
if (errors.length) {
  console.log(errors.slice(0, 40).join('\n'));
  console.log(`${errors.length} problem(s)`);
  process.exit(1);
}
console.log('OK');
