/**
 * Reports stored questions whose full hint set (all hints, all languages) is identical to another
 * question's — generic hints that do not guide the specific item.
 *   pnpm --filter @mathuz/content exec tsx scripts/hint-dupes.ts [top=40] [--kinds]
 * "Kind" is the template slot (skill + level) and the stem shape (English stem with numbers → #).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

interface Q {
  id: string;
  skillId: string;
  stem: { en: string };
  tags: string[];
  hints: unknown[];
}
const data = JSON.parse(
  readFileSync(join(import.meta.dirname, '..', 'data', 'curriculum.json'), 'utf8'),
) as { questions: Q[]; programContent: { questions: Q[] } };
const all = [...data.questions, ...data.programContent.questions];
const args = process.argv.slice(2);
const top = Number(args.find((a) => /^\d+$/.test(a)) ?? 40);
const showKinds = args.includes('--kinds');

const byHints = new Map<string, Q[]>();
for (const q of all) {
  const k = JSON.stringify(q.hints);
  byHints.set(k, [...(byHints.get(k) ?? []), q]);
}
const dup = all.filter((q) => byHints.get(JSON.stringify(q.hints))!.length > 1);
const groups = [...byHints.values()].filter((g) => g.length > 1);

const count = (key: (q: Q) => string) => {
  const m = new Map<string, number>();
  for (const q of dup) m.set(key(q), (m.get(key(q)) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
};
const totals = new Map<string, number>();
for (const q of all) totals.set(q.skillId, (totals.get(q.skillId) ?? 0) + 1);

const programIds = new Set(data.programContent.questions.map((q) => q.id));
const nProg = dup.filter((q) => programIds.has(q.id)).length;
console.log(
  `questions=${all.length} with a shared hint set=${dup.length} in ${groups.length} groups ` +
    `(school+SAT ${dup.length - nProg} / ${data.questions.length}, programs ${nProg} / ${programIds.size})`,
);
console.log(`\nper skill (top ${top}):`);
for (const [s, n] of count((q) => q.skillId).slice(0, top))
  console.log(`  ${String(n).padStart(4)} / ${String(totals.get(s)).padEnd(4)} ${s}`);
if (showKinds) {
  console.log(`\nper template slot (skill:level, top ${top}):`);
  for (const [s, n] of count((q) => `${q.skillId}:${q.tags[0]}`).slice(0, top))
    console.log(`  ${String(n).padStart(4)} ${s}`);
  console.log(`\nper stem shape (top ${top}):`);
  const shape = (q: Q) =>
    `${q.skillId}: ${q.stem.en.replace(/-?\d+(?:\.\d+)?/g, '#').slice(0, 90)}`;
  for (const [s, n] of count(shape).slice(0, top)) console.log(`  ${String(n).padStart(4)} ${s}`);
}
