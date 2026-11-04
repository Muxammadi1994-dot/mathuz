import { beforeEach, describe, expect, it, vi } from 'vitest';

const { db } = vi.hoisted(() => ({
  db: { whiteboard: { findFirstOrThrow: vi.fn() } },
}));
vi.mock('@/lib/db', () => ({ db }));

import { pollLiveScene } from '@/lib/services/live';

beforeEach(() => vi.clearAllMocks());

describe('live board polling', () => {
  it('answers an unchanged poll from the room row without loading the scene', async () => {
    expect(await pollLiveScene({ id: 'r', boardRev: 7 }, 7)).toEqual({ rev: 7, scene: null });
    expect(db.whiteboard.findFirstOrThrow).not.toHaveBeenCalled();
  });
  it('loads the scene when the revision changed', async () => {
    const scene = { rev: 8, elements: [{ id: 'a', version: 1, versionNonce: 1 }], files: {} };
    db.whiteboard.findFirstOrThrow.mockResolvedValueOnce({ scene });
    expect(await pollLiveScene({ id: 'r', boardRev: 8 }, 7)).toEqual({ rev: 8, scene });
  });
});
