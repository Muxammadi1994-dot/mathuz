import katex from 'katex';
import { cn } from '@/lib/utils';

/** Splits text on $...$ / $$...$$ and renders the math parts with KaTeX. Safe for server and client. */
export function renderMathToHtml(text: string): string {
  const parts = text.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g);
  return parts
    .map((p) => {
      if (p.startsWith('$$') && p.endsWith('$$') && p.length > 4) {
        return katex.renderToString(p.slice(2, -2), { displayMode: true, throwOnError: false });
      }
      if (p.startsWith('$') && p.endsWith('$') && p.length > 2) {
        return katex.renderToString(p.slice(1, -1), { throwOnError: false });
      }
      return p.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    })
    .join('');
}

export function MathText({
  text,
  className,
  as: Tag = 'span',
  ...rest
}: {
  text: string;
  className?: string;
  as?: 'span' | 'p' | 'div' | 'li';
  lang?: string;
} & Record<`data-${string}`, string>) {
  return (
    <Tag
      {...rest}
      className={cn('leading-relaxed', className)}
      dangerouslySetInnerHTML={{ __html: renderMathToHtml(text) }}
    />
  );
}
