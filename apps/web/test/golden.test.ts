import { describe, expect, it } from 'vitest';
import { assembleGolden, GOLDEN_LESSONS, goldenIssues } from '@mathuz/ai/golden';
import { buildCurriculum, PROGRAMS } from '@mathuz/content';
import { checkMaterial, checkSegment } from '@/lib/lesson/check';

const cur = buildCurriculum();
const topics = new Set([
  ...cur.tracks.flatMap((t) => t.units.flatMap((u) => u.topics.map((x) => x.id))),
  ...PROGRAMS.flatMap((p) => p.stages.flatMap((s) => s.topics.map((x) => x.id))),
]);

/** The golden reserve is the quality bar: every lesson must pass the same checks as AI lessons, and more. */
describe('golden lessons', () => {
  it('are unique per topic and language', () => {
    const keys = GOLDEN_LESSONS.map((g) => `${g.conceptId ?? g.topicId}.${g.locale}`);
    expect(new Set(keys).size).toBe(keys.length);
  });
  for (const g of GOLDEN_LESSONS) {
    describe(`${g.conceptId ?? g.topicId}.${g.locale}`, () => {
      it('belongs to an existing topic and is structurally valid', () => {
        expect(topics.has(g.topicId), g.topicId).toBe(true);
        expect(goldenIssues(g)).toEqual([]);
      });
      it('passes the lesson checker (KaTeX, board, checks)', () => {
        g.segments.forEach((s, i) =>
          expect(checkSegment(s), `segment ${g.plan.segments[i]?.id}`).toEqual([]),
        );
        const l = assembleGolden(g);
        expect(checkMaterial(l.materialLatex).filter((x) => /compile|begin vs/.test(x))).toEqual(
          [],
        );
      });
      it('is a full teacher-grade lesson', () => {
        const kinds = g.plan.segments.map((s) => s.kind);
        expect(g.plan.segments.length).toBeGreaterThanOrEqual(6);
        expect(kinds).toContain('example');
        expect(kinds).toContain('mistakes');
        const l = assembleGolden(g);
        expect(l.steps.length).toBeGreaterThanOrEqual(20);
        expect(l.steps.filter((s) => s.check).length).toBeGreaterThanOrEqual(3);
        for (const s of l.steps) expect(s.say.length, s.say).toBeGreaterThan(40);
      });
    });
  }
});
