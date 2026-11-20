/**
 * Checks golden lesson files directly (no registry needed), with the same rules as test/golden.test.ts.
 *   npx tsx scripts/check-golden.ts ../../packages/ai/src/golden/lessons/school-g7-s2.uz.ts [...]
 */
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { assembleGolden, goldenIssues, type GoldenLesson } from '@mathuz/ai/golden';
import { buildCurriculum, PROGRAMS } from '@mathuz/content';
import { checkMaterial, checkSegment } from '../src/lib/lesson/check';

const cur = buildCurriculum();
const concepts = new Set([
  ...cur.tracks.flatMap((t) =>
    t.units.flatMap((u) => u.topics.flatMap((x) => x.skills.map((k) => k.id))),
  ),
]);
const topics = new Set([
  ...cur.tracks.flatMap((t) => t.units.flatMap((u) => u.topics.map((x) => x.id))),
  ...PROGRAMS.flatMap((p) => p.stages.flatMap((s) => s.topics.map((x) => x.id))),
]);
let bad = 0;
for (const f of process.argv.slice(2)) {
  const g = ((await import(resolve(f))) as { lesson: GoldenLesson }).lesson;
  const issues: string[] = [];
  if (!topics.has(g.topicId)) issues.push(`unknown topicId ${g.topicId}`);
  if (g.conceptId && !concepts.has(g.conceptId)) issues.push(`unknown conceptId ${g.conceptId}`);
  issues.push(...goldenIssues(g));
  g.segments.forEach((s, i) =>
    checkSegment(s).forEach((x) => issues.push(`${g.plan.segments[i]?.id}: ${x}`)),
  );
  const l = assembleGolden(g);
  issues.push(...checkMaterial(l.materialLatex).filter((x) => /compile|begin vs/.test(x)));
  const kinds = g.plan.segments.map((s) => s.kind);
  if (g.plan.segments.length < 6) issues.push('fewer than 6 segments');
  if (!kinds.includes('example')) issues.push('no example segment');
  if (!kinds.includes('mistakes')) issues.push('no mistakes segment');
  if (l.steps.length < 20) issues.push(`only ${l.steps.length} steps (≥20)`);
  const checks = l.steps.filter((s) => s.check).length;
  if (checks < 3) issues.push(`only ${checks} checks (≥3)`);
  l.steps.forEach((s, i) => s.say.length <= 40 && issues.push(`step ${i + 1}: "say" too short`));
  console.log(
    `${issues.length ? '✗' : '✓'} ${g.conceptId ?? g.topicId}.${g.locale}: ${g.plan.segments.length} segments, ${l.steps.length} steps, ${checks} checks`,
  );
  for (const x of issues) console.log(`   - ${x}`);
  bad += issues.length ? 1 : 0;
}
// a plain-quoted '\\sqrt' or '\\,' silently loses its backslash: ESLint (no-useless-escape) sees it in the source
try {
  execFileSync(
    'npx',
    ['eslint', '--no-warn-ignored', ...process.argv.slice(2).map((f) => resolve(f))],
    {
      cwd: resolve(import.meta.dirname, '../../..'),
      stdio: 'pipe',
    },
  );
} catch (e) {
  const out = String((e as { stdout?: Buffer }).stdout ?? e);
  console.log(`✗ lint:\n${out.trim()}`);
  bad++;
}
process.exit(bad ? 1 : 0);
