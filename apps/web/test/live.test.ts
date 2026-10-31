import { describe, expect, it } from 'vitest';
import { hasChanges, mergeElements } from '@/lib/live/board-merge';

const el = (id: string, version: number, versionNonce = 1, x = 0) => ({
  id,
  version,
  versionNonce,
  x,
});

describe('live board merge', () => {
  it('adds new elements and keeps the newest version', () => {
    const merged = mergeElements(
      [el('a', 1), el('b', 3, 1, 10)],
      [el('a', 2, 1, 5), el('b', 2, 1, 99), el('c', 1)],
    );
    const byId = Object.fromEntries(merged.map((e) => [e.id, e]));
    expect(byId.a!.x).toBe(5);
    expect(byId.b!.x).toBe(10);
    expect(byId.c).toBeDefined();
  });
  it('breaks ties deterministically by versionNonce', () => {
    const [e] = mergeElements([el('a', 2, 50, 1)], [el('a', 2, 10, 2)]);
    expect(e!.x).toBe(2);
    const [f] = mergeElements([el('a', 2, 10, 1)], [el('a', 2, 50, 2)]);
    expect(f!.x).toBe(1);
  });
  it('detects whether an update changes anything', () => {
    expect(hasChanges([el('a', 2)], [el('a', 2)])).toBe(false);
    expect(hasChanges([el('a', 2)], [el('a', 3)])).toBe(true);
    expect(hasChanges([], [el('z', 1)])).toBe(true);
  });
});
