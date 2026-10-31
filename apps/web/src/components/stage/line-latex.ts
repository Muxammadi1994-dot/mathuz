/** "a $x^2$ b" → "\text{a }x^2\text{ b}" so a mixed line can be rendered as one formula image. */
export function lineToLatex(text: string): string {
  return text
    .split(/(\$[^$]+\$)/g)
    .filter(Boolean)
    .map((p) =>
      p.startsWith('$') && p.endsWith('$')
        ? p.slice(1, -1)
        : `\\text{${p.replace(/[\\{}]/g, '').replace(/[#%&_]/g, (c) => `\\${c}`)}}`,
    )
    .join('');
}
