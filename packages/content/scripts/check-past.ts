/**
 * Checks attestation archive files: schema, four distinct options, methodology lint, SymPy re-computation,
 * figures, both-language completeness.
 *   pnpm --filter @mathuz/content exec tsx scripts/check-past.ts [2025-spring-a …]   (default: every file)
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { ATT_SKILLS } from '../src/attestation/meta';
import { pastQuestions, type PastItem } from '../src/attestation/past/types';
import { checkAnswer } from '../src/check';
import { questionSchema } from '../src/schema';
import { lintQuestion } from './lint-text';

const dir = resolve(import.meta.dirname, '../src/attestation/past');
const files = process.argv.slice(2).length
  ? process.argv.slice(2)
  : readdirSync(dir)
      .map((f) => f.replace(/\.ts$/, ''))
      .filter((f) => !['types', 'index'].includes(f));
const known = new Set(ATT_SKILLS.map((s) => s.id));
const errors: string[] = [];
const ver: { id: string; verify: string; expected: string | number }[] = [];
const manual: string[] = [];
let n = 0;
let figs = 0;
for (const f of files) {
  const mod = (await import(`../src/attestation/past/${f}.ts`)) as Record<string, PastItem[]>;
  const items = Object.values(mod).find(Array.isArray) ?? [];
  const nos = new Set<number>();
  for (const it of items) {
    if (nos.has(it.no)) errors.push(`${f}: number ${it.no} used twice`);
    nos.add(it.no);
  }
  for (const q of pastQuestions(f, items)) {
    n++;
    if (q.figure) figs++;
    if (!known.has(q.skillId)) errors.push(`${q.id}: unknown skill ${q.skillId}`);
    const p = questionSchema.safeParse(q);
    if (!p.success) errors.push(`${q.id}: schema ${p.error.message.slice(0, 300)}`);
    if (!checkAnswer(q.answerCheck, q.answer).correct) errors.push(`${q.id}: self-check`);
    if (
      q.type === 'multiple_choice' &&
      new Set(q.choices!.map((c) => JSON.stringify(c.text))).size !== 4
    )
      errors.push(`${q.id}: options`);
    errors.push(...lintQuestion(q));
    const text = JSON.stringify([q.stem, q.solutionSteps, q.hints, q.choices ?? []]);
    if ((text.match(/(?<!\\)\$/g) ?? []).length % 2) errors.push(`${q.id}: unbalanced $`);
    if (/NaN|undefined|\[object/.test(text)) errors.push(`${q.id}: bad text`);
    for (const l of ['uz', 'ru', 'en'] as const)
      if (q.solutionSteps[l].length < 2) errors.push(`${q.id}: a worked solution needs 2+ steps`);
    if (q.verify)
      ver.push({
        id: q.id,
        verify: q.verify,
        expected:
          q.type === 'multiple_choice' ? (q.verifyTarget ?? '') : Number(q.answerCheck.value),
      });
    else manual.push(q.id);
  }
}
const tmp = join(mkdtempSync(join(tmpdir(), 'past-')), 'q.json');
writeFileSync(tmp, JSON.stringify(ver));
const py = `
import json, sys
sys.path.insert(0, ${JSON.stringify(resolve(import.meta.dirname, '../../../services/verifier'))})
from app.mathcore import compute, parse_value, to_number
bad = []
for q in json.load(open(${JSON.stringify(tmp)})):
    try:
        got = to_number(compute(q['verify'])); exp = to_number(parse_value(str(q['expected'])))
        if abs(got - exp) > 1e-6 * max(1, abs(got)): bad.append(f"{q['id']}: sympy {got} != {exp}")
    except Exception as e: bad.append(f"{q['id']}: sympy error {e} ({q['verify'][:160]})")
print(json.dumps(bad))
`;
errors.push(...(JSON.parse(execFileSync('python3', ['-c', py], { encoding: 'utf8' })) as string[]));
console.log(`${n} questions, ${figs} figures, ${ver.length} recomputed by SymPy`);
if (manual.length) console.log(`no verify (check by hand): ${manual.join(' ')}`);
if (errors.length) {
  console.log(errors.slice(0, 60).join('\n'));
  console.log(`${errors.length} problem(s)`);
  process.exit(1);
}
console.log('OK');
