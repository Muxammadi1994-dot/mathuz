import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** The 6-8-10 right triangle ABC (right angle at C) drawn to scale, with side lengths. */
const abc = () => [
  {
    type: 'polygon' as const,
    points: [
      [-4, -3],
      [4, -3],
      [4, 3],
    ] as P[],
    labels: ['A', 'C', 'B'],
  },
  { type: 'angle' as const, vertex: [4, -3] as P, a: [-4, -3] as P, b: [4, 3] as P },
  { type: 'point' as const, at: [0, -3] as P, label: '8' },
  { type: 'point' as const, at: [4, 0] as P, label: '6' },
  { type: 'point' as const, at: [-0.5, 0.2] as P, label: '10' },
];

/** Digital SAT. Right triangles and trigonometry — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-geo-right-trig-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Right Triangles and Trigonometry (Digital SAT)',
    objectives: [
      'Use the Pythagorean theorem in both directions and recognise Pythagorean triples instantly',
      'Use the $45^\\circ$-$45^\\circ$-$90^\\circ$ and $30^\\circ$-$60^\\circ$-$90^\\circ$ triangles from the reference sheet',
      'Define sine, cosine and tangent with SOH-CAH-TOA and find them from side lengths',
      'Use $\\sin x^\\circ = \\cos(90 - x)^\\circ$ to solve the SAT complementary-angle questions',
      'Avoid traps: wrong side as hypotenuse, opposite/adjacent from the wrong angle, Desmos in radian mode',
    ],
    prerequisites: [
      'Squares and square roots, simplifying $\\sqrt{50} = 5\\sqrt{2}$',
      'Triangle angle sum and similar triangles',
      'Solving linear equations',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Parts of a right triangle',
        goal: 'Name the legs and the hypotenuse, and see that the hypotenuse is the longest side',
        keyPoints: [
          'The hypotenuse is opposite the right angle',
          'The hypotenuse is the longest side',
          'The two acute angles add to $90^\\circ$',
        ],
        exampleIdeas: ['$\\triangle MNK$ with $\\angle N = 90^\\circ$: hypotenuse $MK$'],
      },
      {
        id: 'pythagoras',
        kind: 'theorem',
        title: 'The Pythagorean theorem and triples',
        goal: 'Apply $a^2 + b^2 = c^2$ to find a missing side and memorise the common triples',
        keyPoints: [
          '$a^2 + b^2 = c^2$, with $c$ the hypotenuse',
          'Triples $3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$, $7$-$24$-$25$ and their multiples',
          'Converse: if $a^2 + b^2 = c^2$, the triangle is right',
        ],
        exampleIdeas: ['Ladder $13$, foot $5$ m from the wall: height $12$'],
      },
      {
        id: 'special',
        kind: 'theorem',
        title: 'Special right triangles',
        goal: 'Derive and use the side ratios $1 : 1 : \\sqrt{2}$ and $1 : \\sqrt{3} : 2$',
        keyPoints: [
          '$45^\\circ$-$45^\\circ$-$90^\\circ$: $x$, $x$, $x\\sqrt{2}$',
          '$30^\\circ$-$60^\\circ$-$90^\\circ$: $x$, $x\\sqrt{3}$, $2x$',
          'The short leg is opposite $30^\\circ$',
        ],
        exampleIdeas: [
          'Leg $7$: hypotenuse $7\\sqrt{2}$',
          'Hypotenuse $14$: legs $7$ and $7\\sqrt{3}$',
        ],
      },
      {
        id: 'sohcahtoa',
        kind: 'define',
        title: 'Sine, cosine, tangent: SOH-CAH-TOA',
        goal: 'Define the trigonometric ratios of an acute angle and compute them from sides',
        keyPoints: [
          '$\\sin = \\frac{\\text{opp}}{\\text{hyp}}$, $\\cos = \\frac{\\text{adj}}{\\text{hyp}}$, $\\tan = \\frac{\\text{opp}}{\\text{adj}}$',
          'The ratios depend only on the angle (similar triangles)',
          'Opposite and adjacent depend on which angle you stand at',
        ],
        exampleIdeas: [
          '$6$-$8$-$10$: $\\sin A = \\frac{3}{5}$, $\\cos A = \\frac{4}{5}$, $\\tan A = \\frac{3}{4}$',
        ],
      },
      {
        id: 'complementary',
        kind: 'theorem',
        title: 'Complementary angles: $\\sin x^\\circ = \\cos(90 - x)^\\circ$',
        goal: 'See why the sine of one acute angle is the cosine of the other and use it in equations',
        keyPoints: [
          '$\\sin A = \\cos B$ when $A + B = 90^\\circ$',
          'If $\\sin a^\\circ = \\cos b^\\circ$ (acute angles), then $a + b = 90$',
        ],
        exampleIdeas: ['$\\sin 40^\\circ = \\cos 50^\\circ$'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder from triples to special triangles, a ratio from a ratio, and complementary-angle equations',
        keyPoints: [
          'Hypotenuse from legs',
          'Leg from hypotenuse',
          'A $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle',
          'Diagonal of a square',
          'Tangent from cosine',
          'Complementary-angle equation',
        ],
        exampleIdeas: [
          'Legs $6$, $8$: $10$',
          'Hypotenuse $26$, leg $10$: $24$',
          'Hypotenuse $14$: $7$, $7\\sqrt{3}$',
          'Diagonal $10$: area $50$',
          '$\\cos A = \\frac{12}{13} \\Rightarrow \\tan A = \\frac{5}{12}$',
          '$\\sin(2x + 10)^\\circ = \\cos(3x - 5)^\\circ$: $x = 17$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the common errors and how to avoid them',
        keyPoints: [
          'Adding squares when the hypotenuse is given',
          'Opposite and adjacent read from the wrong angle',
          'Desmos in radian mode',
        ],
        exampleIdeas: [
          'Hypotenuse $13$, leg $5$: $12$, not $\\sqrt{194}$',
          'Desmos $\\sin(30) \\approx -0.988$ in radians',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the main ideas and connect them to circles and radians',
        keyPoints: [
          'In a right triangle $a^2 + b^2 = c^2$ with $c$ the hypotenuse, and spotting triples like $3$-$4$-$5$ and $5$-$12$-$13$ saves time.',
          'The special right triangles have sides $x$, $x$, $x\\sqrt{2}$ and $x$, $x\\sqrt{3}$, $2x$, with the short leg opposite the $30^\\circ$ angle.',
          'SOH-CAH-TOA defines sine, cosine and tangent from the sides as seen from a chosen angle, and $\\sin x^\\circ = \\cos(90 - x)^\\circ$ because the two acute angles are complementary.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
In a \textbf{right triangle} one angle is $90^\circ$. The side opposite the right angle is the \textbf{hypotenuse}; the other two sides are the \textbf{legs}.
\end{definition}
\begin{remark}
The right angle is the largest angle of the triangle, so the hypotenuse is the \emph{longest} side. The two acute angles add to $180^\circ - 90^\circ = 90^\circ$: they are \textbf{complementary}.
\end{remark}`,
      steps: [
        {
          say: r`Welcome! Right triangles are one of the most rewarding SAT topics: a few facts, and many questions. Here is triangle $ABC$ with the right angle at $C$. The side opposite the right angle, $AB$, is the hypotenuse; the other two sides are the legs.`,
          board: [
            { type: 'write', text: 'Right triangle', color: BLUE },
            ...abc(),
            { type: 'write', text: r`hypotenuse $AB$: opposite the $90^\circ$ angle`, color: RED },
            { type: 'write', text: r`legs $AC$, $BC$` },
          ],
        },
        {
          say: r`Two facts to remember. The hypotenuse is always the longest side, and the two acute angles add up to $90^\circ$. Quick test: in triangle $MNK$ the right angle is at $N$. Which side is the hypotenuse?`,
          board: [
            { type: 'write', text: 'hypotenuse = longest side' },
            { type: 'write', text: r`$\angle A + \angle B = 90^\circ$` },
          ],
          check: {
            question: r`In $\triangle MNK$, $\angle N = 90^\circ$. Which side is the hypotenuse?`,
            choices: [r`$MK$`, r`$MN$`, r`$NK$`],
            answerIndex: 0,
            explanation: r`The hypotenuse lies opposite the right angle. The side not touching $N$ is $MK$.`,
          },
        },
      ],
    },
    /* 2. Pythagoras */
    {
      materialLatex: r`\begin{theorem}[Pythagorean theorem]
In a right triangle with legs $a$, $b$ and hypotenuse $c$:
\[ a^2 + b^2 = c^2. \]
Conversely, if the sides of a triangle satisfy $a^2 + b^2 = c^2$, the triangle has a right angle opposite $c$.
\end{theorem}
\begin{remark}[Pythagorean triples]
Whole-number solutions appear constantly on the SAT: $3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$, $7$-$24$-$25$, and their multiples such as $6$-$8$-$10$ or $10$-$24$-$26$. Recognising a triple skips the computation.
\end{remark}
\begin{example}
A $13$ ft ladder leans against a wall with its foot $5$ ft from the wall. How high does it reach?
\end{example}
\begin{solution}
The ladder is the hypotenuse: $h^2 + 5^2 = 13^2$, so $h^2 = 169 - 25 = 144$ and $h = 12$ ft. (The triple $5$-$12$-$13$.)
\end{solution}`,
      steps: [
        {
          say: r`The most famous theorem in geometry, and it is on the reference sheet: the squares of the legs add up to the square of the hypotenuse. Look at our triangle: $6^2 + 8^2 = 36 + 64 = 100 = 10^2$. It works.`,
          board: [
            { type: 'newPage' },
            ...abc(),
            { type: 'formula', latex: r`a^2 + b^2 = c^2` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$6^2 + 8^2 = 36 + 64 = 100 = 10^2$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`SAT writers love whole-number triangles called Pythagorean triples. Memorise these four: 3-4-5, 5-12-13, 8-15-17 and 7-24-25, and their multiples. If you see legs 6 and 8, you know the hypotenuse is 10 without calculating.`,
          board: [
            { type: 'write', text: 'Triples:', color: BLUE },
            { type: 'write', text: '3-4-5, 5-12-13, 8-15-17, 7-24-25' },
            { type: 'write', text: 'and multiples: 6-8-10, 10-24-26, ...' },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`A ladder 13 feet long leans against a wall, its foot 5 feet from the wall. The ladder is the hypotenuse, so we subtract: $13^2 - 5^2$. Or just spot the triple! How high does it reach?`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-5, -5], to: [-5, 6] },
            { type: 'line', from: [-6, -5], to: [3, -5] },
            { type: 'line', from: [-1, -5], to: [-5, 4.6], color: RED },
            { type: 'angle', vertex: [-5, -5], a: [3, -5], b: [-5, 6] },
            { type: 'point', at: [-3, -5], label: '5' },
            { type: 'point', at: [-2.6, 0], label: '13' },
            { type: 'point', at: [-5, 0], label: 'h' },
          ],
          check: {
            question: r`A $13$ ft ladder leans against a wall with its foot $5$ ft from the wall. How high up the wall does it reach?`,
            choices: [r`$12$ ft`, r`$\sqrt{194}$ ft`, r`$8$ ft`, r`$18$ ft`],
            answerIndex: 0,
            explanation: r`$h^2 = 13^2 - 5^2 = 169 - 25 = 144$, $h = 12$: the $5$-$12$-$13$ triple. $\sqrt{194}$ wrongly adds the squares.`,
          },
        },
      ],
    },
    /* 3. special right triangles */
    {
      materialLatex: r`The SAT reference sheet shows two special right triangles.
\begin{theorem}[$45^\circ$-$45^\circ$-$90^\circ$]
An isosceles right triangle with legs $x$ has hypotenuse $x\sqrt{2}$.
\end{theorem}
\begin{proof}
$c^2 = x^2 + x^2 = 2x^2$, so $c = x\sqrt{2}$.
\end{proof}
\begin{theorem}[$30^\circ$-$60^\circ$-$90^\circ$]
If the leg opposite $30^\circ$ is $x$, then the hypotenuse is $2x$ and the leg opposite $60^\circ$ is $x\sqrt{3}$.
\end{theorem}
\begin{proof}
Two copies of the triangle glued along the long leg form an equilateral triangle with side $2x$, so the hypotenuse is $2x$. Then the long leg is $\sqrt{(2x)^2 - x^2} = \sqrt{3x^2} = x\sqrt{3}$.
\end{proof}
\begin{example}
A $30^\circ$-$60^\circ$-$90^\circ$ triangle has hypotenuse $14$. The short leg is $7$ and the long leg is $7\sqrt{3}$.
\end{example}`,
      steps: [
        {
          say: r`Two special triangles are on the reference sheet. First, the $45^\circ$-$45^\circ$-$90^\circ$ triangle: half of a square. Both legs are $x$, so $c^2 = 2x^2$ and the hypotenuse is $x\sqrt{2}$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [0, -4],
                [-6, 2],
              ],
            },
            { type: 'angle', vertex: [-6, -4], a: [0, -4], b: [-6, 2] },
            { type: 'point', at: [-3, -4], label: 'x' },
            { type: 'point', at: [-6, -1], label: 'x' },
            { type: 'point', at: [-2.8, -0.6], label: 'x√2' },
            {
              type: 'write',
              text: r`$45^\circ$-$45^\circ$-$90^\circ$: $x,\ x,\ x\sqrt{2}$`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Second, the $30^\circ$-$60^\circ$-$90^\circ$ triangle: half of an equilateral triangle. So the hypotenuse is twice the short leg, and the short leg sits opposite the $30^\circ$ angle. The long leg is $x\sqrt{3}$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-2, -4],
                [3.2, -4],
                [-2, -1],
              ],
            },
            { type: 'angle', vertex: [-2, -4], a: [3.2, -4], b: [-2, -1] },
            { type: 'angle', vertex: [3.2, -4], a: [-2, -4], b: [-2, -1] },
            { type: 'point', at: [2, -3.6], label: '30°' },
            { type: 'point', at: [-2, -2.5], label: 'x' },
            { type: 'point', at: [0.6, -4], label: 'x√3' },
            { type: 'point', at: [0.6, -2.3], label: '2x' },
            {
              type: 'write',
              text: r`$30^\circ$-$60^\circ$-$90^\circ$: $x,\ x\sqrt{3},\ 2x$`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Rule of thumb: find $x$ first, then everything else follows. An isosceles right triangle has legs of 7. What is the hypotenuse?`,
          board: [{ type: 'write', text: 'find x first → the rest follows', color: BLUE }],
          check: {
            question: r`An isosceles right triangle has legs of length $7$. What is the length of the hypotenuse?`,
            choices: [r`$7\sqrt{2}$`, r`$14$`, r`$7\sqrt{3}$`, r`$49$`],
            answerIndex: 0,
            explanation: r`A $45^\circ$-$45^\circ$-$90^\circ$ triangle has hypotenuse $x\sqrt{2} = 7\sqrt{2}$. Check: $49 + 49 = 98 = (7\sqrt{2})^2$.`,
          },
        },
      ],
    },
    /* 4. SOH-CAH-TOA */
    {
      materialLatex: r`\begin{definition}
For an acute angle $A$ of a right triangle:
\[ \sin A = \frac{\text{opposite}}{\text{hypotenuse}},\qquad \cos A = \frac{\text{adjacent}}{\text{hypotenuse}},\qquad \tan A = \frac{\text{opposite}}{\text{adjacent}}. \]
Memory aid: \textbf{SOH-CAH-TOA}.
\end{definition}
\begin{remark}
All right triangles with the same acute angle $A$ are similar (AA), so these ratios depend only on the angle, not on the size of the triangle.
\end{remark}
\begin{example}
In $\triangle ABC$ with $\angle C = 90^\circ$, $AC = 8$, $BC = 6$, $AB = 10$:
\[ \sin A = \frac{6}{10} = \frac{3}{5},\quad \cos A = \frac{8}{10} = \frac{4}{5},\quad \tan A = \frac{6}{8} = \frac{3}{4}. \]
Seen from $B$ the roles swap: $\sin B = \frac{4}{5}$, $\cos B = \frac{3}{5}$, $\tan B = \frac{4}{3}$.
\end{example}`,
      steps: [
        {
          say: r`Now trigonometry. Stand at angle $A$. The side across from you, $BC$, is opposite; the leg touching you, $AC$, is adjacent; $AB$ is the hypotenuse. SOH-CAH-TOA: sine is opposite over hypotenuse, cosine adjacent over hypotenuse, tangent opposite over adjacent.`,
          board: [
            { type: 'newPage' },
            ...abc(),
            { type: 'angle', vertex: [-4, -3], a: [4, -3], b: [4, 3] },
            { type: 'write', text: 'SOH-CAH-TOA', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`For our 6-8-10 triangle: $\sin A = \frac{6}{10} = \frac{3}{5}$, $\cos A = \frac{8}{10} = \frac{4}{5}$, $\tan A = \frac{6}{8} = \frac{3}{4}$. Why do these not depend on the size of the triangle? Every right triangle with the same angle $A$ is similar, so the ratios stay the same.`,
          board: [
            {
              type: 'formula',
              latex: r`\sin A = \frac{6}{10} = \frac{3}{5},\ \cos A = \frac{8}{10} = \frac{4}{5},\ \tan A = \frac{3}{4}`,
            },
            { type: 'write', text: 'same angle → similar triangles → same ratios' },
          ],
        },
        {
          say: r`Careful: opposite and adjacent change when you move to the other angle. Stand at $B$ now. Which side is adjacent to $B$? Use it to find $\cos B$.`,
          board: [{ type: 'write', text: r`stand at $B$: $\cos B = \ ?$`, color: BLUE }],
          check: {
            question: r`In $\triangle ABC$, $\angle C = 90^\circ$, $AC = 8$, $BC = 6$ and $AB = 10$. What is $\cos B$?`,
            choices: [r`$\frac{3}{5}$`, r`$\frac{4}{5}$`, r`$\frac{3}{4}$`, r`$\frac{4}{3}$`],
            answerIndex: 0,
            explanation: r`The leg touching $B$ is $BC = 6$, so $\cos B = \frac{6}{10} = \frac{3}{5}$. $\frac{4}{5}$ is $\cos A$ — read from the wrong angle.`,
          },
        },
      ],
    },
    /* 5. complementary angles */
    {
      materialLatex: r`\begin{theorem}
If $A$ and $B$ are the acute angles of a right triangle, then $A + B = 90^\circ$ and
\[ \sin A = \cos B, \qquad \cos A = \sin B. \]
Equivalently, $\sin x^\circ = \cos(90 - x)^\circ$ for $0 < x < 90$.
\end{theorem}
\begin{proof}
The side opposite $A$ is the side adjacent to $B$. Hence $\sin A = \frac{BC}{AB} = \cos B$.
\end{proof}
\begin{remark}[SAT form]
If $\sin a^\circ = \cos b^\circ$ for acute angles, then $a + b = 90$.
\end{remark}
\begin{example}
$\sin 40^\circ = \cos 50^\circ$, and if $\sin x^\circ = \cos 25^\circ$ then $x = 65$.
\end{example}`,
      steps: [
        {
          say: r`Look at the check you just did: $\cos B$ equalled $\sin A$. That is no accident. The side opposite $A$ is the side adjacent to $B$. And since $A + B = 90^\circ$, we get the identity the SAT asks about almost every test: $\sin x^\circ = \cos(90 - x)^\circ$.`,
          board: [
            { type: 'newPage' },
            ...abc(),
            { type: 'write', text: r`$\sin A = \frac{BC}{AB} = \cos B$` },
            { type: 'formula', latex: r`\sin x^\circ = \cos(90 - x)^\circ` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`In practice: if the sine of one acute angle equals the cosine of another, the two angles add up to 90. So $\sin 40^\circ = \cos 50^\circ$. Try one.`,
          board: [
            {
              type: 'write',
              text: r`$\sin a^\circ = \cos b^\circ \Rightarrow a + b = 90$`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`If $\sin x^\circ = \cos 25^\circ$ and $0 < x < 90$, what is $x$?`,
            choices: [r`$65$`, r`$25$`, r`$155$`, r`$115$`],
            answerIndex: 0,
            explanation: r`Sine of an angle equals cosine of its complement: $x + 25 = 90$, so $x = 65$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
A right triangle has legs $6$ and $8$. Find the hypotenuse.
\end{example}
\begin{solution}
$c^2 = 36 + 64 = 100$, $c = 10$ (a multiple of $3$-$4$-$5$).
\end{solution}
\begin{example}
A right triangle has hypotenuse $26$ and one leg $10$. Find the other leg.
\end{example}
\begin{solution}
$b^2 = 26^2 - 10^2 = 676 - 100 = 576$, $b = 24$ (the triple $5$-$12$-$13$ times $2$).
\end{solution}
\begin{example}
A $30^\circ$-$60^\circ$-$90^\circ$ triangle has hypotenuse $14$. Find both legs.
\end{example}
\begin{solution}
$2x = 14$, $x = 7$: the short leg is $7$ and the long leg is $7\sqrt{3}$.
\end{solution}
\begin{example}
The diagonal of a square is $10$. Find the area of the square.
\end{example}
\begin{solution}
The diagonal cuts the square into two $45^\circ$-$45^\circ$-$90^\circ$ triangles: $s\sqrt{2} = 10$, so $s = \frac{10}{\sqrt{2}} = 5\sqrt{2}$ and the area is $s^2 = 50$.
\end{solution}
\begin{example}
In a right triangle, $\cos A = \frac{12}{13}$. Find $\tan A$.
\end{example}
\begin{solution}
Draw a triangle with adjacent side $12$ and hypotenuse $13$. The opposite side is $\sqrt{169 - 144} = 5$, so $\tan A = \frac{5}{12}$.
\end{solution}
\begin{example}[SAT hard]
For acute angles, $\sin(2x + 10)^\circ = \cos(3x - 5)^\circ$. Find $x$.
\end{example}
\begin{solution}
The angles are complementary: $(2x + 10) + (3x - 5) = 90$, so $5x + 5 = 90$ and $x = 17$. Check: $44^\circ + 46^\circ = 90^\circ$.
\end{solution}`,
      steps: [
        {
          say: r`Example ladder. One: legs 6 and 8. You can square and add — 36 plus 64 is 100 — or simply recognise 3-4-5 doubled. The hypotenuse is 10.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) legs $6$, $8$: $c^2 = 36 + 64 = 100$`, color: BLUE },
            { type: 'write', text: r`$c = 10$ (3-4-5 × 2)`, color: GREEN },
          ],
        },
        {
          say: r`Two: hypotenuse 26, one leg 10. Now we subtract, because the hypotenuse is given: 676 minus 100 is 576, and the square root is 24. Or: 10 and 26 are 5 and 13 doubled, so the leg is 12 doubled.`,
          board: [
            { type: 'write', text: r`2) $c = 26$, $a = 10$: $b^2 = 676 - 100 = 576$`, color: BLUE },
            { type: 'write', text: r`$b = 24$ (5-12-13 × 2)`, color: GREEN },
          ],
        },
        {
          say: r`Three: a $30^\circ$-$60^\circ$-$90^\circ$ triangle with hypotenuse 14. The hypotenuse is $2x$, so $x = 7$ — that is the short leg, opposite $30^\circ$. The long leg is $7\sqrt{3}$.`,
          board: [
            { type: 'write', text: r`3) $2x = 14 \Rightarrow x = 7$`, color: BLUE },
            { type: 'write', text: r`legs $7$ and $7\sqrt{3}$`, color: GREEN },
          ],
        },
        {
          say: r`Four: a square with diagonal 10. The diagonal splits it into two $45^\circ$-$45^\circ$-$90^\circ$ triangles, so $s\sqrt{2} = 10$ and $s = 5\sqrt{2}$. The area is $s^2 = 25 \cdot 2 = 50$. Shortcut: the area of a square is half the diagonal squared.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [3, -3],
                [3, 3],
                [-3, 3],
              ],
            },
            { type: 'line', from: [-3, -3], to: [3, 3], color: RED },
            { type: 'point', at: [0.3, -0.6], label: '10' },
            { type: 'write', text: r`4) $s\sqrt{2} = 10 \Rightarrow s = 5\sqrt{2}$`, color: BLUE },
            { type: 'write', text: r`$A = s^2 = 50$`, color: GREEN },
          ],
        },
        {
          say: r`Five, a ratio from a ratio: $\cos A = \frac{12}{13}$, find $\tan A$. Draw any triangle with adjacent 12 and hypotenuse 13. The opposite side comes from the triple: 5. Now read off the tangent.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [6, -3],
                [6, 2],
              ],
              labels: ['A', '', ''],
            },
            { type: 'angle', vertex: [6, -3], a: [-6, -3], b: [6, 2] },
            { type: 'point', at: [0, -3], label: '12' },
            { type: 'point', at: [6, -0.5], label: '5' },
            { type: 'point', at: [-0.5, 0], label: '13' },
            { type: 'write', text: r`5) $\cos A = \frac{12}{13}$, $\tan A = ?$`, color: BLUE },
          ],
          check: {
            question: r`In a right triangle, $\cos A = \frac{12}{13}$. What is $\tan A$?`,
            choices: [r`$\frac{5}{12}$`, r`$\frac{12}{5}$`, r`$\frac{5}{13}$`, r`$\frac{13}{12}$`],
            answerIndex: 0,
            explanation: r`Adjacent $12$, hypotenuse $13$, so opposite $= \sqrt{169 - 144} = 5$. $\tan A = \frac{\text{opp}}{\text{adj}} = \frac{5}{12}$.`,
          },
        },
        {
          say: r`SAT-hard: $\sin(2x + 10)^\circ = \cos(3x - 5)^\circ$. A sine equals a cosine, so the angles are complementary. Add them, set the sum to 90 and solve for $x$.`,
          board: [
            { type: 'write', text: r`6) $\sin(2x + 10)^\circ = \cos(3x - 5)^\circ$`, color: BLUE },
            { type: 'write', text: r`$(2x + 10) + (3x - 5) = 90$` },
          ],
          check: {
            question: r`If $\sin(2x + 10)^\circ = \cos(3x - 5)^\circ$ and both angles are acute, what is $x$?`,
            choices: [r`$17$`, r`$15$`, r`$19$`, r`$85$`],
            answerIndex: 0,
            explanation: r`$5x + 5 = 90$, so $x = 17$. Check: $2 \cdot 17 + 10 = 44$ and $3 \cdot 17 - 5 = 46$; $44 + 46 = 90$ ✓. Setting the angles equal gives the trap $x = 15$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: the hypotenuse is given]
With hypotenuse $13$ and leg $5$, some students compute $\sqrt{13^2 + 5^2} = \sqrt{194}$. The hypotenuse is the longest side, so the missing leg must be shorter: $\sqrt{169 - 25} = 12$.
\end{remark}
\begin{remark}[mistake 2: the wrong angle]
Opposite and adjacent are defined relative to a specific angle. Before writing a ratio, mark the angle and name the sides from it.
\end{remark}
\begin{remark}[mistake 3: Desmos in radians]
Desmos starts in radian mode, where $\sin(30) \approx -0.988$. For degrees, open the settings (wrench icon) and choose Degrees; then $\sin(30) = 0.5$. Most SAT trigonometry is exact (special triangles, ratios of sides), so a calculator is rarely needed at all.
\end{remark}`,
      steps: [
        {
          say: r`The traps. Number one: the hypotenuse is given and the student still adds the squares. Hypotenuse 13 and leg 5 gives $\sqrt{194}$, about 13.9 — longer than the hypotenuse, which is impossible. When $c$ is given, subtract.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$c = 13$, $a = 5$: $\sqrt{169 + 25}$ ✗`, color: RED },
            { type: 'write', text: r`$b = \sqrt{169 - 25} = 12$ ✓`, color: GREEN },
            { type: 'write', text: 'a leg is always shorter than the hypotenuse' },
          ],
        },
        {
          say: r`Trap two: reading opposite and adjacent from the wrong angle. Before you write any ratio, mark the angle on the figure and name the sides from that angle. It takes two seconds and saves points.`,
          board: [
            { type: 'write', text: 'mark the angle first, then opp / adj', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Trap three, a Desmos one. A student types sin of 30 and sees about minus 0.988. What went wrong?`,
          board: [{ type: 'write', text: r`Desmos: sin(30) → $-0.988$ ?`, color: BLUE }],
          check: {
            question: r`In Desmos, a student types $\sin(30)$ and gets about $-0.988$ instead of $0.5$. Why?`,
            choices: [
              'Desmos is in radian mode; switch to degrees in settings',
              'sin 30° really is negative',
              'Desmos rounds trigonometric values badly',
            ],
            answerIndex: 0,
            explanation: r`Desmos starts in radians, and $30$ radians is a different angle. In the settings (wrench icon) choose Degrees; then $\sin(30) = 0.5$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Pythagorean theorem: $a^2 + b^2 = c^2$, $c$ the hypotenuse (longest side). Triples: $3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$, $7$-$24$-$25$.
\item $45^\circ$-$45^\circ$-$90^\circ$: $x$, $x$, $x\sqrt{2}$. $30^\circ$-$60^\circ$-$90^\circ$: $x$, $x\sqrt{3}$, $2x$.
\item SOH-CAH-TOA: $\sin = \frac{\text{opp}}{\text{hyp}}$, $\cos = \frac{\text{adj}}{\text{hyp}}$, $\tan = \frac{\text{opp}}{\text{adj}}$.
\item $\sin x^\circ = \cos(90 - x)^\circ$; if $\sin a^\circ = \cos b^\circ$ then $a + b = 90$.
\item Desmos: switch to degree mode for trigonometry in degrees.
\end{itemize}
\textbf{Next topic:} circles — arcs, sectors and radians, where the $30^\circ$-$60^\circ$-$90^\circ$ triangle reappears.`,
      steps: [
        {
          say: r`Let us sum up. $a^2 + b^2 = c^2$ with $c$ the hypotenuse, and spot the triples. The special triangles: $x$, $x$, $x\sqrt{2}$ and $x$, $x\sqrt{3}$, $2x$, with the short leg opposite $30^\circ$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$a^2 + b^2 = c^2$; triples 3-4-5, 5-12-13` },
            { type: 'write', text: r`$x, x, x\sqrt{2}$ and $x, x\sqrt{3}, 2x$` },
          ],
        },
        {
          say: r`SOH-CAH-TOA from the angle you stand at, and the complementary rule $\sin x^\circ = \cos(90 - x)^\circ$. Next time: circles, arcs and radians. Keep practising — these questions become free points!`,
          board: [
            { type: 'write', text: 'SOH-CAH-TOA', color: RED },
            { type: 'formula', latex: r`\sin x^\circ = \cos(90 - x)^\circ` },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
