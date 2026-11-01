'use client';

import { useMemo, useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { renderLatexMaterial, type MaterialLocale } from '@/lib/latex/render';
import { checkMaterial } from '@/lib/lesson/check';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

/** LaTeX material editor: source on the left, live textbook preview on the right, problems as you type. */
export function LatexEditor({
  initial,
  locale,
  save,
}: {
  initial: string;
  locale: string;
  save: (latex: string) => Promise<{ ok: boolean; issues: string[] }>;
}) {
  const t = useTranslations('latexEditor');
  const [src, setSrc] = useState(initial);
  const [saved, setSaved] = useState<null | boolean>(null);
  const [pending, start] = useTransition();
  const html = useMemo(() => renderLatexMaterial(src, locale as MaterialLocale), [src, locale]);
  const issues = useMemo(() => checkMaterial(src), [src]);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`text-sm ${issues.length ? 'text-warning' : 'text-success'}`}
          data-testid="latex-status"
        >
          {issues.length ? t('issues', { n: issues.length }) : t('ok')}
        </span>
        <Button
          size="sm"
          className="ml-auto"
          disabled={pending || src === initial}
          onClick={() =>
            start(async () => {
              const r = await save(src);
              setSaved(r.ok);
            })
          }
          data-testid="latex-save"
        >
          {t('save')}
        </Button>
        {saved !== null && (
          <span
            className={`text-sm ${saved ? 'text-success' : 'text-danger'}`}
            data-testid="latex-saved"
          >
            {saved ? t('saved') : t('notSaved')}
          </span>
        )}
      </div>
      {issues.length > 0 && (
        <ul
          className="list-disc space-y-0.5 rounded-lg bg-warning/10 p-3 pl-6 text-xs"
          data-testid="latex-issues"
        >
          {issues.slice(0, 12).map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      )}
      <div className="grid gap-3 lg:grid-cols-2">
        <textarea
          value={src}
          onChange={(e) => {
            setSrc(e.target.value);
            setSaved(null);
          }}
          spellCheck={false}
          className="h-[70vh] w-full resize-none rounded-xl border border-border bg-card p-3 font-mono text-xs leading-relaxed"
          aria-label={t('source')}
          data-testid="latex-source"
        />
        <Card className="h-[70vh] overflow-auto">
          <div
            className="tex-material"
            data-testid="latex-preview"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </Card>
      </div>
    </div>
  );
}
