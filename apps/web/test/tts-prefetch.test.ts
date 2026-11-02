import { afterEach, describe, expect, it, vi } from 'vitest';
import { AzureTts } from '@/lib/voice/client';

class FakeAudio {
  src = '';
  preload = '';
  playbackRate = 1;
  onended: (() => void) | null = null;
  play() {
    return Promise.resolve();
  }
  pause() {}
}

afterEach(() => vi.unstubAllGlobals());

describe('server voice pre-fetch', () => {
  it('asks the server once: the prefetched clip is reused when the step is spoken', async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ url: '/api/audio/abc' })));
    vi.stubGlobal('fetch', fetchMock);
    vi.stubGlobal('Audio', FakeAudio);
    const tts = new AzureTts('azure');
    tts.prefetch('Keyingi qadam.', 'uz');
    await new Promise((r) => setTimeout(r, 0));
    tts.speak('Keyingi qadam.', { locale: 'uz', rate: 1, onEnd: () => {} });
    await new Promise((r) => setTimeout(r, 0));
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('retries after a failed request instead of remembering the failure', async () => {
    let n = 0;
    const fetchMock = vi.fn(async () =>
      ++n === 1
        ? new Response('no', { status: 502 })
        : new Response(JSON.stringify({ url: '/api/audio/abc' })),
    );
    vi.stubGlobal('fetch', fetchMock);
    vi.stubGlobal('Audio', FakeAudio);
    const tts = new AzureTts('azure');
    tts.prefetch('Salom.', 'uz');
    await new Promise((r) => setTimeout(r, 10));
    tts.prefetch('Salom.', 'uz');
    await new Promise((r) => setTimeout(r, 10));
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
