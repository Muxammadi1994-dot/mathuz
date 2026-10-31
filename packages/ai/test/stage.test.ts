import { describe, expect, it } from 'vitest';
import { MockProvider, generateStageLesson, mockStageLesson, stageLessonSchema } from '../src';

describe('stage lessons', () => {
  it('mock lesson is schema-valid, references labelled material and uses many board actions', async () => {
    const input = { locale: 'ru' as const, topic: 'Теорема Пифагора' };
    const r = await generateStageLesson(new MockProvider(), input, () => mockStageLesson(input));
    const l = stageLessonSchema.parse(r.data);
    for (const s of l.steps)
      if (s.materialRef) expect(l.materialLatex).toContain(`\\label{${s.materialRef}}`);
    const kinds = new Set(l.steps.flatMap((s) => s.board.map((b) => b.type)));
    for (const k of ['write', 'formula', 'polygon', 'axes', 'plot', 'circle', 'point', 'angle'])
      expect(kinds.has(k as never)).toBe(true);
  });
  it('uses the source text when given and escapes LaTeX specials', () => {
    const l = mockStageLesson({ locale: 'uz', topic: 'Foiz', sourceText: '50% chegirma & narx' });
    expect(l.materialLatex).toContain('50\\% chegirma \\& narx');
  });
});
