import { describe, expect, it } from 'vitest';
import { createsCycle, prerequisiteClosure, teachingOrder } from '@/lib/kb/graph';

const edges = [
  { fromId: 'count', toId: 'add' },
  { fromId: 'add', toId: 'mul' },
  { fromId: 'mul', toId: 'frac' },
  { fromId: 'add', toId: 'frac' },
  { fromId: 'frac', toId: 'percent' },
  { fromId: 'frac', toId: 'linear' },
];

describe('knowledge graph', () => {
  it('collects transitive prerequisites', () => {
    expect([...prerequisiteClosure(['percent'], edges)].sort()).toEqual([
      'add',
      'count',
      'frac',
      'mul',
    ]);
    expect(prerequisiteClosure(['count'], edges).size).toBe(0);
  });
  it('detects cycles before adding an edge', () => {
    expect(createsCycle('percent', 'add', edges)).toBe(true);
    expect(createsCycle('add', 'percent', edges)).toBe(false);
    expect(createsCycle('x', 'x', edges)).toBe(true);
  });
  it('orders prerequisites first, then by rank', () => {
    const rank: Record<string, number> = {
      linear: 1,
      percent: 2,
      frac: 3,
      mul: 4,
      add: 5,
      count: 6,
    };
    const order = teachingOrder(
      ['linear', 'percent', 'frac', 'mul', 'add', 'count'],
      edges,
      (i) => rank[i]!,
    );
    expect(order).toEqual(['count', 'add', 'mul', 'frac', 'linear', 'percent']);
  });
  it('survives cycles', () => {
    const cyc = [
      { fromId: 'a', toId: 'b' },
      { fromId: 'b', toId: 'a' },
    ];
    expect(teachingOrder(['a', 'b', 'c'], cyc, (i) => i.charCodeAt(0)).sort()).toEqual([
      'a',
      'b',
      'c',
    ]);
  });
});
