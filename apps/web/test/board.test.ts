import { describe, expect, it } from 'vitest';
import { bounds, polylineLength, wrap } from '@/components/board/geometry';

describe('whiteboard geometry', () => {
  it('measures lines in grid units', () => {
    expect(
      polylineLength(
        [
          [0, 0],
          [60, 80],
        ],
        20,
      ),
    ).toBe(5);
    expect(
      polylineLength(
        [
          [0, 0],
          [20, 0],
          [20, 20],
        ],
        20,
      ),
    ).toBe(2);
    expect(polylineLength([[0, 0]], 20)).toBe(0);
  });
  it('computes bounds ignoring deleted elements', () => {
    expect(
      bounds([
        { x: 0, y: 0, width: 10, height: 10 },
        { x: 100, y: 5, width: 5, height: 5, isDeleted: true },
      ]),
    ).toEqual({ minX: 0, minY: 0, maxX: 10, maxY: 10 });
  });
  it('wraps long feedback', () => {
    expect(wrap('aaa bbb ccc', 7)).toBe('aaa bbb\nccc');
  });
});
