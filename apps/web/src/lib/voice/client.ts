/* Browser-side TTS/STT providers. Only call these from client components. */
import {
  BCP47,
  SERVER_VOICES,
  type ServerVoice,
  type ListenOptions,
  type SpeakOptions,
  type SpeechHandle,
  type SttProvider,
  type TtsProvider,
  type VoiceProviderId,
} from './types';
import type { SpeechLocale } from './math-speech';

const noop: SpeechHandle = { pause() {}, resume() {}, stop() {}, setRate() {} };

/** Picks the best browser voice. Uzbek voices are rare; Turkish reads Uzbek Latin script acceptably. */
export function pickVoice(
  voices: SpeechSynthesisVoice[],
  locale: SpeechLocale,
): SpeechSynthesisVoice | undefined {
  const prefs = locale === 'uz' ? ['uz', 'tr'] : [locale];
  for (const p of prefs) {
    const v = voices.find((x) => x.lang.toLowerCase().startsWith(p));
    if (v) return v;
  }
  return undefined;
}

export class WebSpeechTts implements TtsProvider {
  readonly id = 'web' as const;
  speak(text: string, o: SpeakOptions): SpeechHandle {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setTimeout(o.onEnd, 0);
      return noop;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = BCP47[o.locale];
    const v = pickVoice(synth.getVoices(), o.locale);
    if (v) {
      u.voice = v;
      u.lang = v.lang;
    }
    u.rate = o.rate;
    let stopped = false;
    u.onend = () => !stopped && o.onEnd();
    u.onerror = (e) => !stopped && (o.onError ? o.onError(e) : o.onEnd());
    synth.speak(u);
    return {
      pause: () => synth.pause(),
      resume: () => synth.resume(),
      stop: () => {
        stopped = true;
        synth.cancel();
      },
      setRate: () => {
        /* applies from the next segment */
      },
    };
  }
}

/** Server-synthesized speech (Azure or the local GPU service) played from the audio cache. */
export class AzureTts implements TtsProvider {
  constructor(readonly id: ServerVoice = 'azure') {}
  private fallback = new WebSpeechTts();
  /** clip URLs being prepared or ready, by locale + text (the next step is fetched while this one plays) */
  private clips = new Map<string, Promise<string>>();
  private clip(text: string, locale: string): Promise<string> {
    const key = `${locale}|${text}`;
    let p = this.clips.get(key);
    if (!p) {
      p = fetch('/api/tts', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ text, locale }),
      }).then(async (r) => {
        if (!r.ok) throw new Error(String(r.status));
        const { url } = (await r.json()) as { url: string };
        return url;
      });
      // a failed request is not remembered (it is retried next time)
      p.catch(() => this.clips.delete(key));
      if (this.clips.size > 60) this.clips.delete(this.clips.keys().next().value!);
      this.clips.set(key, p);
    }
    return p;
  }
  prefetch(text: string, locale: string): void {
    if (!text.trim()) return;
    void this.clip(text, locale)
      .then((url) => {
        // warm the browser's HTTP cache too
        const a = new Audio();
        a.preload = 'auto';
        a.src = url;
      })
      .catch(() => {});
  }
  speak(text: string, o: SpeakOptions): SpeechHandle {
    const audio = new Audio();
    let stopped = false;
    let inner: SpeechHandle | null = null;
    audio.onended = () => !stopped && o.onEnd();
    void this.clip(text, o.locale)
      .then(async (url) => {
        if (stopped) return;
        audio.src = url;
        audio.playbackRate = o.rate;
        await audio.play();
      })
      .catch(() => {
        if (!stopped) inner = this.fallback.speak(text, o); // fall back to the browser voice
      });
    return {
      pause: () => (inner ? inner.pause() : audio.pause()),
      resume: () => (inner ? inner.resume() : void audio.play()),
      stop: () => {
        stopped = true;
        inner?.stop();
        audio.pause();
      },
      setRate: (r) => {
        audio.playbackRate = r;
      },
    };
  }
}

/** Simulated speech (tests / environments without audio): duration proportional to text length. */
export class MockTts implements TtsProvider {
  readonly id = 'mock' as const;
  speak(text: string, o: SpeakOptions): SpeechHandle {
    let remaining = Math.max(150, text.length * 4) / o.rate;
    let started = Date.now();
    let timer: ReturnType<typeof setTimeout> | null = setTimeout(o.onEnd, remaining);
    return {
      pause: () => {
        if (timer) clearTimeout(timer);
        timer = null;
        remaining -= Date.now() - started;
      },
      resume: () => {
        started = Date.now();
        timer = setTimeout(o.onEnd, Math.max(0, remaining));
      },
      stop: () => {
        if (timer) clearTimeout(timer);
        timer = null;
      },
      setRate: () => {},
    };
  }
}

type RecognitionCtor = new () => {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: unknown) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
};

function recognitionCtor(): RecognitionCtor | undefined {
  if (typeof window === 'undefined') return undefined;
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

export class WebSpeechStt implements SttProvider {
  readonly id = 'web' as const;
  available() {
    return !!recognitionCtor();
  }
  listen(o: ListenOptions) {
    const Ctor = recognitionCtor();
    if (!Ctor) {
      o.onError?.(new Error('unsupported'));
      return () => {};
    }
    const r = new Ctor();
    r.lang = BCP47[o.locale];
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.onresult = (e) => o.onResult(e.results[0]?.[0]?.transcript ?? '');
    r.onerror = (e) => o.onError?.(e);
    r.onend = () => o.onEnd?.();
    r.start();
    return () => r.stop();
  }
}

/** Records with MediaRecorder (OGG/Opus) and sends to /api/stt (Azure). Max 15 seconds. */
export class AzureStt implements SttProvider {
  readonly id = 'azure' as const;
  private mime() {
    return typeof MediaRecorder !== 'undefined' &&
      MediaRecorder.isTypeSupported('audio/ogg;codecs=opus')
      ? 'audio/ogg;codecs=opus'
      : null;
  }
  available() {
    return !!this.mime() && !!navigator.mediaDevices;
  }
  listen(o: ListenOptions) {
    let rec: MediaRecorder | null = null;
    let stream: MediaStream | null = null;
    const mime = this.mime()!;
    void navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((s) => {
        stream = s;
        rec = new MediaRecorder(s, { mimeType: mime });
        const chunks: Blob[] = [];
        rec.ondataavailable = (e) => chunks.push(e.data);
        rec.onstop = async () => {
          stream?.getTracks().forEach((t) => t.stop());
          const res = await fetch(`/api/stt?locale=${o.locale}`, {
            method: 'POST',
            headers: { 'content-type': 'audio/ogg; codecs=opus' },
            body: new Blob(chunks, { type: mime }),
          });
          if (res.ok) o.onResult(((await res.json()) as { text: string }).text);
          else o.onError?.(new Error(String(res.status)));
          o.onEnd?.();
        };
        rec.start();
        setTimeout(() => rec?.state === 'recording' && rec.stop(), 15000);
      })
      .catch((e) => {
        o.onError?.(e);
        o.onEnd?.();
      });
    return () => rec?.state === 'recording' && rec.stop();
  }
}

export class MockStt implements SttProvider {
  readonly id = 'mock' as const;
  available() {
    return true;
  }
  listen(o: ListenOptions) {
    const phrase = {
      uz: 'Nega tenglamalarni qo‘shamiz?',
      ru: 'Почему мы складываем уравнения?',
      en: 'Why do we add the equations?',
    }[o.locale];
    const t = setTimeout(() => {
      o.onResult(phrase);
      o.onEnd?.();
    }, 300);
    return () => clearTimeout(t);
  }
}

export function createTts(id: VoiceProviderId): TtsProvider {
  return (SERVER_VOICES as readonly string[]).includes(id)
    ? new AzureTts(id as ServerVoice)
    : id === 'mock'
      ? new MockTts()
      : new WebSpeechTts();
}

/** Azure STT when configured and the browser can record OGG; otherwise the browser recognizer. */
export function createStt(id: VoiceProviderId): SttProvider {
  if (id === 'mock') return new MockStt();
  if (id === 'azure') {
    const a = new AzureStt();
    if (a.available()) return a;
  }
  return new WebSpeechStt();
}
