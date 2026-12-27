import type { Figure as FigureData } from '@mathuz/content/figure';
import { cn } from '@/lib/utils';
import { Figure } from './figure';
import { MathText } from './math-text';

/** A question's condition: text with formulas (line breaks kept, for numbered statements) and its figure. */
export function QuestionStem({
  text,
  figure,
  locale,
  className,
  ...rest
}: { text: string; figure?: unknown; locale: string; className?: string } & Record<
  `data-${string}`,
  string
>) {
  return (
    <>
      <MathText {...rest} as="div" text={text} className={cn('whitespace-pre-line', className)} />
      {figure != null && <Figure figure={figure as FigureData} locale={locale} />}
    </>
  );
}
