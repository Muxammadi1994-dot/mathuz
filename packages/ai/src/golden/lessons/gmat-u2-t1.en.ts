import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];

/** A decision-tree edge: a line from a parent node to a child node, with the child's label. */
const edge = (from: P, to: P, label: string, color?: string) => [
  { type: 'line' as const, from, to, ...(color ? { color } : {}) },
  { type: 'point' as const, at: to, label },
];

/** The five fixed Data Sufficiency answer choices. */
const CHOICES = {
  A: 'A: (1) alone sufficient, (2) alone not',
  B: 'B: (2) alone sufficient, (1) alone not',
  C: 'C: both together, but neither alone',
  D: 'D: each statement alone sufficient',
  E: 'E: not sufficient even together',
};

/** GMAT Focus Data Insights. Data Sufficiency: the five answer choices, AD/BCE, value and yes/no questions — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'gmat-u2-t1',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Data Sufficiency (GMAT Focus Data Insights)',
    objectives: [
      'Know the five fixed Data Sufficiency answer choices by heart',
      'Run the AD/BCE method: test statement (1) alone, then (2) alone, then together',
      'Distinguish value questions from yes/no questions, and see that a definite "no" is sufficient',
      'Decide sufficiency without solving: count independent equations, test numbers to prove insufficiency',
      'Avoid DS traps: carrying (1) into (2), forgetting negative or non-integer values, dependent equations',
    ],
    prerequisites: [
      'Linear equations and systems',
      'Quadratic equations and square roots',
      'Odd/even numbers and remainders',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Data Sufficiency in the Data Insights section',
        goal: 'Know where DS sits in GMAT Focus and its fixed answer choices',
        keyPoints: [
          'Data Insights: 20 questions in 45 minutes',
          'A DS question: a question stem plus statements (1) and (2)',
          'The five answer choices A–E never change',
        ],
        exampleIdeas: ['D = each statement alone is sufficient'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Sufficient is not the same as solved',
        goal: 'See that a statement can be sufficient even when the variables stay unknown',
        keyPoints: ['Only the asked quantity must be determined'],
        exampleIdeas: [r`$x + y = ?$ (1) $2x + 2y = 10$ (2) $x - y = 1$: answer A`],
      },
      {
        id: 'question-types',
        kind: 'define',
        title: 'Value questions and yes/no questions',
        goal: 'Define sufficiency for both question types',
        keyPoints: [
          'Value question: sufficient when exactly one value is possible',
          'Yes/no question: sufficient when the answer is always yes or always no',
          'A definite "no" is sufficient',
        ],
        exampleIdeas: [r`Is $x > 5$? (1) $x < 3$: always no, sufficient`],
      },
      {
        id: 'ad-bce',
        kind: 'method',
        title: 'The AD/BCE method',
        goal: 'Eliminate answer choices statement by statement',
        keyPoints: [
          '(1) sufficient → A or D; (1) not sufficient → B, C or E',
          'Then test (2) alone, forgetting (1)',
          'Combine only if neither works alone',
        ],
        exampleIdeas: [r`$x = ?$ (1) $x^2 = 9$ (2) $x > 0$: answer C`],
      },
      {
        id: 'tools',
        kind: 'method',
        title: 'Deciding without solving',
        goal: 'Use equation counting and number testing to decide quickly',
        keyPoints: [
          'Two independent linear equations in two unknowns: unique solution',
          'Equivalent or proportional equations add nothing',
          'To prove insufficiency, find two allowed cases with different answers',
        ],
        exampleIdeas: [
          r`Is integer $n$ even? (1) $3n$ even (2) $n + 2$ odd: answer D`,
          r`$x = ?$ (1) $3x + 6y = 12$ (2) $x + 2y = 4$: answer E`,
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked DS problems: basic to hardest',
        goal: 'A ladder: two-equation word problem → absolute value → word problem with D → remainders with C',
        keyPoints: [
          'Pen and pencil prices',
          'Is |x| > 3?',
          'Shirt sales',
          'Remainder on division by 6',
        ],
        exampleIdeas: [
          r`$3p + 2q = 13$ and $q = 2$: C`,
          r`Is $|x| > 3$? (1) $x^2 > 16$ (2) $x > -4$: A`,
          'Shirts at 20 and 30 dollars: D',
          r`$n \bmod 6$? (1) $n \bmod 3 = 2$ (2) $n$ odd: C`,
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Data Sufficiency traps',
        goal: 'Recognise the errors that DS questions are built to catch',
        keyPoints: [
          'Solving to the end and losing time',
          'Using (1) while testing (2) alone',
          'Treating a definite "no" as insufficient',
          'Forgetting negative and non-integer values',
          'Assuming two equations always suffice',
        ],
        exampleIdeas: [r`Is $p > 0$? (1) $p^3 > 0$ (2) $p^2 > 0$: A`],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary and what to drill next',
        goal: 'Collect the DS method and plan practice',
        keyPoints: [
          'A Data Sufficiency question asks only whether the data determine the answer, so a statement is sufficient when it allows exactly one value or a definite yes or a definite no.',
          'The AD/BCE method tests statement (1) alone, then statement (2) alone with (1) forgotten, and combines them only when neither suffices alone.',
          'Decide without solving: count independent equations, and prove insufficiency by finding two allowed cases that give different answers.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The \textbf{Data Insights} section of the GMAT Focus Edition has $20$ questions in $45$ minutes, and an on-screen calculator is available. Its question types are Data Sufficiency, Table Analysis, Graphics Interpretation, Multi-Source Reasoning and Two-Part Analysis.
\begin{definition}
A \textbf{Data Sufficiency} (DS) question gives a question and two statements, (1) and (2). You decide whether the statements give \emph{enough information} to answer the question --- you do not need to find the answer.
\end{definition}
The five answer choices are always the same:
\begin{itemize}
\item \textbf{A}: Statement (1) ALONE is sufficient, but statement (2) alone is not.
\item \textbf{B}: Statement (2) ALONE is sufficient, but statement (1) alone is not.
\item \textbf{C}: BOTH statements TOGETHER are sufficient, but NEITHER alone is.
\item \textbf{D}: EACH statement ALONE is sufficient.
\item \textbf{E}: Statements (1) and (2) TOGETHER are NOT sufficient.
\end{itemize}
\begin{remark}
The statements are always true facts, and they never contradict each other.
\end{remark}`,
      steps: [
        {
          say: r`Welcome to Data Sufficiency — the most GMAT-specific question type there is. It lives in the Data Insights section: 20 questions in 45 minutes, with an on-screen calculator. Each DS question gives you a question and two statements, and you decide whether the statements give ENOUGH information. You do not need the answer itself.`,
          board: [
            { type: 'write', text: 'Data Insights: 20 questions, 45 minutes', color: BLUE },
            { type: 'write', text: 'DS = question + statements (1) and (2)' },
            { type: 'write', text: 'Task: enough information? Not: the answer', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The five answer choices never change, so learn them once and never read them again on test day. A: only (1) works. B: only (2) works. C: you need both together. D: each one works alone. E: even together they are not enough.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: CHOICES.A },
            { type: 'write', text: CHOICES.B },
            { type: 'write', text: CHOICES.C },
            { type: 'write', text: CHOICES.D },
            { type: 'write', text: CHOICES.E },
          ],
        },
        {
          say: r`Quick memory test — this saves real seconds on every DS question. Which letter means that each statement on its own is enough?`,
          board: [{ type: 'write', text: 'Each statement alone is sufficient → ?', color: BLUE }],
          check: {
            question: r`In Data Sufficiency, which answer choice means "EACH statement ALONE is sufficient"?`,
            choices: [r`D`, r`C`, r`A`, r`E`],
            answerIndex: 0,
            explanation: r`D is "each alone". C is "both together, but neither alone", and E is "not sufficient even together".`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
What is the value of $x + y$?
(1) $2x + 2y = 10$; \quad (2) $x - y = 1$.
\end{example}
\begin{solution}
(1): dividing by $2$ gives $x + y = 5$. The values of $x$ and $y$ are unknown, but the asked quantity is fixed: sufficient.
(2): $x = 2$, $y = 1$ gives $x + y = 3$, while $x = 3$, $y = 2$ gives $5$: not sufficient. Answer: \textbf{A}.
\end{solution}`,
      steps: [
        {
          say: r`Here is the key idea. What is $x + y$? Statement (1): $2x + 2y = 10$. Statement (2): $x - y = 1$. Many people think: one equation, two unknowns, so (1) is not enough. Look again at what is ASKED.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x + y = \ ?$`, color: BLUE },
            { type: 'write', text: r`(1) $2x + 2y = 10$` },
            { type: 'write', text: r`(2) $x - y = 1$` },
          ],
        },
        {
          say: r`Divide (1) by 2: $x + y = 5$. We don't know $x$ or $y$, but we know exactly what was asked — sufficient! Statement (2) only fixes the difference: $(2, 1)$ gives a sum of 3, $(3, 2)$ gives 5 — not sufficient. Answer A. Sufficient does not mean solved.`,
          board: [
            { type: 'write', text: r`(1): $x + y = 5$ → sufficient ✓`, color: GREEN },
            {
              type: 'write',
              text: r`(2): $(2, 1) \to 3$, $(3, 2) \to 5$ → not sufficient ✗`,
              color: RED,
            },
            { type: 'write', text: 'Answer: A', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. question-types */
    {
      materialLatex: r`\begin{definition}
In a \textbf{value question} ("What is $x$?") the data are sufficient when they allow \emph{exactly one} value of the asked quantity.
\end{definition}
\begin{definition}
In a \textbf{yes/no question} ("Is $x > 5$?") the data are sufficient when the answer is \emph{always yes} or \emph{always no}. They are not sufficient when the answer can be yes in one case and no in another.
\end{definition}
\begin{example}
Is $x > 5$? Statement: $x < 3$. Every allowed $x$ gives the answer "no", so the statement is sufficient.
\end{example}`,
      steps: [
        {
          say: r`DS has two question types. A value question — "What is $x$?" — is answered when exactly one value is possible. Two possible values, like 3 and $-3$, means not sufficient.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Value question: exactly ONE value', color: BLUE },
            { type: 'write', text: r`$x^{2} = 9$: $x = 3$ or $-3$ → not sufficient` },
          ],
        },
        {
          say: r`A yes/no question — "Is $x > 5$?" — is answered when the answer is ALWAYS yes or ALWAYS no. A definite "no" is just as good as a definite "yes". Only "sometimes yes, sometimes no" is not sufficient.`,
          board: [
            { type: 'write', text: 'Yes/no question: always yes OR always no', color: BLUE },
            { type: 'write', text: 'definite "no" = sufficient!', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: '"sometimes yes, sometimes no" = not sufficient' },
          ],
        },
        {
          say: r`Test yourself on the most famous DS trap. Every number less than 3 — is it greater than 5?`,
          board: [{ type: 'write', text: r`Is $x > 5$? (1) $x < 3$`, color: BLUE }],
          check: {
            question: r`Question: Is $x > 5$? Statement (1): $x < 3$. Is statement (1) sufficient?`,
            choices: [
              r`Yes: it gives a definite answer, "no"`,
              r`No: the answer is "no", so it is not sufficient`,
              r`No: $x$ is not determined`,
              r`Only together with another statement`,
            ],
            answerIndex: 0,
            explanation: r`Every $x < 3$ gives the same answer: no, $x$ is not greater than $5$. A definite "no" answers the question, so the statement is sufficient. We do not need the value of $x$.`,
          },
        },
      ],
    },
    /* 4. ad-bce */
    {
      materialLatex: r`\begin{rule}[AD/BCE]
\begin{enumerate}
\item Test statement (1) alone. If sufficient, the answer is \textbf{A or D}; if not, it is \textbf{B, C or E}.
\item Test statement (2) alone, \emph{forgetting} (1).
\begin{itemize}
\item From AD: (2) sufficient $\Rightarrow$ D, otherwise A.
\item From BCE: (2) sufficient $\Rightarrow$ B, otherwise go to step 3.
\end{itemize}
\item Combine both: sufficient $\Rightarrow$ C, otherwise E.
\end{enumerate}
\end{rule}
\begin{example}
What is $x$? (1) $x^{2} = 9$; (2) $x > 0$.
\end{example}
\begin{solution}
(1): $x = \pm 3$, not sufficient — BCE. (2): $x$ is any positive number, not sufficient — CE. Together: $x = 3$, sufficient. Answer: \textbf{C}.
\end{solution}`,
      steps: [
        {
          say: r`The method that top scorers use is called AD/BCE. Test statement (1) alone. If it is sufficient, only A or D remain. If it is not, only B, C or E remain. Then test (2) alone, and combine only if both fail alone. Look at the tree.`,
          board: [
            { type: 'newPage' },
            { type: 'point', at: [0, 4], label: '(1) alone?' },
            ...edge([0, 4], [-4, 1.5], 'A or D', GREEN),
            ...edge([0, 4], [4, 1.5], 'B, C or E', RED),
            ...edge([-4, 1.5], [-6, -1], 'D', GREEN),
            ...edge([-4, 1.5], [-2, -1], 'A', RED),
            ...edge([4, 1.5], [2, -1], 'B', GREEN),
            ...edge([4, 1.5], [6, -1], 'together?', RED),
            ...edge([6, -1], [4.5, -3.5], 'C', GREEN),
            ...edge([6, -1], [7.5, -3.5], 'E', RED),
          ],
        },
        {
          say: r`Read the tree: green branches mean "sufficient", red ones "not sufficient". After (1), the second level asks about (2) alone; only the last branch combines them. The order matters: you combine statements ONLY when neither works alone.`,
          board: [
            { type: 'write', text: '(1) yes → A/D; (2) yes → D, no → A', color: GREEN },
            { type: 'write', text: '(1) no → B/C/E; (2) yes → B', color: RED },
            { type: 'write', text: 'both no → together? C : E' },
          ],
        },
        {
          say: r`Let us run it. What is $x$? (1) $x^2 = 9$ gives 3 or $-3$ — not sufficient, so BCE. (2) $x > 0$ alone allows any positive number — not sufficient, so CE. Together: $x$ is 3 and positive, so $x = 3$ — sufficient. Answer C.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x = ?$ (1) $x^{2} = 9$ (2) $x > 0$`, color: BLUE },
            { type: 'write', text: r`(1): $x = \pm 3$ ✗ → BCE` },
            { type: 'write', text: r`(2): any $x > 0$ ✗ → CE` },
            { type: 'write', text: r`together: $x = 3$ ✓ → C`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 5. tools */
    {
      materialLatex: r`\begin{rule}[counting equations]
Two \emph{independent} linear equations in two unknowns determine both unknowns. But equations that are multiples of each other count as one, and nonlinear equations (such as $x^{2} = 9$) may allow several solutions.
\end{rule}
\begin{rule}[testing numbers]
To prove that a statement is \emph{not} sufficient, find two values allowed by the statement that give different answers. To believe it is sufficient, test the extreme cases: negatives, $0$, fractions.
\end{rule}
\begin{example}
Is the integer $n$ even? (1) $3n$ is even; (2) $n + 2$ is odd.
\end{example}
\begin{solution}
(1): $3$ is odd, so $3n$ is even only when $n$ is even — always "yes", sufficient. (2): $n + 2$ odd means $n$ odd — always "no", sufficient. Answer: \textbf{D}.
\end{solution}`,
      steps: [
        {
          say: r`Two tools let you decide without solving. Tool one: count independent equations. Two different linear equations in two unknowns — enough. But if one equation is a multiple of the other, it is really ONE equation. Tool two: to prove "not sufficient", find two allowed cases with different answers.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '2 independent linear equations, 2 unknowns ✓', color: GREEN },
            { type: 'write', text: 'multiples of each other = 1 equation ✗', color: RED },
            { type: 'write', text: 'not sufficient: two cases, two answers', color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`A yes/no example. Is the integer $n$ even? (1) $3n$ is even. Since 3 is odd, $3n$ is even only if $n$ is even: always yes, sufficient. (2) $n + 2$ is odd, so $n$ is odd: always NO — and that is sufficient too. Answer D.`,
          board: [
            { type: 'write', text: r`Is integer $n$ even? (1) $3n$ even (2) $n + 2$ odd` },
            { type: 'write', text: '(1): n must be even → always yes ✓', color: GREEN },
            { type: 'write', text: '(2): n must be odd → always no ✓', color: GREEN },
            { type: 'write', text: 'Answer: D', color: GREEN },
          ],
        },
        {
          say: r`Your turn. Look carefully at the two equations before you count them as two.`,
          board: [
            { type: 'write', text: r`$x = ?$ (1) $3x + 6y = 12$ (2) $x + 2y = 4$`, color: BLUE },
          ],
          check: {
            question: r`What is the value of $x$? (1) $3x + 6y = 12$; (2) $x + 2y = 4$.`,
            choices: [r`E`, r`C`, r`D`, r`A`],
            answerIndex: 0,
            explanation: r`Statement (1) divided by $3$ is exactly statement (2): it is one equation, $x + 2y = 4$, with infinitely many solutions ($x = 4, y = 0$ or $x = 0, y = 2$). Even together they are not sufficient: E.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}[basic]
What is the price of one pen? (1) $3$ pens and $2$ pencils cost $13$ dollars; (2) one pencil costs $2$ dollars.
\end{example}
\begin{solution}
(1): one equation $3p + 2q = 13$, two unknowns — not sufficient. (2): says nothing about pens. Together: $3p + 4 = 13$, $p = 3$. Answer: \textbf{C}.
\end{solution}
\begin{example}[typical]
Is $|x| > 3$? (1) $x^{2} > 16$; (2) $x > -4$.
\end{example}
\begin{solution}
(1): $|x| > 4 > 3$, always yes — sufficient. (2): $x = 5$ gives yes, $x = 0$ gives no — not sufficient. Answer: \textbf{A}.
\end{solution}
\begin{example}[typical]
A store sold $120$ shirts, some at $20$ dollars and the rest at $30$ dollars. How many were sold at $20$ dollars? (1) The revenue was $3000$ dollars; (2) equally many shirts were sold at each price.
\end{example}
\begin{solution}
(1): $20a + 30(120 - a) = 3000 \Rightarrow 3600 - 10a = 3000 \Rightarrow a = 60$, sufficient. (2): $a = 120 - a$, $a = 60$, sufficient. Answer: \textbf{D}.
\end{solution}
\begin{example}[hardest]
What is the remainder when the positive integer $n$ is divided by $6$? (1) $n$ leaves remainder $2$ when divided by $3$; (2) $n$ is odd.
\end{example}
\begin{solution}
(1): $n = 2$ gives remainder $2$, $n = 5$ gives $5$ — not sufficient. (2): $n = 1, 3, 5$ give different remainders — not sufficient. Together: $n = 5, 11, 17, \dots$, always remainder $5$. Answer: \textbf{C}.
\end{solution}`,
      steps: [
        {
          say: r`The ladder. Basic: what is the price of one pen? (1) 3 pens and 2 pencils cost 13 dollars — one equation, two unknowns, not sufficient. (2) a pencil costs 2 dollars — nothing about pens. Together: $3p + 4 = 13$, so $p = 3$. Answer C — and notice we could stop at "solvable" without computing 3.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) price of a pen?', color: BLUE },
            { type: 'write', text: r`(1) $3p + 2q = 13$ ✗ (2) $q = 2$ ✗` },
            { type: 'write', text: r`together: $3p + 4 = 13$, one value ✓ → C`, color: GREEN },
          ],
        },
        {
          say: r`Typical: Is $|x| > 3$? (1) $x^2 > 16$ means $|x| > 4$, which is certainly more than 3 — always yes, sufficient. (2) $x > -4$: test numbers. $x = 5$ says yes, $x = 0$ says no — not sufficient. Answer A.`,
          board: [
            { type: 'write', text: r`2) Is $|x| > 3$? (1) $x^{2} > 16$ (2) $x > -4$`, color: BLUE },
            { type: 'write', text: r`(1): $|x| > 4$ → always yes ✓` },
            { type: 'write', text: r`(2): $x = 5$ yes, $x = 0$ no ✗` },
            { type: 'write', text: 'Answer: A', color: GREEN },
          ],
        },
        {
          say: r`Now a word problem in DS form. 120 shirts, some at 20 dollars, the rest at 30. How many at 20 dollars? Remember: you only need to know that each statement gives ONE value — set up the equation, check it is linear in one unknown, and stop.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) 120 shirts at 20 or 30 dollars; # at 20?', color: BLUE },
            { type: 'write', text: '(1) revenue was 3000 dollars' },
            { type: 'write', text: '(2) equally many sold at each price' },
          ],
          check: {
            question: r`A store sold $120$ shirts, some at $20$ dollars each and the rest at $30$ dollars each. How many shirts were sold at $20$ dollars? (1) The total revenue was $3000$ dollars. (2) Equally many shirts were sold at each price.`,
            choices: [CHOICES.D, CHOICES.A, CHOICES.C, CHOICES.B],
            answerIndex: 0,
            explanation: r`(1): $20a + 30(120 - a) = 3000$ is one linear equation in $a$, so one value ($a = 60$). (2): $a = 120 - a$, again one value. Each alone is sufficient: D.`,
          },
        },
        {
          say: r`Hardest rung, a classic C. Remainder of $n$ divided by 6? (1) $n$ leaves remainder 2 when divided by 3: $n = 2$ gives remainder 2, $n = 5$ gives 5 — not sufficient. (2) $n$ is odd: 1, 3, 5 all differ — not sufficient. Together: $n = 5, 11, 17$, always remainder 5. Answer C.`,
          board: [
            {
              type: 'write',
              text: r`4) $n \div 6$: remainder? (1) $n \div 3$ rem. $2$ (2) $n$ odd`,
              color: BLUE,
            },
            { type: 'write', text: r`(1): $n = 2 \to 2$, $n = 5 \to 5$ ✗` },
            { type: 'write', text: r`(2): $n = 1, 3, 5 \to 1, 3, 5$ ✗` },
            { type: 'write', text: r`together: $n = 5, 11, 17, \dots \to 5$ ✓ → C`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`One more for you. Test each statement on several integers: positive, negative, even, odd. Does the answer ever change?`,
          board: [
            {
              type: 'write',
              text: r`Is integer $k$ odd? (1) $k^{2} + k$ even (2) $k^{2}$ odd`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Is the integer $k$ odd? (1) $k^{2} + k$ is even. (2) $k^{2}$ is odd.`,
            choices: [CHOICES.B, CHOICES.A, CHOICES.D, CHOICES.E],
            answerIndex: 0,
            explanation: r`(1): $k^{2} + k = k(k + 1)$ is a product of consecutive integers, always even: $k = 2$ (no) and $k = 3$ (yes) both satisfy it — not sufficient. (2): a square is odd only when $k$ is odd — always yes, sufficient. Answer: B.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[trap 1: solving to the end]
Stop as soon as you know that exactly one value (or a definite yes/no) is possible. Finishing the computation wastes time.
\end{remark}
\begin{remark}[trap 2: carrying (1) into (2)]
When you test statement (2) alone, forget statement (1) completely.
\end{remark}
\begin{remark}[trap 3: a definite no]
"Always no" is sufficient. Only an answer that can be yes \emph{and} no is insufficient.
\end{remark}
\begin{remark}[trap 4: hidden values]
Unless the question says "integer" or "positive", variables may be negative, zero or fractions: $x^{2} = 9$ allows $-3$, and $p^{2} > 0$ allows negative $p$.
\end{remark}
\begin{remark}[trap 5: two equations]
Two equations that are multiples of each other, or nonlinear equations, may not give a unique solution.
\end{remark}`,
      steps: [
        {
          say: r`The traps. One: solving to the end — once you know a single value is possible, stop. Two: carrying statement (1) into statement (2). When you test (2) alone, (1) does not exist. Three: thinking that a definite "no" is insufficient — it is sufficient.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) stop when ONE value is guaranteed', color: RED },
            { type: 'write', text: '2) testing (2): forget (1) completely', color: RED },
            { type: 'write', text: '3) always "no" = sufficient', color: RED },
          ],
        },
        {
          say: r`Four: hidden values. Unless the question says integer or positive, test negatives, zero and fractions. $x^2 = 9$ hides $-3$; $p^2 > 0$ says only that $p$ is not zero. Five: two equations are not always two pieces of information — check that they are independent and linear.`,
          board: [
            { type: 'write', text: '4) test negatives, 0, fractions', color: RED },
            { type: 'write', text: r`$p^{2} > 0$: $p = 2$ or $p = -2$` },
            { type: 'write', text: '5) two equations ≠ always sufficient', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Check yourself on trap four. Which power keeps the sign of $p$, and which one destroys it?`,
          board: [
            { type: 'write', text: r`Is $p > 0$? (1) $p^{3} > 0$ (2) $p^{2} > 0$`, color: BLUE },
          ],
          check: {
            question: r`Is $p > 0$? (1) $p^{3} > 0$. (2) $p^{2} > 0$.`,
            choices: [CHOICES.A, CHOICES.D, CHOICES.C, CHOICES.E],
            answerIndex: 0,
            explanation: r`(1): a cube has the same sign as $p$, so $p > 0$ — always yes, sufficient. (2): $p = 2$ and $p = -2$ both satisfy it — not sufficient. Answer: A.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item DS asks whether the data are \emph{sufficient}, not for the answer.
\item Value question: exactly one value. Yes/no question: always yes or always no.
\item AD/BCE: (1) alone $\to$ A/D or B/C/E; (2) alone with (1) forgotten; combine only if both fail.
\item Count independent equations; prove insufficiency with two cases that give different answers.
\item Test negatives, zero and fractions unless the question restricts the variables.
\end{itemize}
\textbf{What to drill next:} $20$ DS questions with a $2$-minute limit each, writing "AD" or "BCE" after statement (1) every time; then mixed sets of yes/no number-property DS questions. Next topic: tables and graphs.`,
      steps: [
        {
          say: r`Let us sum up. Data Sufficiency asks whether you COULD answer, not for the answer. A value question needs exactly one value; a yes/no question needs always yes or always no. Run AD/BCE: (1) alone, then (2) alone with (1) forgotten, then together.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'sufficient ≠ solved' },
            { type: 'write', text: 'value: one value · yes/no: always yes/no' },
            { type: 'write', text: 'AD/BCE: (1), then (2), then together' },
          ],
        },
        {
          say: r`Decide without solving: count independent equations, and prove insufficiency with two cases. And always test negatives, zero and fractions. What to drill next: twenty timed DS questions, writing AD or BCE after statement (1) every time. Next lesson: tables and graphs. Well done!`,
          board: [
            { type: 'write', text: 'insufficient: two cases, two answers' },
            { type: 'write', text: 'test negatives, 0, fractions', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: 'Drill: 20 timed DS, write AD or BCE', color: GREEN },
          ],
        },
      ],
    },
  ],
};
