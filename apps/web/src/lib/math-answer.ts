/**
 * An answer written as plain algebra ("x^2 + 5x + 6") gets $…$ so it is typeset; words, choices ("(A) acute"),
 * numbers and answers that already contain $ stay as they are.
 */
export function mathAnswer(answer: string): string {
  const s = answer.trim();
  if (s.includes('$') || !/[a-z]/i.test(s)) return answer;
  if (!/^[\da-z\s+\-*/=^().,]+$/i.test(s) || /[a-z]{2}/i.test(s) || /^\(?[a-z]\)(\s|$)/i.test(s))
    return answer;
  if (/[a-z]\s+[a-z]/i.test(s)) return answer;
  const tex = s.replace(/\^(-?\d+)/g, '^{$1}').replace(/\*/g, ' \\cdot ');
  return `$${tex}$`;
}
