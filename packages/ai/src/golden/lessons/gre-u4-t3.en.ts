import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** The four fixed answer choices of every GRE Quantitative Comparison question. */
const QC = [
  'Quantity A is greater',
  'Quantity B is greater',
  'The two quantities are equal',
  'The relationship cannot be determined',
];
/** A two-column Quantitative Comparison frame (Quantity A on the left, Quantity B on the right). */
const frame = (y: number) => [
  {
    type: 'polygon' as const,
    points: [
      [-7, y],
      [7, y],
      [7, y + 2.4],
      [-7, y + 2.4],
    ] as P[],
  },
  { type: 'line' as const, from: [0, y] as P, to: [0, y + 2.4] as P },
  { type: 'point' as const, at: [-3.5, y + 1.8] as P, label: 'Quantity A' },
  { type: 'point' as const, at: [3.5, y + 1.8] as P, label: 'Quantity B' },
];

/** GRE Quantitative Reasoning. Quantitative Comparison strategy — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'gre-u4-t3',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Quantitative Comparison: Strategy and Traps (GRE Quantitative)',
    objectives: [
      'Know the format and the four fixed answer choices of Quantitative Comparison',
      'Compare quantities without computing exact values: estimation, benchmarks, structure',
      'Simplify both quantities with legal operations and avoid illegal ones',
      r`Test special numbers ($0$, $1$, $-1$, fractions, negatives, large numbers) to detect "cannot be determined"`,
      'Recognize the typical Quantitative Comparison traps',
    ],
    prerequisites: [
      'Arithmetic with fractions, powers and percents',
      'Inequalities and the effect of negative numbers',
      'Basic algebraic identities',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'The Quantitative Comparison format',
        goal: 'Know the format, the four choices and the first rule',
        keyPoints: [
          'Two quantities, A and B, and always the same four choices',
          'If only numbers are involved, the answer is never "cannot be determined"',
        ],
        exampleIdeas: [r`A: $\frac{3}{7}$, B: $\frac{4}{9}$`],
      },
      {
        id: 'rules',
        kind: 'theorem',
        title: 'Legal and illegal moves',
        goal: 'Know which operations keep the comparison and which can flip it',
        keyPoints: [
          'Add or subtract the same quantity on both sides',
          'Multiply or divide both sides by the same POSITIVE number; square both if both are positive',
          'Never multiply or divide by a negative number or a variable of unknown sign',
        ],
        exampleIdeas: [r`A: $3x$, B: $2x$: cannot be determined`],
      },
      {
        id: 'compare',
        kind: 'method',
        title: 'Compare, do not compute',
        goal: 'Decide the comparison with estimation, benchmarks and structure',
        keyPoints: [
          r`Benchmarks: compare both fractions with $\frac{1}{2}$ or $1$`,
          r`Structure: $47 \cdot 53 = 50^2 - 3^2$`,
        ],
        exampleIdeas: [
          r`A: $47 \cdot 53$, B: $50^2$: B`,
          r`A: $\frac{17}{33}$, B: $\frac{13}{27}$: A`,
        ],
      },
      {
        id: 'simplify',
        kind: 'method',
        title: 'Simplify both sides',
        goal: 'Remove what the quantities share until the comparison is obvious',
        keyPoints: [
          'Expand, factor and cancel common terms on both sides',
          'Rewrite both quantities in the same form (same base, same denominator)',
        ],
        exampleIdeas: [
          r`A: $(x + 1)^2$, B: $x^2 + 2x$: A`,
          r`A: $2^{10} + 2^{10}$, B: $2^{11}$: equal`,
        ],
      },
      {
        id: 'plugin',
        kind: 'method',
        title: 'Plug in special numbers',
        goal: 'Test values from every region allowed by the conditions',
        keyPoints: [
          r`Try $0$, $1$, $-1$, a fraction like $\frac{1}{2}$, a negative fraction and a large number`,
          'Two different outcomes mean "cannot be determined"',
          'A single test never proves A, B or C',
        ],
        exampleIdeas: [r`$x > 0$, A: $x^2$, B: $x$: cannot be determined`],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked GRE comparisons: from basic to hard',
        goal: 'Choose the fastest strategy for each question',
        keyPoints: [
          'Percents',
          'A condition that fixes the answer',
          'Simplifying with a sign condition',
          'A square root trap',
        ],
        exampleIdeas: [
          r`A: $30\%$ of $80$, B: $80\%$ of $30$: equal`,
          r`$x + y = 10$, $x > y$; A: $x$, B: $5$: A`,
          r`$xy > 0$; A: $(x + y)^2$, B: $x^2 + y^2$: A`,
          r`$x^2 = 9$; A: $x$, B: $3$: cannot be determined`,
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Quantitative Comparison traps',
        goal: 'Recognize the typical traps of the format',
        keyPoints: [
          'Testing only positive integers',
          'Dividing by a variable of unknown sign',
          'Trusting a figure not drawn to scale',
        ],
        exampleIdeas: [r`$x \ne 0$; A: $\frac{1}{x}$, B: $x$: cannot be determined`],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the strategy and what to drill next',
        keyPoints: [
          'A Quantitative Comparison always has the same four choices, and when only numbers are involved the answer can never be "cannot be determined".',
          'Compare instead of computing: use benchmarks and structure, and simplify both quantities with legal moves only, never multiplying or dividing by something that might be negative or zero.',
          r`When a variable appears, test special numbers from every allowed region: $0$, $1$, $-1$, fractions, negatives and large numbers; two different outcomes mean the relationship cannot be determined.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{remark}[the format]
Quantitative Comparison questions make up roughly a third of GRE Quant. Each gives two quantities, A and B (sometimes with information centred above them), and always the same four choices:
\begin{enumerate}
\item Quantity A is greater;
\item Quantity B is greater;
\item the two quantities are equal;
\item the relationship cannot be determined from the information given.
\end{enumerate}
\end{remark}
\begin{rule}
The answer is "greater" or "equal" only if it holds in \emph{every} case allowed by the information. If the quantities contain only numbers, there is exactly one case, so the fourth choice is impossible.
\end{rule}
\begin{example}
A: $\frac{3}{7}$, B: $\frac{4}{9}$. Cross-multiply: $3 \cdot 9 = 27 < 28 = 4 \cdot 7$, so B is greater.
\end{example}`,
      steps: [
        {
          say: r`Quantitative Comparison is the GRE's own question type — roughly a third of the Quant questions. You see two quantities, A and B, and always the same four choices. The goal is not to compute values but to decide the relationship, quickly and safely.`,
          board: [
            ...frame(1),
            { type: 'write', text: '(A) A greater (B) B greater', color: BLUE },
            { type: 'write', text: '(C) equal (D) cannot be determined', color: BLUE },
            { type: 'write', text: r`only numbers $\Rightarrow$ never (D)`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`First rule: if there are only numbers, there is only one situation, so the answer is never "cannot be determined". Compare $\frac{3}{7}$ and $\frac{4}{9}$ without decimals — cross-multiply, both denominators are positive.`,
          board: [
            {
              type: 'write',
              text: r`A: $\frac{3}{7}$, B: $\frac{4}{9}$; compare $3 \cdot 9$ and $4 \cdot 7$`,
            },
          ],
          check: {
            question: r`Quantity A: $\frac{3}{7}$. Quantity B: $\frac{4}{9}$.`,
            choices: QC,
            answerIndex: 1,
            explanation: r`Multiply both by $63 > 0$: A becomes $27$, B becomes $28$. B is greater. Choice (D) is impossible here: only numbers.`,
          },
        },
      ],
    },
    /* 2. rules */
    {
      materialLatex: r`\begin{rule}[legal moves]
You may do the same thing to both quantities without changing the relationship if you:
\begin{itemize}
\item add or subtract the same number or expression;
\item multiply or divide by the same \textbf{positive} number;
\item square both, or take square roots of both, when both are positive.
\end{itemize}
\end{rule}
\begin{remark}[illegal moves]
Multiplying or dividing by a negative number reverses the relationship; doing it by a variable whose sign is unknown (or which may be $0$) destroys the information. Never cancel a variable of unknown sign.
\end{remark}
\begin{example}
A: $3x$, B: $2x$, with no condition on $x$. Dividing by $x$ would suggest A, but $x = 1$ gives A greater, $x = 0$ equal, $x = -1$ B greater: cannot be determined.
\end{example}`,
      steps: [
        {
          say: r`Think of A and B as two pans of a scale with an unknown sign between them. You may add or subtract the same thing on both pans, or multiply both by the same positive number — the relationship survives.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`A $\;?\;$ B`, color: BLUE },
            {
              type: 'write',
              text: r`legal: $\pm$ same thing; $\times$, $\div$ same POSITIVE`,
              color: GREEN,
            },
            { type: 'write', text: 'legal: square both if both positive', color: GREEN },
          ],
        },
        {
          say: r`Illegal: multiplying or dividing by a negative number flips the relationship, and dividing by a variable that could be negative or zero hides that flip. This is the most common reason students miss choice (D).`,
          board: [
            { type: 'write', text: r`illegal: $\div$ a variable of unknown sign`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Try it. No condition is given on $x$. A student cancels $x$ and answers A. Test $x = 1$, $x = 0$ and $x = -1$ before you choose.`,
          board: [{ type: 'write', text: r`A: $3x$, B: $2x$ (no condition)`, color: BLUE }],
          check: {
            question: r`Quantity A: $3x$. Quantity B: $2x$.`,
            choices: QC,
            answerIndex: 3,
            explanation: r`$x = 1$: $3 > 2$ (A); $x = 0$: $0 = 0$ (C); $x = -1$: $-3 < -2$ (B). Different outcomes: cannot be determined.`,
          },
        },
      ],
    },
    /* 3. compare, do not compute */
    {
      materialLatex: r`\begin{rule}[compare, do not compute]
Look for a way to decide the comparison without exact values:
\begin{itemize}
\item \textbf{benchmarks}: compare each quantity with $\frac{1}{2}$, $1$ or a round number;
\item \textbf{structure}: identities such as $(a - b)(a + b) = a^2 - b^2$;
\item \textbf{the difference}: decide the sign of $A - B$.
\end{itemize}
\end{rule}
\begin{example}
A: $47 \cdot 53$, B: $50^2$. Since $47 \cdot 53 = (50 - 3)(50 + 3) = 50^2 - 9$, B is greater.
\end{example}
\begin{example}
A: $\frac{17}{33}$, B: $\frac{13}{27}$. $\frac{17}{33} > \frac{1}{2}$ because $17 > 16.5$, and $\frac{13}{27} < \frac{1}{2}$ because $13 < 13.5$. A is greater.
\end{example}`,
      steps: [
        {
          say: r`Most comparisons can be decided without exact values. A: $47 \cdot 53$, B: $50^2$. Do not multiply! $47$ and $53$ are $50 - 3$ and $50 + 3$, so their product is $50^2 - 9$. B is greater, in five seconds.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`A: $47 \cdot 53$, B: $50^2$`, color: BLUE },
            { type: 'write', text: r`$47 \cdot 53 = (50 - 3)(50 + 3) = 50^2 - 9$` },
            { type: 'write', text: r`$50^2 - 9 < 50^2$: B`, color: GREEN },
          ],
        },
        {
          say: r`Fractions love benchmarks. Is $\frac{17}{33}$ more or less than one half? Half of 33 is 16.5, and 17 is more. Now do the same for $\frac{13}{27}$.`,
          board: [
            {
              type: 'write',
              text: r`A: $\frac{17}{33}$ vs $\frac{1}{2}$: $17 > 16.5$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`B: $\frac{13}{27}$ vs $\frac{1}{2}$: $13 \ ?\ 13.5$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Quantity A: $\frac{17}{33}$. Quantity B: $\frac{13}{27}$.`,
            choices: QC,
            answerIndex: 0,
            explanation: r`$\frac{17}{33} > \frac{1}{2}$ and $\frac{13}{27} < \frac{1}{2}$ (since $13 < 13.5$), so A is greater.`,
          },
        },
        {
          say: r`What about the calculator? It is there, but in Quantitative Comparison it is usually slower than a benchmark or an identity. Use it for ugly arithmetic only after you have looked for structure.`,
          board: [
            { type: 'write', text: 'calculator: last resort in QC', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 4. simplify both sides */
    {
      materialLatex: r`\begin{rule}[simplify both sides]
Expand or factor both quantities, write them in the same form (same base, same denominator), and cancel what they share with legal moves.
\end{rule}
\begin{example}
A: $(x + 1)^2$, B: $x^2 + 2x$. Expand A: $x^2 + 2x + 1$. Subtract $x^2 + 2x$ from both: A becomes $1$, B becomes $0$. A is greater for every $x$.
\end{example}
\begin{example}
A: $2^{10} + 2^{10}$, B: $2^{11}$. $2^{10} + 2^{10} = 2 \cdot 2^{10} = 2^{11}$: the quantities are equal.
\end{example}`,
      steps: [
        {
          say: r`Second strategy: simplify both sides. A: $(x + 1)^2$, B: $x^2 + 2x$. Expand A, then subtract the common part $x^2 + 2x$ from both quantities. That is a legal move, so the relationship stays the same.`,
          board: [
            { type: 'newPage' },
            ...frame(1),
            { type: 'point', at: [-3.5, 1.8], label: '(x + 1)²' },
            { type: 'point', at: [3.5, 1.8], label: 'x² + 2x' },
            { type: 'write', text: r`A: $x^2 + 2x + 1$, B: $x^2 + 2x$` },
            { type: 'write', text: r`subtract $x^2 + 2x$: A: $1$, B: $0$`, color: GREEN },
          ],
        },
        {
          say: r`Notice that no condition on $x$ was needed: whatever $x$ is, A is bigger by exactly 1. Simplifying is what lets you choose A safely; plugging in a few numbers alone could never prove it.`,
          board: [
            { type: 'write', text: r`A $-$ B $= 1 > 0$ for every $x$: A`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Same form, same base. Quantity A is $2^{10} + 2^{10}$, quantity B is $2^{11}$. Many students think "$2^{10} + 2^{10} = 2^{20}$". Rewrite A as a single power of 2 and compare.`,
          board: [{ type: 'write', text: r`A: $2^{10} + 2^{10}$, B: $2^{11}$`, color: BLUE }],
          check: {
            question: r`Quantity A: $2^{10} + 2^{10}$. Quantity B: $2^{11}$.`,
            choices: QC,
            answerIndex: 2,
            explanation: r`$2^{10} + 2^{10} = 2 \cdot 2^{10} = 2^{11}$. The quantities are equal. Adding powers does not add exponents.`,
          },
        },
      ],
    },
    /* 5. plug in special numbers */
    {
      materialLatex: r`\begin{rule}[plug in special numbers]
When a variable appears, test values from every region the conditions allow:
\[ 0, \quad 1, \quad -1, \quad \tfrac{1}{2}, \quad -\tfrac{1}{2}, \quad \text{a large number}, \quad \text{a large negative number}. \]
If two values give different outcomes, the answer is (D). If all tests agree, try to confirm the answer by reasoning.
\end{rule}
\begin{example}
$x > 0$. A: $x^2$, B: $x$. At $x = 2$: $4 > 2$; at $x = \frac{1}{2}$: $\frac{1}{4} < \frac{1}{2}$. Cannot be determined.
\end{example}
\begin{example}
$-1 < x < 0$. A: $x^2$, B: $x^3$. $x^2 > 0$ and $x^3 < 0$ for every such $x$: A is greater.
\end{example}`,
      steps: [
        {
          say: r`Third strategy, the most important one: plug in special numbers. Numbers behave differently in different regions: above 1, between 0 and 1, at 0, between $-1$ and 0, below $-1$. Test one value from each region the conditions allow.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-7, -2], to: [7, -2] },
            { type: 'point', at: [-3, -2], label: '−1' },
            { type: 'point', at: [0, -2], label: '0' },
            { type: 'point', at: [3, -2], label: '1' },
            { type: 'point', at: [-5.5, -0.8], label: '−2' },
            { type: 'point', at: [-1.5, -0.8], label: '−½' },
            { type: 'point', at: [1.5, -0.8], label: '½' },
            { type: 'point', at: [5.5, -0.8], label: '2, 100' },
            {
              type: 'write',
              text: r`test: $0$, $1$, $-1$, $\frac{1}{2}$, $-\frac{1}{2}$, large`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Classic example: $x > 0$, A: $x^2$, B: $x$. Try $x = 2$: A is 4, B is 2, A wins. Now try a fraction, $x = \frac{1}{2}$: A is $\frac{1}{4}$, B is $\frac{1}{2}$, B wins. Two different outcomes — the answer is (D), and you can stop.`,
          board: [
            { type: 'write', text: r`$x > 0$: A: $x^2$, B: $x$`, color: BLUE },
            { type: 'write', text: r`$x = 2$: $4 > 2$ (A)` },
            {
              type: 'write',
              text: r`$x = \frac{1}{2}$: $\frac{1}{4} < \frac{1}{2}$ (B) $\Rightarrow$ (D)`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Now a condition that fixes the answer. Here $x$ is between $-1$ and $0$. Think about the signs of $x^2$ and $x^3$ before plugging in $-\frac{1}{2}$.`,
          board: [{ type: 'write', text: r`$-1 < x < 0$; A: $x^2$, B: $x^3$`, color: BLUE }],
          check: {
            question: r`$-1 < x < 0$. Quantity A: $x^2$. Quantity B: $x^3$.`,
            choices: QC,
            answerIndex: 0,
            explanation: r`For negative $x$, $x^2 > 0$ and $x^3 < 0$, so A is always greater. Check: $x = -\frac{1}{2}$ gives $\frac{1}{4}$ and $-\frac{1}{8}$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
A: $30\%$ of $80$. B: $80\%$ of $30$.
\end{example}
\begin{solution}
Both equal $\frac{30 \cdot 80}{100} = 24$: equal. ($a\%$ of $b$ always equals $b\%$ of $a$.)
\end{solution}
\begin{example}
$x + y = 10$ and $x > y$. A: $x$. B: $5$.
\end{example}
\begin{solution}
$5$ is the average of $x$ and $y$; the larger of two numbers is above their average. A is greater.
\end{solution}
\begin{example}
$xy > 0$. A: $(x + y)^2$. B: $x^2 + y^2$.
\end{example}
\begin{solution}
Expand A: $x^2 + 2xy + y^2$. Subtract $x^2 + y^2$: A becomes $2xy > 0$, B becomes $0$. A is greater.
\end{solution}
\begin{example}[hard]
$x^2 = 9$. A: $x$. B: $3$.
\end{example}
\begin{solution}
$x = 3$ or $x = -3$. At $x = 3$ the quantities are equal, at $x = -3$ B is greater: cannot be determined.
\end{solution}`,
      steps: [
        {
          say: r`Example ladder. One: A is 30 percent of 80, B is 80 percent of 30. Both are $\frac{30 \cdot 80}{100}$, so they are equal. Remember the pattern: $a\%$ of $b$ always equals $b\%$ of $a$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) A: $30\%$ of $80$, B: $80\%$ of $30$`, color: BLUE },
            { type: 'write', text: r`both $= \frac{30 \cdot 80}{100} = 24$: (C)`, color: GREEN },
          ],
        },
        {
          say: r`Two: $x + y = 10$ and $x > y$. Compare $x$ with 5. You could plug in $x = 6$, $y = 4$ — but reason instead: 5 is the average of $x$ and $y$, and the larger number is always above the average.`,
          board: [
            { type: 'write', text: r`2) $x + y = 10$, $x > y$; A: $x$, B: $5$`, color: BLUE },
          ],
          check: {
            question: r`$x + y = 10$ and $x > y$. Quantity A: $x$. Quantity B: $5$.`,
            choices: QC,
            answerIndex: 0,
            explanation: r`If $x \le 5$, then $y = 10 - x \ge 5 \ge x$, contradicting $x > y$. So $x > 5$: A is greater. Negatives do not help: $x = 12$, $y = -2$ still gives A.`,
          },
        },
        {
          say: r`Three: $xy > 0$, A: $(x + y)^2$, B: $x^2 + y^2$. Simplify both sides: expand A and subtract $x^2 + y^2$ from both. A becomes $2xy$, B becomes 0. The condition says $xy$ is positive.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $xy > 0$; A: $(x + y)^2$, B: $x^2 + y^2$`, color: BLUE },
            { type: 'write', text: r`A: $x^2 + 2xy + y^2$, B: $x^2 + y^2$` },
            { type: 'write', text: r`A: $2xy$, B: $0$; $2xy > 0$: (A)`, color: GREEN },
          ],
        },
        {
          say: r`Without the condition $xy > 0$, the answer would be (D): $x = 1$, $y = -1$ makes $2xy$ negative. That is why you must read the centred information carefully — it often decides the question.`,
          board: [
            {
              type: 'write',
              text: r`no condition: $x = 1, y = -1 \Rightarrow 2xy < 0$`,
              color: RED,
            },
          ],
        },
        {
          say: r`Four, the hardest trap: $x^2 = 9$. Compare $x$ with 3. Many students take the square root and say "equal". But what other number squares to 9?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $x^2 = 9$; A: $x$, B: $3$`, color: BLUE },
          ],
          check: {
            question: r`$x^2 = 9$. Quantity A: $x$. Quantity B: $3$.`,
            choices: QC,
            answerIndex: 3,
            explanation: r`$x = 3$ gives equal quantities, $x = -3$ makes B greater. Two outcomes: cannot be determined.`,
          },
        },
        {
          say: r`Look at the strategies we used: a pattern for percents, an average argument, simplifying with a sign condition, and testing a negative value. On test day, spend a few seconds choosing the strategy — it saves minutes of computing.`,
          board: [
            { type: 'write', text: r`$x = 3$: (C); $x = -3$: (B) $\Rightarrow$ (D)`, color: GREEN },
            { type: 'write', text: 'pattern, reasoning, simplify, test negatives', color: RED },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[trap 1: only positive integers]
Testing $x = 2$ and $x = 3$ and concluding is the classic error. Always include $0$, $1$, a fraction and a negative number when the conditions allow them.
\end{remark}
\begin{remark}[trap 2: cancelling a variable]
From A: $x^2$, B: $5x$ it is wrong to divide by $x$ and compare $x$ with $5$ unless $x > 0$ is given.
\end{remark}
\begin{remark}[trap 3: the figure]
Figures are not necessarily drawn to scale. A segment that looks longer in the picture proves nothing.
\end{remark}
\begin{remark}[trap 4: (D) with only numbers]
If no variable or unknown is involved, (D) is never correct.
\end{remark}`,
      steps: [
        {
          say: r`The traps. One: testing only positive integers like 2 and 3 — they all behave the same way. The tricky cases are 0, 1, fractions and negatives. Two: cancelling a variable of unknown sign.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`tested $x = 2, 3$ only ✗`, color: RED },
            { type: 'write', text: r`also $0$, $1$, $\frac{1}{2}$, $-1$ ✓`, color: GREEN },
            { type: 'write', text: r`A: $x^2$, B: $5x$; $\div x$ ✗ unless $x > 0$`, color: RED },
          ],
        },
        {
          say: r`Three: trusting a figure that is not drawn to scale. Four: choosing (D) when only numbers are involved. Write the four choices as A, B, C, D on your scratch paper and cross out each one a test rules out.`,
          board: [
            { type: 'write', text: 'figure not to scale: compute, do not look', color: RED },
            { type: 'write', text: 'cross out A, B, C, D as tests rule them out', color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`A comparison on trap one. $x$ is a nonzero number, nothing else. A student tries $x = 2$ and $x = 3$, gets B both times and stops. Try more numbers before you choose.`,
          board: [{ type: 'write', text: r`$x \ne 0$; A: $\frac{1}{x}$, B: $x$`, color: BLUE }],
          check: {
            question: r`$x \ne 0$. Quantity A: $\frac{1}{x}$. Quantity B: $x$.`,
            choices: QC,
            answerIndex: 3,
            explanation: r`$x = 2$: $\frac{1}{2} < 2$ (B); $x = \frac{1}{2}$: $2 > \frac{1}{2}$ (A); $x = 1$: equal. Cannot be determined.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Four fixed choices; "greater" or "equal" only if true in every allowed case; never (D) with only numbers.
\item Legal: add or subtract the same, multiply or divide by the same positive, square two positives. Illegal: multiply or divide by a negative or a variable of unknown sign.
\item Compare, do not compute: benchmarks, identities, the sign of $A - B$.
\item Simplify both sides: expand, factor, same base, cancel common parts.
\item Plug in $0$, $1$, $-1$, $\frac{1}{2}$, $-\frac{1}{2}$, large numbers; two outcomes mean (D).
\end{itemize}
\textbf{Drill next:} timed sets of $10$ Quantitative Comparisons (about $1.5$ minutes each), noting which strategy solved each one, then mixed GRE Quant sections.`,
      steps: [
        {
          say: r`Let us sum up. Quantitative Comparison has four fixed choices, and (D) is impossible with only numbers. Compare instead of computing, and simplify both sides with legal moves only.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'only numbers: never (D)' },
            { type: 'write', text: 'compare, do not compute; simplify both sides' },
          ],
        },
        {
          say: r`With variables, plug in special numbers from every allowed region: 0, 1, $-1$, fractions, negatives and large numbers. Two different outcomes mean (D). Next, drill timed sets of comparisons. Great job!`,
          board: [
            { type: 'write', text: r`test $0$, $1$, $-1$, $\frac{1}{2}$, large`, color: RED },
            { type: 'write', text: r`two outcomes $\Rightarrow$ (D)`, color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
