/** Pure helpers for courses (unit-tested). */

export interface PlannedLesson {
  title: string;
  objectives: string[];
  pageFrom?: number;
  pageTo?: number;
}

/**
 * Parses the admin's topic list. One lesson per line; optional objectives after "|" separated by ";".
 * Numbering/bullets ("1.", "-", "•", "§3") are stripped. Example: "2. Kvadrat tenglama | diskriminant; Viet teoremasi"
 */
export function parseTopicList(text: string): PlannedLesson[] {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const [head, objs] = line.split('|');
      const title = (head ?? '')
        .replace(/^(\d+[.)]|[-•*–]|§\s*\d+[.)]?)\s*/, '')
        .trim()
        .slice(0, 200);
      const objectives = (objs ?? '')
        .split(';')
        .map((o) => o.trim())
        .filter(Boolean)
        .slice(0, 10);
      return { title, objectives };
    })
    .filter((l) => l.title.length > 0)
    .slice(0, 300);
}

export interface Position {
  lessonIndex: number;
  step: number;
  completedLessons: number;
}

/** New enrollment position after progress in lesson `lessonOrder` (never moves backwards). */
export function advance(
  cur: Position,
  lessonOrder: number,
  step: number,
  completed: boolean,
  totalLessons: number,
): Position {
  if (lessonOrder < cur.lessonIndex) return cur; // re-watching an earlier lesson doesn't move the bookmark back
  if (completed) {
    const next = Math.min(totalLessons, lessonOrder + 1);
    return { lessonIndex: next, step: 0, completedLessons: Math.max(cur.completedLessons, next) };
  }
  return {
    lessonIndex: lessonOrder,
    step: lessonOrder === cur.lessonIndex ? Math.max(cur.step, step) : step,
    completedLessons: cur.completedLessons,
  };
}
