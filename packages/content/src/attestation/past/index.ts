/**
 * Archive of past attestation questions, by session. The mathematical content (data, numbers, what is asked) is that
 * of the exam; wording, figures and solutions are ours. Numbers are those of the source the session was restored from.
 */
import type { GeneratedQuestion } from '../../gen/build';
import { ATT_SESSIONS } from '../meta';
import { pastQuestions, type PastItem } from './types';
import { y2024p1 } from './2024-1';
import { y2024p2 } from './2024-2';
import { autumn2025p1 } from './2025-autumn-1';
import { autumn2025p2 } from './2025-autumn-2';
import { autumn2025p3 } from './2025-autumn-3';
import { spring2025p1 } from './2025-spring-1';
import { spring2025p2 } from './2025-spring-2';
import { spring2025p3 } from './2025-spring-3';
import { spring2025p4 } from './2025-spring-4';
import { spring2025e } from './2025-spring-5';
import { spring2025f } from './2025-spring-6';
import { spring2025g } from './2025-spring-7';
import { spring2025h } from './2025-spring-8';
import { autumn2026a } from './2026-autumn-1';
import { autumn2026b } from './2026-autumn-2';
import { autumn2026c } from './2026-autumn-3';
import { spring2026a } from './2026-spring-1';
import { spring2026b } from './2026-spring-2';
import { spring2026c } from './2026-spring-3';

interface Session {
  items: PastItem[];
  /** numbers whose condition was incomplete or contradictory in the source and was restored by us */
  restored: number[];
  /** the source only suggests that the question was in the exam in this form */
  unsure?: number[];
}

export const PAST: Record<string, Session> = {
  '2026-autumn': {
    items: [...autumn2026a, ...autumn2026b, ...autumn2026c],
    restored: [3, 34, 45, 46],
  },
  '2026-spring': {
    items: [...spring2026a, ...spring2026b, ...spring2026c],
    restored: [18, 35, 37, 39, 41, 50, 57],
    unsure: [38, 40, 42, 43, 48, 49],
  },
  '2025-autumn': {
    items: [...autumn2025p1, ...autumn2025p2, ...autumn2025p3],
    restored: [6, 7, 9, 13, 24, 27, 30, 33, 44, 47],
  },
  '2024': { items: [...y2024p1, ...y2024p2], restored: [10, 12, 17, 21, 26, 29, 30, 34] },
  '2025-spring': {
    items: [
      ...spring2025p1,
      ...spring2025p2,
      ...spring2025p3,
      ...spring2025p4,
      ...spring2025e,
      ...spring2025f,
      ...spring2025g,
      ...spring2025h,
    ],
    // prettier-ignore
    restored: [
      24, 38, 40, 47, 49, 57, 59, 64, 84, 86, 93, 95, 96, 100, 102, 105, 108, 110, 112, 118, 119, 127, 130, 132, 133,
      154, 157, 158,
    ],
  },
};

export function buildPast(): GeneratedQuestion[] {
  return ATT_SESSIONS.flatMap(({ id }) => {
    const x = PAST[id];
    if (!x) return [];
    const restored = new Set(x.restored);
    const unsure = new Set(x.unsure);
    return pastQuestions(id, x.items).map((q, i) => {
      const no = x.items[i]!.no;
      return {
        ...q,
        tags: [
          ...q.tags,
          ...(restored.has(no) ? ['restored'] : []),
          ...(unsure.has(no) ? ['unsure'] : []),
        ],
      };
    });
  });
}
