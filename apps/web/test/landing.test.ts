import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { buildCurriculum } from '@mathuz/content';
import { ATT_SAMPLES, SAT_SAMPLES, landingId } from '@/lib/landing';

describe('open pages for teachers', () => {
  it('every sample question exists, is multiple choice and has a solution', () => {
    const c = buildCurriculum();
    const bank = new Map([...c.questions, ...c.programContent.questions].map((q) => [q.id, q]));
    for (const id of [...ATT_SAMPLES, ...SAT_SAMPLES]) {
      const q = bank.get(id);
      expect(q, id).toBeDefined();
      expect(q!.type, id).toBe('multiple_choice');
      expect(
        q!.choices!.map((c) => c.id),
        id,
      ).toContain(q!.answer);
      // a question that is itself in doubt is a poor first impression
      expect(q!.tags, id).not.toContain('restored');
      expect(q!.tags, id).not.toContain('unsure');
    }
  });

  it('only known sections are opened after signing up', () => {
    expect(landingId('sat')).toBe('sat');
    for (const x of ['//evil.example', 'admin', 'toString', '', undefined, null])
      expect(landingId(x)).toBeUndefined();
  });

  it('has a link preview picture for every page and language', () => {
    for (const id of ['attestatsiya', 'sat'])
      for (const l of ['uz', 'ru', 'en']) expect(existsSync(`public/og/${id}-${l}.png`)).toBe(true);
  });
});
