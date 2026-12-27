'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { MathText } from '@/components/math/math-text';
import { Input } from '@/components/ui/input';
import type { LexCard } from '@/lib/services/sat';

/** The whole dictionary, grouped by topic, with search in both languages. */
export function LexiconList({ groups }: { groups: { title: string; cards: LexCard[] }[] }) {
  const t = useTranslations('sat.lex');
  const [q, setQ] = useState('');
  const s = q.trim().toLowerCase();
  const found = groups
    .map((g) => ({
      ...g,
      cards: s ? g.cards.filter((c) => `${c.en} ${c.tr}`.toLowerCase().includes(s)) : g.cards,
    }))
    .filter((g) => g.cards.length > 0);
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">{t('all')}</h2>
      <Input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t('search')}
        aria-label={t('search')}
        data-testid="lex-search"
      />
      {found.length === 0 && <p className="text-sm text-muted-foreground">{t('nothing')}</p>}
      {found.map((g) => (
        <details
          key={`${g.title}${s ? 1 : 0}`}
          open={!!s}
          className="rounded-xl border border-border bg-card p-3"
        >
          <summary className="cursor-pointer text-sm font-medium">
            {g.title}{' '}
            <span className="font-normal text-muted-foreground tabular-nums">{g.cards.length}</span>
          </summary>
          <dl className="mt-2 divide-y divide-border text-sm">
            {g.cards.map((c) => (
              <div key={c.id} className="grid gap-x-4 py-2 sm:grid-cols-2" data-testid="lex-row">
                <dt className="font-medium">
                  <MathText lang="en" text={c.en} />
                </dt>
                <dd>
                  <MathText text={c.tr} />
                  <MathText text={c.note} className="block text-muted-foreground" />
                </dd>
              </div>
            ))}
          </dl>
        </details>
      ))}
    </section>
  );
}
