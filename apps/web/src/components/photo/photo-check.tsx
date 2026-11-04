'use client';

import { useRef, useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { Camera, CheckCircle2, XCircle } from 'lucide-react';
import type { WorkPhotoReview } from '@mathuz/ai';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MathText } from '@/components/math/math-text';
import { checkPhotoAction } from '@/app/[locale]/(app)/photo/actions';
import { cn } from '@/lib/utils';

const MAX_SIDE = 1600;

/** Shrinks a phone photo to ≤1600 px JPEG (enough to read handwriting, a few hundred KB). */
export async function shrink(file: File): Promise<{ data: string; type: string }> {
  try {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bmp.width * k);
    canvas.height = Math.round(bmp.height * k);
    canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const url = canvas.toDataURL('image/jpeg', 0.82);
    return { data: url.slice(url.indexOf(',') + 1), type: 'image/jpeg' };
  } catch {
    // the browser cannot decode it (e.g. HEIC): send as is
    const buf = new Uint8Array(await file.arrayBuffer());
    let s = '';
    for (let i = 0; i < buf.length; i += 0x8000)
      s += String.fromCharCode(...buf.subarray(i, i + 0x8000));
    return { data: btoa(s), type: file.type || 'image/jpeg' };
  }
}

const TONE = {
  correct: 'success',
  partial: 'warning',
  wrong: 'danger',
  unreadable: 'muted',
  other_problem: 'muted',
} as const;

/**
 * "Check my notebook": the student photographs their handwritten solution; the AI reads it line by line,
 * marks the first wrong line and gives a guiding hint (the problem's verified answer is known on the server).
 */
export function PhotoCheck({ problem }: { problem: { kind: 'question' | 'book'; id: string } }) {
  const t = useTranslations('photo');
  const input = useRef<HTMLInputElement>(null);
  const [review, setReview] = useState<WorkPhotoReview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const onFile = (file: File | undefined) => {
    if (!file) return;
    setReview(null);
    setError(null);
    start(async () => {
      const img = await shrink(file);
      setPreview(`data:${img.type};base64,${img.data}`);
      const r = await checkPhotoAction(problem, img.data, img.type);
      if (r.ok) setReview(r.review);
      else
        setError(
          r.error === 'limit' ? t('limit') : r.error === 'too_large' ? t('tooLarge') : t('failed'),
        );
    });
  };

  return (
    <div className="space-y-2" data-testid="photo-check">
      <input
        ref={input}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => {
          onFile(e.target.files?.[0]);
          e.target.value = '';
        }}
        data-testid="photo-input"
      />
      <Button
        type="button"
        size="sm"
        variant="outline"
        onClick={() => input.current?.click()}
        disabled={pending}
        data-testid="photo-btn"
      >
        <Camera className="h-4 w-4" aria-hidden /> {pending ? t('checking') : t('button')}
      </Button>
      {!review && !pending && !error && (
        <p className="text-xs text-muted-foreground">{t('hint')}</p>
      )}
      {error && (
        <p className="text-sm text-danger" role="alert">
          {error}
        </p>
      )}
      {review && (
        <div className="space-y-2 rounded-lg border border-border p-3" data-testid="photo-review">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={TONE[review.verdict]} data-testid="photo-verdict">
              {t(`verdict.${review.verdict}`)}
            </Badge>
            {review.studentAnswer && (
              <span className="text-sm">
                {t('yourAnswer')}: <MathText text={review.studentAnswer} />
              </span>
            )}
          </div>
          <div className="grid gap-3 sm:grid-cols-[8rem_1fr]">
            {preview && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={preview}
                alt=""
                className="max-h-40 rounded border border-border object-contain"
              />
            )}
            <ol className="space-y-1 text-sm">
              {review.lines.map((l, i) => (
                <li
                  key={i}
                  className={cn(
                    'flex gap-2 rounded px-1',
                    review.firstErrorLine === i + 1 && 'bg-danger/10',
                  )}
                  data-testid="photo-line"
                >
                  {l.ok ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      aria-label="ok"
                    />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-label="error" />
                  )}
                  <span className="flex-1">
                    <MathText text={l.text} />
                    {l.comment && (
                      <span className="block text-xs text-muted-foreground">
                        <MathText text={l.comment} />
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <MathText
            as="p"
            text={review.feedback}
            className="text-sm"
            data-testid="photo-feedback"
          />
        </div>
      )}
    </div>
  );
}
