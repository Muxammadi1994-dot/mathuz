import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Digital SAT. Nonlinear equations: quadratics, radical equations, line–parabola systems — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-adv-nonlinear-eq-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Nonlinear Equations and Systems (Digital SAT)',
    objectives: [
      'Solve quadratic equations by square roots, by factoring and with the quadratic formula, choosing the fastest method',
      'Use the discriminant to decide how many real solutions an equation or a line–parabola system has',
      'Find the sum and product of the solutions without solving, using $-\\frac{b}{a}$ and $\\frac{c}{a}$',
      'Solve a system of a linear and a quadratic equation and interpret it as the intersection of a line and a parabola',
      'Avoid SAT traps: lost roots, the forgotten $\\pm$, extraneous solutions of radical equations',
    ],
    prerequisites: [
      'Factoring trinomials $x^2 + bx + c$',
      'Square roots',
      'Systems of linear equations',
      'Graphs of $y = x^2$ and of lines',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: factoring and the zero product property',
        goal: 'Refresh factoring of trinomials and the rule "if a product is zero, a factor is zero"',
        keyPoints: [
          '$x^2 + bx + c = (x + p)(x + q)$ with $p + q = b$, $pq = c$',
          'If $AB = 0$, then $A = 0$ or $B = 0$',
        ],
        exampleIdeas: ['$x^2 + 5x + 6 = (x + 2)(x + 3)$', '$x^2 - x - 12 = (x - 4)(x + 3)$'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why linear tools are not enough',
        goal: 'A projectile question leads to an equation with $x^2$ and two answers',
        keyPoints: [
          'Height of a ball $h = -5t^2 + 20t$',
          'A quadratic can have two solutions, and both can mean something',
        ],
        exampleIdeas: ['$-5t^2 + 20t = 0 \\Rightarrow t = 0$ or $t = 4$'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Quadratic equations and their roots',
        goal: 'Define a quadratic equation, its roots, and see the roots as $x$-intercepts of a parabola',
        keyPoints: [
          '$ax^2 + bx + c = 0$ with $a \\ne 0$',
          'Roots are the $x$-intercepts of $y = ax^2 + bx + c$',
          'A quadratic has 0, 1 or 2 real roots',
        ],
        exampleIdeas: ['$x^2 - 2x - 3 = 0$: roots $-1$ and $3$'],
      },
      {
        id: 'factoring',
        kind: 'method',
        title: 'Fast methods: square roots and factoring',
        goal: 'Solve $x^2 = k$, $(x - h)^2 = k$ and factorable quadratics in seconds',
        keyPoints: [
          '$x^2 = k \\Rightarrow x = \\pm\\sqrt{k}$',
          'Move everything to one side, factor, set each factor to zero',
          'Never divide by $x$: factor it out',
        ],
        exampleIdeas: [
          '$2x^2 = 50 \\Rightarrow x = \\pm 5$',
          '$(x - 3)^2 = 16 \\Rightarrow x = 7$ or $x = -1$',
          '$x^2 - 7x + 10 = 0 \\Rightarrow 2, 5$',
          '$3x^2 = 12x \\Rightarrow 0, 4$',
        ],
      },
      {
        id: 'formula',
        kind: 'method',
        title: 'The quadratic formula and the discriminant',
        goal: 'Use the formula when factoring fails and count solutions with $b^2 - 4ac$',
        keyPoints: [
          '$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$',
          '$D > 0$: two roots; $D = 0$: one; $D < 0$: no real roots',
          'Desmos: graph the left side and click the $x$-intercepts',
        ],
        exampleIdeas: [
          '$2x^2 - 3x - 2 = 0 \\Rightarrow 2, -\\frac{1}{2}$',
          '$x^2 - 4x + 1 = 0 \\Rightarrow 2 \\pm \\sqrt{3}$',
          '$x^2 - 6x + c = 0$ one solution $\\Rightarrow c = 9$',
        ],
      },
      {
        id: 'vieta',
        kind: 'theorem',
        title: 'Sum and product of the solutions',
        goal: 'Prove and use: the roots sum to $-\\frac{b}{a}$ and multiply to $\\frac{c}{a}$',
        keyPoints: [
          'Sum of roots $-\\frac{b}{a}$, product $\\frac{c}{a}$',
          'SAT asks for the sum: no need to solve',
        ],
        exampleIdeas: ['$2x^2 - 10x + 7 = 0$: sum $5$', '$3x^2 + 5x - 12 = 0$: product $-4$'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder: projectile → line–parabola system → radical equation → tangency parameter',
        keyPoints: [
          'Projectile height equation',
          'System of a line and a parabola, drawn',
          'Radical equation with an extraneous root',
          'Exactly one intersection: discriminant equals zero',
        ],
        exampleIdeas: [
          '$-5t^2 + 20t = 15 \\Rightarrow t = 1, 3$',
          '$y = x^2 - 3$, $y = 2x$: $(3, 6)$ and $(-1, -2)$',
          '$\\sqrt{x + 7} = x - 5 \\Rightarrow x = 9$',
          '$y = x^2$, $y = 2x + k$ tangent $\\Rightarrow k = -1$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the errors that cost points on nonlinear equations and how to avoid them',
        keyPoints: [
          'Dividing by $x$ loses the root $x = 0$',
          'Forgetting the negative square root',
          'Not checking radical equations for extraneous roots',
          'Sign of $-b$ in the formula when $b$ is negative',
        ],
        exampleIdeas: ['$3x^2 = 12x$', '$x^2 = 36$', '$\\sqrt{x + 7} = x - 5$'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the main ideas and the method-choice rule',
        keyPoints: [
          'A quadratic equation is solved by square roots, by factoring or by the formula $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$, and its roots are the $x$-intercepts of the parabola.',
          'The discriminant $b^2 - 4ac$ tells how many real solutions there are, and the solutions sum to $-\\frac{b}{a}$ and multiply to $\\frac{c}{a}$.',
          'To solve a line–parabola system set the expressions equal, and always check radical equations for extraneous roots.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`To factor a trinomial $x^2 + bx + c$, look for two numbers $p$ and $q$ with $p + q = b$ and $pq = c$; then $x^2 + bx + c = (x + p)(x + q)$.
\begin{example}
$x^2 + 5x + 6 = (x + 2)(x + 3)$, because $2 + 3 = 5$ and $2 \cdot 3 = 6$.
\end{example}
\begin{property}[zero product property]
If $A \cdot B = 0$, then $A = 0$ or $B = 0$.
\end{property}
\begin{remark}
The property works only for a product equal to \emph{zero}. From $(x - 1)(x - 2) = 6$ nothing follows about the separate factors.
\end{remark}`,
      steps: [
        {
          say: r`Welcome! Nonlinear equations are a core part of the Advanced Math domain of the Digital SAT, and they appear on every test. We start with two tools you already know. First, factoring: to factor $x^2 + 5x + 6$, find two numbers whose sum is 5 and product is 6 — that is 2 and 3.`,
          board: [
            { type: 'write', text: 'Factoring a trinomial', color: BLUE },
            { type: 'write', text: r`$x^2 + bx + c = (x + p)(x + q)$` },
            { type: 'write', text: r`$p + q = b$, $pq = c$` },
            { type: 'write', text: r`$x^2 + 5x + 6 = (x + 2)(x + 3)$`, color: GREEN },
          ],
        },
        {
          say: r`Second, the zero product property. If a product equals zero, at least one factor must be zero. This is the engine behind solving quadratics — but remember, it only works when the right side is exactly zero.`,
          board: [
            { type: 'write', text: r`$A \cdot B = 0 \Rightarrow A = 0$ or $B = 0$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: 'only when the product equals ZERO' },
          ],
        },
        {
          say: r`Quick warm-up. Factor $x^2 - x - 12$ in your head. You need two numbers with product $-12$ and sum $-1$. Which factorization is right?`,
          board: [{ type: 'write', text: r`$x^2 - x - 12 = \ ?$`, color: RED }],
          check: {
            question: r`Which is the factored form of $x^2 - x - 12$?`,
            choices: [
              r`$(x - 4)(x + 3)$`,
              r`$(x + 4)(x - 3)$`,
              r`$(x - 6)(x + 2)$`,
              r`$(x - 12)(x + 1)$`,
            ],
            answerIndex: 0,
            explanation: r`$-4 \cdot 3 = -12$ and $-4 + 3 = -1$. The choice $(x + 4)(x - 3)$ has the right product but the sum $+1$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A ball is thrown upward. Its height in meters after $t$ seconds is $h = -5t^2 + 20t$. When is the ball on the ground?
\end{example}
\begin{solution}
On the ground $h = 0$: $-5t^2 + 20t = 0$. Factor out $-5t$: $-5t(t - 4) = 0$, so $t = 0$ or $t = 4$. The ball leaves the ground at $t = 0$ and lands at $t = 4$ seconds.
\end{solution}
An equation with $x^2$ is \textbf{nonlinear}: it can have two solutions, and the context decides which ones are meaningful.`,
      steps: [
        {
          say: r`Here is a typical SAT model. A ball is thrown up, and its height after $t$ seconds is $h = -5t^2 + 20t$. When does it hit the ground? Linear tricks will not work — there is a $t^2$ in the equation.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Ball: height after t seconds', color: BLUE },
            { type: 'write', text: r`$h = -5t^2 + 20t$` },
            { type: 'write', text: r`ground: $h = 0$. When?` },
          ],
        },
        {
          say: r`Set $h = 0$ and factor out $-5t$: $-5t(t - 4) = 0$. By the zero product property, $t = 0$ or $t = 4$. Two answers — and both make sense: the start and the landing. That is the nature of nonlinear equations.`,
          board: [
            { type: 'write', text: r`$-5t^2 + 20t = 0$` },
            { type: 'write', text: r`$-5t(t - 4) = 0$` },
            { type: 'write', text: r`$t = 0$ (start) or $t = 4$ (landing)`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
A \textbf{quadratic equation} is an equation that can be written as
\[ ax^2 + bx + c = 0, \qquad a \ne 0. \]
Its solutions are called \textbf{roots}.
\end{definition}
The graph of $y = ax^2 + bx + c$ is a \textbf{parabola}. The roots of the equation are exactly the $x$-coordinates of the points where the parabola crosses the $x$-axis (where $y = 0$).
\begin{example}
$x^2 - 2x - 3 = 0$ factors as $(x + 1)(x - 3) = 0$, so the roots are $-1$ and $3$. The parabola $y = x^2 - 2x - 3$ crosses the $x$-axis at $(-1, 0)$ and $(3, 0)$.
\end{example}
\begin{remark}
A parabola can cross the $x$-axis twice, touch it once, or miss it: a quadratic equation has $2$, $1$ or $0$ real roots.
\end{remark}`,
      steps: [
        {
          say: r`Now the precise definition. A quadratic equation can be written as $ax^2 + bx + c = 0$ with $a$ not zero — otherwise it would just be linear. Its solutions are called roots.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Quadratic equation', color: BLUE },
            { type: 'formula', latex: r`ax^2 + bx + c = 0, \quad a \ne 0` },
            { type: 'box', color: RED },
            { type: 'write', text: 'solutions = roots' },
          ],
        },
        {
          say: r`Here is the picture that makes everything clear. This is the parabola $y = x^2 - 2x - 3$. The roots of $x^2 - 2x - 3 = 0$ are the points where $y = 0$ — where the graph crosses the $x$-axis: $x = -1$ and $x = 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 2*x - 3', color: BLUE },
            { type: 'point', at: [-1, 0], label: '-1' },
            { type: 'point', at: [3, 0], label: '3' },
            { type: 'write', text: r`$(x + 1)(x - 3) = 0$: roots $-1$, $3$`, color: GREEN },
          ],
        },
        {
          say: r`Think about the picture. Move this parabola up or down — how many times can it cross the $x$-axis? This answer tells you how many real solutions a quadratic equation can have.`,
          board: [{ type: 'write', text: 'roots = x-intercepts of the parabola', color: RED }],
          check: {
            question: r`How many real solutions can a quadratic equation $ax^2 + bx + c = 0$ have?`,
            choices: ['0, 1 or 2', 'Always exactly 2', '1 or 2, never 0', 'Any number'],
            answerIndex: 0,
            explanation: r`A parabola can cross the $x$-axis twice, touch it once at its vertex, or not reach it at all. So there are $2$, $1$ or $0$ real roots.`,
          },
        },
      ],
    },
    /* 4. square roots and factoring */
    {
      materialLatex: r`\begin{rule}[square roots]
If $x^2 = k$ with $k > 0$, then $x = \sqrt{k}$ or $x = -\sqrt{k}$. Likewise $(x - h)^2 = k$ gives $x - h = \pm\sqrt{k}$.
\end{rule}
\begin{example}
$2x^2 = 50 \Rightarrow x^2 = 25 \Rightarrow x = \pm 5$. \quad $(x - 3)^2 = 16 \Rightarrow x - 3 = \pm 4 \Rightarrow x = 7$ or $x = -1$.
\end{example}
\begin{rule}[factoring]
\begin{enumerate}
\item Move all terms to one side so that the other side is $0$.
\item Factor (common factor first, then the trinomial).
\item Set each factor equal to $0$ and solve.
\end{enumerate}
\end{rule}
\begin{example}
$x^2 - 7x + 10 = 0 \Rightarrow (x - 2)(x - 5) = 0 \Rightarrow x = 2$ or $x = 5$.
\end{example}
\begin{example}
$3x^2 = 12x \Rightarrow 3x^2 - 12x = 0 \Rightarrow 3x(x - 4) = 0 \Rightarrow x = 0$ or $x = 4$.
\end{example}
\begin{remark}
Never divide both sides by $x$: you would lose the root $x = 0$.
\end{remark}`,
      steps: [
        {
          say: r`The fastest case: no $x$-term at all. For $2x^2 = 50$, isolate $x^2$: $x^2 = 25$, so $x = 5$ or $x = -5$. Do not forget the minus! The same works for a perfect square: $(x - 3)^2 = 16$ gives $x - 3 = \pm 4$, so $x = 7$ or $x = -1$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Square roots: $x^2 = k \Rightarrow x = \pm\sqrt{k}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$2x^2 = 50 \Rightarrow x^2 = 25 \Rightarrow x = \pm 5$` },
            { type: 'write', text: r`$(x - 3)^2 = 16 \Rightarrow x - 3 = \pm 4$` },
            { type: 'write', text: r`$x = 7$ or $x = -1$`, color: GREEN },
          ],
        },
        {
          say: r`Next, factoring. Step one: get zero on one side. Step two: factor. Step three: set each factor to zero. For $x^2 - 7x + 10 = 0$: numbers with product 10 and sum $-7$ are $-2$ and $-5$, so the roots are 2 and 5.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Factoring: 0 on one side → factor → each = 0', color: BLUE },
            { type: 'write', text: r`$x^2 - 7x + 10 = 0$` },
            { type: 'write', text: r`$(x - 2)(x - 5) = 0$` },
            { type: 'write', text: r`$x = 2$ or $x = 5$`, color: GREEN },
          ],
        },
        {
          say: r`Watch this one: $3x^2 = 12x$. The tempting move is to divide by $x$ and get $x = 4$ — but that loses a root. Instead move $12x$ over and factor out $3x$: $3x(x - 4) = 0$, so $x = 0$ or $x = 4$.`,
          board: [
            { type: 'write', text: r`$3x^2 = 12x$` },
            { type: 'write', text: r`$3x^2 - 12x = 0 \Rightarrow 3x(x - 4) = 0$` },
            { type: 'write', text: r`$x = 0$ or $x = 4$ (never divide by $x$!)`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Your turn, SAT style: the question asks for the positive solution only. Factor $x^2 + 2x - 15$ and pick the right root.`,
          board: [{ type: 'write', text: r`$x^2 + 2x - 15 = 0$, positive solution?`, color: BLUE }],
          check: {
            question: r`What is the positive solution to $x^2 + 2x - 15 = 0$?`,
            choices: [r`$3$`, r`$5$`, r`$15$`, r`$2$`],
            answerIndex: 0,
            explanation: r`$5 \cdot (-3) = -15$ and $5 + (-3) = 2$, so $(x + 5)(x - 3) = 0$. The roots are $-5$ and $3$; the positive one is $3$.`,
          },
        },
      ],
    },
    /* 5. formula and discriminant */
    {
      materialLatex: r`\begin{theorem}[quadratic formula]
The roots of $ax^2 + bx + c = 0$ ($a \ne 0$) are
\[ x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}. \]
\end{theorem}
\begin{example}
Solve $2x^2 - 3x - 2 = 0$.
\end{example}
\begin{solution}
$a = 2$, $b = -3$, $c = -2$. Then $b^2 - 4ac = 9 + 16 = 25$ and
\[ x = \frac{3 \pm 5}{4}, \quad\text{so } x = 2 \text{ or } x = -\frac{1}{2}. \]
\end{solution}
\begin{definition}
The number $D = b^2 - 4ac$ is the \textbf{discriminant}.
\begin{itemize}
\item $D > 0$: two distinct real roots;
\item $D = 0$: exactly one real root (the vertex touches the $x$-axis);
\item $D < 0$: no real roots.
\end{itemize}
\end{definition}
\begin{example}
For what $c$ does $x^2 - 6x + c = 0$ have exactly one solution? We need $36 - 4c = 0$, so $c = 9$; indeed $x^2 - 6x + 9 = (x - 3)^2$.
\end{example}
\begin{remark}[Desmos]
Graph $y = $ (left side) in the built-in calculator and click the $x$-intercepts. The number of intercepts is the number of real solutions.
\end{remark}`,
      steps: [
        {
          say: r`When factoring does not come quickly, use the quadratic formula. It always works. Memorize it — the SAT reference sheet does not give it to you.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Quadratic formula', color: BLUE },
            { type: 'formula', latex: r`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Example: $2x^2 - 3x - 2 = 0$. Here $a = 2$, $b = -3$, $c = -2$. Careful with signs: $b^2 - 4ac = 9 + 16 = 25$, and minus $b$ is plus 3. So $x = \frac{3 \pm 5}{4}$: that is 2 or minus one half.`,
          board: [
            { type: 'write', text: r`$2x^2 - 3x - 2 = 0$: $a = 2,\ b = -3,\ c = -2$` },
            { type: 'write', text: r`$b^2 - 4ac = 9 + 16 = 25$` },
            {
              type: 'formula',
              latex: r`x = \frac{3 \pm 5}{4} \Rightarrow x = 2,\ x = -\frac{1}{2}`,
            },
          ],
        },
        {
          say: r`The expression under the root, $b^2 - 4ac$, is the discriminant. It tells you how many solutions there are without solving. Positive — two roots, zero — one root, negative — no real roots. SAT classic: $x^2 - 6x + c = 0$ has exactly one solution, so $36 - 4c = 0$ and $c = 9$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Discriminant $D = b^2 - 4ac$`, color: BLUE },
            { type: 'write', text: r`$D > 0$: two · $D = 0$: one · $D < 0$: none` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$x^2 - 6x + c = 0$, one solution: $36 - 4c = 0$` },
            { type: 'write', text: r`$c = 9$`, color: GREEN },
          ],
        },
        {
          say: r`Now you. How many real solutions does $x^2 + 2x + 5 = 0$ have? Compute the discriminant. And a pro tip: on test day you can confirm it in Desmos by graphing $y = x^2 + 2x + 5$ and counting the $x$-intercepts.`,
          board: [
            { type: 'write', text: r`$x^2 + 2x + 5 = 0$: how many solutions?`, color: BLUE },
            { type: 'write', text: 'Desmos: graph the left side, count x-intercepts' },
          ],
          check: {
            question: r`How many real solutions does $x^2 + 2x + 5 = 0$ have?`,
            choices: ['None', 'Exactly one', 'Exactly two', 'Infinitely many'],
            answerIndex: 0,
            explanation: r`$D = 2^2 - 4 \cdot 1 \cdot 5 = 4 - 20 = -16 < 0$, so there are no real solutions: the parabola lies entirely above the $x$-axis.`,
          },
        },
      ],
    },
    /* 6. sum and product */
    {
      materialLatex: r`\begin{theorem}[sum and product of roots]
If $r$ and $s$ are the roots of $ax^2 + bx + c = 0$, then
\[ r + s = -\frac{b}{a}, \qquad rs = \frac{c}{a}. \]
\end{theorem}
\begin{proof}
A quadratic with roots $r$ and $s$ factors as $a(x - r)(x - s) = ax^2 - a(r + s)x + ars$. Comparing coefficients with $ax^2 + bx + c$: $b = -a(r + s)$ and $c = ars$, which gives both formulas.
\end{proof}
\begin{example}
The sum of the solutions of $2x^2 - 10x + 7 = 0$ is $-\frac{-10}{2} = 5$ (the roots themselves are irrational).
\end{example}
\begin{remark}
The formulas also hold for a double root (count it twice). Check $D \ge 0$ if the question requires real solutions.
\end{remark}`,
      steps: [
        {
          say: r`A huge time-saver. Write the quadratic through its roots: $a(x - r)(x - s)$. Expanding gives $ax^2 - a(r + s)x + ars$. Compare with $ax^2 + bx + c$ and you get two formulas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a(x - r)(x - s) = ax^2 - a(r + s)x + ars$` },
            { type: 'write', text: r`compare with $ax^2 + bx + c$:` },
            { type: 'formula', latex: r`r + s = -\frac{b}{a}, \qquad rs = \frac{c}{a}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The SAT loves "what is the sum of the solutions". For $2x^2 - 10x + 7 = 0$ the roots are ugly irrational numbers, but their sum is simply minus $b$ over $a$: ten over two, which is 5. Five seconds instead of two minutes.`,
          board: [
            { type: 'write', text: r`$2x^2 - 10x + 7 = 0$: sum of solutions?`, color: BLUE },
            { type: 'write', text: r`$-\frac{b}{a} = -\frac{-10}{2} = 5$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Try the product. Watch the signs carefully: the product is $c$ over $a$, with no extra minus.`,
          board: [{ type: 'write', text: r`$3x^2 + 5x - 12 = 0$: product of roots?` }],
          check: {
            question: r`What is the product of the solutions of $3x^2 + 5x - 12 = 0$?`,
            choices: [r`$-4$`, r`$4$`, r`$-\frac{5}{3}$`, r`$-12$`],
            answerIndex: 0,
            explanation: r`$rs = \frac{c}{a} = \frac{-12}{3} = -4$. The choice $-\frac{5}{3}$ is the sum of the roots, not the product.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}[projectile]
The height of a ball is $h = -5t^2 + 20t$ meters. At what times is the ball $15$ meters high?
\end{example}
\begin{solution}
$-5t^2 + 20t = 15 \Rightarrow t^2 - 4t + 3 = 0 \Rightarrow (t - 1)(t - 3) = 0$, so $t = 1$ s (going up) and $t = 3$ s (coming down).
\end{solution}
\begin{example}[line and parabola]
Solve the system $y = x^2 - 3$, $y = 2x$.
\end{example}
\begin{solution}
At an intersection both $y$-values are equal:
\begin{align*}
x^2 - 3 &= 2x\\
x^2 - 2x - 3 &= 0\\
(x - 3)(x + 1) &= 0.
\end{align*}
So $x = 3$, $y = 6$ or $x = -1$, $y = -2$. The solutions are $(3, 6)$ and $(-1, -2)$.
\end{solution}
\begin{example}[radical equation]
Solve $\sqrt{x + 7} = x - 5$.
\end{example}
\begin{solution}
Square both sides: $x + 7 = x^2 - 10x + 25$, so $x^2 - 11x + 18 = 0$ and $(x - 2)(x - 9) = 0$. Check: $x = 9$ gives $\sqrt{16} = 4 = 9 - 5$ ✓; $x = 2$ gives $\sqrt{9} = 3$ but $2 - 5 = -3$ ✗. Squaring created the \textbf{extraneous} root $2$. Answer: $x = 9$.
\end{solution}
\begin{example}[SAT hard]
For what value of $k$ does the line $y = 2x + k$ intersect the parabola $y = x^2$ at exactly one point?
\end{example}
\begin{solution}
$x^2 = 2x + k \Rightarrow x^2 - 2x - k = 0$. Exactly one solution means $D = 4 + 4k = 0$, so $k = -1$. The line $y = 2x - 1$ is tangent to the parabola at $(1, 1)$.
\end{solution}`,
      steps: [
        {
          say: r`Example ladder. First rung: when is our ball 15 meters high? Set $-5t^2 + 20t = 15$, move everything to one side and divide by $-5$: $t^2 - 4t + 3 = 0$. It factors as $(t - 1)(t - 3)$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $-5t^2 + 20t = 15$`, color: BLUE },
            { type: 'write', text: r`$-5t^2 + 20t - 15 = 0 \quad | \div (-5)$` },
            { type: 'write', text: r`$t^2 - 4t + 3 = 0 \Rightarrow (t - 1)(t - 3) = 0$` },
            { type: 'write', text: r`$t = 1$ s (up) and $t = 3$ s (down)`, color: GREEN },
          ],
        },
        {
          say: r`Second: a system with a quadratic, $y = x^2 - 3$ and $y = 2x$. At an intersection the $y$-values are equal, so set the right sides equal: $x^2 - 3 = 2x$. Move everything left: $x^2 - 2x - 3 = 0$, so $x = 3$ or $x = -1$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $y = x^2 - 3$, $y = 2x$`, color: BLUE },
            { type: 'write', text: r`$x^2 - 3 = 2x$` },
            { type: 'write', text: r`$x^2 - 2x - 3 = 0 \Rightarrow (x - 3)(x + 1) = 0$` },
            { type: 'write', text: r`$x = 3,\ y = 6$ or $x = -1,\ y = -2$`, color: GREEN },
          ],
        },
        {
          say: r`Here is the picture: the parabola in blue, the line in red. They cross at exactly the two points we found, $(3, 6)$ and $(-1, -2)$. Remember: solving a system always means finding intersection points — exactly as with two lines.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 3', color: BLUE },
            { type: 'plot', expr: '2*x', color: RED },
            { type: 'point', at: [3, 6], label: '(3, 6)' },
            { type: 'point', at: [-1, -2], label: '(-1, -2)' },
          ],
          check: {
            question: r`The graphs of $y = x^2 + 1$ and $y = x + 3$ intersect at two points. What is the greater $x$-coordinate of the intersection points?`,
            choices: [r`$2$`, r`$-1$`, r`$3$`, r`$5$`],
            answerIndex: 0,
            explanation: r`$x^2 + 1 = x + 3 \Rightarrow x^2 - x - 2 = 0 \Rightarrow (x - 2)(x + 1) = 0$. The $x$-coordinates are $2$ and $-1$; the greater is $2$. ($5$ is the $y$-coordinate of that point.)`,
          },
        },
        {
          say: r`Third rung: a radical equation, $\sqrt{x + 7} = x - 5$. To remove the root, square both sides. That gives $x + 7 = x^2 - 10x + 25$, so $x^2 - 11x + 18 = 0$, and the candidates are 2 and 9.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $\sqrt{x + 7} = x - 5$`, color: BLUE },
            { type: 'write', text: r`square: $x + 7 = x^2 - 10x + 25$` },
            { type: 'write', text: r`$x^2 - 11x + 18 = 0 \Rightarrow (x - 2)(x - 9) = 0$` },
            { type: 'write', text: r`candidates: $x = 2$, $x = 9$` },
          ],
        },
        {
          say: r`But squaring can create fake solutions, so we must check both in the ORIGINAL equation. For 9: root of 16 is 4, and $9 - 5 = 4$ — correct. For 2: root of 9 is 3, but $2 - 5 = -3$ — wrong! So 2 is extraneous and the only answer is 9. The SAT puts 2 among the choices on purpose.`,
          board: [
            { type: 'write', text: r`$x = 9$: $\sqrt{16} = 4 = 9 - 5$ ✓`, color: GREEN },
            { type: 'write', text: r`$x = 2$: $\sqrt{9} = 3 \ne -3$ ✗ extraneous`, color: RED },
            { type: 'write', text: r`answer: $x = 9$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Top rung, SAT-hard: when does the line $y = 2x + k$ meet the parabola $y = x^2$ at exactly one point? Set them equal and move everything to one side — you get a quadratic in $x$. "Exactly one point" means the discriminant is zero. Find $k$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $y = x^2$, $y = 2x + k$: exactly one point`, color: BLUE },
            { type: 'write', text: r`$x^2 - 2x - k = 0$, need $D = 0$` },
          ],
          check: {
            question: r`For what value of $k$ does the line $y = 2x + k$ intersect the parabola $y = x^2$ at exactly one point?`,
            choices: [r`$-1$`, r`$1$`, r`$0$`, r`$-4$`],
            answerIndex: 0,
            explanation: r`$x^2 - 2x - k = 0$ has $D = (-2)^2 - 4 \cdot 1 \cdot (-k) = 4 + 4k$. Setting $4 + 4k = 0$ gives $k = -1$: the line $y = 2x - 1$ touches the parabola at $(1, 1)$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: dividing by the variable]
From $3x^2 = 12x$ dividing by $x$ gives only $x = 4$. Correct: $3x(x - 4) = 0$, so $x = 0$ or $x = 4$.
\end{remark}
\begin{remark}[mistake 2: the forgotten $\pm$]
$x^2 = 36$ has two solutions, $x = 6$ and $x = -6$. Only $\sqrt{36}$ itself equals $6$; the \emph{equation} has both roots.
\end{remark}
\begin{remark}[mistake 3: no check after squaring]
Squaring both sides can create extraneous roots. Always substitute the candidates into the original radical equation.
\end{remark}
\begin{remark}[mistake 4: the sign of $-b$]
For $x^2 - 8x + 12 = 0$ we have $b = -8$, so $-b = 8$, not $-8$: $x = \frac{8 \pm \sqrt{64 - 48}}{2} = \frac{8 \pm 4}{2}$, that is $6$ or $2$.
\end{remark}`,
      steps: [
        {
          say: r`Now the traps that cost students points. Trap one: dividing by $x$. From $3x^2 = 12x$, a student divides by $x$ and answers 4 — the root zero is lost. Trap two: $x^2 = 36$ gives only 6 — but $-6$ squared is also 36.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3x^2 = 12x \Rightarrow x = 4$ ✗`, color: RED },
            { type: 'write', text: r`$3x(x - 4) = 0 \Rightarrow x = 0, 4$ ✓`, color: GREEN },
            { type: 'write', text: r`$x^2 = 36 \Rightarrow x = 6$ ✗`, color: RED },
            { type: 'write', text: r`$x = \pm 6$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Trap three: forgetting to check a radical equation after squaring — we saw it with the fake root 2. Trap four: the sign of $-b$. In $x^2 - 8x + 12 = 0$, $b$ is $-8$, so $-b$ is plus 8. The roots are $\frac{8 \pm 4}{2}$, that is 6 and 2.`,
          board: [
            { type: 'write', text: 'squared both sides? → check in the original!', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$x^2 - 8x + 12 = 0$: $b = -8$, $-b = +8$` },
            { type: 'write', text: r`$x = \frac{8 \pm 4}{2} = 6$ or $2$`, color: GREEN },
          ],
        },
        {
          say: r`Let us see if you can resist a trap. This one combines squaring with a check. Solve it carefully and keep only real solutions of the original equation.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\sqrt{2x + 3} = x$`, color: BLUE },
          ],
          check: {
            question: r`What is the solution set of $\sqrt{2x + 3} = x$?`,
            choices: [r`$\{3\}$`, r`$\{3, -1\}$`, r`$\{-1\}$`, r`$\{1, 3\}$`],
            answerIndex: 0,
            explanation: r`Squaring: $2x + 3 = x^2$, so $x^2 - 2x - 3 = 0$ and $x = 3$ or $x = -1$. Check: $\sqrt{9} = 3$ ✓, but $\sqrt{1} = 1 \ne -1$ ✗. Only $x = 3$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item A quadratic equation $ax^2 + bx + c = 0$ has $0$, $1$ or $2$ real roots: the $x$-intercepts of the parabola.
\item Method choice: no $x$-term → square roots ($\pm$!); easy factors → factoring; otherwise → $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$.
\item Discriminant $D = b^2 - 4ac$: positive — two roots, zero — one, negative — none.
\item Sum of roots $-\frac{b}{a}$, product $\frac{c}{a}$.
\item Line–parabola system: set the expressions equal and solve the quadratic; the solutions are intersection points.
\item After squaring, check every candidate in the original equation.
\end{itemize}
\textbf{Next topic:} nonlinear functions — vertex, maximum and minimum of quadratics, and exponential growth and decay.`,
      steps: [
        {
          say: r`Let us sum up. Choose the method in seconds: no $x$-term — square roots, with plus or minus; easy factors — factoring; otherwise — the formula. The discriminant counts the solutions, and minus $b$ over $a$ and $c$ over $a$ give their sum and product.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`no $x$-term → $\pm\sqrt{\ }$; factors → factor` },
            { type: 'write', text: r`else: $x = \frac{-b \pm \sqrt{D}}{2a}$, $D = b^2 - 4ac$` },
            { type: 'write', text: r`sum $-\frac{b}{a}$, product $\frac{c}{a}$` },
          ],
        },
        {
          say: r`For a line and a parabola, set the expressions equal — the solutions are the intersection points. And after squaring, always check in the original equation. Next time we study nonlinear functions: vertices, maximums and exponential growth. Great work!`,
          board: [
            { type: 'write', text: 'system: set equal → intersection points' },
            { type: 'write', text: 'squared? → check every candidate', color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
