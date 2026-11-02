import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

const QC = [
  'Quantity A is greater',
  'Quantity B is greater',
  'The two quantities are equal',
  'The relationship cannot be determined',
];

/** GRE Quantitative. Equations: linear equations, systems, quadratics, absolute value and radical equations — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'gre-u2-t1',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Equations (GRE Quantitative)',
    objectives: [
      'Solve linear equations quickly, including equations with fractions, and check by substitution',
      'Solve systems of two linear equations and find a requested expression without finding each variable',
      'Solve quadratic equations by factoring and use special products',
      'Solve absolute value and radical equations and reject extraneous roots',
      'Avoid GRE traps: losing a root by dividing by $x$, forgetting the negative root, sign errors',
    ],
    prerequisites: [
      'Operations with integers and fractions',
      'Exponents and roots',
      'Distributive property',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Equations on the GRE',
        goal: 'Place equation questions in the GRE format and recall the balance principle',
        keyPoints: [
          'Do the same operation to both sides',
          'Equations appear in all four question types; numeric entry needs an exact answer',
        ],
        exampleIdeas: ['$3x - 7 = 2x + 5 \\Rightarrow x = 12$'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'One equation, two answers',
        goal: 'Show that a quadratic can have two roots and that this decides a Quantitative Comparison',
        keyPoints: ['$x^2 = 16 \\Rightarrow x = 4$ or $x = -4$'],
        exampleIdeas: ['$x^2 = 16$; A: $x$, B: $4$'],
      },
      {
        id: 'linear',
        kind: 'method',
        title: 'Linear equations and fractions',
        goal: 'Clear fractions with the LCD, isolate the variable and check; backsolve from the answer choices when it is faster',
        keyPoints: [
          'Multiply both sides by the LCD',
          'Collect variable terms on one side',
          'Backsolving: plug the answer choices in',
        ],
        exampleIdeas: [
          '$\\frac{x}{3} + \\frac{x}{4} = 14 \\Rightarrow x = 24$',
          '$\\frac{2x - 1}{5} = \\frac{x + 4}{3} \\Rightarrow x = 23$',
        ],
      },
      {
        id: 'systems',
        kind: 'method',
        title: 'Systems of two equations',
        goal: 'Solve by elimination or substitution and look for the requested combination directly',
        keyPoints: [
          'Elimination: add or subtract the equations',
          'Substitution: express one variable through the other',
          'If the question asks for $2x + 3y$, try adding the equations first',
        ],
        exampleIdeas: [
          '$3x + 2y = 17$, $x + 4y = 19 \\Rightarrow 2x + 3y = 18$',
          '$x + y = 10$, $x - y = 4$',
        ],
      },
      {
        id: 'quadratics',
        kind: 'theorem',
        title: 'Quadratic equations by factoring',
        goal: 'Use the zero-product property and the special products',
        keyPoints: [
          'If $AB = 0$, then $A = 0$ or $B = 0$',
          '$a^2 - b^2 = (a - b)(a + b)$, $(a + b)^2 = a^2 + 2ab + b^2$',
          'Never divide both sides by $x$',
        ],
        exampleIdeas: [
          '$x^2 - 5x + 6 = 0 \\Rightarrow x = 2, 3$',
          '$x^2 = 5x \\Rightarrow x = 0, 5$',
        ],
      },
      {
        id: 'special',
        kind: 'method',
        title: 'Absolute value and radical equations',
        goal: 'Split absolute value equations into two cases and check radical equations for extraneous roots',
        keyPoints: [
          '$|A| = c$ with $c > 0$ means $A = c$ or $A = -c$',
          'Squaring both sides can create extraneous roots: always check',
        ],
        exampleIdeas: [
          '$|2x - 3| = 7 \\Rightarrow x = 5, -2$',
          '$\\sqrt{x + 6} = x \\Rightarrow x = 3$ only',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked GRE problems: from basic to hardest',
        goal: 'A ladder through numeric entry, expressions, systems with no solution, QC with two roots, difference of squares',
        keyPoints: [
          'A linear equation (numeric entry)',
          'An expression from special products',
          'A system with no solution',
          'QC: both roots on one side',
          'Difference of squares',
        ],
        exampleIdeas: [
          '$5(x - 2) = 3x + 4 \\Rightarrow x = 7$',
          '$(a + b)^2 = 49$, $ab = 6 \\Rightarrow a^2 + b^2 = 37$',
          '$kx + 2y = 5$, $3x + y = 1$: no solution for $k = 6$',
          '$x^2 - 7x + 10 = 0$; A: $x$, B: $1$',
          '$a^2 - b^2 = 48$, $a + b = 8$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'GRE traps with equations',
        goal: 'See the classic errors and how to avoid them',
        keyPoints: [
          'Dividing by a variable loses the root $0$',
          'Forgetting the negative root of $x^2 = c$',
          'Distributing a minus sign incorrectly',
          'Keeping extraneous roots',
        ],
        exampleIdeas: ['$x^2 = 3x$: $\\{0, 3\\}$', '$-(x - 3) = -x + 3$'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the equation toolkit and say what to drill next',
        keyPoints: [
          'A linear equation is solved by doing the same operation to both sides, clearing fractions with the LCD, and checking the answer by substitution or backsolving.',
          'For a system, eliminate a variable by adding or subtracting the equations, and when the question asks for a combination such as $2x + 3y$, look for it directly before solving for each variable.',
          'A quadratic is solved by moving everything to one side and factoring, never by dividing by $x$, and every equation with $x^2$, $|x|$ or a root may have two roots or an extraneous one, which decides many Quantitative Comparisons.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{remark}[equations on the GRE]
Equations appear in all four GRE question types. In multiple choice questions you can often \textbf{backsolve}: substitute the answer choices into the equation. In numeric entry questions you must find the exact value yourself.
\end{remark}
\begin{rule}[balance principle]
Adding the same number to both sides of an equation, or multiplying both sides by the same nonzero number, gives an equivalent equation.
\end{rule}
\begin{example}
$3x - 7 = 2x + 5$. Subtract $2x$: $x - 7 = 5$. Add $7$: $x = 12$. Check: $3 \cdot 12 - 7 = 29 = 2 \cdot 12 + 5$.
\end{example}`,
      steps: [
        {
          say: r`Welcome! Equations are the engine of GRE algebra, and they come in all four question types. The one principle behind everything: an equation is a balance, so whatever you do to one side, you do to the other.`,
          board: [
            { type: 'write', text: 'Equation = balance', color: BLUE },
            { type: 'write', text: 'same operation on BOTH sides', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: 'multiple choice: you may backsolve' },
          ],
        },
        {
          say: r`A warm-up. Collect the $x$ terms on one side and the numbers on the other. Then check your answer by substituting it — that takes five seconds and saves points.`,
          board: [{ type: 'write', text: r`$3x - 7 = 2x + 5$`, color: BLUE }],
          check: {
            question: r`If $3x - 7 = 2x + 5$, what is the value of $x$?`,
            choices: [r`$12$`, r`$-2$`, r`$2$`, r`$-12$`],
            answerIndex: 0,
            explanation: r`Subtract $2x$: $x - 7 = 5$, so $x = 12$. Check: $36 - 7 = 29$ and $24 + 5 = 29$ ✓.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[Quantitative Comparison]
$x^2 = 16$. Quantity A: $x$. Quantity B: $4$.
\end{example}
\begin{solution}
$x^2 = 16$ has two solutions, $x = 4$ and $x = -4$. For $x = 4$ the quantities are equal; for $x = -4$ Quantity B is greater. The answer is (D): the relationship cannot be determined.
\end{solution}`,
      steps: [
        {
          say: r`A Quantitative Comparison: $x^2 = 16$; Quantity A is $x$, Quantity B is 4. Many test takers write $x = 4$ and choose "equal". What is missing?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 = 16$`, color: BLUE },
            { type: 'write', text: r`A: $x$, B: $4$` },
          ],
        },
        {
          say: r`The negative root! $(-4)^2$ is 16 as well. So $x$ is 4 or $-4$. With 4 the quantities are equal, with $-4$ B is greater. Two outcomes means answer D. Whenever you see $x^2$, ask: how many roots, and where are they?`,
          board: [
            { type: 'write', text: r`$x = 4$ or $x = -4$`, color: RED },
            { type: 'write', text: r`$4 = 4$ (equal); $-4 < 4$ (B)` },
            { type: 'write', text: '→ (D) cannot be determined', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 3. linear */
    {
      materialLatex: r`\begin{rule}[equations with fractions]
Multiply both sides by the least common denominator (LCD) to clear the fractions, then collect the variable terms on one side.
\end{rule}
\begin{example}
$\frac{x}{3} + \frac{x}{4} = 14$. Multiply by $12$: $4x + 3x = 168$, so $7x = 168$ and $x = 24$.
\end{example}
\begin{example}
$\frac{2x - 1}{5} = \frac{x + 4}{3}$. Cross-multiply: $3(2x - 1) = 5(x + 4)$, so $6x - 3 = 5x + 20$ and $x = 23$. Check: $\frac{45}{5} = 9 = \frac{27}{3}$.
\end{example}
\begin{remark}[backsolving]
In a multiple-choice question, substituting the answer choices (starting from a middle value) is often faster than solving.
\end{remark}`,
      steps: [
        {
          say: r`Fractions slow people down, so remove them at once. In $\frac{x}{3} + \frac{x}{4} = 14$, multiply every term by the LCD, 12. Then $4x + 3x = 168$, so $7x = 168$ and $x = 24$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{x}{3} + \frac{x}{4} = 14 \quad | \cdot 12$`,
              color: BLUE,
            },
            { type: 'write', text: r`$4x + 3x = 168$` },
            { type: 'write', text: r`$7x = 168 \Rightarrow x = 24$`, color: GREEN },
          ],
        },
        {
          say: r`With one fraction on each side, cross-multiply — and put brackets around each numerator, or the minus sign will bite. In multiple choice questions, there is a second route: backsolving. Plug the choices into the equation; the calculator makes that fast.`,
          board: [
            { type: 'write', text: r`$\frac{a}{b} = \frac{c}{d} \Rightarrow ad = bc$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: 'backsolving: substitute the choices' },
          ],
        },
        {
          say: r`Your turn. Cross-multiply with brackets, then check your answer by substitution.`,
          board: [{ type: 'write', text: r`$\frac{2x - 1}{5} = \frac{x + 4}{3}$`, color: BLUE }],
          check: {
            question: r`If $\frac{2x - 1}{5} = \frac{x + 4}{3}$, what is the value of $x$?`,
            choices: [r`$23$`, r`$17$`, r`$21$`, r`$-23$`],
            answerIndex: 0,
            explanation: r`$3(2x - 1) = 5(x + 4)$, so $6x - 3 = 5x + 20$ and $x = 23$. Check: $\frac{45}{5} = 9$ and $\frac{27}{3} = 9$ ✓.`,
          },
        },
      ],
    },
    /* 4. systems */
    {
      materialLatex: r`\begin{rule}[elimination]
Multiply the equations by suitable numbers and add or subtract them so that one variable cancels.
\end{rule}
\begin{example}
$3x + 2y = 17$ and $x + 4y = 19$. Find $2x + 3y$.
\end{example}
\begin{solution}
Adding the equations gives $4x + 6y = 36$, so $2x + 3y = 18$. (Solving fully: $x = 3$, $y = 4$, and indeed $6 + 12 = 18$.)
\end{solution}
\begin{example}
$x + y = 10$ and $x - y = 4$. Adding: $2x = 14$, $x = 7$; then $y = 3$ and $xy = 21$.
\end{example}`,
      steps: [
        {
          say: r`Systems. The GRE loves to ask not for $x$ or $y$, but for a combination, like $2x + 3y$. Before solving, look at the equations: $3x + 2y = 17$ and $x + 4y = 19$. Add them: $4x + 6y = 36$. That is twice what we want, so $2x + 3y = 18$. Done in one line!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3x + 2y = 17$, $x + 4y = 19$. $2x + 3y$?`, color: BLUE },
            { type: 'write', text: r`add: $4x + 6y = 36$` },
            { type: 'write', text: r`$2x + 3y = 18$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let us confirm by solving fully. From the second equation $x = 19 - 4y$. Substitute: $3(19 - 4y) + 2y = 17$, so $57 - 10y = 17$ and $y = 4$, $x = 3$. Indeed $2 \cdot 3 + 3 \cdot 4 = 18$. Same answer, three times the work.`,
          board: [
            { type: 'write', text: r`$x = 19 - 4y$: $3(19 - 4y) + 2y = 17$` },
            { type: 'write', text: r`$57 - 10y = 17 \Rightarrow y = 4$, $x = 3$` },
            { type: 'write', text: r`check: $6 + 12 = 18$ ✓` },
          ],
        },
        {
          say: r`Your turn. Elimination by adding is fastest here.`,
          board: [{ type: 'write', text: r`$x + y = 10$, $x - y = 4$. $xy$?`, color: BLUE }],
          check: {
            question: r`If $x + y = 10$ and $x - y = 4$, what is the value of $xy$?`,
            choices: [r`$21$`, r`$24$`, r`$40$`, r`$14$`],
            answerIndex: 0,
            explanation: r`Adding: $2x = 14$, so $x = 7$ and $y = 3$. Then $xy = 21$. The choice $40$ multiplies the two right-hand sides.`,
          },
        },
      ],
    },
    /* 5. quadratics */
    {
      materialLatex: r`\begin{theorem}[zero-product property]
If $AB = 0$, then $A = 0$ or $B = 0$.
\end{theorem}
\begin{example}
$x^2 - 5x + 6 = 0$: $(x - 2)(x - 3) = 0$, so $x = 2$ or $x = 3$.
\end{example}
\begin{example}
$x^2 = 5x$: $x^2 - 5x = 0$, $x(x - 5) = 0$, so $x = 0$ or $x = 5$. Dividing both sides by $x$ would lose the root $0$.
\end{example}
\begin{property}[special products]
\[ a^2 - b^2 = (a - b)(a + b), \quad (a + b)^2 = a^2 + 2ab + b^2, \quad (a - b)^2 = a^2 - 2ab + b^2. \]
\end{property}`,
      steps: [
        {
          say: r`Quadratics. Move everything to one side so the other side is zero, then factor. For $x^2 - 5x + 6$, find two numbers with product 6 and sum $-5$: $-2$ and $-3$. A product is zero only if a factor is zero, so $x = 2$ or $x = 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 - 5x + 6 = 0$`, color: BLUE },
            { type: 'write', text: r`$(x - 2)(x - 3) = 0$` },
            { type: 'write', text: r`$x = 2$ or $x = 3$`, color: GREEN },
          ],
        },
        {
          say: r`Now $x^2 = 5x$. The tempting move is to divide by $x$ and get 5. But $x$ could be zero! Instead: $x^2 - 5x = 0$, $x(x - 5) = 0$, so $x = 0$ or $x = 5$. Also memorise the special products — the GRE builds questions on them.`,
          board: [
            { type: 'write', text: r`$x^2 = 5x$: $x(x - 5) = 0 \Rightarrow x = 0, 5$`, color: RED },
            { type: 'formula', latex: r`a^2 - b^2 = (a - b)(a + b)` },
            { type: 'formula', latex: r`(a \pm b)^2 = a^2 \pm 2ab + b^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Your turn. Factor first, then add the two roots.`,
          board: [{ type: 'write', text: r`$x^2 - x - 12 = 0$: sum of the roots?`, color: BLUE }],
          check: {
            question: r`What is the sum of the solutions of $x^2 - x - 12 = 0$?`,
            choices: [r`$1$`, r`$-1$`, r`$7$`, r`$-12$`],
            answerIndex: 0,
            explanation: r`$(x - 4)(x + 3) = 0$, so $x = 4$ or $x = -3$, and the sum is $1$. The choice $-12$ is the product of the roots.`,
          },
        },
      ],
    },
    /* 6. absolute value and radicals */
    {
      materialLatex: r`\begin{rule}[absolute value equations]
For $c > 0$, $|A| = c$ means $A = c$ or $A = -c$. (If $c < 0$ there is no solution.)
\end{rule}
\begin{example}
$|2x - 3| = 7$: $2x - 3 = 7$ gives $x = 5$; $2x - 3 = -7$ gives $x = -2$.
\end{example}
\begin{rule}[radical equations]
Isolate the root and square both sides. Squaring can introduce \textbf{extraneous} roots, so every candidate must be checked in the original equation.
\end{rule}
\begin{example}
$\sqrt{x + 6} = x$. Squaring: $x + 6 = x^2$, $x^2 - x - 6 = 0$, $(x - 3)(x + 2) = 0$. Check: $x = 3$ gives $\sqrt{9} = 3$ ✓; $x = -2$ gives $\sqrt{4} = 2 \ne -2$, extraneous. The only solution is $x = 3$.
\end{example}`,
      steps: [
        {
          say: r`Absolute value means distance from zero, so $|2x - 3| = 7$ has two cases: the inside is 7 or $-7$. First case: $x = 5$. Second case: $2x = -4$, $x = -2$. Two solutions — just like $x^2$, a perfect setup for a QC answer D.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$|2x - 3| = 7$`, color: BLUE },
            { type: 'write', text: r`$2x - 3 = 7 \Rightarrow x = 5$` },
            { type: 'write', text: r`$2x - 3 = -7 \Rightarrow x = -2$` },
          ],
        },
        {
          say: r`Radical equations: isolate the root, square, solve — and then CHECK. $\sqrt{x + 6} = x$ gives $x^2 - x - 6 = 0$, so 3 or $-2$. But at $-2$ the left side is $\sqrt{4} = 2$, not $-2$. A square root is never negative, so $-2$ is extraneous. Only $x = 3$.`,
          board: [
            { type: 'write', text: r`$\sqrt{x + 6} = x \Rightarrow x^2 - x - 6 = 0$`, color: BLUE },
            { type: 'write', text: r`$(x - 3)(x + 2) = 0$` },
            { type: 'write', text: r`$x = -2$: $\sqrt{4} = 2 \ne -2$ ✗`, color: RED },
            { type: 'write', text: r`only $x = 3$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Your turn. Write both cases, then add the solutions.`,
          board: [{ type: 'write', text: r`$|x - 4| = 6$: sum of solutions?`, color: BLUE }],
          check: {
            question: r`What is the sum of all solutions of $|x - 4| = 6$?`,
            choices: [r`$8$`, r`$10$`, r`$12$`, r`$0$`],
            answerIndex: 0,
            explanation: r`$x - 4 = 6$ gives $x = 10$; $x - 4 = -6$ gives $x = -2$. The sum is $8$. The choice $10$ forgets the second case.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}[numeric entry]
If $5(x - 2) = 3x + 4$, what is $x$?
\end{example}
\begin{solution}
$5x - 10 = 3x + 4$, $2x = 14$, $x = 7$.
\end{solution}
\begin{example}
If $(a + b)^2 = 49$ and $ab = 6$, then $a^2 + b^2 = (a + b)^2 - 2ab = 49 - 12 = 37$.
\end{example}
\begin{example}
For which $k$ has the system $kx + 2y = 5$, $3x + y = 1$ no solution?
\end{example}
\begin{solution}
Multiply the second equation by $2$: $6x + 2y = 2$. If $k = 6$, the left sides coincide while the right sides differ ($5 \ne 2$), so there is no solution. For any other $k$ there is exactly one solution. Answer: $k = 6$.
\end{solution}
\begin{example}[Quantitative Comparison]
$x^2 - 7x + 10 = 0$. Quantity A: $x$. Quantity B: $1$.
\end{example}
\begin{solution}
$(x - 2)(x - 5) = 0$, so $x = 2$ or $x = 5$. Both roots are greater than $1$: Quantity A is greater.
\end{solution}
\begin{example}
$a^2 - b^2 = 48$ and $a + b = 8$. Then $(a - b) \cdot 8 = 48$, so $a - b = 6$. Adding to $a + b = 8$: $a = 7$, $b = 1$.
\end{example}`,
      steps: [
        {
          say: r`The ladder. First rung, numeric entry: $5(x - 2) = 3x + 4$. Distribute: $5x - 10$. Collect: $2x = 14$, so $x = 7$. Check: $5 \cdot 5 = 25$ and $21 + 4 = 25$. Then type 7.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $5(x - 2) = 3x + 4$`, color: BLUE },
            { type: 'write', text: r`$5x - 10 = 3x + 4$` },
            { type: 'write', text: r`$2x = 14 \Rightarrow x = 7$`, color: GREEN },
          ],
        },
        {
          say: r`Second: $(a + b)^2 = 49$ and $ab = 6$; find $a^2 + b^2$. Do not hunt for $a$ and $b$! Expand: $(a + b)^2 = a^2 + 2ab + b^2$. So $a^2 + b^2 = 49 - 2 \cdot 6$. What do you get?`,
          board: [
            { type: 'write', text: r`2) $(a + b)^2 = 49$, $ab = 6$. $a^2 + b^2$?`, color: BLUE },
            { type: 'write', text: r`$a^2 + b^2 = (a + b)^2 - 2ab$` },
          ],
          check: {
            question: r`If $(a + b)^2 = 49$ and $ab = 6$, what is $a^2 + b^2$?`,
            choices: [r`$37$`, r`$43$`, r`$61$`, r`$25$`],
            answerIndex: 0,
            explanation: r`$a^2 + b^2 = (a + b)^2 - 2ab = 49 - 12 = 37$. The choice $43$ subtracts $ab$ only once.`,
          },
        },
        {
          say: r`Third: a system with no solution. $kx + 2y = 5$ and $3x + y = 1$. Double the second: $6x + 2y = 2$. If $k = 6$, the same left side would equal both 5 and 2 — impossible. So $k = 6$. In graph language: parallel lines.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $kx + 2y = 5$, $3x + y = 1$: no solution?`, color: BLUE },
            { type: 'write', text: r`$\times 2$: $6x + 2y = 2$` },
            { type: 'write', text: r`$k = 6$: $6x + 2y$ equals $5$ and $2$ ✗`, color: GREEN },
          ],
        },
        {
          say: r`Fourth, compare with the opening problem. $x^2 - 7x + 10 = 0$; A is $x$, B is 1. Two roots again — but this time look where they lie before choosing D.`,
          board: [
            { type: 'write', text: r`4) $x^2 - 7x + 10 = 0$. A: $x$, B: $1$`, color: BLUE },
            { type: 'write', text: r`$(x - 2)(x - 5) = 0$` },
          ],
          check: {
            question: r`$x^2 - 7x + 10 = 0$. Quantity A: $x$. Quantity B: $1$.`,
            choices: QC,
            answerIndex: 0,
            explanation: r`The roots are $2$ and $5$, and both are greater than $1$, so A is greater in every case. Two roots do not automatically mean (D).`,
          },
        },
        {
          say: r`The hardest rung: $a^2 - b^2 = 48$ and $a + b = 8$. Recognise a difference of squares: $(a - b)(a + b) = 48$, so $(a - b) \cdot 8 = 48$ and $a - b = 6$. Now a simple system: adding gives $2a = 14$, so $a = 7$ and $b = 1$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $a^2 - b^2 = 48$, $a + b = 8$`, color: BLUE },
            { type: 'write', text: r`$(a - b)(a + b) = 48 \Rightarrow a - b = 6$` },
            { type: 'write', text: r`$2a = 14$: $a = 7$, $b = 1$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[trap 1: dividing by a variable]
From $x^2 = 3x$ you may not divide by $x$: $x(x - 3) = 0$ gives $x = 0$ or $x = 3$.
\end{remark}
\begin{remark}[trap 2: the negative root]
$x^2 = 25$ means $x = \pm 5$; but $\sqrt{25} = 5$ only.
\end{remark}
\begin{remark}[trap 3: the minus sign before a bracket]
$7 - (x - 3) = 7 - x + 3 = 10 - x$, not $4 - x$.
\end{remark}
\begin{remark}[trap 4: extraneous roots]
After squaring both sides, check every candidate in the original equation.
\end{remark}`,
      steps: [
        {
          say: r`The traps. Trap one: dividing by a variable throws away the root zero. Trap two: $x^2 = 25$ has two roots, $\pm 5$, while the symbol $\sqrt{25}$ means only 5. Do not mix them up.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 = 3x$: $\div x$ ✗ → $x(x - 3) = 0$ ✓`, color: RED },
            { type: 'write', text: r`$x^2 = 25$: $x = \pm 5$; but $\sqrt{25} = 5$`, color: RED },
          ],
        },
        {
          say: r`Trap three: a minus before a bracket changes every sign inside: $7 - (x - 3)$ is $10 - x$. Trap four: after squaring, check every candidate. Substitution is your best friend — and on the GRE you have the calculator for it.`,
          board: [
            { type: 'write', text: r`$7 - (x - 3) = 10 - x$, not $4 - x$`, color: GREEN },
            { type: 'write', text: 'after squaring: CHECK every root', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`A final check on trap one. Move everything to one side and factor — do not divide. How many solutions do you get?`,
          board: [{ type: 'write', text: r`$x^2 = 3x$: all solutions?`, color: BLUE }],
          check: {
            question: r`Which of the following is the set of all solutions of $x^2 = 3x$?`,
            choices: [r`$\{0, 3\}$`, r`$\{3\}$`, r`$\{-3, 3\}$`, r`$\{0\}$`],
            answerIndex: 0,
            explanation: r`$x^2 - 3x = 0$, $x(x - 3) = 0$, so $x = 0$ or $x = 3$. Dividing by $x$ gives only $\{3\}$ and loses the root $0$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Linear: same operation on both sides, clear fractions with the LCD, check by substitution; backsolve in multiple choice.
\item Systems: elimination or substitution; look for the requested combination directly.
\item Quadratics: everything to one side, factor, zero-product property; never divide by $x$.
\item $|A| = c$: two cases; radical equations: check for extraneous roots.
\end{itemize}
\textbf{What to drill next:} Quantitative Comparisons with quadratic and absolute value equations, systems that ask for an expression, and word problems that lead to equations; then coordinate geometry, where systems become intersecting lines.`,
      steps: [
        {
          say: r`Let us sum up. Linear equations: balance, clear fractions, check. Systems: add or subtract the equations, and when the question asks for a combination, look for it directly.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'linear: balance, LCD, check / backsolve' },
            { type: 'write', text: r`systems: elimination; aim at $2x + 3y$ directly` },
          ],
        },
        {
          say: r`Quadratics: zero on one side, factor, never divide by $x$. Absolute values give two cases, roots may give extraneous solutions — and in QC, check where all roots lie. Next, drill QC with equations. Great job!`,
          board: [
            { type: 'write', text: r`$AB = 0 \Rightarrow A = 0$ or $B = 0$` },
            { type: 'write', text: 'two roots? check where they lie', color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
