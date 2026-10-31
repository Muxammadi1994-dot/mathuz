import { describe, expect, it } from 'vitest';
import { advance, parseTopicList } from '@/lib/course-plan';

describe('topic list parsing', () => {
  it('strips numbering, splits objectives and skips blanks', () => {
    const l = parseTopicList(
      '1. Kvadrat tenglama | diskriminant; Viet teoremasi\n\n- Tengsizliklar\n§3 Funksiya',
    );
    expect(l).toEqual([
      { title: 'Kvadrat tenglama', objectives: ['diskriminant', 'Viet teoremasi'] },
      { title: 'Tengsizliklar', objectives: [] },
      { title: 'Funksiya', objectives: [] },
    ]);
  });
});

describe('course bookmark', () => {
  const start = { lessonIndex: 0, step: 0, completedLessons: 0 };
  it('saves the step inside the current lesson', () => {
    expect(advance(start, 0, 3, false, 5)).toEqual({
      lessonIndex: 0,
      step: 3,
      completedLessons: 0,
    });
  });
  it('moves to the next lesson when one is completed', () => {
    expect(advance({ lessonIndex: 0, step: 4, completedLessons: 0 }, 0, 5, true, 5)).toEqual({
      lessonIndex: 1,
      step: 0,
      completedLessons: 1,
    });
  });
  it('does not move back when re-watching an earlier lesson', () => {
    const cur = { lessonIndex: 3, step: 2, completedLessons: 3 };
    expect(advance(cur, 1, 4, true, 5)).toBe(cur);
  });
  it('caps at the end of the course', () => {
    expect(advance({ lessonIndex: 4, step: 0, completedLessons: 4 }, 4, 6, true, 5)).toEqual({
      lessonIndex: 5,
      step: 0,
      completedLessons: 5,
    });
  });
});
