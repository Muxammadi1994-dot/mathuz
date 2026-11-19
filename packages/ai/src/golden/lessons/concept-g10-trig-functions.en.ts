import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
/** The unit circle is drawn on the board with a radius of 4 cells (1 unit = 4 cells). */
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

/** Grade 10. Concept lesson: the unit circle and trigonometric functions of any angle — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s1',
  conceptId: 'g10-trig-functions',
  locale: 'en',
  grade: 10,
  plan: {
    title: 'The Unit Circle and Values of Trigonometric Functions',
    objectives: [
      'Define sine, cosine, tangent and cotangent of any angle using the unit circle',
      'Derive the Pythagorean identity sin²α + cos²α = 1 from the equation of the circle',
      'Determine the signs of the functions by quadrant',
      'Compute trigonometric values of any angle (in degrees and radians) by reducing it to an acute angle',
      'Given the value of one function and the quadrant, find the values of the others',
    ],
    prerequisites: [
      'Sine, cosine and tangent in a right triangle',
      'Values for 30°, 45°, 60°',
      'Radian measure of an angle',
      'The coordinate plane, the Pythagorean theorem',
    ],
    durationMin: 34,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: right triangles and radians',
        goal: 'Review the definitions for an acute angle and radian measure',
        keyPoints: [
          'sin = opposite leg / hypotenuse',
          'cos = adjacent leg / hypotenuse',
          '180° = π',
        ],
        exampleIdeas: ['sin 30° = 1/2', '60° = π/3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'What is sin 120°?',
        goal: 'Show that a right triangle has no obtuse angle, so a new definition is needed',
        keyPoints: [
          'A Ferris wheel: the height of a cabin after turning 120°',
          'The triangle definition is not enough',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Coordinates of a point on the circle',
        goal: 'Notice that for an acute angle the point has coordinates (cos α, sin α), and extend this idea',
        keyPoints: ['Hypotenuse 1: x = cos α, y = sin α', '30° → (√3/2, 1/2)', '90°, 120°, 180°'],
        exampleIdeas: ['cos 180° = −1'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'The definition, the Pythagorean identity and the signs',
        goal: 'The definition for any angle, sin²α + cos²α = 1 and the signs by quadrant',
        keyPoints: [
          'Rotating P(1, 0) by angle α: Pα(cos α, sin α)',
          'tan α = sin α / cos α, cot α = cos α / sin α',
          'sin²α + cos²α = 1 — the equation of the circle',
          '−1 ≤ sin α, cos α ≤ 1',
          'Signs by quadrant',
        ],
        exampleIdeas: ['cos 200° < 0'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Reducing to an acute angle',
        goal: 'Algorithm: quadrant → reference angle → value → sign',
        keyPoints: [
          'Quadrant II: 180° − α',
          'III: α − 180°',
          'IV: 360° − α',
          'The sign comes from the quadrant',
        ],
        exampleIdeas: ['sin 150° = 1/2', 'cos 240° = −1/2', 'sin 210° = −1/2'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Degrees → radians → the others from one value → negative and large angles → an expression',
        keyPoints: [
          'cos 135°, tan 135°',
          'sin(7π/6), cos(5π/3)',
          'sin α = 3/5, quadrant II',
          'cos(−60°), sin 390°',
          '2 sin 30° + cos² 45° − tan 60° · cot 60°',
        ],
        exampleIdeas: ['−√2/2; −1', '−1/2; 1/2', 'cos α = −4/5, tan α = −3/4', '1/2; 1/2', '1/2'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Mistakes with the sign, undefined values and bounds',
        keyPoints: [
          'Forgetting the sign: cos 120° = 1/2',
          'Writing tan 90° = 0',
          'Trying to solve sin x = 1.5',
        ],
        exampleIdeas: ['cos 300° = 1/2'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull together the main ideas',
        keyPoints: [
          'cos α and sin α are the x- and y-coordinates of the point Pα on the unit circle.',
          'sin²α + cos²α = 1; tan α = sin α / cos α.',
          'Any angle can be reduced to an acute angle using its quadrant and reference angle.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`In a right triangle, for an acute angle $\alpha$:
\[ \sin\alpha = \frac{\text{opposite leg}}{\text{hypotenuse}}, \quad \cos\alpha = \frac{\text{adjacent leg}}{\text{hypotenuse}}, \quad \tan\alpha = \frac{\sin\alpha}{\cos\alpha}. \]
Key values: $\sin 30^\circ = \frac{1}{2}$, $\cos 30^\circ = \frac{\sqrt{3}}{2}$, $\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$, $\sin 60^\circ = \frac{\sqrt{3}}{2}$, $\cos 60^\circ = \frac{1}{2}$.

\textbf{Radians.} $180^\circ = \pi$ rad, so $\alpha^\circ = \frac{\pi\alpha}{180}$ rad: $30^\circ = \frac{\pi}{6}$, $45^\circ = \frac{\pi}{4}$, $60^\circ = \frac{\pi}{3}$, $90^\circ = \frac{\pi}{2}$.`,
      steps: [
        {
          say: r`Hello! Today we're working with the foundation of trigonometry — the unit circle. First let's recall grades 8 and 9: in a right triangle, the sine is the ratio of the opposite leg to the hypotenuse, and the cosine is the ratio of the adjacent leg to the hypotenuse.`,
          board: [
            { type: 'write', text: 'In a right triangle', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [4, -3],
                [4, 3],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'angle', vertex: [-4, -3], a: [4, -3], b: [4, 3] },
            {
              type: 'write',
              text: r`$\sin\alpha = \frac{BC}{AB}$, $\ \cos\alpha = \frac{AC}{AB}$`,
            },
          ],
        },
        {
          say: r`Let's also recall the key values: the sine of thirty degrees is one half, the cosine of sixty degrees is also one half, and at forty-five degrees both equal the square root of two over two. We also measure angles in radians: one hundred eighty degrees is pi radians.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin 30^\circ = \frac{1}{2}$, $\ \cos 30^\circ = \frac{\sqrt{3}}{2}$`,
            },
            { type: 'write', text: r`$\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$` },
            {
              type: 'write',
              text: r`$\sin 60^\circ = \frac{\sqrt{3}}{2}$, $\ \cos 60^\circ = \frac{1}{2}$`,
            },
            { type: 'formula', latex: r`180^\circ = \pi \ \text{rad}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. How many radians are in sixty degrees? Remember that one hundred eighty degrees is pi.`,
          board: [{ type: 'write', text: r`$60^\circ = \ ?$ rad`, color: RED }],
          check: {
            question: r`How many radians is an angle of $60^\circ$?`,
            choices: [
              r`$\frac{\pi}{6}$`,
              r`$\frac{\pi}{3}$`,
              r`$\frac{\pi}{2}$`,
              r`$\frac{2\pi}{3}$`,
            ],
            answerIndex: 1,
            explanation: r`$60^\circ = \frac{180^\circ}{3} = \frac{\pi}{3}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
The radius of a Ferris wheel is $1$ (one unit). A cabin turned counterclockwise by $120^\circ$ from the rightmost point. How high is it relative to the center?
\end{example}
For $30^\circ$ or $60^\circ$ the answer would be the sine. But a right triangle cannot have an angle of $120^\circ$: its acute angles are less than $90^\circ$. So "$\sin 120^\circ$" cannot be defined using a triangle. We need a definition that works for any angle — obtuse, greater than $180^\circ$, and even negative.`,
      steps: [
        {
          say: r`Now a question. The radius of a Ferris wheel is one unit. A cabin turned one hundred twenty degrees from the rightmost point. How high is it relative to the center? If the angle were thirty or sixty degrees, the answer would be the sine. But at one hundred twenty degrees?`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: onCircle(120), color: RED },
            { type: 'point', at: onCircle(120), label: 'cabin' },
            { type: 'write', text: r`Rotation $120^\circ$, height $= \ ?$`, color: BLUE },
          ],
        },
        {
          say: r`The problem is that a right triangle never has an angle of one hundred twenty degrees — its acute angles are less than ninety degrees. So the old definition doesn't work here. We need a new definition for any angle — and today we'll build it.`,
          board: [
            {
              type: 'write',
              text: r`$\sin 120^\circ$ — can't be defined with a triangle!`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`The circle centered at the origin with radius $1$ is called the \textbf{unit circle}. Rotate the point $P_0(1, 0)$ about the center by an acute angle $\alpha$ to get the point $P_\alpha(x, y)$. Dropping a perpendicular from $P_\alpha$ to the $x$-axis gives a right triangle with hypotenuse $1$:
\[ \cos\alpha = \frac{x}{1} = x, \qquad \sin\alpha = \frac{y}{1} = y. \]
For example, $P_{30^\circ}\left(\frac{\sqrt{3}}{2}, \frac{1}{2}\right)$. Now we take these equalities as the definition for \emph{any} angle: $P_{90^\circ}(0, 1)$, $P_{120^\circ}\left(-\frac{1}{2}, \frac{\sqrt{3}}{2}\right)$, $P_{180^\circ}(-1, 0)$.`,
      steps: [
        {
          say: r`Let's find the way ourselves. Draw a circle of radius one — the unit circle. Rotate the point one, zero by thirty degrees. If we drop a perpendicular from the point to the x-axis, we get a triangle with hypotenuse one. Its legs are the coordinates of the point!`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: onCircle(30), color: RED },
            { type: 'line', from: onCircle(30), to: [onCircle(30)[0], 0], color: BLUE },
            { type: 'point', at: onCircle(30), label: 'P₃₀°' },
            {
              type: 'write',
              text: r`$x = \cos 30^\circ = \frac{\sqrt{3}}{2}$, $\ y = \sin 30^\circ = \frac{1}{2}$`,
            },
          ],
        },
        {
          say: r`So for an acute angle, the cosine is the x-coordinate of the point and the sine is its y-coordinate. Now let's extend the idea: we'll say the same for any angle. Ninety degrees — the point zero, one: cosine zero, sine one. One hundred twenty degrees — minus one half and the square root of three over two. The answer to the Ferris wheel question is the square root of three over two!`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'point', at: onCircle(90), label: '90°: (0, 1)' },
            { type: 'point', at: onCircle(120), label: '120°' },
            { type: 'line', from: [0, 0], to: onCircle(120), color: RED },
            {
              type: 'write',
              text: r`$P_{120^\circ}\left(-\frac{1}{2}, \frac{\sqrt{3}}{2}\right)$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\sin 120^\circ = \frac{\sqrt{3}}{2}$, $\ \cos 120^\circ = -\frac{1}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Now you: where does the point one, zero end up if we rotate it by one hundred eighty degrees? Use that to find the cosine of one hundred eighty degrees.`,
          board: [
            {
              type: 'write',
              text: r`$P_{180^\circ} = \ ?$, $\ \cos 180^\circ = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`What is $\cos 180^\circ$?`,
            choices: ['$0$', '$1$', '$-1$', 'Undefined'],
            answerIndex: 2,
            explanation: r`$P_{180^\circ}(-1, 0)$: the $x$-coordinate is $-1$, so $\cos 180^\circ = -1$ (and $\sin 180^\circ = 0$).`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Let the point $P_\alpha(x, y)$ be obtained by rotating the point $P_0(1, 0)$ of the unit circle about the center by an angle $\alpha$ (counterclockwise for positive $\alpha$, clockwise for negative $\alpha$). Then
\[ \cos\alpha = x, \qquad \sin\alpha = y, \qquad \tan\alpha = \frac{y}{x}\ (x \ne 0), \qquad \cot\alpha = \frac{x}{y}\ (y \ne 0). \]
\end{definition}
\begin{theorem}[the Pythagorean identity]
For every $\alpha$, $\sin^2\alpha + \cos^2\alpha = 1$.
\end{theorem}
\begin{proof}
The point $P_\alpha(x, y)$ lies on the circle with center $O$ and radius $1$, so $OP_\alpha^2 = x^2 + y^2 = 1$ (the Pythagorean theorem). Substitute $x = \cos\alpha$, $y = \sin\alpha$.
\end{proof}
\begin{property}
$-1 \le \sin\alpha \le 1$, $\ -1 \le \cos\alpha \le 1$. Signs: in quadrant I all the functions are positive; in quadrant II only $\sin\alpha$ is positive; in quadrant III only $\tan\alpha$ and $\cot\alpha$ are positive; in quadrant IV only $\cos\alpha$ is positive.
\end{property}`,
      steps: [
        {
          say: r`Now the exact definition. We rotate the point one, zero by the angle alpha: counterclockwise for a positive angle, clockwise for a negative one. The x-coordinate of the resulting point is cosine alpha, and the y-coordinate is sine alpha. The tangent is the ratio of the y-coordinate to the x-coordinate, and the cotangent is the reverse.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Definition', color: BLUE },
            { type: 'formula', latex: r`P_\alpha(\cos\alpha,\ \sin\alpha)` },
            { type: 'box', color: RED },
            {
              type: 'formula',
              latex: r`\tan\alpha = \frac{\sin\alpha}{\cos\alpha},\qquad \cot\alpha = \frac{\cos\alpha}{\sin\alpha}`,
            },
          ],
        },
        {
          say: r`The most important identity follows right away from this definition. The point lies on the unit circle, so its distance from the center is one: x squared plus y squared equals one. Substitute cosine for x and sine for y. And one more thing: the coordinates lie between minus one and one, so the sine and cosine are in that interval too.`,
          board: [
            { type: 'write', text: r`$x^2 + y^2 = 1$ — the equation of the circle` },
            { type: 'formula', latex: r`\sin^2\alpha + \cos^2\alpha = 1` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$-1 \le \sin\alpha \le 1$, $\ -1 \le \cos\alpha \le 1$` },
          ],
        },
        {
          say: r`The signs depend on the quadrant. In the first quadrant both coordinates are positive — everything is positive. In the second, x is negative — only the sine is positive. In the third both are negative — only the tangent and cotangent are positive. In the fourth only the cosine is positive.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'point', at: [2.5, 2.5], label: 'I: all +' },
            { type: 'point', at: [-6, 2.5], label: 'II: sin +' },
            { type: 'point', at: [-6, -2.5], label: 'III: tan, cot +' },
            { type: 'point', at: [2.5, -2.5], label: 'IV: cos +' },
          ],
        },
        {
          say: r`Let's check. Which quadrant is an angle of two hundred degrees in? Use that to find the sign of the cosine of two hundred degrees.`,
          board: [{ type: 'write', text: r`$\cos 200^\circ$: sign?`, color: RED }],
          check: {
            question: r`What is the sign of $\cos 200^\circ$?`,
            choices: ['Positive', 'Negative', 'It equals zero'],
            answerIndex: 1,
            explanation: r`$180^\circ < 200^\circ < 270^\circ$ — quadrant III, the $x$-coordinate is negative: $\cos 200^\circ < 0$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`The unit circle is symmetric about the $x$- and $y$-axes. So the value of a function at any angle equals, or is the opposite of, its value at an acute \textbf{reference angle}.
\begin{rule}[reducing to an acute angle]
\begin{enumerate}
\item Determine which quadrant the angle is in.
\item Find the reference angle: in quadrant II $180^\circ - \alpha$, in quadrant III $\alpha - 180^\circ$, in quadrant IV $360^\circ - \alpha$.
\item Write the value for the reference angle.
\item Put the sign according to the quadrant.
\end{enumerate}
\end{rule}
\begin{example}
$\sin 150^\circ = \sin 30^\circ = \frac{1}{2}$ (quadrant II, sine is positive); $\ \cos 150^\circ = -\cos 30^\circ = -\frac{\sqrt{3}}{2}$; $\ \cos 240^\circ = -\cos 60^\circ = -\frac{1}{2}$ (quadrant III).
\end{example}`,
      steps: [
        {
          say: r`So how do we compute the functions of any angle? The circle is symmetric about the axes. The point for one hundred fifty degrees is the reflection of the point for thirty degrees in the y-axis: same height, opposite x-coordinate. So the sine of one hundred fifty degrees is one half, and the cosine is minus the square root of three over two.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'point', at: onCircle(30), label: '30°' },
            { type: 'point', at: onCircle(150), label: '150°' },
            { type: 'line', from: onCircle(150), to: onCircle(30), color: RED },
            {
              type: 'write',
              text: r`$\sin 150^\circ = \sin 30^\circ = \frac{1}{2}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\cos 150^\circ = -\cos 30^\circ = -\frac{\sqrt{3}}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The general plan has four steps: quadrant, reference angle, its value, and the sign. For example, the cosine of two hundred forty degrees: third quadrant, the reference angle is two hundred forty minus one hundred eighty, sixty. The cosine of sixty is one half, and in the third quadrant the cosine is negative: minus one half.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The reduction plan', color: BLUE },
            { type: 'write', text: '1) quadrant  2) reference angle  3) value  4) sign' },
            {
              type: 'write',
              text: r`II: $180^\circ - \alpha$; III: $\alpha - 180^\circ$; IV: $360^\circ - \alpha$`,
            },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$\cos 240^\circ$: III, $60^\circ$, $\frac{1}{2}$, minus $\Rightarrow -\frac{1}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Now apply the plan yourself: what is the sine of two hundred ten degrees? Don't forget the quadrant and the sign.`,
          board: [{ type: 'write', text: r`$\sin 210^\circ = \ ?$`, color: RED }],
          check: {
            question: r`What is $\sin 210^\circ$?`,
            choices: [
              r`$\frac{1}{2}$`,
              r`$-\frac{1}{2}$`,
              r`$-\frac{\sqrt{3}}{2}$`,
              r`$\frac{\sqrt{3}}{2}$`,
            ],
            answerIndex: 1,
            explanation: r`Quadrant III, reference angle $210^\circ - 180^\circ = 30^\circ$, the sine is negative: $-\frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\cos 135^\circ$ and $\tan 135^\circ$.
\end{example}
\begin{solution}
Quadrant II, reference angle $45^\circ$: $\cos 135^\circ = -\frac{\sqrt{2}}{2}$, $\sin 135^\circ = \frac{\sqrt{2}}{2}$, $\tan 135^\circ = -1$.
\end{solution}
\begin{example}
$\sin\frac{7\pi}{6}$ and $\cos\frac{5\pi}{3}$.
\end{example}
\begin{solution}
$\frac{7\pi}{6} = 210^\circ$: $\sin 210^\circ = -\frac{1}{2}$. $\ \frac{5\pi}{3} = 300^\circ$ (quadrant IV, reference angle $60^\circ$): $\cos 300^\circ = \frac{1}{2}$.
\end{solution}
\begin{example}
$\sin\alpha = \frac{3}{5}$, $\frac{\pi}{2} < \alpha < \pi$. Find $\cos\alpha$, $\tan\alpha$, $\cot\alpha$.
\end{example}
\begin{solution}
$\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$. In quadrant II $\cos\alpha < 0$: $\cos\alpha = -\frac{4}{5}$. $\ \tan\alpha = \frac{3/5}{-4/5} = -\frac{3}{4}$, $\ \cot\alpha = -\frac{4}{3}$.
\end{solution}
\begin{example}
$\cos(-60^\circ)$, $\sin(-30^\circ)$, $\sin 390^\circ$.
\end{example}
\begin{solution}
The point $P_{-\alpha}$ is symmetric to $P_\alpha$ about the $x$-axis: $\cos(-\alpha) = \cos\alpha$, $\sin(-\alpha) = -\sin\alpha$. So $\cos(-60^\circ) = \frac{1}{2}$, $\sin(-30^\circ) = -\frac{1}{2}$. A full turn brings the point back to its place: $\sin 390^\circ = \sin(360^\circ + 30^\circ) = \frac{1}{2}$.
\end{solution}
\begin{example}[exam level]
Compute $2\sin 30^\circ + \cos^2 45^\circ - \tan 60^\circ \cdot \cot 60^\circ$.
\end{example}
\begin{solution}
$2 \cdot \frac{1}{2} + \left(\frac{\sqrt{2}}{2}\right)^2 - 1 = 1 + \frac{1}{2} - 1 = \frac{1}{2}$ ($\tan\alpha \cdot \cot\alpha = 1$).
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first: the cosine and tangent of one hundred thirty-five degrees. Second quadrant, reference angle forty-five. The cosine is negative: minus the square root of two over two. The sine is positive, so the tangent equals minus one.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $135^\circ$: quadrant II, reference $45^\circ$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\cos 135^\circ = -\frac{\sqrt{2}}{2}$, $\ \sin 135^\circ = \frac{\sqrt{2}}{2}$`,
            },
            { type: 'write', text: r`$\tan 135^\circ = -1$`, color: GREEN },
          ],
        },
        {
          say: r`The second is in radians. Seven pi over six is one hundred eighty plus thirty, two hundred ten degrees: the sine is minus one half. Five pi over three is three hundred degrees, the fourth quadrant: the cosine is positive, one half.`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{7\pi}{6} = 210^\circ$: $\ \sin\frac{7\pi}{6} = -\frac{1}{2}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\frac{5\pi}{3} = 300^\circ$: $\ \cos\frac{5\pi}{3} = \frac{1}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The third: find the others from one value. Sine alpha equals three fifths, and alpha is in the second quadrant. From the Pythagorean identity, cosine squared is sixteen twenty-fifths. The cosine is plus or minus four fifths. Which sign do we take? In the second quadrant the cosine is negative! Now find the tangent yourself.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $\sin\alpha = \frac{3}{5}$, $\ \alpha$ in quadrant II`,
              color: BLUE,
            },
            { type: 'write', text: r`$\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$` },
            { type: 'write', text: r`Quadrant II: $\cos\alpha = -\frac{4}{5}$`, color: RED },
          ],
          check: {
            question: r`What is $\tan\alpha$ for this angle $\alpha$?`,
            choices: [r`$\frac{3}{4}$`, r`$-\frac{3}{4}$`, r`$-\frac{4}{3}$`, r`$\frac{4}{3}$`],
            answerIndex: 1,
            explanation: r`$\tan\alpha = \frac{\sin\alpha}{\cos\alpha} = \frac{3/5}{-4/5} = -\frac{3}{4}$.`,
          },
        },
        {
          say: r`The fourth: negative and large angles. Rotating by minus alpha is a reflection in the x-axis: the x-coordinate stays the same, the y-coordinate changes sign. So cosine is an even function and sine is an odd function. And three hundred ninety degrees is a full turn plus thirty, so the point lands in the same place as for thirty degrees.`,
          board: [
            {
              type: 'write',
              text: r`4) $\cos(-\alpha) = \cos\alpha$, $\ \sin(-\alpha) = -\sin\alpha$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\cos(-60^\circ) = \frac{1}{2}$, $\ \sin(-30^\circ) = -\frac{1}{2}$`,
            },
            {
              type: 'write',
              text: r`$\sin 390^\circ = \sin(360^\circ + 30^\circ) = \frac{1}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`And an exam-level example: two times the sine of thirty degrees plus the cosine squared of forty-five, minus the tangent of sixty times the cotangent of sixty. Compute each part separately. Hint: the product of the tangent and the cotangent is always one.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`2\sin 30^\circ + \cos^2 45^\circ - \tan 60^\circ \cdot \cot 60^\circ`,
            },
          ],
          check: {
            question: r`The value of the expression:`,
            choices: [r`$\frac{1}{2}$`, r`$\frac{3}{2}$`, r`$1$`, r`$0$`],
            answerIndex: 0,
            explanation: r`$2 \cdot \frac{1}{2} + \frac{2}{4} - 1 = 1 + \frac{1}{2} - 1 = \frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Forgetting the sign: $\cos 120^\circ = \cos 60^\circ = \frac{1}{2}$ is \emph{wrong}. $120^\circ$ is in quadrant II, where cosine is negative: $\cos 120^\circ = -\frac{1}{2}$.
\end{remark}
\begin{remark}[mistake 2]
Writing $\tan 90^\circ = 0$ is \emph{wrong}. $P_{90^\circ}(0, 1)$, $\tan 90^\circ = \frac{1}{0}$ — undefined. In the same way, $\cot 0^\circ$ and $\cot 180^\circ$ are undefined.
\end{remark}
\begin{remark}[mistake 3]
Trying to solve the equations $\sin x = 1.5$ or $\cos x = -2$. Sine and cosine never leave the interval $[-1, 1]$ — such equations have no solutions.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The most frequent one is finding the reference angle correctly and forgetting the sign. The cosine of one hundred twenty degrees is not one half but minus one half, because in the second quadrant the x-coordinate is negative. Every time, ask yourself: which part of the circle is the point in?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\cos 120^\circ = \frac{1}{2}$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$\cos 120^\circ = -\frac{1}{2}$ ✓ (quadrant II)`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The second mistake: writing the tangent of ninety degrees as zero. At ninety degrees the point is zero, one, the cosine is zero, and you can't divide by zero. The tangent of ninety degrees is undefined. The third mistake: trying to solve the equation sine x equals one point five. A y-coordinate is never greater than one — there are no solutions.`,
          board: [
            {
              type: 'write',
              text: r`$\tan 90^\circ = 0$ ✗ $\quad$ undefined ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\sin x = 1.5$ — no solutions, since $|\sin x| \le 1$`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's test ourselves. What is the cosine of three hundred degrees? Determine the quadrant and put the correct sign.`,
          board: [{ type: 'write', text: r`$\cos 300^\circ = \ ?$`, color: RED }],
          check: {
            question: r`What is $\cos 300^\circ$?`,
            choices: [
              r`$-\frac{1}{2}$`,
              r`$\frac{\sqrt{3}}{2}$`,
              r`$-\frac{\sqrt{3}}{2}$`,
              r`$\frac{1}{2}$`,
            ],
            answerIndex: 3,
            explanation: r`Quadrant IV, reference angle $360^\circ - 300^\circ = 60^\circ$, the cosine is positive: $\frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $P_\alpha(\cos\alpha, \sin\alpha)$ is a point of the unit circle; $\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$, $\cot\alpha = \frac{\cos\alpha}{\sin\alpha}$.
\item $\sin^2\alpha + \cos^2\alpha = 1$; $\ -1 \le \sin\alpha, \cos\alpha \le 1$.
\item Signs: I — all $+$, II — $\sin$, III — $\tan, \cot$, IV — $\cos$.
\item Reduction: quadrant $\to$ reference angle $\to$ value $\to$ sign.
\item $\cos(-\alpha) = \cos\alpha$, $\sin(-\alpha) = -\sin\alpha$; a rotation by $360^\circ$ does not change the values.
\end{itemize}
\textbf{Next topics:} trigonometric formulas (sum and double-angle), graphs of trigonometric functions, trigonometric equations — all of them rely on the unit circle.`,
      steps: [
        {
          say: r`Let's sum up. On the unit circle, the x-coordinate of a point is the cosine and the y-coordinate is the sine. This definition works for any angle. The Pythagorean identity and the signs follow from it. And any angle is reduced to an acute one using its quadrant and reference angle.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`P_\alpha(\cos\alpha,\ \sin\alpha), \quad \sin^2\alpha + \cos^2\alpha = 1`,
            },
            { type: 'write', text: 'Quadrant → reference angle → value → sign' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`In the next lessons we'll use this circle to study trigonometric formulas and equations. Draw a big unit circle in your notebook and mark the points for the key angles — it will be your best helper. Good luck!`,
          board: [
            { type: 'write', text: 'Next: formulas, graphs, equations' },
            { type: 'formula', latex: r`\sin x = \frac{1}{2} \ \Rightarrow\ x = ?` },
          ],
        },
      ],
    },
  ],
};
