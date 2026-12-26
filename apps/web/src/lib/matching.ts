/**
 * The texts of a matching set are stored whole ("condition question"), so that each works alone in
 * practice. On the exam screen the condition is shown once: it is the part all of them share, up to the
 * end of a sentence.
 */
export function splitSet(stems: string[]): { cond: string; asks: string[] } {
  const first = stems[0] ?? '';
  let n = 0;
  while (n < first.length && stems.every((s) => s[n] === first[n])) n++;
  const cut = first.slice(0, n).lastIndexOf('. ');
  if (stems.length < 2 || cut < 0) return { cond: '', asks: stems };
  return { cond: first.slice(0, cut + 1), asks: stems.map((s) => s.slice(cut + 2)) };
}
