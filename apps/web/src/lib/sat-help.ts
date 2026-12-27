/** Reading help for an English SAT question, prepared on the server (client components must not load the lexicon). */
export interface TermLite {
  /** position in the English text */
  start: number;
  end: number;
  id: string;
  en: string;
  tr: string;
  note: string;
}

export interface ReadingHelp {
  /** the question in the learner's language */
  stem: string;
  terms: TermLite[];
  /** translated options (only those with words) */
  choices: Record<string, string>;
}
