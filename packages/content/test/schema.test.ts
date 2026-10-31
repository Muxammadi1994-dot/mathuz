import { describe, expect, it } from 'vitest';
import { answerCheck } from '../src';

describe('answerCheck schema', () => {
  it('applies default tolerance', () => {
    const c = answerCheck.parse({ kind: 'numeric', value: 2 });
    expect(c.kind === 'numeric' && c.tolerance).toBe(1e-6);
  });
});
