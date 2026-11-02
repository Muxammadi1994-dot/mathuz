import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 8. Quadratic equations: the discriminant, the quadratic formula, Vieta's theorem, parameter problems (linear inequality) — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s2',
  locale: 'en',
  grade: 8,
  plan: {
    title: "Quadratic equations: the discriminant and Vieta's theorem",
    objectives: [
      r`Rewrite a quadratic equation in the form $ax^2 + bx + c = 0$ and identify $a$, $b$ and $c$`,
      'Solve incomplete quadratic equations by factorising',
      'Use the discriminant to find the number of roots and apply the quadratic formula',
      "Find roots mentally with Vieta's theorem and evaluate symmetric expressions of the roots",
      'Solve a parameter problem by turning the condition into a linear inequality',
    ],
    prerequisites: [
      'Factorising polynomials',
      'Special product formulas',
      'Square roots',
      'Linear equations and inequalities',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: when a product equals zero',
        goal: 'Refresh the zero-product rule and factorising',
        keyPoints: ['AB = 0 ⇔ A = 0 or B = 0', '(x − 4)(x + 1) = 0 → 4 and −1'],
        exampleIdeas: ['(x − 4)(x + 1) = 0'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this? The area of a field',
        goal: 'Show that a real-life problem leads to a quadratic equation',
        keyPoints: [
          'The length is 3 m more than the width, the area is 40 m²',
          'x(x + 3) = 40 → x² + 3x − 40 = 0',
        ],
        exampleIdeas: ['width 5 m, length 8 m'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Quadratic equations and incomplete equations',
        goal: 'Definition, coefficients, solving incomplete equations',
        keyPoints: ['ax² + bx + c = 0, a ≠ 0', 'c = 0: x(ax + b) = 0', 'b = 0: x² = −c/a'],
        exampleIdeas: ['x² − 5x = 0 → 0; 5', 'x² − 9 = 0 → ±3', 'x² + 4 = 0 — no roots'],
      },
      {
        id: 'discriminant',
        kind: 'theorem',
        title: 'The discriminant and the quadratic formula',
        goal: 'Derive the formula by completing the square; the sign of D and its graphical meaning',
        keyPoints: [
          'D = b² − 4ac',
          'x = (−b ± √D)/(2a)',
          'D > 0 — two roots, D = 0 — one root, D < 0 — no roots',
          'On the graph: how many times the parabola crosses the x-axis',
        ],
        exampleIdeas: ['x² − 2x − 3, x² − 2x + 1, x² − 2x + 3'],
      },
      {
        id: 'vieta',
        kind: 'method',
        title: "Vieta's theorem",
        goal: 'The sum and product of the roots, the converse theorem, symmetric expressions',
        keyPoints: [
          'x² + px + q = 0: x₁ + x₂ = −p, x₁x₂ = q',
          'ax² + bx + c = 0: −b/a and c/a',
          'x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂',
        ],
        exampleIdeas: ['x² − 7x + 10 = 0 → 2 and 5', 'x₁² + x₂² = 29'],
      },
      {
        id: 'parameter',
        kind: 'method',
        title: 'A parameter problem: an inequality from the condition on D',
        goal: 'Turn a condition on the number of roots into a linear inequality and reverse the sign when dividing by a negative number',
        keyPoints: [
          'Two roots ⇔ D > 0',
          '36 − 4k > 0 ⇒ −4k > −36 ⇒ k < 9',
          'Dividing by a negative number reverses the inequality sign',
        ],
        exampleIdeas: ['x² − 6x + k = 0', 'x² + 4x + k = 0 → k < 4'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A ladder: formula → a ≠ 1 → a parabola and a line → Vieta → an unknown coefficient',
        keyPoints: [
          'x² − 5x + 6 = 0',
          '2x² + 3x − 2 = 0',
          'Intersection of y = x² − 3 and y = x − 1',
          '1/x₁ + 1/x₂',
          'One root is known: find p',
        ],
        exampleIdeas: ['2; 3', '1/2; −2', '(2, 1), (−1, −2)', '2/3', 'p = 1, x₂ = −4'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Taking b² to be negative when b is negative',
          'Vieta: taking the sum to be p instead of −p',
          'Dividing the equation by x and losing the root x = 0',
        ],
        exampleIdeas: ['x² − 4x − 5: D = 36', 'x² = 5x → 0 and 5'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together and link them to the next topics',
        keyPoints: [
          r`The roots of the quadratic equation $ax^2 + bx + c = 0$ are $x = \frac{-b \pm \sqrt{D}}{2a}$, where $D = b^2 - 4ac$ determines the number of roots.`,
          r`Vieta's theorem: $x_1 + x_2 = -\frac{b}{a}$, $x_1 x_2 = \frac{c}{a}$ — for finding roots mentally and evaluating symmetric expressions.`,
          'In parameter problems the condition on D gives an inequality; next topics: the quadratic function, quadratic inequalities and rational equations.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{property}
A product equals zero if at least one of the factors equals zero:
\[ A \cdot B = 0 \iff A = 0 \ \text{or}\ B = 0. \]
\end{property}
\begin{example}
Solve $(x - 4)(x + 1) = 0$.
\end{example}
\begin{solution}
$x - 4 = 0$ or $x + 1 = 0$, so $x = 4$ or $x = -1$.
\end{solution}`,
      steps: [
        {
          say: r`Hello! Today we meet the most famous equation in algebra — the quadratic equation. First, let's recall one simple but powerful rule: if a product equals zero, then one of the factors equals zero.`,
          board: [
            { type: 'write', text: 'When a product equals zero', color: BLUE },
            { type: 'formula', latex: r`A \cdot B = 0 \iff A = 0 \ \text{or}\ B = 0` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`For example, x minus 4 times x plus 1 equals zero. So either x minus 4 is zero, or x plus 1 is zero. Which numbers satisfy the equation? Choose your answer.`,
          board: [{ type: 'write', text: '$(x - 4)(x + 1) = 0$' }],
          check: {
            question: r`What are the roots of $(x - 4)(x + 1) = 0$?`,
            choices: ['$4$ and $-1$', '$-4$ and $1$', 'only $4$'],
            answerIndex: 0,
            explanation: r`$x - 4 = 0 \Rightarrow x = 4$; $x + 1 = 0 \Rightarrow x = -1$. We need both roots.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A rectangular field is $3$ m longer than it is wide, and its area is $40$ m$^2$. Find the dimensions of the field.
\end{example}
If the width is $x$ m, the length is $x + 3$ m and $x(x + 3) = 40$, that is
\[ x^2 + 3x - 40 = 0. \]
The unknown appears squared in this equation — it is not linear. Let's learn how to solve equations like this. (Answer: $x = 5$, the field is $5 \times 8$ m.)`,
      steps: [
        {
          say: r`Now a real-life problem. A field is 3 metres longer than it is wide, and its area is 40 square metres. How wide is it? Let's call the width x, so the length is x plus 3. The area is their product, and it equals 40.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [3, -2],
                [3, 3],
                [-5, 3],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'write', text: 'Width $= x$, length $= x + 3$, $A = 40$', color: BLUE },
            { type: 'write', text: '$x(x + 3) = 40$' },
          ],
        },
        {
          say: r`We expand the bracket and move all the terms to the left: x squared plus 3x minus 40 equals zero. This is not a linear equation — it has x squared in it. Equations like this are called quadratic equations, and today we'll learn how to solve them.`,
          board: [
            { type: 'write', text: '$x^2 + 3x - 40 = 0$', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
An equation of the form $ax^2 + bx + c = 0$ ($a \ne 0$) is called a \textbf{quadratic equation}; $a$ is the leading coefficient, $b$ is the second coefficient and $c$ is the constant term. If $a = 1$, the equation is called \textbf{monic} (reduced).
\end{definition}
If $b = 0$ or $c = 0$, the equation is called \textbf{incomplete}, and it is easy to solve:
\begin{itemize}
\item $c = 0$: $ax^2 + bx = 0 \Rightarrow x(ax + b) = 0 \Rightarrow x = 0$ or $x = -\frac{b}{a}$;
\item $b = 0$: $ax^2 + c = 0 \Rightarrow x^2 = -\frac{c}{a}$; if the right-hand side is positive, $x = \pm\sqrt{-\frac{c}{a}}$; if it is negative, there are no roots.
\end{itemize}
\begin{example}
$x^2 - 5x = 0 \Rightarrow x(x - 5) = 0 \Rightarrow x = 0$ or $x = 5$. \quad $x^2 - 9 = 0 \Rightarrow x = \pm 3$. \quad $x^2 + 4 = 0$ — no roots.
\end{example}`,
      steps: [
        {
          say: r`Definition: an equation of the form a x squared plus b x plus c equals zero is called a quadratic equation. Here a is not zero — otherwise x squared disappears and we are left with a linear equation. a is the leading coefficient, b is the second coefficient, and c is the constant term.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Quadratic equation', color: BLUE },
            { type: 'formula', latex: r`ax^2 + bx + c = 0, \quad a \ne 0` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`Rewrite $-2x^2 + 5 = 3x$ in the form $ax^2 + bx + c = 0$. What are $a$, $b$, $c$?`,
            choices: ['$-2$, $-3$, $5$', '$-2$, $3$, $5$', '$-2$, $5$, $3$'],
            answerIndex: 0,
            explanation: r`Move $3x$ to the left: $-2x^2 - 3x + 5 = 0$. So $a = -2$, $b = -3$, $c = 5$.`,
          },
        },
        {
          say: r`Sometimes b or c is zero — such equations are called incomplete, and we solve them without the formula. In x squared minus 5x equals zero, we take x outside the bracket: x times x minus 5. The roots are 0 and 5.`,
          board: [
            { type: 'write', text: '$c = 0$: $x^2 - 5x = 0$', color: BLUE },
            { type: 'write', text: '$x(x - 5) = 0$' },
            { type: 'write', text: '$x = 0$ or $x = 5$', color: GREEN },
          ],
        },
        {
          say: r`If b is zero: x squared minus 9 equals zero, so x squared is 9. There are two roots: plus 3 and minus 3 — don't forget the negative one! But x squared plus 4 equals zero has no roots, because a square can't be negative.`,
          board: [
            { type: 'write', text: r`$b = 0$: $x^2 - 9 = 0 \Rightarrow x = \pm 3$`, color: BLUE },
            { type: 'write', text: '$x^2 + 4 = 0$: no roots', color: RED },
          ],
        },
      ],
    },
    /* 4. discriminant */
    {
      materialLatex: r`Divide $ax^2 + bx + c = 0$ by $a$ and complete the square:
\[ x^2 + \frac{b}{a}x = -\frac{c}{a}, \qquad \left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}. \]
\begin{definition}
The number $D = b^2 - 4ac$ is called the \textbf{discriminant} of the quadratic equation.
\end{definition}
\begin{theorem}
\begin{itemize}
\item If $D > 0$, the equation has two roots: $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$;
\item if $D = 0$, it has one root: $x = -\frac{b}{2a}$;
\item if $D < 0$, it has no real roots.
\end{itemize}
\end{theorem}
\begin{remark}
Graphical meaning: the parabola $y = ax^2 + bx + c$ crosses the $x$-axis at two points when $D > 0$, touches it when $D = 0$, and does not meet it when $D < 0$. For example, $x^2 - 2x - 3$ ($D = 16$), $x^2 - 2x + 1$ ($D = 0$), $x^2 - 2x + 3$ ($D = -8$).
\end{remark}`,
      steps: [
        {
          say: r`Now let's derive the general formula. We divide the equation by a and move the constant term to the right. Then we complete the square on the left: we add the square of b over 2a to both sides.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`x^2 + \frac{b}{a}x = -\frac{c}{a}` },
            {
              type: 'formula',
              latex: r`\left(x + \frac{b}{2a}\right)^2 = \frac{b^2}{4a^2} - \frac{c}{a}`,
            },
            { type: 'formula', latex: r`\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}` },
          ],
        },
        {
          say: r`Look — everything depends on b squared minus 4ac in the numerator. We call it the discriminant and write it as D. If D is positive, we take the square root and arrive at the famous formula: minus b plus or minus the square root of D, all over 2a.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`D = b^2 - 4ac` },
            { type: 'formula', latex: r`x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The sign of D tells us the number of roots. Let's see it on the graph: for the blue parabola D is positive — it crosses the axis in two places. For the green parabola D is zero — it touches the axis at one point. For the red parabola D is negative — it doesn't meet the axis at all.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 2*x - 3', color: BLUE },
            { type: 'plot', expr: 'x^2 - 2*x + 1', color: GREEN },
            { type: 'plot', expr: 'x^2 - 2*x + 3', color: RED },
            { type: 'point', at: [-1, 0], label: '-1' },
            { type: 'point', at: [3, 0], label: '3' },
          ],
        },
        {
          say: r`So: D positive — two roots, D zero — one root, D negative — no roots. Now check for yourself: how many roots does x squared plus 2x plus 5 have?`,
          board: [
            { type: 'write', text: '$D > 0$ — 2 roots, $D = 0$ — 1 root', color: BLUE },
            { type: 'write', text: '$D < 0$ — no roots', color: BLUE },
          ],
          check: {
            question: r`How many roots does $x^2 + 2x + 5 = 0$ have?`,
            choices: ['No roots', 'One', 'Two'],
            answerIndex: 0,
            explanation: r`$D = 2^2 - 4 \cdot 1 \cdot 5 = 4 - 20 = -16 < 0$, so there are no roots.`,
          },
        },
      ],
    },
    /* 5. vieta */
    {
      materialLatex: r`\begin{theorem}[Vieta's theorem]
If the monic equation $x^2 + px + q = 0$ has roots $x_1$, $x_2$, then
\[ x_1 + x_2 = -p, \qquad x_1 x_2 = q. \]
In general, for $ax^2 + bx + c = 0$: $x_1 + x_2 = -\frac{b}{a}$, $x_1 x_2 = \frac{c}{a}$.
\end{theorem}
\begin{proof}
From the formula: $x_1 + x_2 = \frac{-b + \sqrt{D}}{2a} + \frac{-b - \sqrt{D}}{2a} = -\frac{b}{a}$, \quad $x_1 x_2 = \frac{b^2 - D}{4a^2} = \frac{4ac}{4a^2} = \frac{c}{a}$.
\end{proof}
\textbf{Converse theorem:} if $m + n = -p$ and $mn = q$, then $m$ and $n$ are the roots of $x^2 + px + q = 0$.
\begin{example}
$x^2 - 7x + 10 = 0$: the sum is $7$ and the product is $10$ — the roots are $2$ and $5$. Hence $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = 49 - 20 = 29$.
\end{example}`,
      steps: [
        {
          say: r`Now a wonderful theorem. If we add the two roots from the formula, the square roots of D cancel and we are left with minus b over a. If we multiply them, we get c over a. This is Vieta's theorem. For a monic equation, the sum is minus p and the product is q.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Vieta's theorem", color: BLUE },
            { type: 'formula', latex: r`x_1 + x_2 = -\frac{b}{a}, \qquad x_1 x_2 = \frac{c}{a}` },
            { type: 'box', color: RED },
            { type: 'write', text: '$x^2 + px + q = 0$: $x_1 + x_2 = -p$, $x_1x_2 = q$' },
          ],
        },
        {
          say: r`The theorem helps us solve equations in our heads. x squared minus 7x plus 10: which two numbers have a sum of 7 and a product of 10? That's right, 2 and 5! By the converse theorem, they really are the roots.`,
          board: [
            { type: 'write', text: '$x^2 - 7x + 10 = 0$', color: BLUE },
            { type: 'write', text: '$x_1 + x_2 = 7$, $x_1x_2 = 10$' },
            { type: 'write', text: '$x_1 = 2$, $x_2 = 5$', color: GREEN },
          ],
          check: {
            question: r`What are the roots of $x^2 - 9x + 14 = 0$?`,
            choices: ['$2$ and $7$', '$-2$ and $-7$', '$1$ and $14$', '$3$ and $6$'],
            answerIndex: 0,
            explanation: r`The sum is $9$ and the product is $14$: $2 + 7 = 9$, $2 \cdot 7 = 14$.`,
          },
        },
        {
          say: r`Vieta's theorem works even without finding the roots. For example, the sum of the squares of the roots: take the square of the sum and subtract twice the product. 49 minus 20 is 29. Check: 4 plus 25 is also 29!`,
          board: [
            { type: 'formula', latex: r`x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2` },
            { type: 'write', text: '$= 49 - 20 = 29$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 6. parameter */
    {
      materialLatex: r`An equation often contains a letter — a \textbf{parameter} — and we are asked for which values of it the equation has roots. Through the discriminant, the condition becomes an \emph{inequality}.
\begin{rule}
If we multiply or divide both sides of an inequality by a \textbf{negative} number, the inequality sign is \textbf{reversed}.
\end{rule}
\begin{example}
For which values of $k$ does $x^2 - 6x + k = 0$ have two roots?
\end{example}
\begin{solution}
$D = 36 - 4k > 0 \Rightarrow -4k > -36 \Rightarrow k < 9$ (we divided by the negative number $-4$ — the sign reversed). For $k = 9$ there is one root ($x = 3$), for $k > 9$ there are no roots.
\end{solution}`,
      steps: [
        {
          say: r`Now a problem that comes up very often in exams. For which values of k does x squared minus 6x plus k have two roots? Two roots means D is positive. Let's calculate D: 36 minus 4k.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$x^2 - 6x + k = 0$: two roots?', color: BLUE },
            { type: 'write', text: '$D = 36 - 4k > 0$' },
            { type: 'write', text: '$-4k > -36$' },
          ],
        },
        {
          say: r`Careful — this is the key moment! We divide both sides by minus 4. When we divide by a negative number, the inequality sign is reversed: greater than becomes less than. Answer: k is less than 9.`,
          board: [
            { type: 'write', text: r`$\div (-4)$ → the sign reverses!`, color: RED },
            { type: 'write', text: '$k < 9$', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check: when k is 9, the equation is x minus 3, squared — one root. When k is 10, D is minus 4 — no roots. So the answer makes sense. Now solve one yourself.`,
          board: [
            { type: 'write', text: '$k = 9$: $(x - 3)^2 = 0$ — one root' },
            { type: 'write', text: '$k = 10$: $D = -4$ — no roots' },
          ],
          check: {
            question: r`For which values of $k$ does $x^2 + 4x + k = 0$ have two roots?`,
            choices: ['$k < 4$', '$k > 4$', '$k < -4$', '$k > -4$'],
            answerIndex: 0,
            explanation: r`$D = 16 - 4k > 0 \Rightarrow -4k > -16 \Rightarrow k < 4$ (dividing by a negative number reverses the sign).`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Solve $x^2 - 5x + 6 = 0$.
\end{example}
\begin{solution}
$D = 25 - 24 = 1$, $x = \frac{5 \pm 1}{2}$: $x_1 = 3$, $x_2 = 2$.
\end{solution}
\begin{example}
Solve $2x^2 + 3x - 2 = 0$.
\end{example}
\begin{solution}
$D = 9 + 16 = 25$, $x = \frac{-3 \pm 5}{4}$: $x_1 = \frac{1}{2}$, $x_2 = -2$.
\end{solution}
\begin{example}
Find the points of intersection of the parabola $y = x^2 - 3$ and the line $y = x - 1$.
\end{example}
\begin{solution}
$x^2 - 3 = x - 1 \Rightarrow x^2 - x - 2 = 0 \Rightarrow (x - 2)(x + 1) = 0$. The points are $(2, 1)$ and $(-1, -2)$.
\end{solution}
\begin{example}
For the roots of $x^2 + 4x - 6 = 0$, find $\frac{1}{x_1} + \frac{1}{x_2}$.
\end{example}
\begin{solution}
$D = 16 + 24 = 40 > 0$. $\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1x_2} = \frac{-4}{-6} = \frac{2}{3}$.
\end{solution}
\begin{example}[exam level]
One root of $x^2 + px - 12 = 0$ is $3$. Find $p$ and the other root.
\end{example}
\begin{solution}
Vieta: $3 \cdot x_2 = -12 \Rightarrow x_2 = -4$; $3 + (-4) = -p \Rightarrow p = 1$. Check: $9 + 3 - 12 = 0$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. First: x squared minus 5x plus 6. a is one, b is minus five, c is six. D equals 25 minus 24, that is 1. The roots: five plus or minus one, over two — 3 and 2.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $x^2 - 5x + 6 = 0$', color: BLUE },
            { type: 'write', text: '$D = 25 - 24 = 1$' },
            { type: 'write', text: r`$x = \frac{5 \pm 1}{2}$: $x_1 = 3$, $x_2 = 2$`, color: GREEN },
          ],
        },
        {
          say: r`Second — here a is not one: 2x squared plus 3x minus 2. D equals 9 minus 4 times 2 times minus 2, that is 9 plus 16 — 25. Don't forget that the denominator is 2a, which is 4!`,
          board: [
            { type: 'write', text: '2) $2x^2 + 3x - 2 = 0$', color: BLUE },
            { type: 'write', text: '$D = 9 + 16 = 25$' },
            {
              type: 'write',
              text: r`$x = \frac{-3 \pm 5}{4}$: $x_1 = \frac{1}{2}$, $x_2 = -2$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`What are the roots of $x^2 - x - 12 = 0$?`,
            choices: ['$4$ and $-3$', '$-4$ and $3$', '$6$ and $-2$'],
            answerIndex: 0,
            explanation: r`$D = 1 + 48 = 49$, $x = \frac{1 \pm 7}{2}$: $4$ and $-3$. Check with Vieta: $4 + (-3) = 1$, $4 \cdot (-3) = -12$.`,
          },
        },
        {
          say: r`Third — with graphs. Where do the parabola y equals x squared minus 3 and the line y equals x minus 1 meet? We set the expressions equal: x squared minus x minus 2 equals zero. The roots are 2 and minus 1 — you can see the two intersection points on the board.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 3', color: BLUE },
            { type: 'plot', expr: 'x - 1', color: RED },
            { type: 'point', at: [2, 1], label: '(2, 1)' },
            { type: 'point', at: [-1, -2], label: '(-1, -2)' },
            {
              type: 'write',
              text: r`3) $x^2 - 3 = x - 1 \Rightarrow x^2 - x - 2 = 0$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Fourth — Vieta's theorem. For x squared plus 4x minus 6, we first make sure D is positive: 16 plus 24 — 40. Then we put the sum of the reciprocals over a common denominator: the sum divided by the product. Minus 4 over minus 6 — two thirds.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) $x^2 + 4x - 6 = 0$, $D = 40 > 0$', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 x_2} = \frac{-4}{-6} = \frac{2}{3}`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`And exam level: one root of x squared plus px minus 12 is 3. By Vieta, the product is minus 12, so the other root is minus 4. The sum is minus 1 — and it equals minus p, so p equals 1.`,
          board: [
            { type: 'write', text: '5) $x^2 + px - 12 = 0$, $x_1 = 3$', color: BLUE },
            { type: 'write', text: r`$3 \cdot x_2 = -12 \Rightarrow x_2 = -4$` },
            { type: 'write', text: r`$3 + (-4) = -p \Rightarrow p = 1$`, color: GREEN },
          ],
          check: {
            question: r`One root of $x^2 + px + 10 = 0$ is $2$. Find $p$.`,
            choices: ['$-7$', '$7$', '$5$', '$-5$'],
            answerIndex: 0,
            explanation: r`$2 \cdot x_2 = 10 \Rightarrow x_2 = 5$; $2 + 5 = -p \Rightarrow p = -7$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Taking $b^2$ to be negative when $b$ is negative. In $x^2 - 4x - 5 = 0$, $b = -4$ and $b^2 = 16$ (not negative!): $D = 16 + 20 = 36$, $x = \frac{4 \pm 6}{2}$, that is $5$ and $-1$.
\end{remark}
\begin{remark}[Mistake 2]
Taking the sum in Vieta's theorem to be $p$. In $x^2 - 7x + 10 = 0$, $x_1 + x_2 = -(-7) = 7$, not $-7$.
\end{remark}
\begin{remark}[Mistake 3]
Dividing the equation by the unknown. If we divide $x^2 = 5x$ by $x$, the root $x = 0$ is lost. Correct: $x^2 - 5x = 0$, $x(x - 5) = 0$, $x = 0$ or $x = 5$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. First: in x squared minus 4x minus 5, b is minus 4, and people write its square as minus 16. No! The square of a negative number is positive: 16. D equals 16 plus 20 — 36, and the roots are 5 and minus 1.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$x^2 - 4x - 5 = 0$', color: BLUE },
            { type: 'write', text: '$D = -16 + 20 = 4$ ✗', color: RED },
            { type: 'write', text: r`$D = 16 + 20 = 36$, $x = 5;\ -1$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Second mistake: mixing up the sign in Vieta's theorem. In x squared minus 7x plus 10, the sum of the roots is not minus 7 but 7 — we take p with the opposite sign. The product, though, is just q.`,
          board: [
            { type: 'write', text: '$x_1 + x_2 = -7$ ✗', color: RED },
            { type: 'write', text: '$x_1 + x_2 = -(-7) = 7$ ✓', color: GREEN },
          ],
        },
        {
          say: r`The third mistake is the most dangerous: dividing the equation by x. If we divide x squared equals 5x by x, only x equals 5 is left — the zero root is lost! The right way: move everything to the left and take x outside the bracket. Let's check.`,
          board: [
            { type: 'write', text: r`$x^2 = 5x$ → $\div x$ → $x = 5$ ✗`, color: RED },
            { type: 'write', text: '$x(x - 5) = 0$ → $x = 0$ or $x = 5$ ✓', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`What are all the roots of $3x^2 = 12x$?`,
            choices: ['$0$ and $4$', 'only $4$', '$0$ and $-4$', r`$\pm 2$`],
            answerIndex: 0,
            explanation: r`$3x^2 - 12x = 0 \Rightarrow 3x(x - 4) = 0 \Rightarrow x = 0$ or $x = 4$. Dividing by $x$ would lose the root $0$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Quadratic equation: $ax^2 + bx + c = 0$, $a \ne 0$; incomplete ones are solved by factorising.
\item $D = b^2 - 4ac$; $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$; $D > 0$ — two roots, $D = 0$ — one, $D < 0$ — none.
\item Vieta: $x_1 + x_2 = -\frac{b}{a}$, $x_1x_2 = \frac{c}{a}$.
\item In a parameter problem the condition on $D$ gives an inequality; dividing by a negative number reverses the sign.
\item Do not divide an equation by the unknown — you may lose a root.
\end{itemize}
\textbf{Next topics:} the quadratic function and its graph, quadratic inequalities, rational equations.`,
      steps: [
        {
          say: r`Let's sum up. The universal way to solve a quadratic equation is the discriminant: we calculate D, its sign tells us the number of roots, and the formula gives us the roots. Incomplete equations we solve faster by factorising.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`D = b^2 - 4ac, \quad x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}`,
            },
            { type: 'formula', latex: r`x_1 + x_2 = -\frac{b}{a}, \quad x_1x_2 = \frac{c}{a}` },
          ],
        },
        {
          say: r`Vieta's theorem is for mental solving and expressions in the roots, and the condition on D is for parameter problems — there, remember to reverse the sign when dividing by a negative number. Next topic: the quadratic function and the parabola. Good luck!`,
          board: [
            { type: 'write', text: 'Divide by a negative → the sign reverses', color: RED },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
