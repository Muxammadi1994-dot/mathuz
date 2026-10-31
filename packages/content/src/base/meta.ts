/** Knowledge-base metadata for concepts that already have full content (SAT + grade 6). */
export interface ConceptMeta {
  area: string;
  gradeFrom: number;
  gradeTo: number;
  kind?: string;
}

export const CONTENT_META: Record<string, ConceptMeta> = {
  'g6-frac-add': { area: 'arithmetic', gradeFrom: 5, gradeTo: 6 },
  'g6-frac-mul': { area: 'arithmetic', gradeFrom: 5, gradeTo: 6 },
  'g6-ratio': { area: 'arithmetic', gradeFrom: 6, gradeTo: 6 },
  'sat-alg-linear-eq-1': { area: 'algebra', gradeFrom: 7, gradeTo: 8 },
  'sat-alg-linear-func': { area: 'functions', gradeFrom: 7, gradeTo: 8 },
  'sat-alg-linear-eq-2': { area: 'algebra', gradeFrom: 7, gradeTo: 8 },
  'sat-alg-systems': { area: 'algebra', gradeFrom: 7, gradeTo: 9 },
  'sat-alg-inequalities': { area: 'algebra', gradeFrom: 8, gradeTo: 9 },
  'sat-adv-equivalent': { area: 'algebra', gradeFrom: 7, gradeTo: 8 },
  'sat-adv-nonlinear-eq': { area: 'algebra', gradeFrom: 8, gradeTo: 9 },
  'sat-adv-nonlinear-func': { area: 'functions', gradeFrom: 9, gradeTo: 10 },
  'sat-psda-ratios': { area: 'arithmetic', gradeFrom: 6, gradeTo: 7 },
  'sat-psda-percent': { area: 'arithmetic', gradeFrom: 5, gradeTo: 7 },
  'sat-psda-one-var': { area: 'statistics', gradeFrom: 7, gradeTo: 9 },
  'sat-psda-two-var': { area: 'statistics', gradeFrom: 9, gradeTo: 10 },
  'sat-psda-probability': { area: 'probability', gradeFrom: 9, gradeTo: 10 },
  'sat-psda-inference': { area: 'statistics', gradeFrom: 10, gradeTo: 11 },
  'sat-psda-claims': { area: 'statistics', gradeFrom: 10, gradeTo: 11 },
  'sat-geo-area-volume': { area: 'geometry', gradeFrom: 5, gradeTo: 11 },
  'sat-geo-lines-angles': { area: 'geometry', gradeFrom: 7, gradeTo: 8 },
  'sat-geo-right-trig': { area: 'trigonometry', gradeFrom: 8, gradeTo: 10 },
  'sat-geo-circles': { area: 'geometry', gradeFrom: 8, gradeTo: 9 },
};

/** Prerequisite edges between content concepts (from → to). The 1–11 skeleton adds many more. */
export const CONTENT_EDGES: [string, string][] = [
  ['g6-frac-add', 'g6-frac-mul'],
  ['g6-frac-mul', 'g6-ratio'],
  ['g6-ratio', 'sat-psda-ratios'],
  ['g6-frac-mul', 'sat-psda-percent'],
  ['sat-psda-ratios', 'sat-psda-percent'],
  ['sat-adv-equivalent', 'sat-alg-linear-eq-1'],
  ['sat-alg-linear-eq-1', 'sat-alg-linear-func'],
  ['sat-alg-linear-eq-1', 'sat-alg-linear-eq-2'],
  ['sat-alg-linear-eq-2', 'sat-alg-systems'],
  ['sat-alg-linear-eq-1', 'sat-alg-inequalities'],
  ['sat-adv-equivalent', 'sat-adv-nonlinear-eq'],
  ['sat-adv-nonlinear-eq', 'sat-adv-nonlinear-func'],
  ['sat-alg-linear-func', 'sat-adv-nonlinear-func'],
  ['sat-psda-one-var', 'sat-psda-two-var'],
  ['sat-psda-ratios', 'sat-psda-probability'],
  ['sat-psda-probability', 'sat-psda-inference'],
  ['sat-psda-inference', 'sat-psda-claims'],
  ['sat-geo-lines-angles', 'sat-geo-right-trig'],
  ['sat-geo-lines-angles', 'sat-geo-circles'],
];
