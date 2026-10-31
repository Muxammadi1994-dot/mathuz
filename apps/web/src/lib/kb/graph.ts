/** Knowledge-graph algorithms (pure, unit-tested). Edge (from → to) means "from is a prerequisite of to". */
export interface Edge {
  fromId: string;
  toId: string;
}

function index(edges: Edge[]) {
  const pre = new Map<string, string[]>();
  for (const e of edges) pre.set(e.toId, [...(pre.get(e.toId) ?? []), e.fromId]);
  return pre;
}

/** All (transitive) prerequisites of the targets, excluding the targets themselves. */
export function prerequisiteClosure(targets: string[], edges: Edge[]): Set<string> {
  const pre = index(edges);
  const out = new Set<string>();
  const stack = [...targets];
  while (stack.length) {
    const id = stack.pop()!;
    for (const p of pre.get(id) ?? []) {
      if (!out.has(p)) {
        out.add(p);
        stack.push(p);
      }
    }
  }
  for (const t of targets) out.delete(t);
  return out;
}

/** Would adding from → to create a cycle? (true if `to` is already a prerequisite of `from`). */
export function createsCycle(fromId: string, toId: string, edges: Edge[]): boolean {
  if (fromId === toId) return true;
  return prerequisiteClosure([fromId], edges).has(toId);
}

/**
 * Teaching order: prerequisites first, otherwise the preferred order (`rank`, e.g. grade/curriculum position).
 * Kahn's algorithm with a priority on rank; nodes on a cycle are appended by rank.
 */
export function teachingOrder(
  ids: string[],
  edges: Edge[],
  rank: (id: string) => number,
): string[] {
  const set = new Set(ids);
  const inDeg = new Map(ids.map((i) => [i, 0]));
  const next = new Map<string, string[]>();
  for (const e of edges) {
    if (!set.has(e.fromId) || !set.has(e.toId)) continue;
    inDeg.set(e.toId, (inDeg.get(e.toId) ?? 0) + 1);
    next.set(e.fromId, [...(next.get(e.fromId) ?? []), e.toId]);
  }
  const ready = ids.filter((i) => inDeg.get(i) === 0);
  const out: string[] = [];
  while (ready.length) {
    ready.sort((a, b) => rank(a) - rank(b));
    const id = ready.shift()!;
    out.push(id);
    for (const n of next.get(id) ?? []) {
      inDeg.set(n, inDeg.get(n)! - 1);
      if (inDeg.get(n) === 0) ready.push(n);
    }
  }
  if (out.length < ids.length) {
    const rest = ids.filter((i) => !out.includes(i)).sort((a, b) => rank(a) - rank(b));
    out.push(...rest);
  }
  return out;
}
