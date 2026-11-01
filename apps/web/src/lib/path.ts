/**
 * Goal → path (SPEC-3 §5): from a program's concepts, the prerequisite graph and the student's mastery, build the
 * personal route — what is already known, what must be verified (placement), what comes next, and whether the
 * pace reaches the exam date. Pure functions, unit-tested.
 */
import { prerequisiteClosure, teachingOrder, type Edge } from './kb/graph';
import { MASTERY_THRESHOLD } from './mastery';

export interface PathConcept {
  id: string;
  gradeFrom: number | null;
  gradeTo: number | null;
  /** position in the program (curriculum order) */
  order: number;
  pKnown?: number;
  attempts?: number;
  /** has practice questions (can be learned in the app now) */
  ready: boolean;
}

export type PathStatus = 'mastered' | 'assumed' | 'weak' | 'learning' | 'todo';

export interface PathStep {
  id: string;
  status: PathStatus;
  grade: number | null;
  /** prerequisite outside the program, added because the student needs it */
  foundation: boolean;
}

export interface PathSummary {
  steps: PathStep[];
  next: string[];
  toVerify: string[];
  byGrade: { grade: number | null; total: number; done: number }[];
  remaining: number;
  /** concepts per week needed to finish by the exam date (null without a date) */
  neededPerWeek: number | null;
  /** concepts per week the student's weekly time allows */
  capacityPerWeek: number;
  /** projected finish date with the current weekly time */
  projectedFinish: Date;
  onTrack: boolean | null;
}

/** Average study time per concept (lesson + practice + reviews), minutes. */
export const MINUTES_PER_CONCEPT = 45;
const WEAK_BELOW = 0.6;

export function conceptStatus(c: PathConcept, currentGrade: number | null): PathStatus {
  const attempts = c.attempts ?? 0;
  const p = c.pKnown ?? 0;
  if (attempts > 0 && p >= MASTERY_THRESHOLD) return 'mastered';
  if (attempts > 0) return p < WEAK_BELOW && attempts >= 3 ? 'weak' : 'learning';
  // earlier-grade material is assumed known until a placement test says otherwise
  if (currentGrade != null && (c.gradeTo ?? c.gradeFrom ?? 99) < currentGrade) return 'assumed';
  return 'todo';
}

const DONE: PathStatus[] = ['mastered', 'assumed'];

export function buildPath(
  program: PathConcept[],
  edges: Edge[],
  opts: {
    currentGrade: number | null;
    today: Date;
    examDate?: Date | null;
    weeklyMinutes: number;
    /** concepts outside the program (for missing prerequisites) */
    extra?: PathConcept[];
    nextCount?: number;
  },
): PathSummary {
  const inProgram = new Set(program.map((c) => c.id));
  const extraById = new Map((opts.extra ?? []).map((c) => [c.id, c]));
  const all = new Map(program.map((c) => [c.id, c]));
  // missing prerequisites come in only when the student has not shown they know them
  for (const id of prerequisiteClosure([...inProgram], edges)) {
    const c = extraById.get(id);
    if (c && !inProgram.has(id) && conceptStatus(c, opts.currentGrade) !== 'mastered' && c.ready)
      all.set(id, c);
  }
  const rank = (id: string) => {
    const c = all.get(id)!;
    return (c.gradeFrom ?? 12) * 10_000 + (inProgram.has(id) ? c.order : -1);
  };
  const order = teachingOrder([...all.keys()], edges, rank);
  const status = new Map(order.map((id) => [id, conceptStatus(all.get(id)!, opts.currentGrade)]));
  // an assumed concept whose own prerequisite is weak is not assumed any more
  const pre = new Map<string, string[]>();
  for (const e of edges)
    if (all.has(e.fromId) && all.has(e.toId))
      pre.set(e.toId, [...(pre.get(e.toId) ?? []), e.fromId]);
  for (const id of order)
    if (status.get(id) === 'assumed' && (pre.get(id) ?? []).some((p) => status.get(p) === 'weak'))
      status.set(id, 'todo');

  const steps: PathStep[] = order.map((id) => ({
    id,
    status: status.get(id)!,
    grade: all.get(id)!.gradeFrom,
    foundation: !inProgram.has(id),
  }));
  const isDone = (id: string) => DONE.includes(status.get(id)!);
  const next = steps
    .filter((s) => !isDone(s.id) && all.get(s.id)!.ready)
    .filter((s) => (pre.get(s.id) ?? []).every((p) => isDone(p) || status.get(p) === 'learning'))
    .slice(0, opts.nextCount ?? 5)
    .map((s) => s.id);
  const toVerify = steps
    .filter((s) => s.status === 'assumed' && all.get(s.id)!.ready)
    .map((s) => s.id);

  const grades = new Map<number | null, { total: number; done: number }>();
  for (const s of steps) {
    const g = grades.get(s.grade) ?? { total: 0, done: 0 };
    g.total++;
    if (isDone(s.id)) g.done++;
    grades.set(s.grade, g);
  }
  const byGrade = [...grades]
    .map(([grade, v]) => ({ grade, ...v }))
    .sort((a, b) => (a.grade ?? 99) - (b.grade ?? 99));

  const remaining = steps.filter((s) => !isDone(s.id)).length;
  const capacityPerWeek = Math.max(0.5, opts.weeklyMinutes / MINUTES_PER_CONCEPT);
  const weeksNeeded = remaining / capacityPerWeek;
  const projectedFinish = new Date(opts.today.getTime() + Math.ceil(weeksNeeded * 7) * 86_400_000);
  const weeksLeft = opts.examDate
    ? Math.max(0, (opts.examDate.getTime() - opts.today.getTime()) / (7 * 86_400_000))
    : null;
  const neededPerWeek =
    weeksLeft == null
      ? null
      : weeksLeft === 0
        ? remaining
        : Math.round((remaining / weeksLeft) * 10) / 10;
  return {
    steps,
    next,
    toVerify,
    byGrade,
    remaining,
    neededPerWeek,
    capacityPerWeek: Math.round(capacityPerWeek * 10) / 10,
    projectedFinish,
    onTrack: opts.examDate ? projectedFinish.getTime() <= opts.examDate.getTime() : null,
  };
}
