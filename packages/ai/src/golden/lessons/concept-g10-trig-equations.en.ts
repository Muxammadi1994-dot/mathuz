import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** The unit circle is drawn on the board with a radius of 4 squares (1 unit = 4 squares). */
const U = 4;
const on = (deg: number): P => [
  Math.round(U * Math.cos((deg * Math.PI) / 180) * 100) / 100,
  Math.round(U * Math.sin((deg * Math.PI) / 180) * 100) / 100,
];
const unitCircle = () => [
  { type: 'axes' as const },
  { type: 'circle' as const, center: [0, 0] as P, r: U },
];

/** Grade 10. Concept lesson: basic trigonometric equations and equations that reduce to them — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s1',
  conceptId: 'g10-trig-equations',
  locale: 'en',
  grade: 10,
  plan: {
    title: 'Trigonometric Equations',
    objectives: [
      'Show the solutions of sin x = a, cos x = a, tan x = a on the unit circle',
      'Know the definitions of arcsine, arccosine and arctangent and the general solution formulas',
      'Justify that sin x = a and cos x = a have no solutions when |a| > 1',
      'Reduce an equation to a quadratic using a substitution and the identity sin²x + cos²x = 1',
      'List the roots on a given interval',
    ],
    prerequisites: [
      'The unit circle, radian measure',
      'Values of the trigonometric functions of the special angles',
      'The Pythagorean identity',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the unit circle',
        goal: 'Review sin and cos as the coordinates of a point on the circle; periodicity',
        keyPoints: ['cos α = x, sin α = y', 'Period 2π: sin(α + 2πn) = sin α'],
        exampleIdeas: ['cos(2π/3) = −1/2'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'When is the Ferris wheel car at this height?',
        goal: 'Show that a trigonometric equation has infinitely many solutions',
        keyPoints: ['sin x = 1/2: π/6, 5π/6, 13π/6 …'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Two points on the circle',
        goal: 'Notice that the line y = 1/2 meets the circle at two points, and the period is added',
        keyPoints: ['π/6 and π − π/6', '+ 2πn', 'cos x = 1/2: ±π/3'],
        exampleIdeas: ['The roots of cos x = 1/2 on [0, 2π)'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Arcsine, arccosine, arctangent and the formulas',
        goal: 'Definitions and the general solution formulas; special cases',
        keyPoints: [
          'arcsin a ∈ [−π/2, π/2], arccos a ∈ [0, π], arctan a ∈ (−π/2, π/2)',
          'sin x = a: x = (−1)ⁿ arcsin a + πn',
          'cos x = a: x = ± arccos a + 2πn',
          'tan x = a: x = arctan a + πn',
          '|a| > 1 — no solutions',
        ],
        exampleIdeas: ['sin x = 2'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Simplifying harder equations',
        goal: 'Three types: the argument kx, equations reducible to quadratics, homogeneous equations',
        keyPoints: ['sin kx = a: find kx first', 't = sin x, |t| ≤ 1', 'sin x = cos x → tan x = 1'],
        exampleIdeas: ['tan x = √3'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Basic → argument 2x → quadratic → with the identity → roots on an interval',
        keyPoints: [
          '2cos x − 1 = 0',
          'sin 2x = 1',
          '2sin²x − sin x − 1 = 0',
          '2cos²x + 3sin x − 3 = 0',
          '2cos²x − cos x − 1 = 0, [0, 2π]',
        ],
        exampleIdeas: [
          '±π/3 + 2πn',
          'π/4 + πn',
          'π/2 + 2πn; (−1)ⁿ⁺¹π/6 + πn',
          'π/2 + 2πn; (−1)ⁿπ/6 + πn',
          '4 roots',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Losing the second family, dividing the period wrongly, not checking |t| ≤ 1',
        keyPoints: [
          'sin x = 1/2 → only π/6 + 2πn',
          'sin 2x = 1 → x = π/4 + 2πn',
          'Looking for solutions of cos x = 1.5',
        ],
        exampleIdeas: ['cos x = −1/2 → ±2π/3 + 2πn'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the formulas together',
        keyPoints: [
          'sin x = a: (−1)ⁿ arcsin a + πn; cos x = a: ± arccos a + 2πn; tan x = a: arctan a + πn.',
          'For |a| > 1 the equations sin x = a, cos x = a have no solutions.',
          'A harder equation — reduce it to a basic one with a substitution.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The point of the unit circle corresponding to the angle $\alpha$ has coordinates $(\cos\alpha, \sin\alpha)$; $\ \tan\alpha = \frac{\sin\alpha}{\cos\alpha}$. Therefore $-1 \le \sin\alpha \le 1$, $\ -1 \le \cos\alpha \le 1$.

After a full turn the point returns to its place: $\sin(\alpha + 2\pi n) = \sin\alpha$, $\cos(\alpha + 2\pi n) = \cos\alpha$, $n \in \mathbb{Z}$; the period of the tangent is $\pi$.
\begin{example}
$\sin\frac{\pi}{6} = \frac{1}{2}$, $\ \cos\frac{\pi}{3} = \frac{1}{2}$, $\ \cos\frac{2\pi}{3} = -\frac{1}{2}$, $\ \tan\frac{\pi}{4} = 1$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we'll solve trigonometric equations — one of the favorite topics of the National Certificate exam. First, let's recall the unit circle: the x-coordinate of the point corresponding to an angle is the cosine, and the y-coordinate is the sine. That's why both lie between minus one and one.`,
          board: [
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: on(30), color: RED },
            { type: 'line', from: on(30), to: [on(30)[0], 0], color: BLUE },
            { type: 'point', at: on(30), label: '(cos α, sin α)' },
            { type: 'write', text: r`$\cos\alpha = x$, $\ \sin\alpha = y$`, color: BLUE },
            {
              type: 'write',
              text: r`$-1 \le \sin\alpha \le 1$, $\ -1 \le \cos\alpha \le 1$`,
              color: RED,
            },
          ],
        },
        {
          say: r`One more important fact is periodicity. If we turn the point through a full turn, that is, two pi, it returns to its place: the sine and the cosine don't change. And the period of the tangent is pi. Also recall the basic values: the sine of pi over six is one half, the cosine of pi over three is one half.`,
          board: [
            { type: 'write', text: r`$\sin(\alpha + 2\pi n) = \sin\alpha$, $\ n \in \mathbb{Z}$` },
            { type: 'write', text: r`$\tan(\alpha + \pi n) = \tan\alpha$` },
            {
              type: 'write',
              text: r`$\sin\frac{\pi}{6} = \frac{1}{2}$, $\ \cos\frac{\pi}{3} = \frac{1}{2}$, $\ \tan\frac{\pi}{4} = 1$`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check. What is the cosine of two pi over three? This angle is in the second quadrant — don't forget the sign.`,
          board: [{ type: 'write', text: r`$\cos\frac{2\pi}{3} = \ ?$`, color: RED }],
          check: {
            question: r`What is $\cos\frac{2\pi}{3}$?`,
            choices: [
              r`$\frac{1}{2}$`,
              r`$-\frac{1}{2}$`,
              r`$\frac{\sqrt{3}}{2}$`,
              r`$-\frac{\sqrt{3}}{2}$`,
            ],
            answerIndex: 1,
            explanation: r`$\frac{2\pi}{3} = 120^\circ$ — quadrant II, the cosine is negative: $\cos 120^\circ = -\cos 60^\circ = -\frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`The height of a Ferris wheel car relative to the center is $h = R\sin x$, where $x$ is the angle of rotation. When will the car be at a height of half the radius? $\sin x = \frac{1}{2}$. There is more than one answer: at $x = \frac{\pi}{6}$ (on the way up), at $x = \frac{5\pi}{6}$ (on the way down), and then again after every full turn: $\frac{13\pi}{6}$, $\frac{17\pi}{6}$, … How can we write all the solutions?`,
      steps: [
        {
          say: r`Now a problem. A Ferris wheel is turning, and the height of a car relative to the center is the radius times sine x. When will the car be at a height of half the radius? Sine x equals one half. We know one answer: pi over six, that is, thirty degrees.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$h = R\sin x$, $\ h = \frac{R}{2}$ → $\ \sin x = \frac{1}{2}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x = \frac{\pi}{6}$ — on the way up` },
          ],
        },
        {
          say: r`But on the way down the car passes the same height too — at five pi over six. Then the wheel makes another turn, and everything repeats: thirteen pi over six, seventeen pi over six, and so on. There are infinitely many solutions! How can we write them all?`,
          board: [
            { type: 'write', text: r`$x = \frac{5\pi}{6}$ — on the way down` },
            {
              type: 'write',
              text: r`$\frac{13\pi}{6}$, $\ \frac{17\pi}{6}$, $\ \ldots$ — infinitely many!`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$\sin x = \frac{1}{2}$ means points with $y$-coordinate $\frac{1}{2}$. The line $y = \frac{1}{2}$ meets the unit circle at two points: $x = \frac{\pi}{6}$ and $x = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$. To each we add any whole number of full turns:
\[ x = \frac{\pi}{6} + 2\pi n, \qquad x = \frac{5\pi}{6} + 2\pi n, \quad n \in \mathbb{Z}. \]
For $\cos x = \frac{1}{2}$, the vertical line $x = \frac{1}{2}$ meets the circle at the points $\frac{\pi}{3}$ and $-\frac{\pi}{3}$: $x = \pm\frac{\pi}{3} + 2\pi n$.`,
      steps: [
        {
          say: r`Let's look for the answer on the circle. The sine is the y-coordinate, so let's draw the line y equals one half. It meets the circle at two points: on the right, pi over six; on the left, pi minus pi over six, that is, five pi over six. These points are symmetric about the y-axis.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [-6, 2], to: [6, 2], color: RED },
            { type: 'point', at: on(30), label: 'π/6' },
            { type: 'point', at: on(150), label: '5π/6' },
            { type: 'line', from: [0, 0], to: on(30), color: BLUE },
            { type: 'line', from: [0, 0], to: on(150), color: BLUE },
            {
              type: 'write',
              text: r`$\sin x = \frac{1}{2}$: $\ \frac{\pi}{6}$ and $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$`,
            },
          ],
        },
        {
          say: r`To each point we add any number of full turns: two pi n, where n is any integer. We get two families of solutions. And for the cosine we draw the vertical line x equals one half. It meets the circle at the points pi over three and minus pi over three — they're symmetric about the x-axis.`,
          board: [
            {
              type: 'write',
              text: r`$x = \frac{\pi}{6} + 2\pi n$, $\ x = \frac{5\pi}{6} + 2\pi n$, $\ n \in \mathbb{Z}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
            {
              type: 'write',
              text: r`$\cos x = \frac{1}{2}$: $\ x = \pm\frac{\pi}{3} + 2\pi n$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Now on your own: find the roots of the equation cosine x equals one half on the interval from zero to two pi. How is the point minus pi over three written on this interval?`,
          board: [
            ...unitCircle(),
            { type: 'line', from: [2, -6], to: [2, 6], color: RED },
            { type: 'point', at: on(60), label: 'π/3' },
            { type: 'point', at: on(-60), label: '?' },
          ],
          check: {
            question: r`The roots of $\cos x = \frac{1}{2}$ on $[0, 2\pi)$:`,
            choices: [
              r`$\frac{\pi}{3}$ and $\frac{2\pi}{3}$`,
              r`$\frac{\pi}{3}$ and $\frac{5\pi}{3}$`,
              r`$\frac{\pi}{6}$ and $\frac{5\pi}{6}$`,
              r`only $\frac{\pi}{3}$`,
            ],
            answerIndex: 1,
            explanation: r`$-\frac{\pi}{3} + 2\pi = \frac{5\pi}{3}$. The roots: $\frac{\pi}{3}$ and $\frac{5\pi}{3}$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
Let $|a| \le 1$. $\arcsin a$ is the number in the interval $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ whose sine is $a$; $\arccos a$ is the number in the interval $[0, \pi]$ whose cosine is $a$. For any $a$, $\arctan a$ is the number in the interval $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ whose tangent is $a$.
\end{definition}
\begin{theorem}[solutions of the basic equations]
$n \in \mathbb{Z}$:
\begin{itemize}
\item $\sin x = a$, $|a| \le 1$: $\ x = (-1)^n \arcsin a + \pi n$;
\item $\cos x = a$, $|a| \le 1$: $\ x = \pm\arccos a + 2\pi n$;
\item $\tan x = a$: $\ x = \arctan a + \pi n$.
\end{itemize}
For $|a| > 1$ the equations $\sin x = a$ and $\cos x = a$ have no solutions.
\end{theorem}
\begin{proof}[justification]
The line $y = a$ meets the circle at the points $\arcsin a$ and $\pi - \arcsin a$; we add $2\pi n$ to them. For even $n = 2k$: $(-1)^n \arcsin a + \pi n = \arcsin a + 2\pi k$; for odd $n = 2k + 1$: $-\arcsin a + \pi + 2\pi k$ — both families in one formula. For $\cos x = a$, the line $x = a$ meets the circle at the points $\pm\arccos a$. The period of the tangent is $\pi$, with one solution in each period.
\end{proof}
Special cases: $\sin x = 0 \iff x = \pi n$; $\ \sin x = 1 \iff x = \frac{\pi}{2} + 2\pi n$; $\ \cos x = 0 \iff x = \frac{\pi}{2} + \pi n$; $\ \cos x = 1 \iff x = 2\pi n$.`,
      steps: [
        {
          say: r`Now the general case. Let's give the first point on the circle a name: arcsine a is the number in the interval from minus pi over two to pi over two whose sine is a. Arccosine a is the number from zero to pi whose cosine is a. Arctangent is the same, except that a can be any number.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\arcsin a \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $\ \sin(\arcsin a) = a$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\arccos a \in [0, \pi]$, $\ \cos(\arccos a) = a$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\arctan a \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\arcsin\frac{1}{2} = \frac{\pi}{6}$, $\ \arccos\left(-\frac{1}{2}\right) = \frac{2\pi}{3}$`,
            },
          ],
        },
        {
          say: r`Now the formulas. For the sine, we combine the two families into one formula: minus one to the power n, times arcsine a, plus pi n. Even n gives the first family, odd n gives pi minus the arcsine. For the cosine: plus or minus arccosine a plus two pi n. For the tangent: arctangent a plus pi n, because its period is pi.`,
          board: [
            { type: 'formula', latex: r`\sin x = a:\quad x = (-1)^n \arcsin a + \pi n` },
            { type: 'formula', latex: r`\cos x = a:\quad x = \pm\arccos a + 2\pi n` },
            { type: 'formula', latex: r`\tan x = a:\quad x = \arctan a + \pi n` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`An important condition: the sine and the cosine lie only between minus one and one. If a is greater than one or less than minus one, the line doesn't meet the circle — there are no solutions. And learn the special cases: sine equals zero — pi n; sine equals one — pi over two plus two pi n; cosine equals zero — pi over two plus pi n.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$|a| > 1$: $\ \sin x = a$, $\cos x = a$ — no solutions`,
              color: RED,
            },
            { type: 'write', text: r`$\sin x = 0 \iff x = \pi n$` },
            { type: 'write', text: r`$\sin x = 1 \iff x = \frac{\pi}{2} + 2\pi n$` },
            { type: 'write', text: r`$\cos x = 0 \iff x = \frac{\pi}{2} + \pi n$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check. Sine x equals two. What are the solutions of this equation?`,
          board: [{ type: 'write', text: r`$\sin x = 2$`, color: RED }],
          check: {
            question: r`The solution of the equation $\sin x = 2$:`,
            choices: [
              r`$x = (-1)^n \arcsin 2 + \pi n$`,
              r`$x = \frac{\pi}{2} + 2\pi n$`,
              'no solutions',
              r`$x = 2 + 2\pi n$`,
            ],
            answerIndex: 2,
            explanation: r`$|\sin x| \le 1$, but $2 > 1$ — no solutions; $\arcsin 2$ does not exist.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[reducing an equation to a basic one]
\begin{enumerate}
\item \textbf{The argument $kx + b$:} first find the whole argument, then $x$ — the period is divided by $k$ as well. $\sin 2x = 1$: $2x = \frac{\pi}{2} + 2\pi n$, $x = \frac{\pi}{4} + \pi n$.
\item \textbf{Reducible to quadratics:} $t = \sin x$ (or $\cos x$), $|t| \le 1$. If needed, use $\sin^2 x + \cos^2 x = 1$ to switch to a single function.
\item \textbf{Homogeneous:} divide $a\sin x + b\cos x = 0$ by $\cos x$ (if $\cos x = 0$, then $\sin x = \pm 1$ and the equation fails): $a\tan x + b = 0$.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`On the exam, equations usually aren't basic right away — we reduce them to basic ones. The first type: the argument is two x or three x. First we find the whole argument, then divide by two — and the period is divided by two as well.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\sin kx = a$: first $kx$, then $x$`, color: BLUE },
            { type: 'write', text: r`2) $t = \sin x$ or $\cos x$, $\ |t| \le 1$`, color: BLUE },
            {
              type: 'write',
              text: r`3) $a\sin x + b\cos x = 0 \ | \div \cos x$ → tan`,
              color: BLUE,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The second type reduces to a quadratic. Let t equal sine x, and t must be between minus one and one. If an equation has both the sine and the cosine squared, we use the Pythagorean identity to switch to one function. The third type is homogeneous: for example, sine x equals cosine x. Divide by the cosine — tangent x equals one.`,
          board: [
            { type: 'write', text: r`$\sin^2 x + \cos^2 x = 1$`, color: RED },
            {
              type: 'write',
              text: r`$\sin x = \cos x \Rightarrow \tan x = 1 \Rightarrow x = \frac{\pi}{4} + \pi n$`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Your turn: tangent x equals the square root of three. Recall the special angle whose tangent is root three, and don't forget the period of the tangent.`,
          board: [{ type: 'write', text: r`$\tan x = \sqrt{3}$`, color: RED }],
          check: {
            question: r`The solution of the equation $\tan x = \sqrt{3}$:`,
            choices: [
              r`$x = \frac{\pi}{3} + \pi n$`,
              r`$x = \frac{\pi}{3} + 2\pi n$`,
              r`$x = \frac{\pi}{6} + \pi n$`,
              r`$x = \pm\frac{\pi}{3} + 2\pi n$`,
            ],
            answerIndex: 0,
            explanation: r`$\arctan\sqrt{3} = \frac{\pi}{3}$, and the period of the tangent is $\pi$: $x = \frac{\pi}{3} + \pi n$, $n \in \mathbb{Z}$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$2\cos x - 1 = 0$.
\end{example}
\begin{solution}
$\cos x = \frac{1}{2}$, $x = \pm\frac{\pi}{3} + 2\pi n$, $n \in \mathbb{Z}$.
\end{solution}
\begin{example}
$\sin 2x = 1$.
\end{example}
\begin{solution}
$2x = \frac{\pi}{2} + 2\pi n$, $x = \frac{\pi}{4} + \pi n$.
\end{solution}
\begin{example}
$2\sin^2 x - \sin x - 1 = 0$.
\end{example}
\begin{solution}
$t = \sin x$: $2t^2 - t - 1 = 0$, $t = 1$ or $t = -\frac{1}{2}$. $\sin x = 1$: $x = \frac{\pi}{2} + 2\pi n$; $\ \sin x = -\frac{1}{2}$: $x = (-1)^{n+1}\frac{\pi}{6} + \pi n$.
\end{solution}
\begin{example}
$2\cos^2 x + 3\sin x - 3 = 0$.
\end{example}
\begin{solution}
$2(1 - \sin^2 x) + 3\sin x - 3 = 0$, $\ 2\sin^2 x - 3\sin x + 1 = 0$: $\sin x = 1$ or $\sin x = \frac{1}{2}$. $x = \frac{\pi}{2} + 2\pi n$; $\ x = (-1)^n\frac{\pi}{6} + \pi n$.
\end{solution}
\begin{example}[exam level]
Find the number of roots of the equation $2\cos^2 x - \cos x - 1 = 0$ on the interval $[0, 2\pi]$.
\end{example}
\begin{solution}
$t = \cos x$: $2t^2 - t - 1 = 0$, $t = 1$ or $t = -\frac{1}{2}$. $\cos x = 1$: $x = 2\pi n$ — on the interval, $0$ and $2\pi$. $\cos x = -\frac{1}{2}$: $x = \pm\frac{2\pi}{3} + 2\pi n$ — on the interval, $\frac{2\pi}{3}$ and $\frac{4\pi}{3}$. $4$ roots in total.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first: two cosine x minus one equals zero. Cosine x equals one half — by the formula, plus or minus pi over three plus two pi n. The second: sine two x equals one. This is a special case: two x equals pi over two plus two pi n. Divide by two — the period is divided too: pi over four plus pi n.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $2\cos x - 1 = 0$, $\ \cos x = \frac{1}{2}$`, color: BLUE },
            {
              type: 'write',
              text: r`$x = \pm\frac{\pi}{3} + 2\pi n$, $\ n \in \mathbb{Z}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`2) $\sin 2x = 1$: $\ 2x = \frac{\pi}{2} + 2\pi n$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x = \frac{\pi}{4} + \pi n$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third reduces to a quadratic: two sine squared x minus sine x minus one. Let t equal sine x: two t squared minus t minus one. The roots are one and minus one half, both between minus one and one. Sine x equals one is a special case. For sine x equals minus one half, apply the formula yourself.`,
          board: [
            {
              type: 'write',
              text: r`3) $2\sin^2 x - \sin x - 1 = 0$, $\ t = \sin x$`,
              color: BLUE,
            },
            { type: 'write', text: r`$2t^2 - t - 1 = 0$: $\ t = 1$, $\ t = -\frac{1}{2}$` },
            { type: 'write', text: r`$\sin x = 1$: $\ x = \frac{\pi}{2} + 2\pi n$`, color: GREEN },
            { type: 'write', text: r`$\sin x = -\frac{1}{2}$: $\ x = \ ?$`, color: RED },
          ],
          check: {
            question: r`The solution of the equation $\sin x = -\frac{1}{2}$:`,
            choices: [
              r`$x = (-1)^n\frac{\pi}{6} + \pi n$`,
              r`$x = (-1)^{n+1}\frac{\pi}{6} + \pi n$`,
              r`$x = \pm\frac{\pi}{6} + 2\pi n$`,
              r`$x = -\frac{\pi}{6} + 2\pi n$`,
            ],
            answerIndex: 1,
            explanation: r`$\arcsin\left(-\frac{1}{2}\right) = -\frac{\pi}{6}$: $x = (-1)^n\left(-\frac{\pi}{6}\right) + \pi n = (-1)^{n+1}\frac{\pi}{6} + \pi n$.`,
          },
        },
        {
          say: r`The fourth has two different functions: the cosine squared and the sine. Replace the cosine squared with one minus the sine squared. Expand and simplify: two sine squared minus three sine plus one equals zero. Sine x is one or one half. The answer: pi over two plus two pi n, and minus one to the power n times pi over six, plus pi n.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $2\cos^2 x + 3\sin x - 3 = 0$`, color: BLUE },
            { type: 'write', text: r`$2(1 - \sin^2 x) + 3\sin x - 3 = 0$` },
            {
              type: 'write',
              text: r`$2\sin^2 x - 3\sin x + 1 = 0$: $\ \sin x = 1$ or $\frac{1}{2}$`,
            },
            {
              type: 'write',
              text: r`$x = \frac{\pi}{2} + 2\pi n$; $\ x = (-1)^n\frac{\pi}{6} + \pi n$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`And an exam-level problem: two cosine squared x minus cosine x minus one equals zero; the number of roots on the interval from zero to two pi. Cosine x is one or minus one half. Now let's count on the circle. Cosine equals one — the rightmost point; don't forget the endpoints: both zero and two pi belong to the interval. Cosine equals minus one half — two pi over three and four pi over three. How many in total?`,
          board: [
            ...unitCircle(),
            { type: 'line', from: [-2, -6], to: [-2, 6], color: RED },
            { type: 'point', at: on(0), label: '0; 2π' },
            { type: 'point', at: on(120), label: '2π/3' },
            { type: 'point', at: on(240), label: '4π/3' },
            {
              type: 'write',
              text: r`5) $2\cos^2 x - \cos x - 1 = 0$, $\ [0, 2\pi]$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\cos x = 1$ or $\cos x = -\frac{1}{2}$` },
          ],
          check: {
            question: r`How many roots are there on the interval $[0, 2\pi]$?`,
            choices: ['$2$', '$3$', '$4$', '$5$'],
            answerIndex: 2,
            explanation: r`$\cos x = 1$: $0$ and $2\pi$; $\ \cos x = -\frac{1}{2}$: $\frac{2\pi}{3}$ and $\frac{4\pi}{3}$. $4$ in total.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Losing the second family: for $\sin x = \frac{1}{2}$ the answer "$x = \frac{\pi}{6} + 2\pi n$" alone is \emph{incomplete}: $\frac{5\pi}{6} + 2\pi n$ are solutions too. The formula $(-1)^n\frac{\pi}{6} + \pi n$ contains both families.
\end{remark}
\begin{remark}[mistake 2]
Forgetting to divide the period: for $\sin 2x = 1$ the answer "$x = \frac{\pi}{4} + 2\pi n$" is \emph{wrong} — half the solutions are lost. Correct: $x = \frac{\pi}{4} + \pi n$.
\end{remark}
\begin{remark}[mistake 3]
Not checking $|t| \le 1$: looking for solutions of $\cos x = 1.5$ or $\sin x = -2$. Such values of $t$ are discarded.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is losing the second family. If sine x equals one half, the solution is not only pi over six but also five pi over six — there are two points on the circle! The second: when going from two x to x, not dividing the period by two. Then half the solutions are lost.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin x = \frac{1}{2}$: only $\frac{\pi}{6} + 2\pi n$ ✗`,
              color: RED,
            },
            { type: 'write', text: r`$+\ \frac{5\pi}{6} + 2\pi n$ ✓`, color: GREEN },
            {
              type: 'write',
              text: r`$\sin 2x = 1$: $\ x = \frac{\pi}{4} + 2\pi n$ ✗ $\quad \frac{\pi}{4} + \pi n$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake is not checking the value of t after the substitution. For example, if cosine x turns out to be one and a half, that gives no solutions — the cosine can't be greater than one. Discard such a root right away and write the solution using only the remaining ones.`,
          board: [
            { type: 'write', text: r`$\cos x = 1.5$ → no solutions`, color: RED },
            { type: 'write', text: r`Always: $\ |t| \le 1$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. Cosine x equals minus one half. Write the general solution. Recall what the arccosine of minus one half is.`,
          board: [{ type: 'write', text: r`$\cos x = -\frac{1}{2}$`, color: RED }],
          check: {
            question: r`The solution of the equation $\cos x = -\frac{1}{2}$:`,
            choices: [
              r`$x = \pm\frac{\pi}{3} + 2\pi n$`,
              r`$x = \pm\frac{2\pi}{3} + \pi n$`,
              r`$x = \pm\frac{2\pi}{3} + 2\pi n$`,
              r`$x = \frac{2\pi}{3} + 2\pi n$`,
            ],
            answerIndex: 2,
            explanation: r`$\arccos\left(-\frac{1}{2}\right) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$: $x = \pm\frac{2\pi}{3} + 2\pi n$, $n \in \mathbb{Z}$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\sin x = a$ ($|a| \le 1$): $x = (-1)^n \arcsin a + \pi n$.
\item $\cos x = a$ ($|a| \le 1$): $x = \pm\arccos a + 2\pi n$.
\item $\tan x = a$: $x = \arctan a + \pi n$, $n \in \mathbb{Z}$.
\item Special cases: $\sin x = 0$, $\pm 1$; $\cos x = 0$, $\pm 1$.
\item A harder equation: find the argument and divide the period; $t = \sin x$, $|t| \le 1$; a homogeneous one — divide by $\cos x$.
\end{itemize}
\textbf{Next:} equations solved by factoring and with the double-angle formulas, trigonometric inequalities.`,
      steps: [
        {
          say: r`Let's sum up. Every trigonometric equation eventually comes down to a basic one: sine, cosine or tangent equals a. It's enough to know three formulas and the special cases. For the sine and the cosine, the absolute value of a must not exceed one. In the answer, always state that n is an integer.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`\sin x = a:\ (-1)^n \arcsin a + \pi n` },
            { type: 'formula', latex: r`\cos x = a:\ \pm\arccos a + 2\pi n` },
            {
              type: 'formula',
              latex: r`\tan x = a:\ \arctan a + \pi n,\quad n \in \mathbb{Z}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`On the exam you're often asked to find the roots on a given interval — the most reliable way is to draw the circle. Next lesson we'll study equations with the double-angle formulas and equations solved by factoring. Good luck!`,
          board: [
            {
              type: 'write',
              text: 'Roots on an interval — count them on the circle',
              color: GREEN,
            },
            { type: 'write', text: r`Next: equations with $\sin 2x = 2\sin x\cos x$` },
          ],
        },
      ],
    },
  ],
};
