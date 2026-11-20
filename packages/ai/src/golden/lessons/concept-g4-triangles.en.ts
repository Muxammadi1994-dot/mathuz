import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
const tri = (a: P, b: P, c: P): A => ({ type: 'polygon', points: [a, b, c] });
/** `n` small tick marks across the middle of side pq (equal sides get the same number of ticks) */
const ticks = (p: P, q: P, n = 1): A[] => {
  const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
  const [ux, uy] = [(q[0] - p[0]) / len, (q[1] - p[1]) / len];
  const [nx, ny] = [-uy * 0.35, ux * 0.35];
  return Array.from({ length: n }, (_, k): A => {
    const s = (k - (n - 1) / 2) * 0.3;
    const m: P = [(p[0] + q[0]) / 2 + ux * s, (p[1] + q[1]) / 2 + uy * s];
    return {
      type: 'line',
      from: [round(m[0] - nx), round(m[1] - ny)],
      to: [round(m[0] + nx), round(m[1] + ny)],
      color: RED,
    };
  });
};
/** the angle mark at vertex v of a triangle with the other vertices a and b */
const mark = (v: P, a: P, b: P): A => ({ type: 'angle', vertex: v, a, b });

const ACUTE: [P, P, P] = [
  [-7.5, -3],
  [-3, -3],
  [-5.5, 1],
];
const RIGHT: [P, P, P] = [
  [-1.5, -3],
  [2.5, -3],
  [-1.5, 1],
];
const OBTUSE: [P, P, P] = [
  [5, -3],
  [8, -3],
  [3.5, 0],
];

/** Grade 4. Concept lesson: kinds of triangles — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s3',
  conceptId: 'g4-triangles',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Kinds of Triangles',
    objectives: [
      'Sort triangles by their angles: acute-angled, right-angled, obtuse-angled',
      'Sort triangles by their sides: scalene, isosceles, equilateral',
      'Point to the two equal sides and the base of an isosceles triangle',
      'Find the perimeter of an equilateral and of an isosceles triangle',
      'Explain why a triangle can have only one right or obtuse angle',
    ],
    prerequisites: [
      'Kinds of angles: acute, right, obtuse',
      'Perimeter',
      'Measuring a line segment',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: triangles and angles',
        goal: 'Review the parts of a triangle and the kinds of angles',
        keyPoints: ['3 vertices, 3 sides, 3 angles', 'Acute < 90° < obtuse'],
        exampleIdeas: ['95° — obtuse'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Sorting triangles',
        goal: 'Show that we need to sort triangles into groups and name them',
        keyPoints: ['Two ways: by the angles, by the sides'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Looking at the biggest angle',
        goal: 'Discover that the biggest angle decides the kind of triangle',
        keyPoints: [
          'All of them acute — acute-angled',
          'One of them right — right-angled',
          'One of them obtuse — obtuse-angled',
        ],
        exampleIdeas: ['90°, 50°, 40°'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Kinds by the sides',
        goal: 'What scalene, isosceles and equilateral triangles are',
        keyPoints: ['Isosceles: two equal sides and a base', 'Equilateral: all three sides equal'],
        exampleIdeas: ['5, 5, 8 — isosceles'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Two names and the perimeter',
        goal: 'Name a triangle in both ways; find its perimeter the easy way',
        keyPoints: [
          'A right-angled isosceles triangle',
          'Equilateral: P = a × 3',
          'Isosceles: P = b × 2 + a',
        ],
        exampleIdeas: ['Equilateral, a = 7 cm → 21 cm'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'Two names → the kind by the angles → an isosceles perimeter → finding a side → two right angles?',
        keyPoints: [
          '60°, 60°, 60°',
          '30°, 30°, 120°',
          'equal sides 6 cm, base 4 cm',
          'P = 27 cm',
          'Two right angles',
        ],
        exampleIdeas: [
          'acute-angled equilateral',
          'obtuse-angled',
          '16 cm',
          '9 cm',
          'not possible',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Deciding the kind by most of the angles, adding the base twice, judging by how it looks',
        keyPoints: ['Two angles are acute → “acute-angled” ✗', 'P = base × 2 + side ✗'],
        exampleIdeas: ['Choose the correct statement'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: [
          'By the angles — the biggest angle',
          'By the sides — the number of equal sides',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A triangle has $3$ \textbf{vertices}, $3$ \textbf{sides} and $3$ \textbf{angles}. Angles can be \textbf{acute} (less than $90^\circ$), \textbf{right} ($90^\circ$) or \textbf{obtuse} (more than $90^\circ$, less than $180^\circ$).`,
      steps: [
        {
          say: r`Hello, my friend! Today we're going to meet the triangle family. First let's remember: a triangle has three vertices, three sides and three angles. That's where its name comes from — tri means three.`,
          board: [
            { type: 'write', text: '3 vertices, 3 sides, 3 angles', color: BLUE },
            tri([-4, -3], [4, -3], [-1, 2]),
            { type: 'point', at: [-4.6, -3.8], label: 'A' },
            { type: 'point', at: [4.2, -3.8], label: 'B' },
            { type: 'point', at: [-1.2, 2.3], label: 'C' },
          ],
        },
        {
          say: r`Let's remember the kinds of angles too. An angle smaller than ninety degrees is acute. Exactly ninety degrees is a right angle. More than ninety but less than one hundred and eighty is an obtuse angle.`,
          board: [
            { type: 'write', text: r`Acute $< 90^\circ$, right $= 90^\circ$`, color: GREEN },
            {
              type: 'write',
              text: r`Obtuse: more than $90^\circ$, less than $180^\circ$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Come on, let's remember: what kind of angle is an angle of ninety-five degrees?`,
          board: [{ type: 'write', text: r`$95^\circ$ — what kind of angle?`, color: RED }],
          check: {
            question: r`An angle of $95^\circ$ is:`,
            choices: ['obtuse', 'acute', 'right', 'straight'],
            answerIndex: 0,
            explanation: r`$95^\circ > 90^\circ$ and $95^\circ < 180^\circ$ — an obtuse angle. A right angle is exactly $90^\circ$, and a straight angle is $180^\circ$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Triangles come in all sorts: thin and long, “pointy” and even. We'll sort them into groups in two ways: \textbf{by their angles} and \textbf{by their sides}.`,
      steps: [
        {
          say: r`There's a box of paper triangles on the table. One is long, one stands up straight, one has all its sides the same. How do we sort them? What name do we give each group?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'How do we sort triangles?', color: RED },
            tri(...ACUTE),
            tri(...RIGHT),
            tri(...OBTUSE),
          ],
        },
        {
          say: r`There are two ways. The first is by the angles: what kind of angles are inside? The second is by the sides: how many sides are equal? Today we'll learn both ways.`,
          board: [
            { type: 'write', text: '1) By the angles', color: BLUE },
            { type: 'write', text: '2) By the sides', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\begin{definition}
A triangle \textbf{by its angles} is:
\begin{itemize}
\item \textbf{acute-angled} — all three angles are acute;
\item \textbf{right-angled} — one angle is a right angle;
\item \textbf{obtuse-angled} — one angle is obtuse.
\end{itemize}
\end{definition}
To find the kind, we look at the \emph{biggest} angle. Every triangle has at least two acute angles.`,
      steps: [
        {
          say: r`Let's look at three triangles. In the first one, all three angles are acute — it's an acute-angled triangle. In the second one, one angle is a right angle — it's a right-angled triangle. In the third one, one angle is obtuse — it's an obtuse-angled triangle.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'acute-, right-, obtuse-angled', color: BLUE },
            tri(...ACUTE),
            mark(ACUTE[2], ACUTE[0], ACUTE[1]),
            tri(...RIGHT),
            mark(RIGHT[0], RIGHT[1], RIGHT[2]),
            tri(...OBTUSE),
            mark(OBTUSE[0], OBTUSE[1], OBTUSE[2]),
          ],
        },
        {
          say: r`Did you notice something interesting? In the right-angled and the obtuse-angled triangles, the other two angles are acute too! Every triangle has at least two acute angles. That's why, to find the kind, we look at the biggest angle.`,
          board: [
            { type: 'write', text: 'The biggest angle tells us the kind', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now you. The angles of a triangle are ninety, fifty and forty degrees. What kind of triangle is it?`,
          board: [
            { type: 'write', text: r`$90^\circ$, $50^\circ$, $40^\circ$ — what kind?`, color: RED },
          ],
          check: {
            question: 'This triangle is:',
            choices: ['right-angled', 'acute-angled', 'obtuse-angled', 'equilateral'],
            answerIndex: 0,
            explanation: r`The biggest angle is $90^\circ$ — a right-angled triangle. Even though two of its angles are acute, it is not “acute-angled”: for that, all three angles must be acute.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
A triangle \textbf{by its sides} is:
\begin{itemize}
\item \textbf{scalene} — all three sides are different;
\item \textbf{isosceles} — two sides are equal; the equal sides are the \textbf{legs}, and the third side is the \textbf{base};
\item \textbf{equilateral} — all three sides are equal.
\end{itemize}
\end{definition}
In a picture, equal sides are marked with the same little dashes.`,
      steps: [
        {
          say: r`Now let's look at the sides. We measure them with a ruler. If all three sides are different, it's a scalene triangle. If two sides are equal, it's an isosceles triangle. In a picture, we mark equal sides with the same little dashes.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Scalene and isosceles', color: BLUE },
            tri([-7.5, -3], [-2, -3], [-6, 1.5]),
            tri([1, -3], [5, -3], [3, 3]),
            ...ticks([1, -3], [3, 3]),
            ...ticks([5, -3], [3, 3]),
          ],
        },
        {
          say: r`In an isosceles triangle, the two equal sides are called the legs, and the third side is the base. It's just like the roof of a house: the two sloping sides are equal, and the bottom one is the base. If all three sides are equal, it's an equilateral triangle. It's the “neatest” triangle: all its sides are equal, and all its angles are equal too.`,
          board: [
            { type: 'write', text: 'Isosceles: two equal legs + a base', color: GREEN },
            { type: 'write', text: 'Equilateral: all three sides equal', color: GREEN },
            { type: 'underline', color: GREEN },
            tri([-3, -3.5], [3, -3.5], [0, 1.7]),
            ...ticks([-3, -3.5], [3, -3.5]),
            ...ticks([3, -3.5], [0, 1.7]),
            ...ticks([0, 1.7], [-3, -3.5]),
          ],
        },
        {
          say: r`Remember: just looking isn't enough to find the kind — we need to measure. We check the sides with a ruler and the angles with a protractor or a right-angle tester.`,
          board: [
            { type: 'write', text: 'Sides — a ruler, angles — a protractor', color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Let's check. The sides of a triangle are five, five and eight centimetres. What kind of triangle is it?`,
          board: [{ type: 'write', text: '5 cm, 5 cm, 8 cm — what kind?', color: RED }],
          check: {
            question: 'This triangle is:',
            choices: ['isosceles', 'equilateral', 'scalene', 'right-angled'],
            answerIndex: 0,
            explanation: r`Two of its sides are equal ($5$ and $5$ cm) — it is isosceles; its base is $8$ cm. To be equilateral, all three sides would have to be equal. We know nothing about its angles.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`We can give every triangle a name \textbf{in both ways}: for example, “a right-angled isosceles triangle”.

\textbf{Perimeter.} An equilateral triangle: $P = a \times 3$. An isosceles triangle (leg $b$, base $a$): $P = b \times 2 + a$.`,
      steps: [
        {
          say: r`We can give every triangle two names: one by its angles and one by its sides. For example, if we cut a square along its diagonal, we get a right-angled isosceles triangle: one angle is a right angle, and two sides are equal.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Right-angled isosceles', color: BLUE },
            tri([-3, -3.5], [2, -3.5], [-3, 1.5]),
            mark([-3, -3.5], [2, -3.5], [-3, 1.5]),
            ...ticks([-3, -3.5], [2, -3.5]),
            ...ticks([-3, -3.5], [-3, 1.5]),
          ],
        },
        {
          say: r`Finding the perimeter is easy too. In an equilateral triangle all three sides are equal, so we multiply one side by three. In an isosceles triangle we multiply the leg by two and add the base.`,
          board: [
            { type: 'write', text: r`Equilateral: $P = a \times 3$`, color: GREEN },
            { type: 'write', text: r`Isosceles: $P = b \times 2 + a$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now you. The side of an equilateral triangle is seven centimetres. What is its perimeter?`,
          board: [{ type: 'write', text: r`Equilateral, $a = 7$ cm, $\ P = \ ?$`, color: RED }],
          check: {
            question: 'The perimeter is:',
            choices: ['$21$ cm', '$14$ cm', '$49$ cm', '$10$ cm'],
            answerIndex: 0,
            explanation: r`$P = 7 \times 3 = 21$ cm. ($14 = 7 \times 2$ — one side was forgotten; $49 = 7 \times 7$; $10 = 7 + 3$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
A triangle has angles of $60^\circ$, $60^\circ$, $60^\circ$, and its sides are equal. Name it in both ways.
\end{example}
\begin{solution}
An acute-angled equilateral triangle.
\end{solution}
\begin{example}
Find the kind of a triangle with angles of $30^\circ$, $30^\circ$, $120^\circ$.
\end{example}
\begin{solution}
$120^\circ$ is obtuse: an obtuse-angled triangle.
\end{solution}
\begin{example}
The legs of an isosceles triangle are $6$ cm and its base is $4$ cm. Find its perimeter.
\end{example}
\begin{solution}
$P = 6 \times 2 + 4 = 16$ cm.
\end{solution}
\begin{example}
The perimeter of an equilateral triangle is $27$ cm. Find its side.
\end{example}
\begin{solution}
$a = 27 \div 3 = 9$ cm.
\end{solution}
\begin{example}
Can a triangle have two right angles?
\end{example}
\begin{solution}
No: two sides drawn straight up from the base never meet — there is no third vertex.
\end{solution}`,
      steps: [
        {
          say: r`Let's do some examples. The first one: all three angles of a triangle are sixty degrees, and its sides are equal. By its angles: all of them are acute — acute-angled. By its sides — equilateral. Its full name is: an acute-angled equilateral triangle.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $60^\circ, 60^\circ, 60^\circ$ — acute-angled equilateral`,
              color: GREEN,
            },
            tri([-3, -3.5], [3, -3.5], [0, 1.7]),
            ...ticks([-3, -3.5], [3, -3.5]),
            ...ticks([3, -3.5], [0, 1.7]),
            ...ticks([0, 1.7], [-3, -3.5]),
          ],
        },
        {
          say: r`The second one: the angles of a triangle are thirty, thirty and one hundred and twenty degrees. What kind of triangle is it, by its angles?`,
          board: [{ type: 'write', text: r`2) $30^\circ$, $30^\circ$, $120^\circ$`, color: BLUE }],
          check: {
            question: 'By its angles, this triangle is:',
            choices: ['obtuse-angled', 'acute-angled', 'right-angled', 'equilateral'],
            answerIndex: 0,
            explanation: r`The biggest angle is $120^\circ > 90^\circ$ — obtuse-angled. It has two acute angles, but that doesn't change the kind. “Equilateral” is a name by the sides, so it doesn't answer this question.`,
          },
        },
        {
          say: r`The third one: the legs of an isosceles triangle are six centimetres, and its base is four centimetres. What is its perimeter? Remember how many legs there are.`,
          board: [
            { type: 'write', text: r`3) legs $6$ cm, base $4$ cm`, color: BLUE },
            tri([-2, -3.5], [2, -3.5], [0, 2.5]),
            ...ticks([-2, -3.5], [0, 2.5]),
            ...ticks([2, -3.5], [0, 2.5]),
            { type: 'point', at: [-0.5, -4.8], label: '4 cm' },
            { type: 'point', at: [1.5, -0.4], label: '6 cm' },
          ],
          check: {
            question: 'The perimeter is:',
            choices: ['$16$ cm', '$14$ cm', '$10$ cm', '$24$ cm'],
            answerIndex: 0,
            explanation: r`$P = 6 \times 2 + 4 = 16$ cm. ($14 = 4 \times 2 + 6$ — the base was taken twice; $10 = 6 + 4$ — one leg was forgotten; $24 = 6 \times 4$.)`,
          },
        },
        {
          say: r`The fourth one is the opposite problem: the perimeter of an equilateral triangle is twenty-seven centimetres. How many centimetres is its side?`,
          board: [
            { type: 'write', text: r`4) equilateral, $P = 27$ cm, $\ a = \ ?$`, color: BLUE },
          ],
          check: {
            question: 'Its side is:',
            choices: ['$9$ cm', '$24$ cm', '$81$ cm', '$30$ cm'],
            answerIndex: 0,
            explanation: r`All three sides are equal: $a = 27 \div 3 = 9$ cm; check: $9 \times 3 = 27$ ✓. ($24 = 27 - 3$; $\ 81 = 27 \times 3$; $\ 30 = 27 + 3$.)`,
          },
        },
        {
          say: r`The fifth one is a question to think about. Can a triangle have two right angles? Try drawing it: draw lines straight up from both ends of the base. Do they meet?`,
          board: [
            { type: 'write', text: '5) Two right angles — is it possible?', color: BLUE },
            { type: 'line', from: [-3, -3.5], to: [3, -3.5] },
            { type: 'line', from: [-3, -3.5], to: [-3, 2.5], color: RED },
            { type: 'line', from: [3, -3.5], to: [3, 2.5], color: RED },
            mark([-3, -3.5], [3, -3.5], [-3, 2.5]),
            mark([3, -3.5], [3, 2.5], [-3, -3.5]),
          ],
          check: {
            question: 'Can a triangle have two right angles?',
            choices: [
              'No — the sides never meet',
              'Yes, if we cut a square at a slant',
              'Yes, if the sides are equal',
              'Only in an equilateral triangle',
            ],
            answerIndex: 0,
            explanation: r`The two upright lines are parallel — they never cross, so there is no third vertex. If we cut a square along its diagonal, only one right angle is left. In the same way, a triangle can't have two obtuse angles either.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Deciding the kind by most of the angles: “$100^\circ$, $40^\circ$, $40^\circ$ — two of them are acute, so it's acute-angled” is \emph{wrong}. The biggest angle is obtuse: it's an obtuse-angled triangle.
\end{remark}
\begin{remark}[Mistake 2]
Taking the base twice in the perimeter of an isosceles triangle: there are two legs and one base: $P = b \times 2 + a$.
\end{remark}
\begin{remark}[Mistake 3]
Judging by how it looks: a triangle that “stands up straight” doesn't have to be right-angled. We measure to check.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first is deciding the kind by most of the angles. One hundred, forty, forty degrees: two are acute, so people say it's acute-angled. No! Every triangle has at least two acute angles. We look at the biggest angle — and it's obtuse.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$100^\circ, 40^\circ, 40^\circ$ — acute-angled ✗`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$100^\circ, 40^\circ, 40^\circ$ — obtuse-angled ✓`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The second mistake is taking the base twice in the perimeter of an isosceles triangle. There are two legs but only one base. The third mistake is judging by how it looks. If we turn a triangle round, its kind doesn't change. If you're not sure — measure!`,
          board: [
            {
              type: 'write',
              text: r`$P = b \times 2 + a$ (leg $\times \ 2$ + base)`,
              color: GREEN,
            },
            { type: 'write', text: 'Turning it doesn’t change the kind', color: BLUE },
            tri([-5, -3], [-1, -3], [-5, 1]),
            mark([-5, -3], [-1, -3], [-5, 1]),
            tri([1, -1], [4, -4], [7, -1]),
            mark([4, -4], [7, -1], [1, -1]),
          ],
        },
        {
          say: r`You be the judge. Only one of these four statements is correct. Which one? Check each one with the rules.`,
          board: [{ type: 'write', text: 'Which statement is correct?', color: RED }],
          check: {
            question: 'Which statement is correct?',
            choices: [
              r`Angles $90^\circ$, $45^\circ$, $45^\circ$ — acute-angled`,
              r`Sides $5$, $5$, $5$ cm — scalene`,
              r`Angles $100^\circ$, $40^\circ$, $40^\circ$ — obtuse-angled`,
              r`Sides $6$, $6$, $3$ cm — equilateral`,
            ],
            answerIndex: 2,
            explanation: r`$100^\circ$ is obtuse, so the triangle is obtuse-angled ✓. The others: there is a $90^\circ$ angle — right-angled; $5, 5, 5$ — equilateral; $6, 6, 3$ — isosceles (the third side is different).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item By the angles (we look at the biggest angle): acute-angled, right-angled, obtuse-angled.
\item By the sides: scalene, isosceles (two legs and a base), equilateral.
\item Perimeter: equilateral — $a \times 3$; isosceles — $b \times 2 + a$.
\item A triangle can have only one right or obtuse angle.
\end{itemize}
\textbf{Coming next:} circles; in Grade 5 — the sum of the angles of a triangle.`,
      steps: [
        {
          say: r`Let's sum up. We name a triangle in two ways. By its angles — we look at the biggest angle: acute-angled, right-angled or obtuse-angled. By its sides — how many sides are equal: scalene, isosceles, equilateral. And a triangle has only one right or obtuse angle.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'Angles: acute- / right- / obtuse-angled' },
            { type: 'write', text: 'Sides: scalene / isosceles / equilateral' },
            { type: 'write', text: 'The biggest angle tells us the kind', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$P = a \times 3$; $\ P = b \times 2 + a$`, color: GREEN },
          ],
        },
        {
          say: r`At home, find triangles around you: a roof, a road sign, a slice of sandwich. Give each one two names. In the next lesson we'll get to know the circle. Well done, you worked brilliantly!`,
          board: [{ type: 'write', text: 'Next: circles', color: GRAY }],
        },
      ],
    },
  ],
};
