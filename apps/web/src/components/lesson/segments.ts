import type { Lesson } from '@mathuz/ai';

/** A speakable, highlightable unit of a lesson (used by the voice player in phase 4). */
export interface Segment {
  id: string;
  kind: 'intro' | 'step' | 'example' | 'summary';
  heading?: string;
  text: string;
}

export function lessonSegments(l: Lesson): Segment[] {
  const out: Segment[] = [];
  if (l.intro) out.push({ id: 'intro', kind: 'intro', text: l.intro });
  l.steps.forEach((s, i) =>
    out.push({ id: `step-${i}`, kind: 'step', heading: s.heading, text: s.text }),
  );
  l.examples.forEach((e, i) =>
    out.push({
      id: `example-${i}`,
      kind: 'example',
      heading: e.problem,
      text: [...e.steps, e.answer].join(' '),
    }),
  );
  if (l.summary) out.push({ id: 'summary', kind: 'summary', text: l.summary });
  return out;
}
