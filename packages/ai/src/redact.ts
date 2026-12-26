import type { AiMessage } from './types';

/**
 * Removes contact details that a person may have typed or that ended up in an error text: e-mails, Uzbek phone
 * numbers and local bank cards. Ordinary numbers of a mathematics problem are left alone.
 */
const RULES: [RegExp, string][] = [
  [/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, '[e-mail]'],
  [/(?<![\d.,])\b(?:8600|9860|5614|6262|5440)(?:[ -]?\d{4}){3}\b/g, '[card]'],
  // +998 90 123-45-67, 998901234567
  [
    /(?<![\d.,])(?:\+\s?)?998[\s-]?\(?\d{2}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}(?![\d.,]?\d)/g,
    '[phone]',
  ],
  // 90 123 45 67 / (90) 123-45-67 — only in the usual written grouping
  [
    /(?<![\d.,+*/=^-]\s?)\(?\b(?:9[013-57-9]|88|87|77|7[0-9]|55|50|33|20)\)?[ -]\d{3}[ -]\d{2}[ -]\d{2}\b(?!\s?[\d+*/=^-]|[.,]\d)/g,
    '[phone]',
  ],
];

export function redact(text: string): string {
  return text
    .split(/(\$[^$]*\$)/) // formulas stay as they are
    .map((part, i) => (i % 2 ? part : RULES.reduce((s, [re, by]) => s.replace(re, by), part)))
    .join('');
}

/** What a student typed goes to the AI provider without contact details (used by every feature with free text). */
export const redactMessages = (messages: AiMessage[]): AiMessage[] =>
  messages.map((m) =>
    m.role === 'user' && typeof m.content === 'string' ? { ...m, content: redact(m.content) } : m,
  );
