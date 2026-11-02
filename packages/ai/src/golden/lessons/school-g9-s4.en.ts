import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
/** A vector: a segment with two short strokes at its end (an arrowhead). */
const arrow = (from: P, to: P, color?: string) => {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const h = 0.6;
  const side = (s: number): P => [
    round(to[0] - h * (ux * Math.cos(0.45) - s * uy * Math.sin(0.45))),
    round(to[1] - h * (uy * Math.cos(0.45) + s * ux * Math.sin(0.45))),
  ];
  return [
    { type: 'line' as const, from, to, color },
    { type: 'line' as const, from: side(1), to, color },
    { type: 'line' as const, from: side(-1), to, color },
  ];
};
/** Vertices of a regular n-gon inscribed in a circle of radius 4. */
const ngon = (n: number, R = 4): P[] =>
  Array.from({ length: n }, (_, i) => [
    round(R * Math.cos((2 * Math.PI * i) / n)),
    round(R * Math.sin((2 * Math.PI * i) / n)),
  ]);

/** Grade 9. Vectors, the sine and cosine rules, regular polygons — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s4',
  locale: 'en',
  grade: 9,
  plan: {
    title: 'Vectors and solving triangles',
    objectives: [
      'Find the components and magnitude of a vector, add vectors and multiply a vector by a number',
      'Find the angle between vectors using the dot product',
      'Prove the cosine rule with vectors and use it to solve triangles',
      'Use the sine rule and the area formula Area = ½ab·sin C',
      'Calculate the angles, side length and area of a regular polygon',
    ],
    prerequisites: [
      'Sine and cosine in a right-angled triangle',
      'Pythagoras’ theorem',
      'The distance between two points on the coordinate plane',
      'The sum of the interior angles of a polygon',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: sine, cosine and distance',
        goal: 'Refresh the trigonometric values and the distance formula needed for the lesson',
        keyPoints: [
          'In a right-angled triangle sin = opposite / hypotenuse, cos = adjacent / hypotenuse',
          'sin 30° = 1/2, sin 60° = √3/2, cos 60° = 1/2, cos 120° = −1/2',
          'The distance formula for two points',
        ],
        exampleIdeas: ['A(1, 2), B(4, 6) → AB = 5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'When Pythagoras doesn’t work',
        goal: 'Show the need to find a side in a triangle that is not right-angled',
        keyPoints: [
          'Two roads: 3 km and 5 km, with 120° between them',
          'The triangle is not right-angled — Pythagoras’ theorem does not apply',
          'We need a new tool: vectors and the cosine rule',
        ],
        exampleIdeas: ['a = 3, b = 5, C = 120° → c = ?'],
      },
      {
        id: 'vectors',
        kind: 'define',
        title: 'Vectors and operations with them',
        goal: 'Introduce a vector, its components, magnitude, sum and dot product',
        keyPoints: [
          'A vector is a directed segment; AB = (x₂ − x₁, y₂ − y₁): end minus start',
          '|a| = √(a₁² + a₂²)',
          'Sum (triangle rule) and multiplying by a number, component by component',
          'Dot product: a·b = |a||b|cos φ = a₁b₁ + a₂b₂; a ⊥ b ⇔ a·b = 0',
        ],
        exampleIdeas: [
          'AB = (3, 4), |AB| = 5',
          'a = (3, 1), b = (1, 3), a + b = (4, 4)',
          'a·b = 6',
        ],
      },
      {
        id: 'laws',
        kind: 'theorem',
        title: 'The cosine rule and the sine rule',
        goal: 'Prove the cosine rule with vectors, give the sine rule and the area formula',
        keyPoints: [
          'AB = CB − CA; squaring gives c² = a² + b² − 2ab cos C',
          'For C = 90° we get Pythagoras’ theorem',
          'a/sin A = b/sin B = c/sin C = 2R',
          'Area = ½ ab sin C',
        ],
        exampleIdeas: ['a = 3, b = 5, C = 120° → c = 7'],
      },
      {
        id: 'polygons',
        kind: 'discover',
        title: 'Regular polygons',
        goal: 'Find the connection between the angles, the side and the radii of a regular polygon',
        keyPoints: [
          'Interior angle 180°(n − 2)/n, exterior angle 360°/n',
          'From the central triangle: a = 2R sin(180°/n)',
          'In a hexagon a = R, area = (3√3/2)a²',
          'Number of diagonals n(n − 3)/2',
        ],
        exampleIdeas: ['Interior angle 150° → n = 12', 'hexagon, a = 6 → area = 54√3'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'How to solve a triangle',
        goal: 'Choose which rule to use depending on the given information',
        keyPoints: [
          'Two sides and the included angle → cosine rule',
          'Three sides → an angle from the cosine rule',
          'A side and two angles → sine rule',
          'If cos C < 0, then C is obtuse',
        ],
        exampleIdeas: ['5, 7, 8 → the angle opposite 7 is 60°'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'Step by step: vector magnitude → angle between vectors → three sides → sine rule → |a + b|',
        keyPoints: [
          'The angle between vectors from the dot product',
          'An angle and the area from three sides',
          'Finding a side with the sine rule',
          'Exam: finding |a + b| with a formula shaped like the cosine rule',
        ],
        exampleIdeas: [
          'a = (1, 2), b = (3, 1) → φ = 45°',
          '5, 7, 8 → 60°, area = 10√3',
          'A = 45°, B = 60°, a = 6√2 → b = 6√3',
          '|a| = 3, |b| = 5, φ = 120° → |a + b| = √19',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and reinforce the correct method',
        keyPoints: [
          'Forgetting the minus sign of cos 120°',
          'Writing |a + b| = |a| + |b|',
          'Taking vector components as “start minus end”',
          'Not dividing the number of diagonals by 2',
        ],
        exampleIdeas: ['3, 5, 120°: c² = 49, not 19', 'a hexagon has 9 diagonals, not 18'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the key formulas together and link them to the next topics',
        keyPoints: [
          'Vector components are found as “end minus start”, operations are done component by component, and the dot product equals a₁b₁ + a₂b₂ = |a||b|cos φ.',
          'The cosine rule c² = a² + b² − 2ab cos C and the sine rule a/sin A = 2R let us solve any triangle.',
          'The interior angle of a regular n-gon is 180°(n − 2)/n, and its side is found from the central triangle: a = 2R sin(180°/n).',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`In a right-angled triangle, the \textbf{sine} of an acute angle is the ratio of the opposite side to the hypotenuse, and the \textbf{cosine} is the ratio of the adjacent side to the hypotenuse.
\begin{property}
\[ \sin 30^\circ = \frac{1}{2}, \quad \sin 45^\circ = \frac{\sqrt{2}}{2}, \quad \sin 60^\circ = \frac{\sqrt{3}}{2}, \quad \cos 60^\circ = \frac{1}{2}. \]
For obtuse angles: $\sin(180^\circ - \alpha) = \sin\alpha$, $\cos(180^\circ - \alpha) = -\cos\alpha$; for example, $\cos 120^\circ = -\frac{1}{2}$, $\sin 120^\circ = \frac{\sqrt{3}}{2}$.
\end{property}
The distance between the points $A(x_1, y_1)$ and $B(x_2, y_2)$:
\[ AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}. \]
\begin{example}
$A(1, 2)$, $B(4, 6)$: $AB = \sqrt{3^2 + 4^2} = 5$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we're working with two powerful tools of geometry — vectors and the rules for solving triangles. First let's remember sine and cosine: in a right-angled triangle, sine is opposite over hypotenuse, and cosine is adjacent over hypotenuse.`,
          board: [
            { type: 'write', text: 'Recall', color: BLUE },
            {
              type: 'write',
              text: r`$\sin 30^\circ = \frac{1}{2}$, $\ \sin 60^\circ = \frac{\sqrt{3}}{2}$`,
            },
            {
              type: 'write',
              text: r`$\cos 60^\circ = \frac{1}{2}$, $\ \cos 120^\circ = -\frac{1}{2}$`,
            },
            { type: 'write', text: r`$\sin(180^\circ - \alpha) = \sin\alpha$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Notice that the cosine of $120^\circ$ is negative — that will be very important today. Now let's recall the distance formula. What is the distance between $A(1, 2)$ and $B(4, 6)$? We square the differences of the coordinates and add them.`,
          board: [
            { type: 'write', text: r`$AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$` },
            { type: 'write', text: r`$A(1, 2)$, $\ B(4, 6)$, $\ AB = \ ?$`, color: BLUE },
          ],
          check: {
            question: r`What is the distance between the points $A(1, 2)$ and $B(4, 6)$?`,
            choices: ['$5$', '$7$', r`$\sqrt{7}$`, '$25$'],
            answerIndex: 0,
            explanation: r`$AB = \sqrt{(4-1)^2 + (6-2)^2} = \sqrt{9 + 16} = 5$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Two straight roads leave a crossroads at an angle of $120^\circ$. What is the straight-line distance between a point $3$ km along the first road and a point $5$ km along the second?
\end{example}
We know two sides of a triangle, $a = 3$ and $b = 5$, and the angle between them, $C = 120^\circ$. The triangle is not right-angled, so Pythagoras' theorem cannot be used directly. We need a formula that works in any triangle.`,
      steps: [
        {
          say: r`Now a real-life problem. Two roads split at a crossroads at an angle of $120^\circ$. We walk 3 kilometres along one road and 5 kilometres along the other. What's the straight-line distance between these two points? Look, we've got a triangle on the board.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The crossroads problem', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-1, -3],
                [2, -3],
                [-3.5, 1.33],
              ],
              labels: ['C', 'B', 'A'],
            },
            { type: 'angle', vertex: [-1, -3], a: [2, -3], b: [-3.5, 1.33] },
            { type: 'write', text: r`$CB = a = 3$, $\ CA = b = 5$, $\ \angle C = 120^\circ$` },
          ],
        },
        {
          say: r`What do you think — will Pythagoras' theorem help? No, because there's no right angle in this triangle. We need a formula that works in any triangle. To find it, we'll first learn a new tool — vectors.`,
          board: [
            { type: 'write', text: r`$AB = c = \ ?$`, color: RED },
            { type: 'write', text: r`$\angle C \ne 90^\circ$ — Pythagoras won't work`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. vectors (define) */
    {
      materialLatex: r`\begin{definition}
A \textbf{vector} is a directed segment. The vector with start $A$ and end $B$ is written $\vec{AB}$. If $A(x_1, y_1)$ and $B(x_2, y_2)$, then
\[ \vec{AB} = (x_2 - x_1,\ y_2 - y_1), \qquad |\vec{AB}| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}. \]
\end{definition}
\begin{rule}
If $\vec a = (a_1, a_2)$ and $\vec b = (b_1, b_2)$, operations are done component by component:
\[ \vec a + \vec b = (a_1 + b_1,\ a_2 + b_2), \qquad k\vec a = (ka_1,\ ka_2). \]
Geometrically this is the \emph{triangle rule}: the start of $\vec b$ is placed at the end of $\vec a$, and the sum goes from the start of $\vec a$ to the end of $\vec b$.
\end{rule}
\begin{definition}
The \textbf{dot product} (scalar product) of $\vec a$ and $\vec b$ is $\vec a \cdot \vec b = |\vec a|\,|\vec b| \cos\varphi$, where $\varphi$ is the angle between the vectors. In components: $\vec a \cdot \vec b = a_1 b_1 + a_2 b_2$.
\end{definition}
\begin{property}
$\vec a \cdot \vec a = |\vec a|^2$; $\ \vec a \perp \vec b \iff \vec a \cdot \vec b = 0$; $\ \cos\varphi = \frac{\vec a \cdot \vec b}{|\vec a|\,|\vec b|}$.
\end{property}`,
      steps: [
        {
          say: r`A vector is a directed segment: it has a start and an end. In physics, force and velocity are just like this: not only the size matters, but the direction too. Look, I've drawn an arrow from $A(1, 2)$ to $B(4, 6)$ — this is the vector $\vec{AB}$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'A vector is a directed segment', color: BLUE },
            { type: 'axes' },
            ...arrow([1, 2], [4, 6], RED),
            { type: 'point', at: [1, 2], label: 'A' },
            { type: 'point', at: [4, 6], label: 'B' },
          ],
        },
        {
          say: r`The components of a vector: subtract the coordinates of the start from the coordinates of the end. $\vec{AB} = (4 - 1,\ 6 - 2) = (3, 4)$. Its magnitude works just like distance: $\sqrt{9 + 16} = 5$. Remember the rule: end minus start!`,
          board: [
            { type: 'formula', latex: r`\vec{AB} = (x_2 - x_1,\ y_2 - y_1)` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\vec{AB} = (4 - 1,\ 6 - 2) = (3, 4)$` },
            { type: 'write', text: r`$|\vec{AB}| = \sqrt{3^2 + 4^2} = 5$`, color: GREEN },
          ],
        },
        {
          say: r`Adding vectors uses the triangle rule: we put the start of the second vector at the end of the first. If $\vec a = (3, 1)$ and $\vec b = (1, 3)$, the sum, component by component, is $(4, 4)$. The green arrow on the board is exactly this sum.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            ...arrow([0, 0], [3, 1], BLUE),
            ...arrow([3, 1], [4, 4], RED),
            ...arrow([0, 0], [4, 4], GREEN),
            { type: 'write', text: r`$\vec a + \vec b = (a_1 + b_1,\ a_2 + b_2)$` },
            { type: 'write', text: r`$(3, 1) + (1, 3) = (4, 4)$`, color: GREEN },
            { type: 'write', text: r`$k\vec a = (ka_1,\ ka_2)$` },
          ],
        },
        {
          say: r`The most important operation is the dot product. Its result is a number: the product of the magnitudes times the cosine of the angle between them. In components it's simple: the sum of the products of matching components. If the dot product is zero, the vectors are perpendicular.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Dot product', color: BLUE },
            {
              type: 'formula',
              latex: r`\vec a \cdot \vec b = |\vec a|\,|\vec b| \cos\varphi = a_1 b_1 + a_2 b_2`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\vec a \perp \vec b \iff \vec a \cdot \vec b = 0$` },
            { type: 'write', text: r`$\vec a \cdot \vec a = |\vec a|^2$` },
          ],
          check: {
            question: r`Which statement is true for the vectors $\vec a = (2, -3)$ and $\vec b = (6, 4)$?`,
            choices: [
              r`$\vec a \cdot \vec b = 0$, the vectors are perpendicular`,
              r`$\vec a \cdot \vec b = 24$`,
              r`$\vec a \cdot \vec b = (12, -12)$`,
            ],
            answerIndex: 0,
            explanation: r`$2 \cdot 6 + (-3) \cdot 4 = 12 - 12 = 0$, so $\vec a \perp \vec b$. The dot product is a number, not a vector.`,
          },
        },
      ],
    },
    /* 4. laws (theorem) */
    {
      materialLatex: r`\begin{theorem}[the cosine rule]
In triangle $ABC$ with $BC = a$, $CA = b$, $AB = c$:
\[ c^2 = a^2 + b^2 - 2ab\cos C. \]
\end{theorem}
\begin{proof}
Let $\vec{CA} = \vec b$ and $\vec{CB} = \vec a$. Then $\vec{AB} = \vec{CB} - \vec{CA} = \vec a - \vec b$. Square it (dot product with itself):
\[ c^2 = |\vec a - \vec b|^2 = \vec a \cdot \vec a - 2\,\vec a \cdot \vec b + \vec b \cdot \vec b = a^2 - 2ab\cos C + b^2. \]
\end{proof}
\begin{remark}
For $C = 90^\circ$, $\cos C = 0$ and the rule becomes Pythagoras' theorem. The rule also lets us find an angle: $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$. If $\cos C < 0$, then $C$ is an obtuse angle.
\end{remark}
\begin{theorem}[the sine rule]
The sides of a triangle are proportional to the sines of the opposite angles:
\[ \frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R, \]
where $R$ is the radius of the circumcircle.
\end{theorem}
\begin{property}
Area of a triangle: $\text{Area} = \frac{1}{2} ab \sin C$.
\end{property}
\begin{example}
The crossroads problem: $c^2 = 9 + 25 - 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right) = 49$, $c = 7$ km.
\end{example}`,
      steps: [
        {
          say: r`Now let's use vectors to prove the key rule. From vertex $C$ we draw two vectors: $\vec{CB} = \vec a$ and $\vec{CA} = \vec b$. Look, the vector $\vec{AB}$ is their difference: $\vec a - \vec b$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Proof', color: BLUE },
            ...arrow([-1, -3], [2, -3], BLUE),
            ...arrow([-1, -3], [-3.5, 1.33], BLUE),
            ...arrow([-3.5, 1.33], [2, -3], RED),
            { type: 'point', at: [-1, -3], label: 'C' },
            { type: 'point', at: [2, -3], label: 'B' },
            { type: 'point', at: [-3.5, 1.33], label: 'A' },
            { type: 'write', text: r`$\vec{AB} = \vec{CB} - \vec{CA} = \vec a - \vec b$` },
          ],
        },
        {
          say: r`Now we square both sides using the dot product — we expand the bracket just like in algebra. The dot product of a vector with itself is its magnitude squared, and $\vec a \cdot \vec b$ is $ab\cos C$. And out comes the cosine rule!`,
          board: [
            { type: 'write', text: r`$c^2 = |\vec a - \vec b|^2$` },
            {
              type: 'write',
              text: r`$= \vec a \cdot \vec a - 2\,\vec a \cdot \vec b + \vec b \cdot \vec b$`,
            },
            { type: 'formula', latex: r`c^2 = a^2 + b^2 - 2ab\cos C` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Look — if the angle is a right angle, the cosine is zero, and that's Pythagoras' theorem! So the cosine rule is a generalisation of Pythagoras. Now let's solve the crossroads problem: the cosine of $120^\circ$ is minus a half, so the minus sign turns into a plus.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$C = 90^\circ$: $\ c^2 = a^2 + b^2$ — Pythagoras!` },
            {
              type: 'write',
              text: r`$c^2 = 9 + 25 - 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right)$`,
              color: BLUE,
            },
            { type: 'write', text: r`$c^2 = 34 + 15 = 49$` },
            { type: 'write', text: r`$c = 7$ km`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`In a triangle $a = 5$, $b = 8$, $C = 60^\circ$. What is $c$?`,
            choices: ['$7$', r`$\sqrt{129}$`, r`$\sqrt{89}$`, '$13$'],
            answerIndex: 0,
            explanation: r`$c^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \frac{1}{2} = 89 - 40 = 49$, $c = 7$.`,
          },
        },
        {
          say: r`The second rule is the sine rule: if we divide each side by the sine of its opposite angle, we get the same number, and it equals the diameter of the circumcircle. One more useful formula is the area: half the product of two sides times the sine of the angle between them.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The sine rule', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'Area:', color: BLUE },
            { type: 'formula', latex: r`\text{Area} = \frac{1}{2} ab \sin C` },
          ],
        },
      ],
    },
    /* 5. polygons (discover) */
    {
      materialLatex: r`\begin{definition}
A convex polygon with all sides equal and all angles equal is called a \textbf{regular polygon}.
\end{definition}
\begin{property}
In a regular $n$-gon:
\begin{itemize}
\item the interior angle is $\frac{180^\circ(n - 2)}{n}$ and the exterior angle is $\frac{360^\circ}{n}$ (the exterior angles always add up to $360^\circ$);
\item the number of diagonals is $\frac{n(n - 3)}{2}$;
\item it has a circumcircle and an incircle, and their centres coincide.
\end{itemize}
\end{property}
\begin{theorem}
For a regular $n$-gon with side $a$ and circumradius $R$: $a = 2R\sin\frac{180^\circ}{n}$.
\end{theorem}
\begin{proof}
Join the centre $O$ to two neighbouring vertices: we get an isosceles triangle with equal sides $R$ and apex angle $\frac{360^\circ}{n}$. The height from $O$ to the side cuts it in half: $\frac{a}{2} = R\sin\frac{180^\circ}{n}$.
\end{proof}
Special cases: in an equilateral triangle $a = R\sqrt{3}$, in a square $a = R\sqrt{2}$, in a regular hexagon $a = R$ ($\sin 30^\circ = \frac{1}{2}$). A hexagon is made of six equilateral triangles, so $\text{Area} = 6 \cdot \frac{\sqrt{3}}{4} a^2 = \frac{3\sqrt{3}}{2} a^2$.`,
      steps: [
        {
          say: r`Now let's discover how our rules work in regular polygons. In a regular polygon all sides and all angles are equal. The interior angles add up to $180^\circ(n - 2)$, so one angle is that divided by $n$. And the exterior angles always add up to $360^\circ$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Regular $n$-gon', color: BLUE },
            {
              type: 'formula',
              latex: r`\alpha_{\text{int}} = \frac{180^\circ(n - 2)}{n}, \qquad \alpha_{\text{ext}} = \frac{360^\circ}{n}`,
            },
            { type: 'write', text: r`Diagonals: $\frac{n(n - 3)}{2}$` },
          ],
          check: {
            question: r`The interior angle of a regular polygon is $150^\circ$. How many sides does it have?`,
            choices: ['$12$', '$10$', '$15$', '$6$'],
            answerIndex: 0,
            explanation: r`The exterior angle is $180^\circ - 150^\circ = 30^\circ$, so $n = \frac{360^\circ}{30^\circ} = 12$.`,
          },
        },
        {
          say: r`Let's draw a regular hexagon inside a circle. If we join the centre to two neighbouring vertices, we get an isosceles triangle: its equal sides are $R$ and the angle at the top is $\frac{360^\circ}{n}$. Half of it gives us $\frac{a}{2} = R\sin\frac{180^\circ}{n}$.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [0, 0], r: 4 },
            { type: 'polygon', points: ngon(6), labels: ['A', 'B', 'C', 'D', 'E', 'F'] },
            { type: 'line', from: [0, 0], to: [4, 0], color: RED },
            { type: 'line', from: [0, 0], to: ngon(6)[1]!, color: RED },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'write', text: r`$a = 2R\sin\frac{180^\circ}{n}$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`For a hexagon $n = 6$: $\sin 30^\circ = \frac{1}{2}$, so $a = R$! In other words, a hexagon is made of six equilateral triangles. That gives the area formula: six lots of $\frac{\sqrt{3}}{4}a^2$, which is $\frac{3\sqrt{3}}{2}a^2$.`,
          board: [
            { type: 'write', text: r`$n = 6$: $\ a = 2R \cdot \frac{1}{2} = R$`, color: GREEN },
            {
              type: 'formula',
              latex: r`\text{Area}_6 = 6 \cdot \frac{\sqrt{3}}{4} a^2 = \frac{3\sqrt{3}}{2} a^2`,
            },
            { type: 'write', text: r`$n = 3$: $a = R\sqrt{3}$; $\ n = 4$: $a = R\sqrt{2}$` },
          ],
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}[solving a triangle]
\begin{enumerate}
\item Given two sides and the angle between them — find the third side with the \textbf{cosine rule}.
\item Given three sides — find an angle from $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$.
\item Given one side and two angles — find the third angle by subtracting from $180^\circ$, and the sides with the \textbf{sine rule}.
\item A side is always paired with its \emph{opposite} angle.
\end{enumerate}
\end{rule}
\begin{remark}
The largest angle of a triangle is opposite the longest side. If $a^2 + b^2 < c^2$, then $C$ is obtuse; if $a^2 + b^2 = c^2$, it is a right angle; if $a^2 + b^2 > c^2$, it is acute.
\end{remark}`,
      steps: [
        {
          say: r`Now let's organise which rule to use when. Two sides and the included angle — the cosine rule. Three sides — the cosine rule again, but rearranged for the cosine. A side and two angles — the sine rule.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Solving a triangle', color: BLUE },
            { type: 'write', text: '1) 2 sides + included angle → cosine rule' },
            { type: 'write', text: '2) 3 sides → cosine rule (for an angle)' },
            { type: 'formula', latex: r`\cos C = \frac{a^2 + b^2 - c^2}{2ab}` },
            { type: 'write', text: '3) side + 2 angles → sine rule' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`One useful consequence: the sign of the cosine tells you the type of angle. If $a^2 + b^2 < c^2$, the cosine is negative and the angle is obtuse. Try it: what kind of triangle has sides 4, 5 and 7?`,
          board: [
            { type: 'write', text: r`$a^2 + b^2 < c^2 \Rightarrow C$ is obtuse`, color: RED },
            { type: 'write', text: r`$a^2 + b^2 = c^2 \Rightarrow C = 90^\circ$` },
            { type: 'write', text: r`$a^2 + b^2 > c^2 \Rightarrow C$ is acute` },
          ],
          check: {
            question: 'What kind of triangle has sides $4$, $5$ and $7$?',
            choices: ['Obtuse-angled', 'Right-angled', 'Acute-angled'],
            answerIndex: 0,
            explanation: r`$4^2 + 5^2 = 41 < 49 = 7^2$, so the cosine of the largest angle is negative — the angle is obtuse.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Find the angle between the vectors $\vec a = (1, 2)$ and $\vec b = (3, 1)$.
\end{example}
\begin{solution}
$\vec a \cdot \vec b = 1 \cdot 3 + 2 \cdot 1 = 5$, $|\vec a| = \sqrt{5}$, $|\vec b| = \sqrt{10}$.
\[ \cos\varphi = \frac{5}{\sqrt{5}\cdot\sqrt{10}} = \frac{5}{\sqrt{50}} = \frac{5}{5\sqrt{2}} = \frac{\sqrt{2}}{2}, \qquad \varphi = 45^\circ. \]
\end{solution}
\begin{example}
The sides of a triangle are $5$, $7$, $8$. Find the angle opposite the side of length $7$ and the area of the triangle.
\end{example}
\begin{solution}
$\cos\beta = \frac{5^2 + 8^2 - 7^2}{2 \cdot 5 \cdot 8} = \frac{40}{80} = \frac{1}{2}$, $\beta = 60^\circ$. $\text{Area} = \frac{1}{2} \cdot 5 \cdot 8 \cdot \sin 60^\circ = 20 \cdot \frac{\sqrt{3}}{2} = 10\sqrt{3}$.
\end{solution}
\begin{example}
In triangle $ABC$, $\angle A = 45^\circ$, $\angle B = 60^\circ$, $BC = a = 6\sqrt{2}$. Find the side $AC = b$ and $R$.
\end{example}
\begin{solution}
\[ b = \frac{a\sin B}{\sin A} = \frac{6\sqrt{2} \cdot \frac{\sqrt{3}}{2}}{\frac{\sqrt{2}}{2}} = 6\sqrt{3}, \qquad 2R = \frac{a}{\sin A} = \frac{6\sqrt{2}}{\frac{\sqrt{2}}{2}} = 12, \ R = 6. \]
\end{solution}
\begin{example}[exam level]
$|\vec a| = 3$, $|\vec b| = 5$, and the angle between them is $120^\circ$. Find $|\vec a + \vec b|$.
\end{example}
\begin{solution}
\[ |\vec a + \vec b|^2 = |\vec a|^2 + 2\,\vec a \cdot \vec b + |\vec b|^2 = 9 + 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right) + 25 = 19, \qquad |\vec a + \vec b| = \sqrt{19}. \]
\end{solution}
\begin{example}[exam level]
The side of a regular hexagon is $6$. Find its area and its longest diagonal.
\end{example}
\begin{solution}
$\text{Area} = \frac{3\sqrt{3}}{2} \cdot 36 = 54\sqrt{3}$. The longest diagonal passes through the centre and equals $2R = 2a = 12$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. The first: the angle between $\vec a = (1, 2)$ and $\vec b = (3, 1)$. We work out the dot product from the components — five. The magnitudes are root five and root ten. The cosine is their ratio.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\vec a = (1, 2)$, $\vec b = (3, 1)$, $\ \varphi = \ ?$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\vec a \cdot \vec b = 1 \cdot 3 + 2 \cdot 1 = 5$` },
            { type: 'write', text: r`$|\vec a| = \sqrt{5}$, $\ |\vec b| = \sqrt{10}$` },
            { type: 'write', text: r`$\cos\varphi = \frac{5}{\sqrt{50}} = \frac{\sqrt{2}}{2}$` },
            { type: 'write', text: r`$\varphi = 45^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Second example: sides 5, 7 and 8. We find the angle opposite the 7 by rearranging for the cosine. The top is $25 + 64 - 49 = 40$ and the bottom is 80. The cosine is a half, so the angle is $60^\circ$. And we find the area from two sides and the sine.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $a = 5$, $c = 8$, $b = 7$, $\ \beta = \ ?$`, color: BLUE },
            {
              type: 'write',
              text: r`$\cos\beta = \frac{25 + 64 - 49}{2 \cdot 5 \cdot 8} = \frac{40}{80} = \frac{1}{2}$`,
            },
            { type: 'write', text: r`$\beta = 60^\circ$`, color: GREEN },
            {
              type: 'write',
              text: r`$\text{Area} = \frac{1}{2} \cdot 5 \cdot 8 \cdot \frac{\sqrt{3}}{2} = 10\sqrt{3}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The third uses the sine rule. $\angle A = 45^\circ$, $\angle B = 60^\circ$, $a = 6\sqrt{2}$. Side $b$ is opposite angle $B$, and $a$ is opposite $A$ — we pair them up correctly. From the proportion we get $b = 6\sqrt{3}$.`,
          board: [
            {
              type: 'write',
              text: r`3) $\frac{b}{\sin 60^\circ} = \frac{6\sqrt{2}}{\sin 45^\circ}$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$b = \frac{6\sqrt{2} \cdot \frac{\sqrt{3}}{2}}{\frac{\sqrt{2}}{2}} = 6\sqrt{3}$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`In the same triangle, what is the circumradius $R$?`,
            choices: ['$6$', '$12$', r`$6\sqrt{2}$`, '$3$'],
            answerIndex: 0,
            explanation: r`$2R = \frac{a}{\sin A} = \frac{6\sqrt{2}}{\frac{\sqrt{2}}{2}} = 12$, so $R = 6$.`,
          },
        },
        {
          say: r`Now exam level: $|\vec a| = 3$, $|\vec b| = 5$, the angle between them is $120^\circ$. To find the magnitude of the sum, we square it. The dot product is $3 \cdot 5 \cdot \left(-\frac{1}{2}\right)$, that's minus 7.5. The result is root nineteen.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) $|\vec a| = 3$, $|\vec b| = 5$, $\varphi = 120^\circ$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$|\vec a + \vec b|^2 = |\vec a|^2 + 2\,\vec a \cdot \vec b + |\vec b|^2$`,
            },
            {
              type: 'write',
              text: r`$= 9 + 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right) + 25 = 19$`,
            },
            { type: 'write', text: r`$|\vec a + \vec b| = \sqrt{19}$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The last example: a regular hexagon with side 6. Substitute into the area formula: $\frac{3\sqrt{3}}{2} \cdot 36 = 54\sqrt{3}$. The longest diagonal goes through the centre; it equals two radii, that is two sides — 12.`,
          board: [
            { type: 'write', text: r`5) Hexagon, $a = 6$`, color: BLUE },
            {
              type: 'write',
              text: r`$\text{Area} = \frac{3\sqrt{3}}{2} \cdot 36 = 54\sqrt{3}$`,
              color: GREEN,
            },
            { type: 'write', text: r`$d_{\max} = 2R = 2a = 12$`, color: GREEN },
          ],
          check: {
            question: r`$|\vec a| = 2$, $|\vec b| = 3$, and the angle between them is $60^\circ$. What is $|\vec a - \vec b|$?`,
            choices: [r`$\sqrt{7}$`, r`$\sqrt{19}$`, '$1$', r`$\sqrt{13}$`],
            answerIndex: 0,
            explanation: r`$|\vec a - \vec b|^2 = 4 - 2 \cdot 2 \cdot 3 \cdot \frac{1}{2} + 9 = 7$, so it is $\sqrt{7}$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Forgetting the sign of $\cos 120^\circ$. For $a = 3$, $b = 5$, $C = 120^\circ$, writing $c^2 = 9 + 25 - 15 = 19$ is wrong: $-2ab\cos C = -30 \cdot \left(-\frac{1}{2}\right) = +15$, so $c^2 = 49$.
\end{remark}
\begin{remark}[Mistake 2]
Writing $|\vec a + \vec b| = |\vec a| + |\vec b|$. This is only true for vectors pointing the same way; in general $|\vec a + \vec b| \le |\vec a| + |\vec b|$ (the triangle inequality).
\end{remark}
\begin{remark}[Mistake 3]
Taking vector components as "start minus end": for $A(1, 2)$, $B(4, 6)$, $\vec{AB} = (3, 4)$, while $(-3, -4)$ is $\vec{BA}$.
\end{remark}
\begin{remark}[Mistake 4]
Taking the number of diagonals as $n(n - 3)$: each diagonal is counted twice, so we must divide by $2$. A hexagon has $\frac{6 \cdot 3}{2} = 9$ diagonals.
\end{remark}`,
      steps: [
        {
          say: r`Now for the most common mistakes. The first is the sign. The cosine of $120^\circ$ is negative, so the minus in the formula becomes a plus. Some people write $c^2 = 9 + 25 - 15 = 19$ — that's wrong; the correct value is 49. Check it with common sense too: the side opposite an obtuse angle must be the longest.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$c^2 = 9 + 25 - 15 = 19$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$-2ab\cos 120^\circ = -30 \cdot \left(-\frac{1}{2}\right) = +15$`,
            },
            { type: 'write', text: r`$c^2 = 9 + 25 + 15 = 49$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Mistake two: taking the magnitude of a sum to be the sum of the magnitudes. If that were true, the earlier example would give 8, but really it's root nineteen, about 4.4. Mistake three is subtracting the coordinates the wrong way round: it's end minus start, not the other way.`,
          board: [
            { type: 'write', text: r`$|\vec a + \vec b| = |\vec a| + |\vec b|$ ✗`, color: RED },
            { type: 'write', text: r`$|\vec a + \vec b| \le |\vec a| + |\vec b|$ ✓`, color: GREEN },
            { type: 'write', text: r`$\vec{AB}$: end $-$ start, $\ \vec{BA} = -\vec{AB}$` },
          ],
        },
        {
          say: r`Mistake four is with polygons: forgetting to halve the number of diagonals. From each vertex there are $n - 3$ diagonals, but each diagonal is counted at both of its ends. Come on, check: how many diagonals does a hexagon have?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$n(n - 3)$ ✗ $\quad \frac{n(n - 3)}{2}$ ✓`, color: RED },
            { type: 'polygon', points: ngon(6), labels: ['A', 'B', 'C', 'D', 'E', 'F'] },
            { type: 'line', from: ngon(6)[0]!, to: ngon(6)[2]!, color: BLUE },
            { type: 'line', from: ngon(6)[0]!, to: ngon(6)[3]!, color: BLUE },
            { type: 'line', from: ngon(6)[0]!, to: ngon(6)[4]!, color: BLUE },
          ],
          check: {
            question: 'How many diagonals does a regular hexagon have?',
            choices: ['$9$', '$18$', '$6$', '$12$'],
            answerIndex: 0,
            explanation: r`$\frac{6 \cdot (6 - 3)}{2} = \frac{18}{2} = 9$: $3$ from each vertex, but each one is counted twice.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\vec{AB} = (x_2 - x_1,\ y_2 - y_1)$; operations component by component; $\vec a \cdot \vec b = a_1 b_1 + a_2 b_2 = |\vec a|\,|\vec b|\cos\varphi$.
\item Cosine rule: $c^2 = a^2 + b^2 - 2ab\cos C$; sine rule: $\frac{a}{\sin A} = 2R$; area $= \frac{1}{2} ab\sin C$.
\item Regular $n$-gon: interior angle $\frac{180^\circ(n - 2)}{n}$, $a = 2R\sin\frac{180^\circ}{n}$; in a hexagon $a = R$.
\end{itemize}
\textbf{Coming up next:} trigonometric functions (the sine and cosine of any angle), vectors in space.`,
      steps: [
        {
          say: r`Let's sum up. Vector components are "end minus start", and operations go component by component. The dot product helps us find angles, and the cosine rule comes out of it. The sine rule links each side to its opposite angle.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'write',
              text: r`$\vec a \cdot \vec b = a_1 b_1 + a_2 b_2 = |\vec a|\,|\vec b|\cos\varphi$`,
            },
            { type: 'write', text: r`$c^2 = a^2 + b^2 - 2ab\cos C$` },
            {
              type: 'write',
              text: r`$\frac{a}{\sin A} = 2R$, $\ \text{Area} = \frac{1}{2}ab\sin C$`,
            },
            { type: 'write', text: r`$a_n = 2R\sin\frac{180^\circ}{n}$`, color: GRAY },
          ],
        },
        {
          say: r`Now you can "solve" any triangle: choose the rule based on what you're given, and watch the signs. Next year angles will go beyond $180^\circ$ — we'll study trigonometric functions. Good luck with your homework!`,
          board: [
            { type: 'write', text: 'Given info → rule → watch the sign!', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Next: trigonometric functions' },
          ],
        },
      ],
    },
  ],
};
