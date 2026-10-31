'use client';

import { useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Mic, MicOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createStt } from '@/lib/voice/client';
import type { SpeechLocale } from '@/lib/voice/math-speech';
import type { VoiceProviderId } from '@/lib/voice/types';

/** Voice question input (SPEC 5.1 / 5.5): speech → text into the question box. */
export function MicButton({
  locale,
  provider,
  onText,
}: {
  locale: string;
  provider: VoiceProviderId;
  onText: (t: string) => void;
}) {
  const t = useTranslations('voice');
  const stt = useMemo(() => createStt(provider), [provider]);
  const [listening, setListening] = useState(false);
  const stopRef = useRef<() => void>(() => {});
  const available = typeof window === 'undefined' ? true : stt.available();

  const toggle = () => {
    if (listening) {
      stopRef.current();
      setListening(false);
      return;
    }
    setListening(true);
    stopRef.current = stt.listen({
      locale: locale as SpeechLocale,
      onResult: (text) => text && onText(text),
      onError: () => setListening(false),
      onEnd: () => setListening(false),
    });
  };

  return (
    <Button
      type="button"
      size="icon"
      variant={listening ? 'danger' : 'outline'}
      onClick={toggle}
      disabled={!available}
      aria-label={available ? (listening ? t('listening') : t('mic')) : t('micUnavailable')}
      title={available ? t('mic') : t('micUnavailable')}
      data-testid="mic-btn"
    >
      {available ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
    </Button>
  );
}
