import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 9. Concept lesson: the law of cosines and the law of sines, solving triangles — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s4',
  conceptId: 'g9-sine-cosine-law',
  locale: 'en',
  grade: 9,
  plan: {
    title: 'The Law of Sines and the Law of Cosines',
    objectives: [
      'Prove the law of cosines using coordinates',
      'Prove the law of sines using the area formula and connect it with 2R',
      'Choose which law to apply based on the given data',
      'Find an angle from three sides and determine the type of a triangle',
      'Solve problems about the diagonals of a parallelogram and the circumscribed circle',
    ],
    prerequisites: [
      'sin and cos in a right triangle',
      'Sine and cosine of angles from 0° to 180°',
      'The area of a triangle S = ½ab sin C',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: values of sine and cosine',
        goal: 'Review the main values for angles from 0° to 180°',
        keyPoints: [
          'sin 30° = cos 60° = ½',
          'cos 120° = −½, sin 120° = √3/2',
          'sin(180° − α) = sin α, cos(180° − α) = −cos α',
        ],
        exampleIdeas: ['cos 120° = −½'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Across the lake',
        goal: 'Show the need to find a side in a triangle without a right angle',
        keyPoints: [
          'CA = 50 m, CB = 80 m, ∠C = 60°',
          'AB cannot be measured',
          'The Pythagorean theorem does not work',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'How does the side change when the angle changes?',
        goal: 'Change the angle between the sides a = 4, b = 3 and watch c²',
        keyPoints: [
          '90°: c² = 25',
          '60°: using coordinates, c² = 13',
          '25 − 13 = 12 = 2·3·4·cos 60°',
        ],
        exampleIdeas: ['At 120°, c² = 37 > 25'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Two laws and their proofs',
        goal: 'The law of cosines (coordinate method), the law of sines (area method)',
        keyPoints: [
          'c² = a² + b² − 2ab cos C',
          'C(0, 0), B(a, 0), A(b cos C, b sin C)',
          'a/sin A = b/sin B = c/sin C = 2R',
          '½ab sin C = ½bc sin A = ½ac sin B',
        ],
        exampleIdeas: ['a = 10, A = 30° → R = 10'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Which law do we choose?',
        goal: 'Choose the law based on the given data; determine the type of a triangle',
        keyPoints: [
          'Two sides and the included angle / three sides → law of cosines',
          'A side and the opposite angle → law of sines',
          'cos C = (a² + b² − c²)/(2ab)',
          'c² > a² + b² → C is obtuse',
        ],
        exampleIdeas: ['5, 6, 8 — obtuse'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'The lake → an angle from three sides → law of sines → R → diagonals of a parallelogram',
        keyPoints: [
          'CA = 50, CB = 80, C = 60°',
          'Sides 7, 8, 13: the largest angle',
          'a = 10, A = 45°, B = 30° → b',
          'AB = 12, C = 120° → R',
          'Parallelogram 5 and 8, angle 60°: the diagonals',
        ],
        exampleIdeas: ['70 m', '120°', '5√2', '4√3', '7 and √129'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'The sign with an obtuse angle, the wrong angle, two answers when finding an angle from its sine, R versus 2R',
        keyPoints: [
          'cos 120° = −½ → "−2ab cos C" = +ab',
          'The angle is the one opposite c',
          'sin B = ½ → 30° or 150°',
          'a/sin A = 2R, not R',
        ],
        exampleIdeas: ['a = 3, b = 5, C = 120° → c = 7'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the two laws together',
        keyPoints: [
          'c² = a² + b² − 2ab cos C — a generalization of the Pythagorean theorem.',
          'a/sin A = b/sin B = c/sin C = 2R.',
          'If you have an angle and its opposite side — the law of sines; otherwise — the law of cosines.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The main values for angles from $0^\circ$ to $180^\circ$:
\begin{center}
\begin{tabular}{cccccc}
$\alpha$ & $30^\circ$ & $45^\circ$ & $60^\circ$ & $90^\circ$ & $120^\circ$ \\
$\sin\alpha$ & $\frac{1}{2}$ & $\frac{\sqrt{2}}{2}$ & $\frac{\sqrt{3}}{2}$ & $1$ & $\frac{\sqrt{3}}{2}$ \\
$\cos\alpha$ & $\frac{\sqrt{3}}{2}$ & $\frac{\sqrt{2}}{2}$ & $\frac{1}{2}$ & $0$ & $-\frac{1}{2}$
\end{tabular}
\end{center}
Reduction formulas: $\sin(180^\circ - \alpha) = \sin\alpha$, $\ \cos(180^\circ - \alpha) = -\cos\alpha$. The cosine of an obtuse angle is negative.`,
      steps: [
        {
          say: r`Hello! Today we'll learn how to "solve" any triangle, that is, find its unknown sides and angles. First, let's recall the values of sine and cosine. The sine of thirty degrees is one half, and the cosine of sixty degrees is also one half. At ninety degrees, the sine is one and the cosine is zero.`,
          board: [
            { type: 'write', text: 'The main values', color: BLUE },
            { type: 'write', text: r`$\sin 30^\circ = \cos 60^\circ = \frac{1}{2}$` },
            { type: 'write', text: r`$\sin 60^\circ = \cos 30^\circ = \frac{\sqrt{3}}{2}$` },
            { type: 'write', text: r`$\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$` },
            { type: 'write', text: r`$\sin 90^\circ = 1$, $\ \cos 90^\circ = 0$` },
          ],
        },
        {
          say: r`For obtuse angles there are reduction formulas: the sine of one hundred eighty minus alpha is the sine of alpha, and the cosine is minus the cosine of alpha. So the sine of one hundred twenty degrees equals the sine of sixty degrees, but the cosine is negative. The cosine of an obtuse angle is always negative — this is very important today.`,
          board: [
            {
              type: 'formula',
              latex: r`\sin(180^\circ - \alpha) = \sin\alpha, \qquad \cos(180^\circ - \alpha) = -\cos\alpha`,
            },
            { type: 'write', text: r`$\sin 120^\circ = \frac{\sqrt{3}}{2}$` },
            { type: 'write', text: 'Obtuse angle: cos < 0', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's check. What is the cosine of one hundred twenty degrees? Use the reduction formula.`,
          board: [{ type: 'write', text: r`$\cos 120^\circ = \ ?$`, color: RED }],
          check: {
            question: r`What is $\cos 120^\circ$?`,
            choices: [
              r`$\frac{1}{2}$`,
              r`$-\frac{1}{2}$`,
              r`$\frac{\sqrt{3}}{2}$`,
              r`$-\frac{\sqrt{3}}{2}$`,
            ],
            answerIndex: 1,
            explanation: r`$\cos 120^\circ = \cos(180^\circ - 60^\circ) = -\cos 60^\circ = -\frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
The distance between the points $A$ and $B$ on opposite shores of a lake cannot be measured directly. From a point $C$ on land, we measured $CA = 50$ m, $CB = 80$ m and $\angle ACB = 60^\circ$. Find $AB$.
\end{example}
Triangle $ABC$ has no right angle — the Pythagorean theorem does not work. Two sides and the included angle are given; the triangle is completely determined (the SAS congruence criterion), so it must be possible to compute $AB$. For this we need a new theorem.`,
      steps: [
        {
          say: r`Now a real-life problem. There are points A and B on opposite shores of a lake, and we can't measure the distance between them across the water. We choose a point C on land: from C to A is fifty meters, from C to B is eighty meters, and the angle at C is sixty degrees. How long is A B?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [3, -3],
                [-2.5, 1.33],
              ],
              labels: ['C', 'B', 'A'],
            },
            { type: 'angle', vertex: [-5, -3], a: [3, -3], b: [-2.5, 1.33] },
            { type: 'circle', center: [0.4, -0.6], r: 1.2 },
            { type: 'point', at: [-4.6, -0.6], label: '50' },
            { type: 'point', at: [-1, -3.8], label: '80' },
            {
              type: 'write',
              text: r`$CA = 50$ m, $\ CB = 80$ m, $\ \angle C = 60^\circ$`,
              color: BLUE,
            },
            { type: 'write', text: r`$AB = \ ?$`, color: RED },
          ],
        },
        {
          say: r`The triangle has no right angle — the Pythagorean theorem doesn't work. But if two sides and the angle between them are known, the triangle is completely determined — we know this from the congruence criteria. So the third side can be computed. But how? Today we'll find the theorem that answers this question.`,
          board: [
            { type: 'write', text: r`$\angle C \ne 90^\circ$ → Pythagoras ✗`, color: RED },
            { type: 'write', text: 'Two sides + the included angle → the triangle is fixed' },
            { type: 'write', text: 'We need a formula for the third side!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`In a triangle with sides $a = CB = 4$ and $b = CA = 3$, we change the angle $C$ between them and watch $c = AB$. Place $C$ at the origin and $B$ on the $x$-axis: $C(0, 0)$, $B(4, 0)$.
\begin{itemize}
\item $\angle C = 90^\circ$: $A(0, 3)$, $\ c^2 = 16 + 9 = 25$.
\item $\angle C = 60^\circ$: $A(3\cos 60^\circ, 3\sin 60^\circ) = \left(1.5, \frac{3\sqrt{3}}{2}\right)$, $\ c^2 = (4 - 1.5)^2 + \frac{27}{4} = 6.25 + 6.75 = 13$.
\item $\angle C = 120^\circ$: $A\left(-1.5, \frac{3\sqrt{3}}{2}\right)$, $\ c^2 = 5.5^2 + 6.75 = 30.25 + 6.75 = 37$.
\end{itemize}
The differences: $25 - 13 = 12 = 2 \cdot 3 \cdot 4 \cdot \cos 60^\circ$, $\ 25 - 37 = -12 = 2 \cdot 3 \cdot 4 \cdot \cos 120^\circ$. A correction $-2ab\cos C$ is being added to the Pythagorean formula.`,
      steps: [
        {
          say: r`Let's find the pattern ourselves. We keep two sides fixed: C B is four, C A is three. We change the angle between them and watch the third side. If the angle is ninety degrees, by Pythagoras c squared is twenty-five. If the angle gets smaller, the point A moves closer to B — c gets shorter. If it gets bigger — c gets longer.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-4, -3], to: [2, -3] },
            { type: 'line', from: [-4, -3], to: [-4, 1.5], color: GRAY },
            { type: 'line', from: [-4, -3], to: [-1.75, 0.9], color: BLUE },
            { type: 'line', from: [-4, -3], to: [-6.25, 0.9], color: RED },
            { type: 'line', from: [-1.75, 0.9], to: [2, -3], color: BLUE },
            { type: 'line', from: [-6.25, 0.9], to: [2, -3], color: RED },
            { type: 'point', at: [-4, -3], label: 'C' },
            { type: 'point', at: [2, -3], label: 'B' },
            { type: 'write', text: r`$90^\circ$: $\ c^2 = 9 + 16 = 25$`, color: GRAY },
            { type: 'write', text: r`$60^\circ$ — blue, $\ 120^\circ$ — red` },
          ],
        },
        {
          say: r`Let's compute the sixty-degree case exactly. Put C at the origin and B at the point four, zero. The point A is three times the cosine of sixty degrees and three times the sine of sixty degrees — one point five and three root three over two. The squared distance: six point two five plus six point seven five — thirteen. Pythagoras would have given twenty-five; the difference is twelve — and that's exactly two times three times four times the cosine of sixty degrees!`,
          board: [
            {
              type: 'write',
              text: r`$C(0, 0)$, $\ B(4, 0)$, $\ A(1.5,\ \frac{3\sqrt{3}}{2})$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`c^2 = (4 - 1.5)^2 + \frac{27}{4} = 6.25 + 6.75 = 13`,
            },
            {
              type: 'write',
              text: r`$25 - 13 = 12 = 2 \cdot 3 \cdot 4 \cdot \cos 60^\circ$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now think: if the angle changes from ninety to one hundred twenty, how will c squared compare with twenty-five? Look at the red triangle in the drawing and at the sign of the cosine of one hundred twenty degrees.`,
          board: [
            { type: 'write', text: r`$\angle C = 120^\circ$: $\ c^2$ versus $25$?`, color: RED },
          ],
          check: {
            question: r`If $a = 4$, $b = 3$, $\angle C = 120^\circ$, what is true about $c^2$?`,
            choices: [r`$c^2 > 25$`, r`$c^2 = 13$`, r`$13 < c^2 < 25$`, r`$c^2 < 13$`],
            answerIndex: 0,
            explanation: r`For an obtuse angle $\cos C < 0$, so the correction $-2ab\cos C = +12$: $\ c^2 = 25 + 12 = 37 > 25$. In the drawing, the red $AB$ is also the longest.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[the law of cosines]
The square of a side of a triangle equals the sum of the squares of the other two sides minus twice the product of those sides and the cosine of the angle between them:
\[ c^2 = a^2 + b^2 - 2ab\cos C. \]
\end{theorem}
\begin{proof}
Take $C(0, 0)$, $B(a, 0)$; the point $A$ is at distance $b$ from $C$ and makes the angle $C$ with the ray $CB$: $A(b\cos C,\ b\sin C)$. By the distance formula,
\[ c^2 = (a - b\cos C)^2 + (b\sin C)^2 = a^2 - 2ab\cos C + b^2(\cos^2 C + \sin^2 C) = a^2 + b^2 - 2ab\cos C. \]
\end{proof}
For $C = 90^\circ$, $\cos C = 0$ and we get the Pythagorean theorem.
\begin{theorem}[the law of sines]
The sides of a triangle are proportional to the sines of the opposite angles:
\[ \frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R, \]
where $R$ is the radius of the circumscribed circle.
\end{theorem}
\begin{proof}
Write the area in three ways: $S = \frac{1}{2}ab\sin C = \frac{1}{2}bc\sin A = \frac{1}{2}ac\sin B$. Divide everything by $\frac{1}{2}abc$: $\frac{\sin C}{c} = \frac{\sin A}{a} = \frac{\sin B}{b}$. Why the ratio equals $2R$: if we draw the diameter $BD$, then $\angle D = \angle A$ (they subtend the same arc), $\triangle BCD$ is a right triangle, and $a = BC = 2R\sin A$.
\end{proof}`,
      steps: [
        {
          say: r`Let's write what we found as a theorem. The square of a side of a triangle equals the sum of the squares of the other two sides minus two a b times the cosine of the angle between them. This is the law of cosines. For a right angle the cosine is zero — and we get the Pythagorean theorem.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The law of cosines', color: BLUE },
            { type: 'formula', latex: r`c^2 = a^2 + b^2 - 2ab\cos C` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$C = 90^\circ$: $\ c^2 = a^2 + b^2$ — Pythagoras` },
          ],
        },
        {
          say: r`The proof is just like our discovery, only in general. C is at the origin, B at the point a, zero, and A at b cosine C, b sine C. The distance formula: a minus b cosine C, squared, plus b sine C, squared. Expand the parentheses: b squared times cosine squared plus sine squared — that's b squared. The theorem is proved!`,
          board: [
            {
              type: 'write',
              text: r`$C(0, 0)$, $\ B(a, 0)$, $\ A(b\cos C,\ b\sin C)$`,
              color: BLUE,
            },
            { type: 'formula', latex: r`c^2 = (a - b\cos C)^2 + (b\sin C)^2` },
            { type: 'formula', latex: r`= a^2 - 2ab\cos C + b^2(\cos^2 C + \sin^2 C)` },
            { type: 'formula', latex: r`= a^2 + b^2 - 2ab\cos C` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second theorem is the law of sines: the ratio of each side to the sine of the opposite angle is the same, and it equals the diameter of the circumscribed circle. The proof uses area: we write the area in three ways — one half a b sine C, one half b c sine A, one half a c sine B. If we divide everything by one half a b c, the ratio of sine C to c equals the ratio of sine A to a.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The law of sines', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R`,
            },
            { type: 'box', color: RED },
            { type: 'circle', center: [0, -3], r: 3 },
            {
              type: 'polygon',
              points: [
                [-1.03, -0.18],
                [-2.6, -4.5],
                [2.6, -4.5],
              ],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'formula',
              latex: r`\frac{1}{2}ab\sin C = \frac{1}{2}bc\sin A = \frac{1}{2}ac\sin B`,
            },
          ],
        },
        {
          say: r`Now you: in a triangle, side a is ten, and the opposite angle A is thirty degrees. Find the radius of the circumscribed circle. Careful: the theorem gives two R!`,
          board: [
            { type: 'write', text: r`$a = 10$, $\ \angle A = 30^\circ$: $\ R = \ ?$`, color: RED },
          ],
          check: {
            question: r`If $a = 10$ and $\angle A = 30^\circ$, the radius $R$ of the circumscribed circle is:`,
            choices: ['$10$', '$20$', '$5$', r`$5\sqrt{3}$`],
            answerIndex: 0,
            explanation: r`$2R = \frac{a}{\sin A} = \frac{10}{\frac{1}{2}} = 20$, so $R = 10$. $\ 20$ is the diameter.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[which law?]
\begin{itemize}
\item Two sides and the included angle are given — the third side: the \textbf{law of cosines}.
\item Three sides are given — an angle: from the law of cosines, $\cos C = \dfrac{a^2 + b^2 - c^2}{2ab}$.
\item A side and its opposite angle (plus one more element) are given: the \textbf{law of sines}.
\end{itemize}
\end{rule}
\begin{rule}[the type of a triangle]
Let $c$ be the longest side. $c^2 < a^2 + b^2$ — acute; $c^2 = a^2 + b^2$ — right; $c^2 > a^2 + b^2$ — obtuse. The reason: the sign of $\cos C$ is the same as the sign of $a^2 + b^2 - c^2$.
\end{rule}`,
      steps: [
        {
          say: r`Now the method: which law do we choose, and when? If two sides and the angle between them are given, or all three sides — the law of cosines. If there's a pair of a side and its opposite angle — the law of sines. To find an angle from three sides, we solve the law of cosines for the cosine.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Which law?', color: BLUE },
            { type: 'write', text: 'Two sides + the included angle → law of cosines' },
            { type: 'write', text: 'Three sides → law of cosines:' },
            { type: 'formula', latex: r`\cos C = \frac{a^2 + b^2 - c^2}{2ab}` },
            { type: 'write', text: 'A side + the opposite angle → law of sines' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`This formula gives a useful conclusion: the sign of the cosine is the same as the sign of a squared plus b squared minus c squared. So if we compare the square of the longest side with the sum of the squares of the other two, we know the type of triangle without computing the angle: less — acute, equal — right, greater — obtuse.`,
          board: [
            { type: 'write', text: r`$c$ — the longest side:`, color: BLUE },
            { type: 'write', text: r`$c^2 < a^2 + b^2$ — acute` },
            { type: 'write', text: r`$c^2 = a^2 + b^2$ — right` },
            { type: 'write', text: r`$c^2 > a^2 + b^2$ — obtuse`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Now you: what type is a triangle with sides five, six and eight? Compare the square of the longest side with the sum of the squares of the other two.`,
          board: [{ type: 'write', text: r`$5,\ 6,\ 8$: what type of triangle?`, color: RED }],
          check: {
            question: r`A triangle with sides $5$, $6$, $8$ is:`,
            choices: ['Acute', 'Right', 'Obtuse', "Such a triangle doesn't exist"],
            answerIndex: 2,
            explanation: r`$8^2 = 64 > 25 + 36 = 61$, so the largest angle is obtuse. The triangle exists: $5 + 6 > 8$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
The lake from the beginning of the lesson: $CA = 50$ m, $CB = 80$ m, $\angle C = 60^\circ$. Find $AB$.
\end{example}
\begin{solution}
$AB^2 = 50^2 + 80^2 - 2 \cdot 50 \cdot 80 \cdot \frac{1}{2} = 2500 + 6400 - 4000 = 4900$, $\ AB = 70$ m.
\end{solution}
\begin{example}
The sides of a triangle are $7$, $8$, $13$. Find its largest angle.
\end{example}
\begin{solution}
The largest angle is opposite the longest side: $\cos C = \frac{49 + 64 - 169}{2 \cdot 7 \cdot 8} = \frac{-56}{112} = -\frac{1}{2}$, $\ C = 120^\circ$.
\end{solution}
\begin{example}
In $\triangle ABC$, $a = 10$, $\angle A = 45^\circ$, $\angle B = 30^\circ$. Find $b$.
\end{example}
\begin{solution}
$\frac{b}{\sin 30^\circ} = \frac{10}{\sin 45^\circ}$: $\ b = \frac{10 \cdot \frac{1}{2}}{\frac{\sqrt{2}}{2}} = \frac{10}{\sqrt{2}} = 5\sqrt{2}$.
\end{solution}
\begin{example}
$AB = 12$, $\angle C = 120^\circ$. Find the radius of the circumscribed circle.
\end{example}
\begin{solution}
$2R = \frac{12}{\sin 120^\circ} = \frac{12}{\frac{\sqrt{3}}{2}} = \frac{24}{\sqrt{3}} = 8\sqrt{3}$, $\ R = 4\sqrt{3}$.
\end{solution}
\begin{example}[exam level]
The sides of a parallelogram are $5$ and $8$, and the angle between them is $60^\circ$. Find its diagonals.
\end{example}
\begin{solution}
The adjacent angles are $60^\circ$ and $120^\circ$. The shorter diagonal is opposite the $60^\circ$ angle: $d_1^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \frac{1}{2} = 49$, $\ d_1 = 7$. The longer diagonal is opposite the $120^\circ$ angle: $d_2^2 = 25 + 64 + 40 = 129$, $\ d_2 = \sqrt{129}$. Check: $d_1^2 + d_2^2 = 178 = 2(25 + 64)$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is the lake. Two sides and the included angle — the law of cosines. Fifty squared is two thousand five hundred, eighty squared is six thousand four hundred, two times fifty times eighty times one half is four thousand. The result is four thousand nine hundred, and its square root is seventy meters. We measured the lake without swimming across!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $AB^2 = 50^2 + 80^2 - 2 \cdot 50 \cdot 80 \cdot \frac{1}{2}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$= 2500 + 6400 - 4000 = 4900$` },
            { type: 'write', text: r`$AB = 70$ m`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second: the sides are seven, eight and thirteen. The largest angle is opposite the longest side, thirteen. Three sides are given — the cosine formula. Forty-nine plus sixty-four minus one hundred sixty-nine is negative fifty-six. The denominator is one hundred twelve. Find the cosine and determine the angle.`,
          board: [
            {
              type: 'formula',
              latex: r`2)\ \ \cos C = \frac{49 + 64 - 169}{2 \cdot 7 \cdot 8} = \frac{-56}{112}`,
            },
          ],
          check: {
            question: r`The largest angle of a triangle with sides $7$, $8$, $13$:`,
            choices: [r`$120^\circ$`, r`$60^\circ$`, r`$150^\circ$`, r`$135^\circ$`],
            answerIndex: 0,
            explanation: r`$\cos C = -\frac{56}{112} = -\frac{1}{2}$, $\ C = 120^\circ$. $\ 60^\circ$ comes from losing the sign of the cosine.`,
          },
        },
        {
          say: r`The third: a is ten, A is forty-five degrees, B is thirty degrees, and we find b. There's a pair of a side and its opposite angle — the law of sines. b over sine thirty equals ten over sine forty-five. b is five root two. The fourth: A B is twelve, C is one hundred twenty degrees. Two R is twelve divided by root three over two, eight root three. R is four root three.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`3)\ \ b = \frac{a\sin B}{\sin A} = \frac{10 \cdot \frac{1}{2}}{\frac{\sqrt{2}}{2}} = \frac{10}{\sqrt{2}} = 5\sqrt{2}`,
            },
            {
              type: 'formula',
              latex: r`4)\ \ 2R = \frac{12}{\sin 120^\circ} = \frac{24}{\sqrt{3}} = 8\sqrt{3}, \quad R = 4\sqrt{3}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. The sides of a parallelogram are five and eight, and its angle is sixty degrees. Each diagonal splits it into two triangles. The shorter diagonal B D lies opposite the sixty-degree angle, and the longer diagonal A C lies opposite the one-hundred-twenty-degree angle.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [3, -2],
                [5.5, 2.33],
                [-2.5, 2.33],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [3, -2], to: [-2.5, 2.33], color: RED },
            { type: 'line', from: [-5, -2], to: [5.5, 2.33], color: BLUE },
            { type: 'angle', vertex: [-5, -2], a: [3, -2], b: [-2.5, 2.33] },
            {
              type: 'write',
              text: r`5) $AB = 8$, $\ AD = 5$, $\ \angle A = 60^\circ$`,
              color: BLUE,
            },
            { type: 'write', text: r`$BD^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \cos 60^\circ$` },
          ],
        },
        {
          say: r`Compute the shorter diagonal. For the longer diagonal, the cosine of one hundred twenty degrees is minus one half — there the subtraction turns into addition, and we get the square root of one hundred twenty-nine.`,
          board: [{ type: 'write', text: r`$BD = \ ?$, $\ AC^2 = 89 + 40 = 129$`, color: RED }],
          check: {
            question: r`The shorter diagonal $BD$ of the parallelogram:`,
            choices: ['$7$', r`$\sqrt{129}$`, r`$\sqrt{89}$`, '$13$'],
            answerIndex: 0,
            explanation: r`$BD^2 = 25 + 64 - 40 = 49$, $\ BD = 7$. $\ \sqrt{129}$ is the longer diagonal; $\ \sqrt{89}$ comes from misapplying the Pythagorean theorem.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Losing the sign with an obtuse angle. $a = 3$, $b = 5$, $C = 120^\circ$: $\cos 120^\circ = -\frac{1}{2}$, so $c^2 = 9 + 25 - 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right) = 34 + 15 = 49$, $\ c = 7$. "$34 - 15 = 19$" is \emph{wrong}.
\end{remark}
\begin{remark}[mistake 2]
Substituting the wrong angle into the formula: in $c^2 = a^2 + b^2 - 2ab\cos C$, $C$ is the angle between $a$ and $b$, that is, the angle \emph{opposite} $c$.
\end{remark}
\begin{remark}[mistake 3]
Stopping at one answer when finding an angle with the law of sines: if $\sin B = \frac{1}{2}$, then $B = 30^\circ$ or $B = 150^\circ$. Check the second one using the angle sum ($< 180^\circ$) and the rule "the larger angle is opposite the longer side".
\end{remark}
\begin{remark}[mistake 4]
Writing $\frac{a}{\sin A} = R$. Correct: $\frac{a}{\sin A} = 2R$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The most frequent is losing the sign with an obtuse angle. The cosine of one hundred twenty degrees is minus one half, so "minus two a b cosine C" turns into a plus: the side gets longer. The second mistake is putting a different angle into the formula. C is always the angle between a and b, that is, the angle opposite the side c we're finding.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$C = 120^\circ$: $\ -2ab\cos C = +ab$`, color: GREEN },
            { type: 'write', text: r`$c^2 = 9 + 25 - 15$ ✗`, color: RED },
            { type: 'write', text: r`$C$ is the angle opposite $c$!`, color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`The third mistake is rushing to one answer when finding an angle from its sine. If the sine is one half, the angle can be thirty degrees or one hundred fifty degrees — their sines are the same. Check whether the second answer fits using the angle sum. The fourth mistake is writing R instead of two R.`,
          board: [
            {
              type: 'write',
              text: r`$\sin B = \frac{1}{2}$ → $B = 30^\circ$ or $150^\circ$`,
              color: RED,
            },
            { type: 'write', text: r`$\frac{a}{\sin A} = 2R$, not $R$!`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's test ourselves. a is three, b is five, and the angle C between them is one hundred twenty degrees. Find the third side. Among the answers there's also the answer of someone who lost the sign!`,
          board: [
            {
              type: 'write',
              text: r`$a = 3$, $\ b = 5$, $\ \angle C = 120^\circ$: $\ c = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`If $a = 3$, $b = 5$, $\angle C = 120^\circ$, what is $c$?`,
            choices: ['$7$', r`$\sqrt{19}$`, '$8$', r`$\sqrt{34}$`],
            answerIndex: 0,
            explanation: r`$c^2 = 9 + 25 - 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right) = 34 + 15 = 49$, $\ c = 7$. $\ \sqrt{19}$ comes from losing the sign, $\sqrt{34}$ from applying the Pythagorean theorem.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item The law of cosines: $c^2 = a^2 + b^2 - 2ab\cos C$; $\ \cos C = \frac{a^2 + b^2 - c^2}{2ab}$.
\item The law of sines: $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$.
\item Two sides and the included angle, or three sides — the law of cosines; a side and its opposite angle — the law of sines.
\item With $c$ the longest side, comparing $c^2$ with $a^2 + b^2$ determines the type of the triangle.
\item For an obtuse angle $\cos C < 0$: the correction is added.
\end{itemize}
\textbf{Next topics:} formulas for the area of a triangle (Heron's formula), regular polygons, vectors.`,
      steps: [
        {
          say: r`Let's sum up. The law of cosines is the generalization of the Pythagorean theorem to all triangles: it gives the third side from two sides and the included angle, and an angle from three sides. The law of sines connects the sides with their opposite angles and with the circumscribed circle.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`c^2 = a^2 + b^2 - 2ab\cos C` },
            {
              type: 'formula',
              latex: r`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`With these two laws you can solve any triangle: surveying, navigation, construction — they all rely on them. On the National Certificate exam they appear in almost every geometry section. In the exercises, draw a picture first and mark which angle is opposite which side. Good luck!`,
          board: [
            { type: 'write', text: "Next: Heron's formula, regular polygons" },
            { type: 'write', text: 'Which side is the angle opposite? — mark it', color: GREEN },
          ],
        },
      ],
    },
  ],
};
