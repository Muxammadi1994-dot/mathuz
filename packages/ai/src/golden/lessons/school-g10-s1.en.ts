import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
/** The unit circle is drawn on the board with radius 4 cells (1 unit = 4 cells). */
const U = 4;
const onCircle = (deg: number): P => [
  round(U * Math.cos((deg * Math.PI) / 180)),
  round(U * Math.sin((deg * Math.PI) / 180)),
];
const unitCircle = () => [
  { type: 'axes' as const },
  { type: 'circle' as const, center: [0, 0] as P, r: U },
  { type: 'point' as const, at: [U, 0] as P, label: '1' },
];

/** Grade 10. Trigonometric functions, identities and basic equations — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s1',
  locale: 'en',
  grade: 10,
  plan: {
    title: 'Trigonometry: the unit circle, identities and equations',
    objectives: [
      'Define radian measure and the sine, cosine and tangent of any angle using the unit circle',
      'Show the signs in each quadrant, odd/even behaviour and periodicity on a graph',
      'Prove and apply the Pythagorean identity, the addition formulas and the double-angle formulas',
      'Solve sin x = a, cos x = a, tan x = a and equations that reduce to a quadratic',
    ],
    prerequisites: [
      'Sine, cosine and tangent in a right triangle',
      'The coordinate plane, Pythagoras’ theorem',
      'The dot product of vectors',
      'Quadratic equations',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recap: trigonometry of acute angles',
        goal: 'Refresh the right-triangle definitions and the table of standard values',
        keyPoints: [
          'sin = opposite / hypotenuse, cos = adjacent / hypotenuse',
          'sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2',
          'This definition only works for 0° < α < 90°',
        ],
        exampleIdeas: ['sin 60° = √3/2'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'The Ferris wheel question',
        goal: 'Show that angles above 90°, negative angles and repeating processes need a new definition',
        keyPoints: [
          'A Ferris wheel car turns: the angle goes from 0° to 360° and beyond',
          'The height repeats after every full turn',
          'The triangle definition makes no sense for 150° or 400°',
        ],
        exampleIdeas: ['Height of a car turned through 150°'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Radians and the unit-circle definition',
        goal: 'Introduce radian measure and define sin, cos, tan as coordinates of a point on the unit circle',
        keyPoints: [
          '180° = π radians, 1 rad ≈ 57°',
          'P_α is the image of the point (1, 0) after a rotation through α',
          'cos α = x, sin α = y, tan α = sin α / cos α',
          'For acute angles it agrees with the old definition',
        ],
        exampleIdeas: ['150° = 5π/6', 'sin(5π/6) = 1/2', 'cos π = −1'],
      },
      {
        id: 'properties',
        kind: 'discover',
        title: 'Signs, odd/even and the sine graph',
        goal: 'Read the properties of the functions off the unit circle and sketch y = sin x',
        keyPoints: [
          'Signs in each quadrant',
          '−1 ≤ sin x ≤ 1, −1 ≤ cos x ≤ 1',
          'sin(−x) = −sin x, cos(−x) = cos x',
          'sin and cos have period 2π, tan has period π',
        ],
        exampleIdeas: ['cos 200° < 0', 'graph of sin x: (π/2, 1), (π, 0), (3π/2, −1)'],
      },
      {
        id: 'identities',
        kind: 'theorem',
        title: 'The Pythagorean identity and addition formulas',
        goal: 'Prove sin²α + cos²α = 1, and the formula for cos(α − β) using the dot product',
        keyPoints: [
          'x² + y² = 1 ⇒ sin²α + cos²α = 1',
          'cos(α − β) = cos α cos β + sin α sin β (via the dot product)',
          'sin(α ± β), cos(α + β)',
          'sin 2α = 2 sin α cos α, cos 2α = cos²α − sin²α',
        ],
        exampleIdeas: ['2 sin 15° cos 15° = 1/2', 'cos 75° = (√6 − √2)/4'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Basic trigonometric equations',
        goal: 'Derive the solution formulas for sin x = a, cos x = a, tan x = a from the unit circle',
        keyPoints: [
          'sin x = a: a horizontal line cuts the circle at two points',
          'x = (−1)ⁿ arcsin a + πn; x = ±arccos a + 2πn; x = arctan a + πn',
          'For |a| > 1, sin x = a and cos x = a have no solutions',
          'Special cases: sin x = 0, cos x = 0, sin x = 1',
        ],
        exampleIdeas: ['sin x = 1/2', 'cos x = 1/2 → x = ±π/3 + 2πn'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: quadrant sign → expression in tan → addition formula → sin kx = a → equation reducing to a quadratic',
        keyPoints: [
          'The Pythagorean identity and the quadrant sign',
          'Dividing a fraction through by cos α',
          'An exact value from an addition formula',
          'An equation with argument kx',
          'A new variable and the condition |t| ≤ 1',
        ],
        exampleIdeas: [
          'sin α = 3/5, π/2 < α < π → cos α = −4/5, tan α = −3/4',
          'tan α = 2 → (sin α + cos α)/(sin α − cos α) = 3',
          'cos 75° = (√6 − √2)/4',
          'sin 2x = √3/2 → x = (−1)ⁿ π/6 + πn/2',
          '2cos²x − 3 sin x = 0 → x = (−1)ⁿ π/6 + πn',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at mistakes that often appear in exams and understand why they are wrong',
        keyPoints: [
          'Forgetting the quadrant sign when taking a square root',
          'Writing sin 2α = 2 sin α',
          'Forgetting the second family of solutions of sin x = 1/2',
          'Trying to solve sin x = 2',
        ],
        exampleIdeas: ['sin 60° = √3/2 ≠ 2 sin 30° = 1'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the key ideas together and link them to the next topics',
        keyPoints: [
          'On the unit circle, the point reached by turning through α has x-coordinate cos α and y-coordinate sin α, so sine and cosine are defined for every angle and take values from −1 to 1.',
          'The identity sin²α + cos²α = 1 comes from the equation of the circle, and the addition formulas come from the dot product; we always take the sign from the quadrant.',
          'For |a| ≤ 1, sin x = a has solutions x = (−1)ⁿ arcsin a + πn and cos x = a has x = ±arccos a + 2πn, and both families must be written down.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`In a right triangle, for an acute angle $\alpha$:
\[ \sin\alpha = \frac{\text{opposite}}{\text{hypotenuse}}, \qquad \cos\alpha = \frac{\text{adjacent}}{\text{hypotenuse}}, \qquad \tan\alpha = \frac{\sin\alpha}{\cos\alpha}. \]
\begin{center}
\begin{tabular}{ccc}
$\alpha$ & $\sin\alpha$ & $\cos\alpha$ \\
$30^\circ$ & $\frac{1}{2}$ & $\frac{\sqrt{3}}{2}$ \\
$45^\circ$ & $\frac{\sqrt{2}}{2}$ & $\frac{\sqrt{2}}{2}$ \\
$60^\circ$ & $\frac{\sqrt{3}}{2}$ & $\frac{1}{2}$
\end{tabular}
\end{center}
\begin{remark}
This definition only makes sense for $0^\circ < \alpha < 90^\circ$: a triangle cannot have an acute angle of $150^\circ$.
\end{remark}`,
      steps: [
        {
          say: r`Hello everyone! Today we take trigonometry to the next level. First, a quick recap: in a right triangle, sine is the opposite side over the hypotenuse, and cosine is the adjacent side over the hypotenuse. Look at the board — here is our table of key values.`,
          board: [
            { type: 'write', text: 'For an acute angle', color: BLUE },
            {
              type: 'write',
              text: r`$\sin 30^\circ = \frac{1}{2}$, $\ \cos 30^\circ = \frac{\sqrt{3}}{2}$`,
            },
            { type: 'write', text: r`$\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$` },
            {
              type: 'write',
              text: r`$\sin 60^\circ = \frac{\sqrt{3}}{2}$, $\ \cos 60^\circ = \frac{1}{2}$`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Notice that the sine of $30^\circ$ equals the cosine of $60^\circ$. That's no accident: $\sin\alpha = \cos(90^\circ - \alpha)$, because the side opposite one angle is adjacent to the other. Now a quick question.`,
          board: [{ type: 'write', text: r`$\sin\alpha = \cos(90^\circ - \alpha)$`, color: GREEN }],
          check: {
            question: r`What is $\cos 30^\circ \cdot \tan 60^\circ$?`,
            choices: [r`$\frac{3}{2}$`, r`$\frac{\sqrt{3}}{2}$`, '$1$', r`$\frac{1}{2}$`],
            answerIndex: 0,
            explanation: r`$\frac{\sqrt{3}}{2} \cdot \sqrt{3} = \frac{3}{2}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A Ferris wheel has radius $1$ (in hundreds of metres) and its centre is at the origin. A car starts at the point $(1, 0)$ and turns anticlockwise. What is its height relative to the centre after turning through $30^\circ$, $150^\circ$ and $390^\circ$?
\end{example}
For $30^\circ$ the answer is $\sin 30^\circ = \frac{1}{2}$. But there is no right triangle with an angle of $150^\circ$ or $390^\circ$. Also, after every full turn ($360^\circ$) the car comes back to the same place — the process repeats. For situations like this we need a new, more general definition of sine.`,
      steps: [
        {
          say: r`Here's a question for you. A Ferris wheel is turning, and a car has turned through $30^\circ$ — its height is sine $30^\circ$, that is, one half. What if it turns through $150^\circ$? Or one full turn and then another $30^\circ$ — $390^\circ$ in total? Triangles don't have angles like that!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Ferris wheel', color: BLUE },
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: onCircle(30), color: BLUE },
            { type: 'point', at: onCircle(30), label: '30°' },
            { type: 'line', from: [0, 0], to: onCircle(150), color: RED },
            { type: 'point', at: onCircle(150), label: '150°' },
          ],
        },
        {
          say: r`Look: the car at $150^\circ$ is at the same height as the one at $30^\circ$, just on the left side. And at $390^\circ$ it is exactly where it was at $30^\circ$. So if we define sine using a circle, it will work for any angle and it will repeat. Let's make this precise.`,
          board: [
            { type: 'write', text: r`$h(150^\circ) = h(30^\circ) = \ ?$` },
            {
              type: 'write',
              text: r`$390^\circ = 360^\circ + 30^\circ$ — it repeats`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
The central angle subtended by an arc equal in length to the radius is called \textbf{1 radian}. A full circle is $2\pi$ radians, so
\[ 180^\circ = \pi \text{ rad}, \qquad 1^\circ = \frac{\pi}{180} \text{ rad}, \qquad 1 \text{ rad} = \frac{180^\circ}{\pi} \approx 57^\circ. \]
\end{definition}
\begin{definition}
The circle with centre at the origin and radius $1$ is called the \textbf{unit circle}. Let $P_\alpha$ be the point obtained by rotating $(1, 0)$ about $O$ through the angle $\alpha$ ($\alpha > 0$ means anticlockwise). Then
\[ \cos\alpha = x_{P_\alpha}, \qquad \sin\alpha = y_{P_\alpha}, \qquad \tan\alpha = \frac{\sin\alpha}{\cos\alpha} \ (\cos\alpha \ne 0). \]
\end{definition}
\begin{remark}
If $0 < \alpha < \frac{\pi}{2}$, dropping a perpendicular from $P_\alpha$ to $Ox$ gives a right triangle with hypotenuse $1$: the new definition agrees with the old one.
\end{remark}
\begin{example}
$150^\circ = \frac{5\pi}{6}$; $P_{5\pi/6} = \left(-\frac{\sqrt{3}}{2}, \frac{1}{2}\right)$, so $\sin\frac{5\pi}{6} = \frac{1}{2}$, $\cos\frac{5\pi}{6} = -\frac{\sqrt{3}}{2}$. $P_\pi = (-1, 0)$: $\cos\pi = -1$, $\sin\pi = 0$.
\end{example}`,
      steps: [
        {
          say: r`First we measure angles in a new unit. The central angle on an arc as long as the radius is one radian. The circumference is $2\pi R$, so a full turn is $2\pi$ radians and a half turn is $\pi$. That means $180^\circ = \pi$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Radian measure', color: BLUE },
            { type: 'formula', latex: r`180^\circ = \pi \text{ rad}` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$90^\circ = \frac{\pi}{2}$, $\ 60^\circ = \frac{\pi}{3}$, $\ 30^\circ = \frac{\pi}{6}$`,
            },
            { type: 'write', text: r`$1 \text{ rad} = \frac{180^\circ}{\pi} \approx 57^\circ$` },
          ],
          check: {
            question: r`How many radians is $150^\circ$?`,
            choices: [
              r`$\frac{5\pi}{6}$`,
              r`$\frac{3\pi}{4}$`,
              r`$\frac{5\pi}{3}$`,
              r`$\frac{2\pi}{3}$`,
            ],
            answerIndex: 0,
            explanation: r`$150^\circ = 150 \cdot \frac{\pi}{180} = \frac{5\pi}{6}$.`,
          },
        },
        {
          say: r`Now the key definition. Take the unit circle — radius one. Rotate the point $(1, 0)$ through the angle $\alpha$ and call the new point $P_\alpha$. Its $x$-coordinate is the cosine and its $y$-coordinate is the sine. On the board the circle has a radius of 4 squares: one unit is four squares.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: onCircle(30), color: RED },
            { type: 'line', from: onCircle(30), to: [onCircle(30)[0], 0], color: BLUE },
            { type: 'point', at: onCircle(30), label: 'Pα' },
            { type: 'angle', vertex: [0, 0], a: [U, 0], b: onCircle(30) },
            { type: 'formula', latex: r`P_\alpha = (\cos\alpha,\ \sin\alpha)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`For an acute angle this is just the old definition: the hypotenuse is one, so the sine is simply the length of the opposite side. But now any angle works. At $\frac{5\pi}{6}$ the point is on the left: $x = -\frac{\sqrt{3}}{2}$, $y = \frac{1}{2}$. And at $\pi$ the point is $(-1, 0)$.`,
          board: [
            {
              type: 'write',
              text: r`$\sin\frac{5\pi}{6} = \frac{1}{2}$, $\ \cos\frac{5\pi}{6} = -\frac{\sqrt{3}}{2}$`,
            },
            { type: 'write', text: r`$P_\pi = (-1, 0)$: $\ \cos\pi = -1$, $\sin\pi = 0$` },
            {
              type: 'write',
              text: r`$\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$, $\ \cos\alpha \ne 0$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`So, the answer to the Ferris wheel question: at $150^\circ$ the height is also one half, because $\sin\frac{5\pi}{6} = \frac{1}{2}$. And at $390^\circ$ the point is where it was at $30^\circ$. Your turn: where is the point for $\frac{3\pi}{2}$, and what is its sine?`,
          board: [
            {
              type: 'write',
              text: r`$\sin 390^\circ = \sin 30^\circ = \frac{1}{2}$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`What is $\sin\frac{3\pi}{2}$?`,
            choices: ['$-1$', '$0$', '$1$', r`$\frac{3}{2}$`],
            answerIndex: 0,
            explanation: r`$\frac{3\pi}{2} = 270^\circ$: $P_{3\pi/2} = (0, -1)$, so the $y$-coordinate is $-1$.`,
          },
        },
      ],
    },
    /* 4. properties (discover) */
    {
      materialLatex: r`\begin{property}
\begin{itemize}
\item Signs: in quadrant I, $\sin$, $\cos$ and $\tan$ are all positive; in II only $\sin$; in III only $\tan$; in IV only $\cos$.
\item $-1 \le \sin x \le 1$, $\ -1 \le \cos x \le 1$ (the point lies on the unit circle).
\item $\sin(-x) = -\sin x$ (odd), $\cos(-x) = \cos x$ (even): the point $P_{-x}$ is the reflection of $P_x$ in the $x$-axis.
\item $\sin(x + 2\pi) = \sin x$, $\cos(x + 2\pi) = \cos x$ — period $2\pi$; $\tan(x + \pi) = \tan x$ — period $\pi$.
\end{itemize}
\end{property}
The graph of $y = \sin x$ (a sine wave) passes through $(0, 0)$, $\left(\frac{\pi}{2}, 1\right)$, $(\pi, 0)$, $\left(\frac{3\pi}{2}, -1\right)$, $(2\pi, 0)$ and repeats every $2\pi$; it is symmetric about the origin (an odd function).`,
      steps: [
        {
          say: r`Let's read the properties off the unit circle. In the first quadrant both $x$ and $y$ are positive — everything is positive. In the second, $y$ is positive and $x$ is negative — only sine is positive. In the third both are negative, so their quotient, tangent, is positive. In the fourth, only cosine.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'circle', center: [0, 0], r: U },
            { type: 'point', at: [2.5, 2.5], label: 'I: all +' },
            { type: 'point', at: [-6, 2.5], label: 'II: sin +' },
            { type: 'point', at: [-6, -2.5], label: 'III: tan +' },
            { type: 'point', at: [2.5, -2.5], label: 'IV: cos +' },
          ],
          check: {
            question: r`What is the sign of $\cos 200^\circ$?`,
            choices: ['Negative', 'Positive', 'It equals zero'],
            answerIndex: 0,
            explanation: r`$180^\circ < 200^\circ < 270^\circ$ — quadrant III, where the $x$-coordinate is negative, so $\cos 200^\circ < 0$.`,
          },
        },
        {
          say: r`Two more properties. The point lies on the circle, so both sine and cosine are between minus one and one. If we change the sign of the angle, the point is reflected in the $x$-axis: the cosine doesn't change — it's even — and the sine changes sign — it's odd.`,
          board: [
            { type: 'write', text: r`$-1 \le \sin x \le 1$, $\ -1 \le \cos x \le 1$` },
            { type: 'write', text: r`$\sin(-x) = -\sin x$ — odd`, color: BLUE },
            { type: 'write', text: r`$\cos(-x) = \cos x$ — even`, color: BLUE },
            { type: 'write', text: r`Period: $\sin, \cos$ — $2\pi$; $\ \tan$ — $\pi$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now let's draw sine as a function: the angle in radians on the horizontal axis, its sine on the vertical axis. Look: at $\frac{\pi}{2}$ the maximum is one, at $\pi$ it's zero, at $\frac{3\pi}{2}$ the minimum is minus one, at $2\pi$ it's zero again — and the wave repeats. This is the sine curve.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = \sin x$ — the sine curve`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: 'sin(x)', color: BLUE },
            { type: 'point', at: [1.57, 1], label: 'π/2' },
            { type: 'point', at: [3.14, 0], label: 'π' },
            { type: 'point', at: [4.71, -1], label: '3π/2' },
            { type: 'point', at: [6.28, 0], label: '2π' },
          ],
        },
      ],
    },
    /* 5. identities (theorem) */
    {
      materialLatex: r`\begin{theorem}[the Pythagorean identity]
For every $\alpha$, $\sin^2\alpha + \cos^2\alpha = 1$.
\end{theorem}
\begin{proof}
The point $P_\alpha(\cos\alpha, \sin\alpha)$ lies on the unit circle, whose equation is $x^2 + y^2 = 1$.
\end{proof}
Corollary: $1 + \tan^2\alpha = \frac{1}{\cos^2\alpha}$ (divide the identity by $\cos^2\alpha$).
\begin{theorem}[cosine of a difference]
$\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.
\end{theorem}
\begin{proof}
The vectors $\vec{OP_\alpha} = (\cos\alpha, \sin\alpha)$ and $\vec{OP_\beta} = (\cos\beta, \sin\beta)$ have length $1$, and the angle between them is $\alpha - \beta$ (in general the angle may differ from $\alpha - \beta$ by a multiple of $2\pi$ and by sign, but cosine is even and periodic). Write the dot product in two ways:
\[ 1 \cdot 1 \cdot \cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta. \]
\end{proof}
\begin{property}
Replacing $\beta$ by $-\beta$ and using $\cos\left(\frac{\pi}{2} - x\right) = \sin x$:
\[ \cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta, \qquad \sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta, \]
\[ \sin 2\alpha = 2\sin\alpha\cos\alpha, \qquad \cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha = 2\cos^2\alpha - 1. \]
\end{property}`,
      steps: [
        {
          say: r`Now for the theorems. The first is the Pythagorean identity, and its proof is one line! The point $P_\alpha$ lies on the unit circle, and the circle's equation is $x^2 + y^2 = 1$. Put cosine in place of $x$ and sine in place of $y$ — done.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$P_\alpha(\cos\alpha, \sin\alpha)$: $\ x^2 + y^2 = 1$` },
            { type: 'formula', latex: r`\sin^2\alpha + \cos^2\alpha = 1` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Divide by $\cos^2\alpha$:` },
            { type: 'write', text: r`$1 + \tan^2\alpha = \frac{1}{\cos^2\alpha}$` },
          ],
        },
        {
          say: r`The second is a beauty, and last year's vectors help us. $\vec{OP_\alpha}$ and $\vec{OP_\beta}$ are vectors of length one, and the angle between them is $\alpha - \beta$. Write the dot product by the definition and in coordinates — and the cosine-of-a-difference formula is ready!`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: onCircle(70), color: BLUE },
            { type: 'line', from: [0, 0], to: onCircle(20), color: GREEN },
            { type: 'point', at: onCircle(70), label: 'Pα' },
            { type: 'point', at: onCircle(20), label: 'Pβ' },
            {
              type: 'write',
              text: r`$\vec{OP_\alpha} \cdot \vec{OP_\beta} = 1 \cdot 1 \cdot \cos(\alpha - \beta)$`,
            },
            {
              type: 'formula',
              latex: r`\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`All the other formulas follow from this one: replace $\beta$ by $-\beta$ and you get the cosine of a sum. Put $\alpha = \beta$ and you get the double-angle formulas. For example, $2\sin 15^\circ\cos 15^\circ$ is just $\sin 30^\circ$. Go ahead, work it out.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$`,
            },
            {
              type: 'write',
              text: r`$\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$`,
            },
            { type: 'formula', latex: r`\sin 2\alpha = 2\sin\alpha\cos\alpha` },
            { type: 'formula', latex: r`\cos 2\alpha = \cos^2\alpha - \sin^2\alpha` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`What is $2\sin 15^\circ \cos 15^\circ$?`,
            choices: [r`$\frac{1}{2}$`, r`$\frac{\sqrt{3}}{2}$`, '$1$', r`$2\sin 15^\circ$`],
            answerIndex: 0,
            explanation: r`$2\sin\alpha\cos\alpha = \sin 2\alpha$, so it is $\sin 30^\circ = \frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}[basic equations, $n \in \mathbb{Z}$]
\begin{itemize}
\item $\sin x = a$, $|a| \le 1$: $\ x = (-1)^n \arcsin a + \pi n$ (that is, $x = \arcsin a + 2\pi n$ or $x = \pi - \arcsin a + 2\pi n$).
\item $\cos x = a$, $|a| \le 1$: $\ x = \pm\arccos a + 2\pi n$.
\item $\tan x = a$: $\ x = \arctan a + \pi n$.
\item If $|a| > 1$, the equations $\sin x = a$ and $\cos x = a$ have no solutions.
\end{itemize}
\end{rule}
Here $\arcsin a \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ is the angle whose sine is $a$, and $\arccos a \in [0, \pi]$ is the angle whose cosine is $a$.
\begin{remark}
Special cases: $\sin x = 0 \iff x = \pi n$; $\ \cos x = 0 \iff x = \frac{\pi}{2} + \pi n$; $\ \sin x = 1 \iff x = \frac{\pi}{2} + 2\pi n$.
\end{remark}
\begin{example}
$\sin x = \frac{1}{2}$: $x = \frac{\pi}{6} + 2\pi n$ or $x = \frac{5\pi}{6} + 2\pi n$, or in short $x = (-1)^n \frac{\pi}{6} + \pi n$.
\end{example}`,
      steps: [
        {
          say: r`Now, equations. Let's solve $\sin x = \frac{1}{2}$ on the unit circle: we look for points whose $y$-coordinate is one half. See how the horizontal line $y = \frac{1}{2}$ cuts the circle at two points: $\frac{\pi}{6}$ and $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$. And we add $2\pi n$ to each.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [-6, 2], to: [6, 2], color: RED },
            { type: 'point', at: onCircle(30), label: 'π/6' },
            { type: 'point', at: onCircle(150), label: '5π/6' },
            {
              type: 'write',
              text: r`$\sin x = \frac{1}{2}$: $\ x = \frac{\pi}{6} + 2\pi n$, $\ x = \frac{5\pi}{6} + 2\pi n$`,
            },
          ],
        },
        {
          say: r`In general, the two families are combined into one formula: $(-1)^n \arcsin a + \pi n$. For cosine, a vertical line cuts the circle at two points that are symmetric in the $x$-axis — hence plus or minus. Tangent has period $\pi$, so one family is enough.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$n \in \mathbb{Z}$`, color: BLUE },
            { type: 'formula', latex: r`\sin x = a \Rightarrow x = (-1)^n \arcsin a + \pi n` },
            { type: 'formula', latex: r`\cos x = a \Rightarrow x = \pm\arccos a + 2\pi n` },
            { type: 'formula', latex: r`\tan x = a \Rightarrow x = \arctan a + \pi n` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`An important warning: sine and cosine stay between minus one and one, so $\sin x = 2$ has no solutions. Remember the special cases too — the formula is simpler there. Now solve $\cos x = \frac{1}{2}$ yourself.`,
          board: [
            { type: 'write', text: r`$|a| > 1$: no solutions!`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$\sin x = 0 \iff x = \pi n$` },
            { type: 'write', text: r`$\cos x = 0 \iff x = \frac{\pi}{2} + \pi n$` },
          ],
          check: {
            question: r`What are the solutions of $\cos x = \frac{1}{2}$?`,
            choices: [
              r`$x = \pm\frac{\pi}{3} + 2\pi n$`,
              r`$x = \frac{\pi}{3} + \pi n$`,
              r`$x = \pm\frac{\pi}{6} + 2\pi n$`,
              r`$x = (-1)^n \frac{\pi}{3} + \pi n$`,
            ],
            answerIndex: 0,
            explanation: r`$\arccos\frac{1}{2} = \frac{\pi}{3}$, and for cosine $x = \pm\arccos a + 2\pi n$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$\sin\alpha = \frac{3}{5}$, $\frac{\pi}{2} < \alpha < \pi$. Find $\cos\alpha$ and $\tan\alpha$.
\end{example}
\begin{solution}
$\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$. In quadrant II, $\cos\alpha < 0$, so $\cos\alpha = -\frac{4}{5}$ and $\tan\alpha = \frac{3/5}{-4/5} = -\frac{3}{4}$.
\end{solution}
\begin{example}
$\tan\alpha = 2$. Evaluate $\frac{\sin\alpha + \cos\alpha}{\sin\alpha - \cos\alpha}$.
\end{example}
\begin{solution}
Divide the numerator and denominator by $\cos\alpha \ne 0$: $\frac{\tan\alpha + 1}{\tan\alpha - 1} = \frac{3}{1} = 3$.
\end{solution}
\begin{example}
Evaluate $\cos 75^\circ$.
\end{example}
\begin{solution}
\[ \cos(45^\circ + 30^\circ) = \frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2}\cdot\frac{1}{2} = \frac{\sqrt{6} - \sqrt{2}}{4}. \]
\end{solution}
\begin{example}
Solve $\sin 2x = \frac{\sqrt{3}}{2}$.
\end{example}
\begin{solution}
$2x = (-1)^n \frac{\pi}{3} + \pi n$, so $x = (-1)^n \frac{\pi}{6} + \frac{\pi n}{2}$, $n \in \mathbb{Z}$.
\end{solution}
\begin{example}[exam level]
Solve $2\cos^2 x - 3\sin x = 0$.
\end{example}
\begin{solution}
$\cos^2 x = 1 - \sin^2 x$: $2 - 2\sin^2 x - 3\sin x = 0$, i.e. $2\sin^2 x + 3\sin x - 2 = 0$. Let $t = \sin x$, $|t| \le 1$: $2t^2 + 3t - 2 = 0$, $t = \frac{1}{2}$ or $t = -2$ (rejected). $\sin x = \frac{1}{2}$, $x = (-1)^n \frac{\pi}{6} + \pi n$. Check ($x = \frac{\pi}{6}$): $2 \cdot \frac{3}{4} - 3 \cdot \frac{1}{2} = 0$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. First: $\sin\alpha = \frac{3}{5}$, and the angle is in the second quadrant. From the Pythagorean identity, cosine squared is $\frac{16}{25}$. When we take the square root, the sign comes from the quadrant: in the second quadrant cosine is negative!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\sin\alpha = \frac{3}{5}$, $\ \frac{\pi}{2} < \alpha < \pi$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$` },
            {
              type: 'write',
              text: r`Quadrant II: $\cos\alpha < 0 \Rightarrow \cos\alpha = -\frac{4}{5}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\tan\alpha = \frac{3}{5} : \left(-\frac{4}{5}\right) = -\frac{3}{4}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Second: we only know the tangent, which is two. The trick is to divide the numerator and denominator by cosine, so that only tangent is left. $\frac{2 + 1}{2 - 1}$ — that's three. Third: $75^\circ = 45^\circ + 30^\circ$, so we use the cosine-of-a-sum formula.`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{\sin\alpha + \cos\alpha}{\sin\alpha - \cos\alpha} = \frac{\tan\alpha + 1}{\tan\alpha - 1} = \frac{3}{1} = 3$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`3) $\cos 75^\circ = \cos 45^\circ \cos 30^\circ - \sin 45^\circ \sin 30^\circ$`,
            },
            {
              type: 'write',
              text: r`$= \frac{\sqrt{6}}{4} - \frac{\sqrt{2}}{4} = \frac{\sqrt{6} - \sqrt{2}}{4}$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`If $\tan\alpha = 3$, what is $\frac{2\sin\alpha - \cos\alpha}{\sin\alpha + \cos\alpha}$?`,
            choices: [r`$\frac{5}{4}$`, r`$\frac{5}{2}$`, '$1$', r`$\frac{7}{4}$`],
            answerIndex: 0,
            explanation: r`Divide by $\cos\alpha$: $\frac{2 \cdot 3 - 1}{3 + 1} = \frac{5}{4}$.`,
          },
        },
        {
          say: r`Fourth: $\sin 2x = \frac{\sqrt{3}}{2}$. First we find $2x$ as a whole: $(-1)^n \frac{\pi}{3} + \pi n$. Then we divide everything by two — and notice, $\pi n$ gets divided too and becomes $\frac{\pi n}{2}$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $\sin 2x = \frac{\sqrt{3}}{2}$`, color: BLUE },
            { type: 'write', text: r`$2x = (-1)^n \frac{\pi}{3} + \pi n$` },
            {
              type: 'write',
              text: r`$x = (-1)^n \frac{\pi}{6} + \frac{\pi n}{2}$, $\ n \in \mathbb{Z}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`And now exam level: $2\cos^2 x - 3\sin x = 0$. There are two different functions here — let's reduce it to one: replace cosine squared by $1 - \sin^2 x$. What we get is a quadratic equation in sine.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $2\cos^2 x - 3\sin x = 0$`, color: BLUE },
            { type: 'write', text: r`$2(1 - \sin^2 x) - 3\sin x = 0$` },
            { type: 'write', text: r`$2\sin^2 x + 3\sin x - 2 = 0$` },
            { type: 'write', text: r`$t = \sin x$, $\ |t| \le 1$: $\ 2t^2 + 3t - 2 = 0$` },
          ],
        },
        {
          say: r`The discriminant is $9 + 16 = 25$, and the roots are one half and minus two. Minus two is rejected — sine can't take that value. So $\sin x = \frac{1}{2}$, and the answer is two families. Let's check: $2 \cdot \frac{3}{4} - 3 \cdot \frac{1}{2} = 0$ — correct!`,
          board: [
            { type: 'write', text: r`$t_1 = \frac{1}{2}$, $\ t_2 = -2$ — rejected`, color: RED },
            { type: 'write', text: r`$\sin x = \frac{1}{2}$` },
            {
              type: 'write',
              text: r`$x = (-1)^n \frac{\pi}{6} + \pi n$, $\ n \in \mathbb{Z}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`How many roots does $2\cos^2 x - 3\sin x = 0$ have in the interval $[0, 2\pi)$?`,
            choices: ['$2$', '$1$', '$4$', '$0$'],
            answerIndex: 0,
            explanation: r`$\sin x = \frac{1}{2}$: in this interval $x = \frac{\pi}{6}$ and $x = \frac{5\pi}{6}$ — two roots.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Not using the quadrant to decide the sign of a square root: if $\sin\alpha = \frac{3}{5}$ and $\frac{\pi}{2} < \alpha < \pi$, then $\cos\alpha$ is not $+\frac{4}{5}$ but $-\frac{4}{5}$.
\end{remark}
\begin{remark}[Mistake 2]
Writing $\sin 2\alpha = 2\sin\alpha$. For example, $\sin 60^\circ = \frac{\sqrt{3}}{2} \approx 0.87$, but $2\sin 30^\circ = 1$. Correct: $\sin 2\alpha = 2\sin\alpha\cos\alpha$.
\end{remark}
\begin{remark}[Mistake 3]
Writing only the family $x = \frac{\pi}{6} + 2\pi n$ for $\sin x = \frac{1}{2}$ and forgetting $x = \frac{5\pi}{6} + 2\pi n$. A horizontal line cuts the circle at \emph{two} points.
\end{remark}
\begin{remark}[Mistake 4]
Looking for $x$ from $\sin x = 2$ or from the root $t = -2$ of the auxiliary equation: $|\sin x| \le 1$, so no such $x$ exists.
\end{remark}`,
      steps: [
        {
          say: r`Now for common mistakes. The first is the sign. Many students always write the positive square root. But the quadrant decides the sign: in the second quadrant cosine is negative. Second mistake: writing $\sin 2\alpha$ as $2\sin\alpha$. Check it: $\sin 60^\circ$ is about 0.87, but $2\sin 30^\circ$ is one.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Quadrant II: $\cos\alpha = +\frac{4}{5}$ ✗ $\ -\frac{4}{5}$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`$\sin 2\alpha = 2\sin\alpha$ ✗`, color: RED },
            { type: 'write', text: r`$\sin 60^\circ \approx 0.87 \ne 2\sin 30^\circ = 1$` },
            { type: 'write', text: r`$\sin 2\alpha = 2\sin\alpha\cos\alpha$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake is losing a family of solutions. A calculator or a table gives you only one angle: $\frac{\pi}{6}$. But look at the circle: there is a second point with $y$-coordinate one half — $\frac{5\pi}{6}$. Forget it, and you lose half the answer.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [-6, 2], to: [6, 2], color: RED },
            { type: 'point', at: onCircle(30), label: 'π/6 ✓' },
            { type: 'point', at: onCircle(150), label: '5π/6 ✓' },
            {
              type: 'write',
              text: r`Only $x = \frac{\pi}{6} + 2\pi n$ — half the answer!`,
              color: RED,
            },
          ],
        },
        {
          say: r`The fourth: sine can never equal two. If the auxiliary equation gives $t = -2$, we throw it away straight away. Now, find the equation that has no solutions.`,
          board: [
            { type: 'write', text: r`$|\sin x| \le 1$, $\ |\cos x| \le 1$`, color: GRAY },
            { type: 'write', text: r`$\sin x = 2$ — no solutions`, color: RED },
          ],
          check: {
            question: 'Which equation has no solutions?',
            choices: [
              r`$\cos x = \frac{\pi}{3}$`,
              r`$\sin x = -\frac{\sqrt{2}}{2}$`,
              r`$\tan x = 5$`,
              r`$\cos x = -1$`,
            ],
            answerIndex: 0,
            explanation: r`$\frac{\pi}{3} \approx 1.05 > 1$, and cosine is never greater than $1$. Tangent can take any value.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $180^\circ = \pi$; $P_\alpha = (\cos\alpha, \sin\alpha)$ is a point on the unit circle; $\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$.
\item Signs depend on the quadrant; $\sin$ is odd, $\cos$ is even; the period is $2\pi$ ($\pi$ for $\tan$).
\item $\sin^2\alpha + \cos^2\alpha = 1$; $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$; $\sin 2\alpha = 2\sin\alpha\cos\alpha$.
\item $\sin x = a$: $x = (-1)^n\arcsin a + \pi n$; $\cos x = a$: $x = \pm\arccos a + 2\pi n$; no solutions for $|a| > 1$.
\end{itemize}
\textbf{Next topics:} trigonometric inequalities, the graphs of $y = \cos x$ and $y = \tan x$, harmonic oscillations.`,
      steps: [
        {
          say: r`Let's sum up. The unit circle is the heart of trigonometry: the point's $x$-coordinate is the cosine and its $y$-coordinate is the sine. The signs, odd and even behaviour, periodicity and the Pythagorean identity all follow directly from it, and the addition formulas come from the dot product.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`P_\alpha = (\cos\alpha,\ \sin\alpha)` },
            { type: 'write', text: r`$\sin^2\alpha + \cos^2\alpha = 1$` },
            {
              type: 'write',
              text: r`$\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$`,
            },
            { type: 'write', text: r`$\sin x = a$: $(-1)^n\arcsin a + \pi n$` },
          ],
        },
        {
          say: r`Three rules for equations: check that $|a| \le 1$, write both families, and take the sign from the quadrant. Next lesson we'll solve trigonometric inequalities — and the unit circle will be our main helper there too. Good luck!`,
          board: [
            { type: 'write', text: r`$|a| \le 1$ → two families → quadrant sign`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Next: trigonometric inequalities' },
          ],
        },
      ],
    },
  ],
};
