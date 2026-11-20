import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 9. Concept lesson: equations with a parameter — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s7',
  conceptId: 'g9-parameters',
  locale: 'en',
  grade: 9,
  plan: {
    title: 'Equations with a Parameter',
    objectives: [
      'Explain what a parameter is and what “solving an equation with a parameter” means',
      'Investigate ax = b completely by splitting into the cases a ≠ 0 and a = 0',
      'In a quadratic equation, check the case where the leading coefficient is zero first, then the discriminant',
      'Find the number of roots graphically — from the intersections of a parabola with the line y = a',
      'Write conditions on the signs of the roots using Vieta’s formulas',
    ],
    prerequisites: [
      'Linear and quadratic equations, the discriminant',
      'Vieta’s formulas',
      'The graph of a quadratic function',
      'Absolute value',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the number of roots',
        goal: 'Review solving a linear equation and the number of roots from the discriminant',
        keyPoints: ['3x = 12 → x = 4', 'D > 0 — 2 roots, D = 0 — 1, D < 0 — none'],
        exampleIdeas: ['x² + 2x + 5 = 0: D = −16'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'One equation — infinitely many equations',
        goal: 'Show that a parameter gives a family of equations, and how exams ask about it',
        keyPoints: ['ax = 2: a = 1, 2, 0 …', '“For which values of a does … have two roots?”'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Trying different values of a',
        goal: 'Discover that the equation changes its nature when a coefficient becomes zero',
        keyPoints: ['ax = a: a ≠ 0 → x = 1; a = 0 → any x', '(a − 1)x = 2: a = 1 → no solution'],
        exampleIdeas: ['(a + 2)x = 4, a = −2'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Definition and the rule for a linear equation',
        goal: 'The definition of a parameter, the three cases of ax = b and why we cannot divide by zero',
        keyPoints: [
          'A parameter is a fixed but unknown number',
          'Solving means finding the solution set for every value of a',
          'a ≠ 0: x = b/a; a = 0, b = 0: any x; a = 0, b ≠ 0: no solution',
          'Quadratic equation: first the case leading coefficient = 0',
        ],
        exampleIdeas: ['(a² − 4)x = a − 2'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Quadratic equations: the discriminant and the graphical method',
        goal: 'Find the number of roots from D and from the intersections of y = f(x) and y = a',
        keyPoints: [
          'x² − 4x + a = 0: D = 16 − 4a',
          'x² − 4x + 3 = a: vertex (2, −1)',
          'a > −1 — 2, a = −1 — 1, a < −1 — 0',
        ],
        exampleIdeas: ['x² + 6x + a = 0, one root → a = 9'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Condition on D → the linear case → the leading coefficient → a graph with absolute value → signs of the roots',
        keyPoints: [
          'x² − 2x + a = 0 — two distinct roots',
          '(a − 3)x = a − 2',
          '(a − 1)x² + 2x + 1 = 0 — exactly one root',
          '|x² − 4x + 3| = a, a = 1',
          'x² + ax + 4 = 0 — two distinct positive roots',
        ],
        exampleIdeas: ['a < 1', 'no solution for a = 3', 'a ∈ {1, 2}', '3 roots', 'a < −4'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Dividing by an expression with a parameter without checking, forgetting a = 0, confusing D > 0 and D ≥ 0',
        keyPoints: [
          'x = (a − 2)/(a − 3) “for every a” ✗',
          'ax² − 2x + 1: a = 0 is forgotten ✗',
          '“Two roots” → D ≥ 0 ✗',
        ],
        exampleIdeas: ['ax² − 2x + 1 = 0 has a root → a ≤ 1'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the plan and the rules together',
        keyPoints: [
          'Before dividing by zero — a separate case',
          'Leading coefficient = 0',
          'D or a graph',
          'Vieta — signs',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The equation $3x = 12$ has the unique solution $x = 4$. The number of roots of a quadratic equation $ax^2 + bx + c = 0$ ($a \ne 0$) depends on the discriminant $D = b^2 - 4ac$:
\[ D > 0 \text{ — two roots}, \qquad D = 0 \text{ — one root}, \qquad D < 0 \text{ — no roots}. \]
For example, $x^2 - 6x + 9 = 0$: $D = 36 - 36 = 0$, the unique root is $x = 3$.`,
      steps: [
        {
          say: r`Hello! Today we'll study the “scariest” topic in exams — equations with a parameter. Don't be afraid: there are no new formulas here, just orderly thinking. First, let's recall: three x equals twelve — we divide both sides by three, and x equals four. We can divide by three because three is not zero.`,
          board: [
            { type: 'write', text: 'Review', color: BLUE },
            { type: 'write', text: r`$3x = 12 \ \Rightarrow\ x = 12 \div 3 = 4$ ($3 \ne 0$)` },
          ],
        },
        {
          say: r`For a quadratic equation, the discriminant tells us the number of roots. D greater than zero — two roots, equal to zero — one, less than zero — no roots. For example, x squared minus six x plus nine: D equals thirty-six minus thirty-six, zero — the unique root is three.`,
          board: [
            { type: 'formula', latex: r`D = b^2 - 4ac` },
            {
              type: 'write',
              text: r`$D > 0$ — $2$ roots, $\ D = 0$ — $1$ root, $\ D < 0$ — none`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
            { type: 'write', text: r`$x^2 - 6x + 9 = 0$: $\ D = 0$, $\ x = 3$` },
          ],
        },
        {
          say: r`Let's check: how many roots does the equation x squared plus two x plus five equals zero have?`,
          board: [{ type: 'formula', latex: r`x^2 + 2x + 5 = 0` }],
          check: {
            question: r`How many real roots does the equation $x^2 + 2x + 5 = 0$ have?`,
            choices: ['$0$', '$1$', '$2$', 'Infinitely many'],
            answerIndex: 0,
            explanation: r`$D = 4 - 4 \cdot 5 = -16 < 0$ — there are no real roots. ($x^2 + 2x + 5 = (x + 1)^2 + 4 \ge 4 > 0$.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`The expression $ax = 2$ is not one equation — it is a \emph{family of equations}: for $a = 1$ we get $x = 2$, for $a = 4$ we get $x = \tfrac{1}{2}$, and for $a = 0$ we get $0 \cdot x = 2$ — no solution. Here $a$ is a \textbf{parameter}.

Exams usually ask: “For which values of $a$ does the equation $x^2 - 4x + a = 0$ have two roots?”, “Solve the equation for every value of $a$”.`,
      steps: [
        {
          say: r`Look at this: a x equals two. This isn't one equation — it's a whole family! If a is one, then x equals two. If a is four, then x equals one half. And if a is zero? Zero times x equals two — no x works. a is called a parameter: in each equation it is fixed, but we don't know it in advance.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`ax = 2` },
            { type: 'write', text: r`$a = 1$: $x = 2$; $\quad a = 4$: $x = \frac{1}{2}$` },
            { type: 'write', text: r`$a = 0$: $\ 0 \cdot x = 2$ — no solution!`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`In exams, the questions look like this: “For which values of a does the equation have two roots?” or “Solve the equation for every value of a.” Lose just one value of a — and the answer is wrong. So today we'll build a plan that never forgets a single case.`,
          board: [
            {
              type: 'write',
              text: r`“For which $a$ does $x^2 - 4x + a = 0$ have two roots?”`,
              color: BLUE,
            },
            { type: 'write', text: 'Goal: don’t forget a single case', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's solve the equation $ax = a$ for different values of $a$: $a = 2$: $2x = 2$, $x = 1$; $\ a = -5$: $x = 1$; $\ a = 0$: $0 \cdot x = 0$ — \emph{any} $x$ is a solution.

$(a - 1)x = 2$: $\ a = 3$: $x = 1$; $\ a = 1$: $0 \cdot x = 2$ — no solution.

Conclusion: when the coefficient of $x$ becomes zero, the nature of the equation changes completely. Such values must be checked separately.`,
      steps: [
        {
          say: r`Let's experiment. The equation a x equals a. If a is two: two x equals two, x is one. If a is minus five: again x is one. So x is always one? No! If a is zero: zero times x equals zero — that's true for every x. Infinitely many solutions!`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`ax = a` },
            { type: 'write', text: r`$a = 2$: $x = 1$; $\quad a = -5$: $x = 1$` },
            { type: 'write', text: r`$a = 0$: $\ 0 \cdot x = 0$ — any $x$!`, color: RED },
          ],
        },
        {
          say: r`One more: a minus one, times x, equals two. If a is three: two x equals two, x is one. If a is one: zero times x equals two — no solution. Did you notice? When the coefficient of x becomes zero, everything changes: either there are no solutions at all, or infinitely many. Such values are “danger points”, and we check them separately.`,
          board: [
            { type: 'formula', latex: r`(a - 1)x = 2` },
            {
              type: 'write',
              text: r`$a = 3$: $x = 1$; $\quad a = 1$: $0 \cdot x = 2$ — none`,
              color: RED,
            },
            { type: 'write', text: 'Coefficient = 0 — a separate case!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Your turn. a plus two, times x, equals four. How many solutions does the equation have when a is minus two?`,
          board: [{ type: 'formula', latex: r`(a + 2)x = 4, \quad a = -2` }],
          check: {
            question: r`For $a = -2$, the equation $(a + 2)x = 4$:`,
            choices: [
              'Has no solutions',
              'Has one solution: $x = 0$',
              'Has infinitely many solutions',
              'Has one solution: $x = -2$',
            ],
            answerIndex: 0,
            explanation: r`For $a = -2$ we get $0 \cdot x = 4$ — which is false for every $x$. There would be infinitely many solutions only if the right-hand side were $0$ too.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
A number in an equation that is fixed but whose value is not given in advance is called a \textbf{parameter}. To \textbf{solve} an equation with a parameter means to give the solution set for \emph{every} value of the parameter.
\end{definition}
\begin{rule}[The equation $ax = b$]
\begin{itemize}
\item $a \ne 0$: the unique solution $x = \dfrac{b}{a}$;
\item $a = 0$, $b = 0$: $0 \cdot x = 0$ — every $x$ is a solution;
\item $a = 0$, $b \ne 0$: $0 \cdot x = b$ — no solution.
\end{itemize}
\end{rule}
\textbf{Why?} We can divide both sides by $a$ only when $a \ne 0$. So before dividing by an expression with a parameter, we consider separately the values that make it zero.

\textbf{A quadratic equation} $ax^2 + bx + c = 0$ with a parameter: first we check the case where the leading coefficient is zero (the equation becomes linear!), and then, for $a \ne 0$, the discriminant.`,
      steps: [
        {
          say: r`Now the precise definitions. A parameter is a number in an equation that is fixed but not told to us in advance. Solving an equation with a parameter means giving the solution for every value of the parameter. We mustn't leave out a single value.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A parameter — a fixed but unknown number', color: BLUE },
            { type: 'write', text: 'Solving — an answer for EVERY $a$', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`For the linear equation a x equals b there are three cases. a is not zero — a unique solution: we divide b by a. a is zero and b is zero — zero equals zero, every x is a solution. a is zero and b is not zero — no solution. Why do we split it up like this? Because we can divide both sides by a only when a is not zero. We can't divide by zero!`,
          board: [
            { type: 'write', text: r`$ax = b$:`, color: BLUE },
            { type: 'write', text: r`$a \ne 0$: $\ x = \frac{b}{a}$ — unique` },
            { type: 'write', text: r`$a = 0, \ b = 0$: $\ x$ — any` },
            { type: 'write', text: r`$a = 0, \ b \ne 0$: no solution` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`A quadratic equation has a danger point like this too — the leading coefficient. If the number in front of x squared depends on the parameter, we first check the case where it is zero: then the equation becomes linear and the discriminant doesn't apply. Only after that, when the leading coefficient is not zero, do we compute D.`,
          board: [
            { type: 'write', text: r`$ax^2 + bx + c = 0$ (with a parameter):`, color: BLUE },
            { type: 'write', text: r`1) $a = 0$ — the equation is linear!` },
            { type: 'write', text: r`2) $a \ne 0$ — the discriminant $D$` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. a squared minus four, times x, equals a minus two. For which value of a does the equation have infinitely many solutions? Find the values that make the coefficient zero and check the right-hand side.`,
          board: [{ type: 'formula', latex: r`(a^2 - 4)\,x = a - 2` }],
          check: {
            question: 'For which value of $a$ does the equation have infinitely many solutions?',
            choices: ['$a = 2$', '$a = -2$', r`$a = \pm 2$`, '$a = 0$'],
            answerIndex: 0,
            explanation: r`$a^2 - 4 = 0$ when $a = \pm 2$. $a = 2$: $0 \cdot x = 0$ — infinitely many solutions. $a = -2$: $0 \cdot x = -4$ — no solution. $a = 0$: $-4x = -2$, $x = \tfrac{1}{2}$ — one solution.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{The discriminant method.} $x^2 - 4x + a = 0$: $\ D = 16 - 4a$. $\ a < 4$ — two roots, $a = 4$ — one ($x = 2$), $a > 4$ — no roots.

\textbf{The graphical method.} We move the parameter to one side: $x^2 - 4x + 3 = a$. The number of roots is the number of intersection points of the parabola $y = x^2 - 4x + 3$ with the horizontal line $y = a$. The vertex of the parabola is $(2,\ -1)$:
\[ a > -1 \text{ — } 2 \text{ roots}, \qquad a = -1 \text{ — } 1 \text{ root}, \qquad a < -1 \text{ — no roots}. \]
The graphical method is especially handy when the parameter is easy to isolate and the equation is more complicated (with absolute value, etc.).`,
      steps: [
        {
          say: r`The first method is the discriminant. x squared minus four x plus a equals zero. The leading coefficient is one — no danger point. D equals sixteen minus four a. If D is positive, that is, a is less than four — two roots. a equals four — one root, x equals two. a greater than four — no roots.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 - 4x + a = 0$, $\quad D = 16 - 4a$`, color: BLUE },
            {
              type: 'write',
              text: r`$a < 4$ — $2$ roots, $\ a = 4$ — $1$ root, $\ a > 4$ — none`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The second method is graphical. We move the parameter to one side: x squared minus four x plus three equals a. The left-hand side is a parabola with its vertex at the point two, minus one. The right-hand side is the horizontal line y equals a. Let's slide the line up and down: above the vertex — two intersections, exactly at the vertex — one, below it — none at all. The number of intersections is the number of roots!`,
          board: [
            { type: 'write', text: r`$x^2 - 4x + 3 = a$, vertex $(2,\ -1)$`, color: BLUE },
            {
              type: 'write',
              text: r`$a > -1$ — $2$; $\ a = -1$ — $1$; $\ a < -1$ — $0$`,
              color: GREEN,
            },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 4*x + 3', color: BLUE },
            { type: 'line', from: [-8, 2], to: [8, 2], color: GREEN },
            { type: 'line', from: [-8, -1], to: [8, -1], color: RED },
            { type: 'line', from: [-8, -3], to: [8, -3], color: GRAY },
            { type: 'point', at: [2, -1], label: '(2, −1)' },
          ],
        },
        {
          say: r`Your turn. For which value of a does the equation x squared plus six x plus a equals zero have exactly one root?`,
          board: [{ type: 'formula', latex: r`x^2 + 6x + a = 0 \ \text{— one root}` }],
          check: {
            question: r`For which value of $a$ does $x^2 + 6x + a = 0$ have one root?`,
            choices: ['$9$', '$-9$', '$36$', '$3$'],
            answerIndex: 0,
            explanation: r`$D = 36 - 4a = 0$, $\ a = 9$: $\ x^2 + 6x + 9 = (x + 3)^2$, the root is $x = -3$. ($36$ — forgot to divide by $4$; $-9$ — a sign error; $3$ — confused with the root.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
For which values of $a$ does the equation $x^2 - 2x + a = 0$ have two distinct roots?
\end{example}
\begin{solution}
$D = 4 - 4a > 0$, $\ a < 1$.
\end{solution}
\begin{example}
Solve the equation $ax - a = 3x - 2$ for every value of $a$.
\end{example}
\begin{solution}
$(a - 3)x = a - 2$. $\ a \ne 3$: $x = \dfrac{a - 2}{a - 3}$; $\ a = 3$: $0 \cdot x = 1$ — no solution.
\end{solution}
\begin{example}
For which values of $a$ does the equation $(a - 1)x^2 + 2x + 1 = 0$ have exactly one root?
\end{example}
\begin{solution}
$a = 1$: $2x + 1 = 0$, $x = -\tfrac{1}{2}$ — one root. $a \ne 1$: $D = 4 - 4(a - 1) = 8 - 4a = 0$, $a = 2$ ($x^2 + 2x + 1 = (x + 1)^2$). Answer: $a \in \{1,\ 2\}$.
\end{solution}
\begin{example}
How many roots does the equation $|x^2 - 4x + 3| = a$ have for $a = 1$?
\end{example}
\begin{solution}
The graph of $y = |x^2 - 4x + 3|$: the part of the parabola below the $x$-axis is reflected upwards, giving a “hump” at $(2,\ 1)$. The line $y = 1$ touches the hump and crosses the graph in two more places: $3$ roots ($2 - \sqrt{2}$, $2$, $2 + \sqrt{2}$).
\end{solution}
\begin{example}[exam level]
For which values of $a$ does the equation $x^2 + ax + 4 = 0$ have two distinct positive roots?
\end{example}
\begin{solution}
$D = a^2 - 16 > 0$; Vieta: $x_1 x_2 = 4 > 0$, $\ x_1 + x_2 = -a > 0$. So $|a| > 4$ and $a < 0$: $\ a < -4$.
\end{solution}`,
      steps: [
        {
          say: r`A staircase of examples. The first: for which values of a does x squared minus two x plus a equals zero have two distinct roots? The leading coefficient is one, so there's no danger point. Two distinct roots means D is strictly positive: four minus four a is greater than zero, so a is less than one.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $x^2 - 2x + a = 0$, two distinct roots`, color: BLUE },
            { type: 'write', text: r`$D = 4 - 4a > 0 \ \Rightarrow\ a < 1$`, color: GREEN },
          ],
        },
        {
          say: r`The second: a x minus a equals three x minus two. Collect the x terms on the left: a minus three, times x, equals a minus two. The danger point is the value that makes a minus three zero. For which value of a does the equation have no solution?`,
          board: [
            { type: 'write', text: r`2) $ax - a = 3x - 2$`, color: BLUE },
            { type: 'formula', latex: r`(a - 3)\,x = a - 2` },
          ],
          check: {
            question: 'For which value of $a$ does the equation have no solution?',
            choices: ['$a = 3$', '$a = 2$', '$a = 0$', '$a = -3$'],
            answerIndex: 0,
            explanation: r`$a = 3$: $0 \cdot x = 1$ — no solution. $a = 2$: $-x = 0$, $x = 0$ — there is a solution; $a = 0$: $x = \tfrac{2}{3}$; $a = -3$: $x = \tfrac{5}{6}$. For every other $a$, $x = \tfrac{a - 2}{a - 3}$.`,
          },
        },
        {
          say: r`The third: the leading coefficient depends on the parameter: a minus one, times x squared, plus two x plus one equals zero. Find all values of a for which it has exactly one root. Remember the plan: first check the case where the leading coefficient is zero!`,
          board: [
            {
              type: 'write',
              text: r`3) $(a - 1)x^2 + 2x + 1 = 0$ — exactly one root`,
              color: BLUE,
            },
            { type: 'write', text: r`$a = 1$: $\ 2x + 1 = 0$` },
            { type: 'write', text: r`$a \ne 1$: $\ D = 4 - 4(a - 1) = 8 - 4a$` },
          ],
          check: {
            question: 'All the values of $a$:',
            choices: [r`$\{1,\ 2\}$`, r`$\{2\}$`, r`$\{1\}$`, r`$\{0,\ 2\}$`],
            answerIndex: 0,
            explanation: r`$a = 1$: $x = -\tfrac{1}{2}$ — one root. $a \ne 1$: $8 - 4a = 0$, $a = 2$, $\ (x + 1)^2 = 0$. The answer is $\{1, 2\}$. Just $\{2\}$ — the linear case was forgotten.`,
          },
        },
        {
          say: r`The fourth — this is where the graphical method shines. The absolute value of x squared minus four x plus three equals a. Let's draw the graph: we flip the part of the parabola below the axis upwards — this makes a “hump” at the point two, one. If a equals one, how many roots are there? Draw the line and count the intersections.`,
          board: [
            { type: 'write', text: r`4) $|x^2 - 4x + 3| = a$, $\ a = 1$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: 'abs(x^2 - 4*x + 3)', color: BLUE },
            { type: 'line', from: [-8, 1], to: [8, 1], color: RED },
            { type: 'point', at: [2, 1], label: '(2, 1)' },
          ],
          check: {
            question: r`How many roots does the equation $|x^2 - 4x + 3| = 1$ have?`,
            choices: ['$3$', '$2$', '$4$', '$1$'],
            answerIndex: 0,
            explanation: r`$x^2 - 4x + 3 = 1$: $x = 2 \pm \sqrt{2}$ — two roots; $\ x^2 - 4x + 3 = -1$: $(x - 2)^2 = 0$, $x = 2$ — one root. $3$ in total. (There are $4$ roots for $0 < a < 1$, and $2$ for $a > 1$ or $a = 0$.)`,
          },
        },
        {
          say: r`And now exam level. For which values of a does x squared plus a x plus four equals zero have two distinct positive roots? Three conditions: the roots are distinct — D is positive; both are positive — by Vieta's formulas, the product is positive and the sum is positive. The product is four — always positive. The sum is minus a.`,
          board: [
            {
              type: 'write',
              text: r`5) $x^2 + ax + 4 = 0$: two distinct positive roots`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\begin{cases} D = a^2 - 16 > 0 \\ x_1 x_2 = 4 > 0 \\ x_1 + x_2 = -a > 0 \end{cases}`,
            },
          ],
          check: {
            question: 'The values of $a$:',
            choices: [r`$a < -4$`, r`$a > 4$`, r`$|a| > 4$`, r`$a < 0$`],
            answerIndex: 0,
            explanation: r`$a^2 > 16 \iff |a| > 4$; $\ -a > 0 \iff a < 0$. Together: $a < -4$. (For $a > 4$ both roots are negative; $|a| > 4$ — the condition on the sum was forgotten; $a < 0$ — the condition on $D$ was forgotten, e.g. for $a = -1$ there are no roots.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Dividing by an expression with a parameter without checking: “$(a - 3)x = a - 2 \Rightarrow x = \tfrac{a - 2}{a - 3}$” and that's it — \emph{wrong}. The case $a = 3$ has been lost (there is no solution then).
\end{remark}
\begin{remark}[Mistake 2]
Forgetting the case where the leading coefficient is zero: writing down $D$ straight away for $ax^2 - 2x + 1 = 0$. For $a = 0$ the equation is $-2x + 1 = 0$ — and it has a root too!
\end{remark}
\begin{remark}[Mistake 3]
Translating the condition wrongly: “two distinct roots” — $D > 0$; “has a root” — $D \ge 0$ (or a solution in the linear case). Confusing them loses a boundary value or adds an extra one.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is dividing by an expression with a parameter without checking: writing x equals a minus two over a minus three, and calling it done. When a is three the denominator is zero — in that case the equation has no solution, and it must be written down separately. The second is forgetting the case where the leading coefficient is zero. In a x squared minus two x plus one, if a is zero the equation becomes linear — and it has a root!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$x = \frac{a - 2}{a - 3}$ “always” ✗ — $a = 3$ is lost`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$ax^2 - 2x + 1 = 0$: $D$ straight away ✗ — $a = 0$ forgotten`,
              color: RED,
            },
            { type: 'write', text: 'Check the danger points first!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The third mistake is translating the condition wrongly. “Two distinct roots” — D is strictly positive. “Has a root” — D is not negative, it can also be zero. A single equals sign loses the boundary value or adds an extra one — and in an exam, that makes the answer wrong.`,
          board: [
            { type: 'write', text: r`“Two distinct roots” → $D > 0$`, color: BLUE },
            { type: 'write', text: r`“Has a root” → $D \ge 0$ (+ the linear case)`, color: BLUE },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`You check: find all values of a for which the equation a x squared minus two x plus one equals zero has a root. Don't fall into either trap!`,
          board: [{ type: 'formula', latex: r`ax^2 - 2x + 1 = 0 \ \text{— has a root}` }],
          check: {
            question: 'All the values of $a$ for which the equation has a root:',
            choices: [r`$a \le 1$`, r`$a < 1$`, r`$a \le 1, \ a \ne 0$`, r`$a \ge 1$`],
            answerIndex: 0,
            explanation: r`$a = 0$: $-2x + 1 = 0$, $x = \tfrac{1}{2}$ — there is a root. $a \ne 0$: $D = 4 - 4a \ge 0$, $a \le 1$ (for $a = 1$, $(x - 1)^2 = 0$). Together: $a \le 1$. ($a < 1$ — $a = 1$ was lost; $a \ne 0$ — the linear case was left out.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Solving an equation with a parameter means giving an answer for \emph{every} value of the parameter.
\item $ax = b$: $a \ne 0$ — a unique solution; $a = 0$, $b = 0$ — infinitely many; $a = 0$, $b \ne 0$ — none.
\item Before dividing by an expression with a parameter, consider separately the case where it is zero; for a quadratic equation — the leading coefficient first.
\item The number of roots: the discriminant or the graphical method ($y = f(x)$ and $y = a$).
\item The signs of the roots: Vieta's formulas ($x_1 x_2$, $x_1 + x_2$) and $D$.
\end{itemize}
\textbf{Coming next:} inequalities and systems with a parameter; in grades 10–11 — trigonometric and logarithmic equations with a parameter.`,
      steps: [
        {
          say: r`Let's sum up. Solving an equation with a parameter means giving an answer for every value of the parameter. First we find the danger points: before dividing by an expression with a parameter, the case where it is zero; for a quadratic equation, the case where the leading coefficient is zero. Then the discriminant or the graphical method. If the question is about signs — Vieta's formulas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary: the plan', color: BLUE },
            { type: 'write', text: '1) Danger points: coefficient = 0' },
            { type: 'write', text: r`2) $D$ or a graph: $y = f(x)$ and $y = a$` },
            { type: 'write', text: r`3) Signs — Vieta: $x_1 x_2$, $\ x_1 + x_2$` },
            { type: 'write', text: '4) Write EVERY case in the answer', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Problems with a parameter earn the most points in exams, because most students skip them. Now you have a plan. In the next topics we'll work with inequalities and systems with a parameter. Good luck!`,
          board: [
            { type: 'write', text: 'Next: inequalities and systems with a parameter', color: GRAY },
          ],
        },
      ],
    },
  ],
};
