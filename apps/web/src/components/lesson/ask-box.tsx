'use client';

import { AiLimitNotice } from '@/components/plans/ai-limit-notice';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/input';
import { MathText } from '@/components/math/math-text';

export interface AskBoxProps {
  topicId: string;
  locale: string;
  variant: number;
  /** Optional extra control (e.g. voice input) rendered next to the send button. */
  extra?: (setQuestion: (q: string) => void) => React.ReactNode;
  onAnswer?: (text: string) => void;
  /** Custom endpoint (defaults to the topic lesson ask route). */
  endpoint?: { url: string; body: (question: string) => Record<string, unknown> };
  /** sent automatically once when the box opens (e.g. "I didn't understand this part") */
  autoAsk?: string;
}

/** In-lesson question box: streams the tutor's answer token by token. */
export function AskBox({
  topicId,
  locale,
  variant,
  extra,
  onAnswer,
  endpoint,
  autoAsk,
}: AskBoxProps) {
  const t = useTranslations('lesson');
  const [q, setQ] = useState('');
  const [log, setLog] = useState<{ role: 'user' | 'assistant'; text: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [limit, setLimit] = useState<{ limit: number; reason?: string } | null>(null);

  const send = async (preset?: string) => {
    const question = (preset ?? q).trim();
    if (!question || busy) return;
    setBusy(true);
    setQ('');
    setLog((l) => [...l, { role: 'user', text: question }, { role: 'assistant', text: '' }]);
    const res = await fetch(endpoint?.url ?? `/api/lesson/${topicId}/ask`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(endpoint ? endpoint.body(question) : { question, locale, variant }),
    });
    if (res.status === 429) {
      setLimit((await res.json()) as { limit: number; reason?: string });
      setLog((l) => l.slice(0, -1));
      setBusy(false);
      return;
    }
    const reader = res.body?.getReader();
    const dec = new TextDecoder();
    let full = '';
    while (reader) {
      const { value, done } = await reader.read();
      if (done) break;
      full += dec.decode(value, { stream: true });
      setLog((l) => [...l.slice(0, -1), { role: 'assistant', text: full }]);
    }
    onAnswer?.(full);
    setBusy(false);
  };

  const asked = useRef(false);
  useEffect(() => {
    if (autoAsk && !asked.current) {
      asked.current = true;
      void send(autoAsk);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoAsk]);

  return (
    <div className="space-y-3">
      <div className="space-y-2" aria-live="polite" data-testid="ask-log">
        {log.map((m, i) => (
          <div
            key={i}
            className={
              m.role === 'user'
                ? 'ml-8 rounded-lg bg-accent p-2 text-sm'
                : 'mr-8 rounded-lg border border-border p-2 text-sm'
            }
          >
            <span className="mb-1 block text-xs text-muted-foreground">
              {m.role === 'user' ? t('you') : t('tutor')}
            </span>
            <MathText text={m.text || '…'} />
          </div>
        ))}
      </div>
      {limit !== null && <AiLimitNotice reason={limit.reason} limit={limit.limit} />}
      <div className="flex items-end gap-2">
        <Textarea
          rows={2}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t('askPlaceholder')}
          aria-label={t('ask')}
          data-testid="ask-input"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              void send();
            }
          }}
        />
        {extra?.(setQ)}
        <Button
          onClick={() => void send()}
          disabled={busy || !q.trim()}
          size="icon"
          aria-label={t('send')}
          data-testid="ask-send"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
