import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 8. Concept lesson: quadratic equations and the discriminant — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s2',
  conceptId: 'sat-adv-nonlinear-eq',
  locale: 'en',
  grade: 8,
  plan: {
    title: 'Quadratic Equations and the Discriminant',
    objectives: [
      'Write a quadratic equation in standard form and identify the coefficients a, b, c',
      'Derive the quadratic formula by completing the square',
      'Determine the number of roots from the sign of the discriminant',
      'Solve complete and incomplete quadratic equations',
      'Turn problems with a parameter and word problems into a quadratic equation',
    ],
    prerequisites: ['Special product formulas', 'Factoring', 'Square roots', 'Linear equations'],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: a product equal to zero',
        goal: 'Review the zero product property and the equation x² = k',
        keyPoints: ['A product is zero ⇔ one of the factors is zero', 'x² = 9 ⇒ x = ±3'],
        exampleIdeas: ['(x − 2)(x + 5) = 0', 'x² = 16'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'An area problem',
        goal: 'Show that a real-life problem leads to a quadratic equation and that guessing is not enough',
        keyPoints: [
          'A rectangle: the length is 3 m more than the width, the area is 70 m²',
          'The roots of x² + 3x − 5 = 0 cannot be guessed',
        ],
        exampleIdeas: ['x(x + 3) = 70'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Completing the square',
        goal: 'Complete the square in three examples and notice that the number on the right decides the number of roots',
        keyPoints: ['(x + 3)² = 4 — two roots', '(x − 3)² = 0 — one', '(x − 2)² = −3 — no roots'],
        exampleIdeas: ['x² + 6x + 5 = 0', 'x² − 6x + 9 = 0', 'x² − 4x + 7 = 0', 'x² + 2x − 3 = 0'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'The quadratic formula and the discriminant',
        goal: 'Derive the general formula and prove the role of D',
        keyPoints: [
          'ax² + bx + c = 0, a ≠ 0 — definition',
          'Divide by a and complete the square',
          'D = b² − 4ac',
          'The cases D > 0, D = 0, D < 0',
        ],
        exampleIdeas: ['2x² − 3x − 5: D = 49'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'The solving algorithm and incomplete equations',
        goal: 'Standard form → a, b, c → D → roots → check; quick solutions of incomplete equations',
        keyPoints: [
          'Write in standard form',
          'ax² + bx = 0 → x(ax + b) = 0',
          'ax² + c = 0 → x² = −c/a',
        ],
        exampleIdeas: ['2x² − 3x − 5 = 0: 2.5 and −1', 'x² − 5x + 6 = 0'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'D > 0, incomplete, D = 0, D < 0, a parameter and a word problem',
        keyPoints: [
          'x² − 8x + 15 = 0',
          '3x² − 12x = 0; 4x² − 9 = 0',
          '9x² − 6x + 1 = 0',
          'x² + x + 3 = 0',
          'x² − 6x + m = 0 — one root',
          'The area problem',
        ],
        exampleIdeas: ['3; 5', '0; 4 and ±3/2', '1/3', 'no roots', 'm = 9', '7 m and 10 m'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Mistakes with signs, dividing, and standard form',
        keyPoints: [
          'Writing b² as negative when b is negative',
          'Dividing by x and losing the root x = 0',
          'Taking a, b, c before writing the equation in standard form',
        ],
        exampleIdeas: ['x² − 5x + 6: D = 1', '3x² = 12x', 'x² = 3x + 4'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull together the main formulas',
        keyPoints: [
          'For ax² + bx + c = 0 the discriminant is D = b² − 4ac.',
          'D > 0 — two roots x = (−b ± √D)/(2a), D = 0 — one, D < 0 — no real roots.',
          'Solve incomplete equations by factoring or by reducing to x² = k.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{property}
A product equals zero if and only if at least one of the factors equals zero:
\[ A \cdot B = 0 \iff A = 0 \ \text{or}\ B = 0. \]
\end{property}
\begin{example}
$(x - 2)(x + 5) = 0 \Rightarrow x = 2$ or $x = -5$.
\end{example}
\begin{property}
If $k > 0$, the equation $x^2 = k$ has two roots: $x = \pm\sqrt{k}$; if $k = 0$, one root: $x = 0$; if $k < 0$, no roots.
\end{property}`,
      steps: [
        {
          say: r`Hello! Today we're studying the most important topic of grade 8 algebra — quadratic equations and the discriminant. First, let's recall two old ideas. The first: if a product equals zero, then one of the factors must be zero.`,
          board: [
            { type: 'write', text: 'A product equal to zero', color: BLUE },
            { type: 'formula', latex: r`A \cdot B = 0 \iff A = 0\ \text{or}\ B = 0` },
            {
              type: 'write',
              text: r`$(x - 2)(x + 5) = 0 \Rightarrow x = 2$ or $x = -5$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The second: if x squared equals nine, then x is three or minus three. Both numbers squared give nine. And if there's a negative number on the right, for example x squared equals minus four, there are no roots, because a square is never negative.`,
          board: [
            { type: 'write', text: r`$x^2 = 9 \Rightarrow x = \pm 3$` },
            { type: 'write', text: r`$x^2 = 0 \Rightarrow x = 0$` },
            { type: 'write', text: r`$x^2 = -4$ — no roots`, color: RED },
          ],
        },
        {
          say: r`Let's check. What are all the roots of the equation x squared equals sixteen?`,
          board: [{ type: 'write', text: r`$x^2 = 16$`, color: RED }],
          check: {
            question: r`All the roots of $x^2 = 16$:`,
            choices: [r`$4$`, r`$\pm 4$`, r`$8$`, r`$\pm 8$`],
            answerIndex: 1,
            explanation: r`$4^2 = 16$ and $(-4)^2 = 16$, so $x = \pm 4$. Writing only $4$ means losing a root.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
The length of a rectangular garden is $3$ m more than its width, and its area is $70$ m$^2$. Find the dimensions of the garden.
\end{example}
If the width is $x$ m, then the length is $x + 3$ m and $x(x + 3) = 70$, that is,
\[ x^2 + 3x - 70 = 0. \]
This is not a linear equation: it contains $x^2$. The root of this equation can be guessed, but the roots of an equation like $x^2 + 3x - 5 = 0$ are not integers, and they can't be guessed. We need a general formula.`,
      steps: [
        {
          say: r`Now a real-life problem. The length of a garden is three meters more than its width, and its area is seventy square meters. What are its dimensions? If we call the width x, the length is x plus three, and the area is their product.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [5, -2],
                [5, 3],
                [-5, 3],
              ],
            },
            { type: 'write', text: r`Width $x$, length $x + 3$, $\ A = 70$`, color: BLUE },
            { type: 'formula', latex: r`x(x + 3) = 70 \ \Rightarrow\ x^2 + 3x - 70 = 0` },
          ],
        },
        {
          say: r`This equation has x squared — it's not linear. Here we could still guess the root, but in the equation x squared plus three x minus five equals zero, the roots are fractions with a square root. They can't be guessed. We need a formula that always works!`,
          board: [
            { type: 'write', text: r`$x^2 + 3x - 5 = 0$ — can't be guessed`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Using the special product formulas, let's complete the square on the left side.

$x^2 + 6x + 5 = 0$: $\ x^2 + 6x + 9 - 9 + 5 = 0$, $\ (x + 3)^2 = 4$, $\ x + 3 = \pm 2$, $\ x_1 = -1$, $x_2 = -5$.

$x^2 - 6x + 9 = 0$: $\ (x - 3)^2 = 0$, $\ x = 3$ — one root.

$x^2 - 4x + 7 = 0$: $\ (x - 2)^2 - 4 + 7 = 0$, $\ (x - 2)^2 = -3$ — no roots.

We can see that after completing the square, the number of roots is decided by \textbf{the sign of the number on the right side}.`,
      steps: [
        {
          say: r`Let's find the way ourselves. x squared plus six x plus five equals zero. Six x is two times x times three. If there were a nine, we'd get the square of the sum x plus three. Let's add and subtract nine — the equation doesn't change.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 + 6x + 5 = 0$`, color: BLUE },
            { type: 'write', text: r`$x^2 + 6x + 9 - 9 + 5 = 0$` },
            { type: 'write', text: r`$(x + 3)^2 = 4$` },
            {
              type: 'write',
              text: r`$x + 3 = \pm 2 \Rightarrow x_1 = -1,\ x_2 = -5$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Two more examples. x squared minus six x plus nine is already a perfect square, so there's one root: three. x squared minus four x plus seven — after completing the square, we get minus three on the right. A square is never negative — no roots. Look: the number on the right decided everything!`,
          board: [
            {
              type: 'write',
              text: r`$x^2 - 6x + 9 = 0 \Rightarrow (x - 3)^2 = 0 \Rightarrow x = 3$`,
            },
            {
              type: 'write',
              text: r`$x^2 - 4x + 7 = 0 \Rightarrow (x - 2)^2 = -3$ — none`,
              color: RED,
            },
            {
              type: 'write',
              text: 'Number on the right: $> 0$ — 2 roots, $= 0$ — 1, $< 0$ — none',
              color: BLUE,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now solve one yourself by completing the square: x squared plus two x minus three equals zero. Two x is two times x times one, so add and subtract one.`,
          board: [{ type: 'write', text: r`$x^2 + 2x - 3 = 0$`, color: RED }],
          check: {
            question: r`The roots of $x^2 + 2x - 3 = 0$:`,
            choices: [r`$1$ and $-3$`, r`$-1$ and $3$`, r`$1$ and $3$`, 'No roots'],
            answerIndex: 0,
            explanation: r`$(x + 1)^2 - 1 - 3 = 0$, $(x + 1)^2 = 4$, $x + 1 = \pm 2$: $x = 1$ or $x = -3$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
An equation of the form $ax^2 + bx + c = 0$, where $a$, $b$, $c$ are given numbers and $a \ne 0$, is called a \textbf{quadratic equation}. $a$ is the leading coefficient, $b$ is the second coefficient, and $c$ is the constant term.
\end{definition}
\begin{theorem}
Let $D = b^2 - 4ac$ (the \textbf{discriminant}). Then:
\begin{itemize}
\item if $D > 0$, the equation has two roots: $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$;
\item if $D = 0$, the equation has one root: $x = -\frac{b}{2a}$;
\item if $D < 0$, the equation has no real roots.
\end{itemize}
\end{theorem}
\begin{proof}
Divide the equation by $a \ne 0$ and complete the square:
\begin{align*}
x^2 + \frac{b}{a}x + \frac{c}{a} &= 0, \\
\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2} + \frac{c}{a} &= 0, \\
\left(x + \frac{b}{2a}\right)^2 &= \frac{b^2 - 4ac}{4a^2} = \frac{D}{4a^2}.
\end{align*}
$4a^2 > 0$, so the sign of the right side is the sign of $D$. If $D > 0$, then $x + \frac{b}{2a} = \pm\frac{\sqrt{D}}{2a}$; if $D = 0$, then $x = -\frac{b}{2a}$; if $D < 0$, a square cannot equal a negative number.
\end{proof}`,
      steps: [
        {
          say: r`Now the exact definition. a x squared plus b x plus c equals zero, where a is not zero, is a quadratic equation. Why must a not be zero? Because when a is zero, the x squared disappears and the equation becomes linear.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Quadratic equation', color: BLUE },
            { type: 'formula', latex: r`ax^2 + bx + c = 0, \quad a \ne 0` },
            {
              type: 'write',
              text: r`$a$ — leading coefficient, $b$ — second, $c$ — constant term`,
            },
          ],
        },
        {
          say: r`Now let's do the same with the general equation. Divide by a, then complete the square. b over a is two times b over two a. In the end, the right side is b squared minus four a c over four a squared. The number in the numerator is so important that it has its own name — the discriminant, meaning "the one that distinguishes".`,
          board: [
            { type: 'formula', latex: r`x^2 + \frac{b}{a}x + \frac{c}{a} = 0` },
            {
              type: 'formula',
              latex: r`\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}`,
            },
            { type: 'formula', latex: r`D = b^2 - 4ac` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The denominator four a squared is always positive, so D decides everything. D positive — two roots, zero — one, negative — no roots. You can see it on a graph too: the parabola crosses the axis at two points, touches it, or doesn't reach it at all.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}` },
            { type: 'box', color: RED },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 4*x + 3', color: GREEN },
            { type: 'plot', expr: 'x^2 - 4*x + 4', color: BLUE },
            { type: 'plot', expr: 'x^2 - 4*x + 6', color: GRAY },
            { type: 'write', text: r`$D > 0$: 2 roots, $\ D = 0$: 1, $\ D < 0$: none` },
          ],
        },
        {
          say: r`Let's check. Find the discriminant of the equation two x squared minus three x minus five equals zero. Careful: b equals minus three, c equals minus five.`,
          board: [{ type: 'write', text: r`$2x^2 - 3x - 5 = 0$: $\ D = \ ?$`, color: RED }],
          check: {
            question: r`The discriminant of $2x^2 - 3x - 5 = 0$:`,
            choices: ['$-31$', '$49$', '$31$', '$-49$'],
            answerIndex: 1,
            explanation: r`$D = (-3)^2 - 4 \cdot 2 \cdot (-5) = 9 + 40 = 49$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[the solving algorithm]
\begin{enumerate}
\item Write the equation in standard form: $ax^2 + bx + c = 0$.
\item Write down $a$, $b$, $c$ \textbf{with their signs}.
\item Compute $D = b^2 - 4ac$ and determine the number of roots.
\item Find the roots with the formula $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$.
\item Check (by substitution or with Vieta's formulas).
\end{enumerate}
\end{rule}
\begin{example}
$2x^2 - 3x - 5 = 0$: $D = 49$, $x_{1,2} = \frac{3 \pm 7}{4}$, $x_1 = 2.5$, $x_2 = -1$.
\end{example}
\textbf{Incomplete quadratic equations} ($b = 0$ or $c = 0$) are solved faster:
\[ ax^2 + bx = 0 \Rightarrow x(ax + b) = 0 \Rightarrow x = 0,\ x = -\frac{b}{a}; \qquad ax^2 + c = 0 \Rightarrow x^2 = -\frac{c}{a}. \]`,
      steps: [
        {
          say: r`Now the order of steps. First write the equation in standard form — all terms on the left, zero on the right. Then write down a, b, c with their signs, compute D, find the roots and check.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Algorithm', color: BLUE },
            { type: 'write', text: r`1) Standard form: $ax^2 + bx + c = 0$` },
            { type: 'write', text: r`2) $a, b, c$ — with signs` },
            { type: 'write', text: r`3) $D = b^2 - 4ac$` },
            {
              type: 'write',
              text: r`4) $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$ $\quad$ 5) Check`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's finish our example: D is forty-nine, and its square root is seven. Minus b is plus three. x one is three plus seven over four, that is, two point five. x two is three minus seven over four, that is, minus one. And for incomplete equations we don't need D: we factor or solve for x squared.`,
          board: [
            {
              type: 'formula',
              latex: r`x_{1,2} = \frac{3 \pm 7}{4}:\quad x_1 = 2.5,\ \ x_2 = -1`,
            },
            { type: 'underline', color: GREEN },
            {
              type: 'write',
              text: r`Incomplete: $ax^2 + bx = 0 \Rightarrow x(ax + b) = 0$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`Incomplete: $ax^2 + c = 0 \Rightarrow x^2 = -\frac{c}{a}$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Now solve one yourself using the algorithm: x squared minus five x plus six equals zero. Compute D and find the roots.`,
          board: [{ type: 'write', text: r`$x^2 - 5x + 6 = 0$`, color: RED }],
          check: {
            question: r`The roots of $x^2 - 5x + 6 = 0$:`,
            choices: [r`$-2$ and $-3$`, r`$1$ and $6$`, r`$2$ and $3$`, r`$-1$ and $6$`],
            answerIndex: 2,
            explanation: r`$D = 25 - 24 = 1$, $x = \frac{5 \pm 1}{2}$: $x_1 = 3$, $x_2 = 2$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$x^2 - 8x + 15 = 0$.
\end{example}
\begin{solution}
$D = 64 - 60 = 4$, $\ x = \frac{8 \pm 2}{2}$: $x_1 = 5$, $x_2 = 3$.
\end{solution}
\begin{example}
$3x^2 - 12x = 0$ and $4x^2 - 9 = 0$.
\end{example}
\begin{solution}
$3x(x - 4) = 0$: $x = 0$ or $x = 4$. $\quad x^2 = \frac{9}{4}$: $x = \pm\frac{3}{2}$.
\end{solution}
\begin{example}
$9x^2 - 6x + 1 = 0$ and $x^2 + x + 3 = 0$.
\end{example}
\begin{solution}
In the first, $D = 36 - 36 = 0$, $x = \frac{6}{18} = \frac{1}{3}$ (in fact, $(3x - 1)^2 = 0$). In the second, $D = 1 - 12 = -11 < 0$ — no roots.
\end{solution}
\begin{example}[exam level]
For what value of $m$ does the equation $x^2 - 6x + m = 0$ have one root?
\end{example}
\begin{solution}
One root $\iff D = 0$: $36 - 4m = 0$, $m = 9$. Then $(x - 3)^2 = 0$, $x = 3$.
\end{solution}
\begin{example}[the garden problem]
$x^2 + 3x - 70 = 0$.
\end{example}
\begin{solution}
$D = 9 + 280 = 289 = 17^2$, $x = \frac{-3 \pm 17}{2}$: $x_1 = 7$, $x_2 = -10$. A length cannot be negative, so the width is $7$ m and the length is $10$ m. Check: $7 \cdot 10 = 70$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first: x squared minus eight x plus fifteen. D is sixty-four minus sixty, that is, four. The roots are eight plus or minus two, over two: five and three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $x^2 - 8x + 15 = 0$`, color: BLUE },
            { type: 'write', text: r`$D = 64 - 60 = 4$, $\ x = \frac{8 \pm 2}{2}$` },
            { type: 'write', text: r`$x_1 = 5$, $\ x_2 = 3$`, color: GREEN },
          ],
        },
        {
          say: r`The second — incomplete equations. Three x squared minus twelve x: factor out three x — zero and four. Four x squared minus nine: x squared is nine fourths, x is plus or minus three halves.`,
          board: [
            {
              type: 'write',
              text: r`2) $3x^2 - 12x = 0 \Rightarrow 3x(x - 4) = 0$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x = 0$ or $x = 4$`, color: GREEN },
            {
              type: 'write',
              text: r`$4x^2 - 9 = 0 \Rightarrow x^2 = \frac{9}{4} \Rightarrow x = \pm\frac{3}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The third — the cases when D is zero and when D is negative. Nine x squared minus six x plus one: D is zero, one root — one third. x squared plus x plus three: D is minus eleven, no roots. Now you: how many roots does x squared minus four x plus five have?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $9x^2 - 6x + 1 = 0$: $\ D = 0$, $\ x = \frac{1}{3}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$x^2 + x + 3 = 0$: $\ D = -11 < 0$ — none`,
              color: RED,
            },
            { type: 'write', text: r`$x^2 - 4x + 5 = 0$: $\ ?$` },
          ],
          check: {
            question: r`How many real roots does $x^2 - 4x + 5 = 0$ have?`,
            choices: ['Two', 'One', 'None', 'Infinitely many'],
            answerIndex: 2,
            explanation: r`$D = 16 - 20 = -4 < 0$ — there are no real roots.`,
          },
        },
        {
          say: r`The fourth is a problem with a parameter — these come up often on the National Certificate exam. For what value of m does x squared minus six x plus m have one root? One root means D equals zero. Set up the equation and find m.`,
          board: [
            { type: 'write', text: r`4) $x^2 - 6x + m = 0$ — one root`, color: BLUE },
            { type: 'write', text: r`$D = 36 - 4m = 0$` },
          ],
          check: {
            question: r`For what value of $m$ does $x^2 - 6x + m = 0$ have one root?`,
            choices: ['$m = 6$', '$m = 9$', '$m = 36$', '$m = -9$'],
            answerIndex: 1,
            explanation: r`$36 - 4m = 0 \Rightarrow m = 9$; then $(x - 3)^2 = 0$, $x = 3$.`,
          },
        },
        {
          say: r`And finally, back to the garden problem. D is nine plus two hundred eighty, that is, two hundred eighty-nine, which is the square of seventeen. The roots are seven and minus ten. A length can't be negative, so the width is seven meters and the length is ten meters. Check: seven times ten is seventy!`,
          board: [
            { type: 'write', text: r`5) $x^2 + 3x - 70 = 0$`, color: BLUE },
            { type: 'write', text: r`$D = 9 + 280 = 289 = 17^2$` },
            {
              type: 'write',
              text: r`$x = \frac{-3 \pm 17}{2}$: $\ 7$ or $-10$ (rejected)`,
            },
            { type: 'write', text: 'Answer: 7 m and 10 m', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Writing $b^2$ as negative when $b$ is negative: for $x^2 - 5x + 6 = 0$, writing $D = -25 - 24$ is \emph{wrong}. $b = -5$, $b^2 = (-5)^2 = 25$, $D = 25 - 24 = 1$.
\end{remark}
\begin{remark}[mistake 2]
Dividing the equation by $x$: $3x^2 = 12x \Rightarrow 3x = 12 \Rightarrow x = 4$ is \emph{wrong}: the root $x = 0$ is lost. Correct: $3x(x - 4) = 0$, $x = 0$ or $x = 4$.
\end{remark}
\begin{remark}[mistake 3]
Taking the coefficients before writing the equation in standard form: for $x^2 = 3x + 4$, taking "$a = 1$, $b = 3$, $c = 4$" is \emph{wrong}. First $x^2 - 3x - 4 = 0$: $b = -3$, $c = -4$, $D = 25$, $x = 4$ or $x = -1$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first happens when b is negative. x squared minus five x plus six: b equals minus five, and its square is plus twenty-five! Many people write minus twenty-five, get a negative D and wrongly declare: "No roots."`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 - 5x + 6$: $\ D = -25 - 24$ ✗`, color: RED },
            { type: 'write', text: r`$D = (-5)^2 - 24 = 25 - 24 = 1$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake is dividing the equation by x. Three x squared equals twelve x. If you divide both sides by x, you're left with x equals four, but x equals zero was also a root! Don't divide by an expression with a variable — factor instead. The third mistake is taking a, b, c before writing the equation in standard form.`,
          board: [
            {
              type: 'write',
              text: r`$3x^2 = 12x \ |:x \Rightarrow x = 4$ ✗ (lost 0)`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$3x(x - 4) = 0 \Rightarrow x = 0,\ x = 4$ ✓`,
              color: GREEN,
            },
            { type: 'write', text: 'First move everything to the left!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's test ourselves. x squared equals three x plus four. First write it in standard form, then solve. What roots did you get?`,
          board: [{ type: 'write', text: r`$x^2 = 3x + 4$`, color: RED }],
          check: {
            question: r`The roots of $x^2 = 3x + 4$:`,
            choices: [r`$-4$ and $1$`, r`$4$ and $-1$`, 'No roots', r`$3$ and $4$`],
            answerIndex: 1,
            explanation: r`$x^2 - 3x - 4 = 0$, $D = 9 + 16 = 25$, $x = \frac{3 \pm 5}{2}$: $x = 4$ or $x = -1$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Quadratic equation: $ax^2 + bx + c = 0$, $a \ne 0$.
\item Discriminant: $D = b^2 - 4ac$.
\item $D > 0$: $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$; $\ D = 0$: $x = -\frac{b}{2a}$; $\ D < 0$: no real roots.
\item The formula comes from completing the square.
\item Incomplete equations: factoring or $x^2 = k$.
\end{itemize}
\textbf{Next topics:} Vieta's formulas, rational and biquadratic equations, and in grade 9 — the quadratic function and quadratic inequalities.`,
      steps: [
        {
          say: r`Let's sum up. We write a quadratic equation in standard form, compute the discriminant, and use its sign to find the roots. The formula isn't magic: it comes from completing the square. And incomplete equations are solved by a shorter path.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`D = b^2 - 4ac` },
            { type: 'formula', latex: r`x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}` },
            { type: 'write', text: r`$D > 0$: 2 roots, $\ D = 0$: 1, $\ D < 0$: none` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Next lesson we'll learn Vieta's formulas — they often help find roots mentally. And in grade 9, the graph of the quadratic function will show this equation in a picture. Now do the exercises, and each time write down a, b, c with their signs. Good luck!`,
          board: [
            { type: 'write', text: "Next: Vieta's formulas, the quadratic function" },
            {
              type: 'formula',
              latex: r`x_1 + x_2 = -\frac{b}{a},\quad x_1 x_2 = \frac{c}{a}`,
            },
          ],
        },
      ],
    },
  ],
};
