import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** Two horizontal parallel lines y = 2 and y = -2 cut by the transversal y = 2x. */
const parallels = () => [
  { type: 'line' as const, from: [-7, 2] as P, to: [7, 2] as P, color: BLUE },
  { type: 'line' as const, from: [-7, -2] as P, to: [7, -2] as P, color: BLUE },
  { type: 'line' as const, from: [-3, -6] as P, to: [3, 6] as P },
  { type: 'point' as const, at: [6, 2] as P, label: 'm' },
  { type: 'point' as const, at: [6, -2] as P, label: 'n' },
];
/** Triangle ABC with a segment DE parallel to BC, AD : AB = 2 : 5. */
const nested = () => [
  {
    type: 'polygon' as const,
    points: [
      [0, 5],
      [-6, -4],
      [6, -4],
    ] as P[],
    labels: ['A', 'B', 'C'],
  },
  { type: 'line' as const, from: [-2.4, 1.4] as P, to: [2.4, 1.4] as P, color: RED },
  { type: 'point' as const, at: [-2.4, 1.4] as P, label: 'D' },
  { type: 'point' as const, at: [2.4, 1.4] as P, label: 'E' },
];

/** Digital SAT. Lines, angles and triangles (parallel lines, angle sums, similar triangles) — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'sat-geo-lines-angles-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Lines, Angles and Triangles (Digital SAT)',
    objectives: [
      'Use vertical angles and linear pairs to find unknown angles',
      'Find every angle formed when a transversal crosses parallel lines, and set up equations from them',
      'Apply the triangle angle sum, the exterior angle theorem and isosceles base angles',
      'Recognise similar triangles (AA) and solve for sides with proportions, including nested triangles',
      'Avoid SAT traps: wrong correspondence, part versus whole sides, assuming what a figure only appears to show',
    ],
    prerequisites: [
      'Measuring angles in degrees',
      'Solving linear equations',
      'Ratios and proportions',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Angles at an intersection',
        goal: 'Recall linear pairs (sum $180^\\circ$) and vertical angles (equal)',
        keyPoints: [
          'A straight angle is $180^\\circ$',
          'Linear pair: sum $180^\\circ$',
          'Vertical angles are equal',
        ],
        exampleIdeas: [
          'One angle $130^\\circ$: the others are $50^\\circ$, $130^\\circ$, $50^\\circ$',
        ],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Figures not drawn to scale',
        goal: 'See why SAT angle questions must be solved by reasoning, not by measuring',
        keyPoints: [
          'SAT figures are often not drawn to scale',
          'Only stated facts (parallel, right angle, equal sides) may be used',
        ],
        exampleIdeas: ['Parallel lines with angles $(3x + 10)^\\circ$ and $(5x - 30)^\\circ$'],
      },
      {
        id: 'parallel',
        kind: 'theorem',
        title: 'Parallel lines cut by a transversal',
        goal: 'Know corresponding, alternate interior and same-side interior angles',
        keyPoints: [
          'Corresponding and alternate interior angles are equal',
          'Same-side interior angles sum to $180^\\circ$',
          'Only two different measures appear: $a$ and $180^\\circ - a$',
        ],
        exampleIdeas: ['One angle $72^\\circ$: all angles are $72^\\circ$ or $108^\\circ$'],
      },
      {
        id: 'triangle',
        kind: 'theorem',
        title: 'Angles of a triangle',
        goal: 'Prove the angle sum with a parallel line and derive the exterior angle theorem; isosceles base angles',
        keyPoints: [
          'Angle sum $180^\\circ$',
          'Exterior angle = sum of the two remote interior angles',
          'Isosceles triangle: base angles are equal',
        ],
        exampleIdeas: ['Vertex angle $40^\\circ$: base angles $70^\\circ$'],
      },
      {
        id: 'similar',
        kind: 'define',
        title: 'Similar triangles',
        goal: 'Define similarity, use the AA criterion and the scale factor',
        keyPoints: [
          'Similar: equal angles, proportional sides',
          'AA: two equal angles are enough',
          'A line parallel to a side cuts off a similar triangle',
        ],
        exampleIdeas: ['Pole $2$ m casts $3$ m, tree casts $18$ m: tree $12$ m'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder from the angle sum to transversal equations and nested similar triangles',
        keyPoints: [
          'Third angle',
          'Alternate interior angles as an equation',
          'Same-side interior angles',
          'Exterior angle',
          'Similar triangles with a scale factor',
          'Nested triangles',
        ],
        exampleIdeas: [
          '$50^\\circ$, $65^\\circ$: third angle $65^\\circ$',
          '$3x + 10 = 5x - 30$: $x = 20$',
          '$(2x + 10) + (3x + 20) = 180$: $x = 30$',
          'Exterior $115^\\circ$, remote $40^\\circ$: $x = 75$',
          '$AB = 6$, $BC = 9$, $DE = 10$: $EF = 15$',
          '$AD = 4$, $DB = 6$, $DE = 5$: $BC = 12.5$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the most common errors and how to avoid them',
        keyPoints: [
          'Matching sides by position instead of by the order of letters',
          'Using the part $DB$ instead of the whole side $AB$',
          'Treating same-side interior angles as equal; trusting the picture',
        ],
        exampleIdeas: [
          '$\\triangle PQR \\sim \\triangle XYZ$',
          '$\\frac{4}{6}$ versus $\\frac{4}{10}$',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the main facts and connect them to right triangles and trigonometry',
        keyPoints: [
          'Linear pairs add to $180^\\circ$, vertical angles are equal, and a transversal of parallel lines creates only two angle measures, $a$ and $180^\\circ - a$.',
          'The angles of a triangle add to $180^\\circ$, an exterior angle equals the sum of the two remote interior angles, and an isosceles triangle has equal base angles.',
          'Two equal angles make triangles similar, and then corresponding sides, matched by the order of the letters, are proportional with one scale factor.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
Two angles that together form a straight line are a \textbf{linear pair}; their measures add to $180^\circ$. When two lines intersect, the angles opposite each other are \textbf{vertical angles}.
\end{definition}
\begin{theorem}
Vertical angles are equal.
\end{theorem}
\begin{proof}
If the angles are $\alpha$, $\beta$ and $\gamma$ in order around the intersection, then $\alpha + \beta = 180^\circ$ and $\beta + \gamma = 180^\circ$, so $\alpha = \gamma$.
\end{proof}
\begin{example}
Two lines intersect and one of the angles is $130^\circ$. The four angles are $130^\circ$, $50^\circ$, $130^\circ$, $50^\circ$.
\end{example}`,
      steps: [
        {
          say: r`Welcome! Today we cover lines, angles and triangles — the foundation of all SAT geometry. Look at two crossing lines. Angles that form a straight line add up to $180^\circ$; we call them a linear pair.`,
          board: [
            { type: 'write', text: r`Linear pair: $\alpha + \beta = 180^\circ$`, color: BLUE },
            { type: 'line', from: [-6, -3], to: [6, 3] },
            { type: 'line', from: [-5, 4], to: [5, -4] },
            { type: 'angle', vertex: [0, 0], a: [6, 3], b: [-5, 4] },
            { type: 'point', at: [0.3, 1.6], label: '130°' },
            { type: 'point', at: [3, -0.5], label: '50°' },
          ],
        },
        {
          say: r`Opposite angles at the crossing are vertical angles, and they are always equal: both of them complete the same neighbour to $180^\circ$. So one angle of $130^\circ$ tells you all four. What is the angle next to it?`,
          board: [
            { type: 'write', text: 'Vertical angles are equal', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$130^\circ, 50^\circ, 130^\circ, 50^\circ$` },
          ],
          check: {
            question: r`Two lines intersect, and one of the angles formed measures $130^\circ$. What is the measure of an angle that forms a linear pair with it?`,
            choices: [r`$50^\circ$`, r`$130^\circ$`, r`$230^\circ$`, r`$40^\circ$`],
            answerIndex: 0,
            explanation: r`A linear pair adds to $180^\circ$: $180 - 130 = 50$. The vertical angle is the one equal to $130^\circ$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`On the SAT, figures are often marked \emph{Note: Figure not drawn to scale}. Measuring with a ruler or judging by eye then gives wrong answers. You may only use what is \textbf{stated}: that lines are parallel, that an angle is right, that sides are equal, plus the theorems of this lesson.
\begin{example}
Lines $m$ and $n$ are parallel. A transversal makes alternate interior angles of $(3x + 10)^\circ$ and $(5x - 30)^\circ$. Find $x$.
\end{example}
To answer this we need to know which angles are equal when parallel lines are crossed. That is the next segment.`,
      steps: [
        {
          say: r`A typical SAT figure: two lines marked parallel, a third line across them, and angles written as expressions like $3x + 10$ and $5x - 30$. Often the figure is not drawn to scale, so a protractor would not help even if you had one.`,
          board: [
            { type: 'newPage' },
            ...parallels(),
            { type: 'point', at: [0, -1.5], label: '(3x+10)°' },
            { type: 'point', at: [-2.5, 1.2], label: '(5x−30)°' },
            { type: 'write', text: r`$m \parallel n$, find $x$`, color: BLUE },
          ],
        },
        {
          say: r`So we reason instead of measuring. We may use only what is stated — parallel lines, right angles, equal sides — and theorems. Let us learn exactly which angles the parallel lines make equal.`,
          board: [
            { type: 'write', text: 'Not drawn to scale → use only stated facts', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. parallel lines */
    {
      materialLatex: r`Let a transversal cross parallel lines $m$ and $n$. It forms eight angles, four at each intersection.
\begin{theorem}[parallel lines and a transversal]
\begin{itemize}
\item \textbf{Corresponding angles} (same position at each intersection) are equal.
\item \textbf{Alternate interior angles} (between the parallel lines, on opposite sides of the transversal) are equal.
\item \textbf{Same-side interior angles} (between the lines, on the same side of the transversal) add to $180^\circ$.
\end{itemize}
\end{theorem}
\begin{remark}
In practice: all eight angles take only \emph{two} values, an acute angle $a$ and its supplement $180^\circ - a$ (or all are $90^\circ$). The acute-looking angles are equal to each other, and each acute angle plus each obtuse angle is $180^\circ$.
\end{remark}
\begin{example}
One of the angles is $72^\circ$. Then every angle in the figure is $72^\circ$ or $108^\circ$.
\end{example}`,
      steps: [
        {
          say: r`Here are parallel lines $m$ and $n$ and a transversal. Look at the angle in the same position at each crossing — top right. These corresponding angles are equal, because the transversal meets both parallel lines at the same tilt.`,
          board: [
            { type: 'newPage' },
            ...parallels(),
            { type: 'angle', vertex: [1, 2], a: [7, 2], b: [3, 6] },
            { type: 'angle', vertex: [-1, -2], a: [7, -2], b: [1, 2] },
            { type: 'write', text: 'corresponding angles are equal', color: RED },
          ],
        },
        {
          say: r`Between the two lines, on opposite sides of the transversal, are the alternate interior angles — the Z shape. They are equal too. Between the lines on the same side are same-side interior angles, and they add to $180^\circ$.`,
          board: [
            { type: 'newPage' },
            ...parallels(),
            { type: 'angle', vertex: [-1, -2], a: [7, -2], b: [1, 2] },
            { type: 'angle', vertex: [1, 2], a: [-7, 2], b: [-1, -2] },
            { type: 'write', text: 'alternate interior (Z): equal' },
            { type: 'write', text: r`same-side interior: sum $180^\circ$` },
          ],
        },
        {
          say: r`The SAT shortcut: all eight angles have only two sizes, a small one $a$ and a big one $180^\circ - a$. Small angles equal small angles; a small plus a big gives $180^\circ$. Test yourself with this one.`,
          board: [
            { type: 'formula', latex: r`\text{only two values: } a \text{ and } 180^\circ - a` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`Two parallel lines are cut by a transversal, and one of the angles formed is $72^\circ$. Which of the following can NOT be the measure of another angle in the figure?`,
            choices: [r`$118^\circ$`, r`$72^\circ$`, r`$108^\circ$`],
            answerIndex: 0,
            explanation: r`Every angle is either $72^\circ$ or $180^\circ - 72^\circ = 108^\circ$. $118^\circ$ is impossible.`,
          },
        },
      ],
    },
    /* 4. triangle */
    {
      materialLatex: r`\begin{theorem}[angle sum]
The interior angles of a triangle add to $180^\circ$.
\end{theorem}
\begin{proof}
Through vertex $C$ of $\triangle ABC$ draw the line parallel to $AB$. The two angles it makes with $CA$ and $CB$ are alternate interior angles with $\angle A$ and $\angle B$, so they are equal to them. Together with $\angle C$ these three angles form a straight angle: $\angle A + \angle B + \angle C = 180^\circ$.
\end{proof}
\begin{theorem}[exterior angle]
An exterior angle of a triangle equals the sum of the two interior angles not adjacent to it.
\end{theorem}
\begin{proof}
The exterior angle at $B$ and $\angle B$ form a linear pair, so the exterior angle is $180^\circ - \angle B = \angle A + \angle C$.
\end{proof}
\begin{property}[isosceles triangle]
If two sides of a triangle are equal, the angles opposite them (the base angles) are equal, and conversely.
\end{property}
\begin{example}
An isosceles triangle has a vertex angle of $40^\circ$. Each base angle is $\frac{180 - 40}{2} = 70^\circ$.
\end{example}`,
      steps: [
        {
          say: r`Why do the angles of every triangle add to $180^\circ$? Draw a line through $C$ parallel to $AB$. Look: the angle on the left equals $\angle A$ and the one on the right equals $\angle B$ — alternate interior angles. Together with $\angle C$ they make a straight line.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [5, -3],
                [1, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'line', from: [-7, 3], to: [7, 3], color: BLUE },
            { type: 'angle', vertex: [-5, -3], a: [5, -3], b: [1, 3] },
            { type: 'angle', vertex: [1, 3], a: [-7, 3], b: [-5, -3] },
            { type: 'write', text: r`$\angle A + \angle B + \angle C = 180^\circ$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`A direct consequence: the exterior angle. Extend side $AB$ past $B$. The exterior angle at $B$ equals $\angle A + \angle C$ — the two angles far from it. It saves a step on many SAT questions.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [3, -3],
                [-1, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'line', from: [3, -3], to: [7, -3] },
            { type: 'angle', vertex: [3, -3], a: [7, -3], b: [-1, 3] },
            { type: 'write', text: r`exterior at $B$ $= \angle A + \angle C$`, color: RED },
          ],
        },
        {
          say: r`And the isosceles triangle: equal sides face equal angles. If the vertex angle is $40^\circ$, the two base angles share the remaining $140^\circ$. How big is each base angle?`,
          board: [
            { type: 'write', text: 'isosceles: equal sides ↔ equal base angles' },
            { type: 'write', text: r`vertex $40^\circ$, base angles $= ?$`, color: BLUE },
          ],
          check: {
            question: r`An isosceles triangle has a vertex angle of $40^\circ$. What is the measure of each base angle?`,
            choices: [r`$70^\circ$`, r`$140^\circ$`, r`$40^\circ$`, r`$50^\circ$`],
            answerIndex: 0,
            explanation: r`The base angles are equal and share $180 - 40 = 140$ degrees: $140 \div 2 = 70^\circ$.`,
          },
        },
      ],
    },
    /* 5. similar */
    {
      materialLatex: r`\begin{definition}
Triangles $ABC$ and $DEF$ are \textbf{similar}, written $\triangle ABC \sim \triangle DEF$, if $\angle A = \angle D$, $\angle B = \angle E$, $\angle C = \angle F$ and
\[ \frac{DE}{AB} = \frac{EF}{BC} = \frac{DF}{AC} = k. \]
The number $k$ is the \textbf{scale factor}. The order of the letters tells which vertices correspond.
\end{definition}
\begin{theorem}[AA]
If two angles of one triangle are equal to two angles of another, the triangles are similar.
\end{theorem}
\begin{remark}
If a segment $DE$ with $D$ on $AB$ and $E$ on $AC$ is parallel to $BC$, then $\triangle ADE \sim \triangle ABC$: they share $\angle A$, and $\angle ADE = \angle ABC$ as corresponding angles.
\end{remark}
\begin{example}[shadows]
A $2$ m pole casts a $3$ m shadow while a tree casts an $18$ m shadow. The sun's rays make equal angles, so the triangles are similar: $\frac{h}{2} = \frac{18}{3}$, $h = 12$ m.
\end{example}`,
      steps: [
        {
          say: r`Now the most powerful idea of the lesson: similar triangles. They have the same shape — equal angles — and proportional sides, with one scale factor $k$. Write the correspondence carefully: the order of the letters in $\triangle ABC \sim \triangle DEF$ matches $A$ to $D$, $B$ to $E$, $C$ to $F$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\triangle ABC \sim \triangle DEF$`, color: BLUE },
            { type: 'formula', latex: r`\frac{DE}{AB} = \frac{EF}{BC} = \frac{DF}{AC} = k` },
            { type: 'box', color: RED },
            {
              type: 'polygon',
              points: [
                [-7, -5],
                [-3, -5],
                [-6, -1],
              ],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'polygon',
              points: [
                [-1, -5],
                [7, -5],
                [1, 3],
              ],
              labels: ['D', 'E', 'F'],
            },
          ],
        },
        {
          say: r`How do we know triangles are similar? Two equal angles are enough — the third is then equal automatically, since all add to $180^\circ$. The SAT favourite: a segment $DE$ parallel to $BC$. The triangles $ADE$ and $ABC$ share angle $A$ and have equal corresponding angles at $D$ and $B$.`,
          board: [
            { type: 'newPage' },
            ...nested(),
            { type: 'angle', vertex: [-2.4, 1.4], a: [2.4, 1.4], b: [0, 5] },
            { type: 'angle', vertex: [-6, -4], a: [6, -4], b: [0, 5] },
            {
              type: 'write',
              text: r`AA: $DE \parallel BC \Rightarrow \triangle ADE \sim \triangle ABC$`,
              color: RED,
            },
          ],
        },
        {
          say: r`A real-world example: a two-metre pole casts a three-metre shadow, and at the same moment a tree casts an eighteen-metre shadow. The sun's rays hit both at the same angle, so the triangles are similar. How tall is the tree?`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-7, -4], to: [7, -4] },
            { type: 'line', from: [-6, -4], to: [-6, -2] },
            { type: 'line', from: [-6, -2], to: [-3, -4], color: RED },
            { type: 'line', from: [1, -4], to: [1, 4] },
            { type: 'line', from: [1, 4], to: [7, -4], color: RED },
            { type: 'write', text: r`pole $2$ → shadow $3$; tree $h$ → shadow $18$`, color: BLUE },
          ],
          check: {
            question: r`A $2$ m pole casts a $3$ m shadow. At the same time a tree casts an $18$ m shadow. How tall is the tree?`,
            choices: [r`$12$ m`, r`$27$ m`, r`$17$ m`, r`$9$ m`],
            answerIndex: 0,
            explanation: r`$\frac{h}{2} = \frac{18}{3} = 6$, so $h = 12$ m. $27$ comes from the upside-down ratio $\frac{h}{18} = \frac{3}{2}$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Two angles of a triangle are $50^\circ$ and $65^\circ$. Find the third.
\end{example}
\begin{solution}
$180 - 50 - 65 = 65^\circ$. (Two equal angles: the triangle is isosceles.)
\end{solution}
\begin{example}
Lines $m \parallel n$ are cut by a transversal. Alternate interior angles measure $(3x + 10)^\circ$ and $(5x - 30)^\circ$. Find the angle.
\end{example}
\begin{solution}
$3x + 10 = 5x - 30$, so $40 = 2x$, $x = 20$. The angle is $3 \cdot 20 + 10 = 70^\circ$.
\end{solution}
\begin{example}
Same-side interior angles measure $(2x + 10)^\circ$ and $(3x + 20)^\circ$. Find $x$.
\end{example}
\begin{solution}
$(2x + 10) + (3x + 20) = 180$, so $5x = 150$, $x = 30$. The angles are $70^\circ$ and $110^\circ$.
\end{solution}
\begin{example}
An exterior angle of a triangle is $115^\circ$, and one remote interior angle is $40^\circ$. Find the other remote interior angle $x$.
\end{example}
\begin{solution}
$x + 40 = 115$, so $x = 75^\circ$.
\end{solution}
\begin{example}
$\triangle ABC \sim \triangle DEF$ with $AB = 6$, $BC = 9$ and $DE = 10$. Find $EF$.
\end{example}
\begin{solution}
$k = \frac{DE}{AB} = \frac{10}{6} = \frac{5}{3}$, so $EF = 9 \cdot \frac{5}{3} = 15$.
\end{solution}
\begin{example}[SAT hard]
In $\triangle ABC$, $D$ is on $AB$ and $E$ is on $AC$ with $DE \parallel BC$. If $AD = 4$, $DB = 6$ and $DE = 5$, find $BC$.
\end{example}
\begin{solution}
$\triangle ADE \sim \triangle ABC$ and $AB = 4 + 6 = 10$. So $\frac{BC}{DE} = \frac{AB}{AD} = \frac{10}{4}$, and $BC = 5 \cdot \frac{10}{4} = 12.5$.
\end{solution}`,
      steps: [
        {
          say: r`Example ladder, step one: two angles of a triangle are $50^\circ$ and $65^\circ$. Subtract from 180: the third angle is $65^\circ$. Notice — two equal angles, so this triangle is isosceles. The SAT sometimes asks exactly that.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $50^\circ$, $65^\circ$, third $= ?$`, color: BLUE },
            { type: 'write', text: r`$180 - 50 - 65 = 65^\circ$ (isosceles)`, color: GREEN },
          ],
        },
        {
          say: r`Back to our opening problem. The angles $(3x + 10)^\circ$ and $(5x - 30)^\circ$ are alternate interior angles of parallel lines, so they are equal. Solve: $40 = 2x$, $x = 20$, and the angle is $70^\circ$. Tip: in Desmos, typing the equation shows the solution as a vertical line at $x = 20$.`,
          board: [
            { type: 'write', text: r`2) alternate interior: $3x + 10 = 5x - 30$`, color: BLUE },
            { type: 'write', text: r`$40 = 2x \Rightarrow x = 20$` },
            { type: 'write', text: r`angle $= 3 \cdot 20 + 10 = 70^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Same picture, different pair: same-side interior angles $(2x + 10)^\circ$ and $(3x + 20)^\circ$. Careful — these are not equal; they add to 180. Set up the equation and solve.`,
          board: [
            { type: 'newPage' },
            ...parallels(),
            { type: 'angle', vertex: [1, 2], a: [7, 2], b: [-1, -2] },
            { type: 'angle', vertex: [-1, -2], a: [7, -2], b: [1, 2] },
            {
              type: 'write',
              text: r`3) same-side: $(2x + 10)^\circ$, $(3x + 20)^\circ$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Parallel lines are cut by a transversal. Two same-side interior angles measure $(2x + 10)^\circ$ and $(3x + 20)^\circ$. What is $x$?`,
            choices: [r`$30$`, r`$-10$`, r`$34$`, r`$50$`],
            answerIndex: 0,
            explanation: r`Same-side interior angles add to $180^\circ$: $5x + 30 = 180$, $x = 30$ (angles $70^\circ$ and $110^\circ$). Setting them equal gives the trap $x = -10$.`,
          },
        },
        {
          say: r`Exterior angle: it is $115^\circ$ and one remote interior angle is $40^\circ$. No need to find the third interior angle first: $x + 40 = 115$, so $x = 75^\circ$. One line instead of two.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) exterior $115^\circ$ $= x + 40^\circ$`, color: BLUE },
            { type: 'write', text: r`$x = 75^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Similar triangles: $\triangle ABC \sim \triangle DEF$ with $AB = 6$, $BC = 9$, $DE = 10$. $AB$ matches $DE$, so the scale factor is ten sixths, five thirds. $BC$ matches $EF$: nine times five thirds is fifteen.`,
          board: [
            { type: 'write', text: r`5) $AB = 6$, $BC = 9$, $DE = 10$, $EF = ?$`, color: BLUE },
            { type: 'write', text: r`$k = \frac{DE}{AB} = \frac{10}{6} = \frac{5}{3}$` },
            { type: 'write', text: r`$EF = 9 \cdot \frac{5}{3} = 15$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`SAT-hard: $DE \parallel BC$, with $AD = 4$, $DB = 6$ and $DE = 5$. The small triangle $ADE$ matches the big triangle $ABC$. Watch out: the side of the big triangle is the whole $AB$, not $DB$. Find $BC$.`,
          board: [
            { type: 'newPage' },
            ...nested(),
            { type: 'point', at: [-1.9, 3.4], label: '4' },
            { type: 'point', at: [-4.9, -1.2], label: '6' },
            { type: 'point', at: [0, 1.4], label: '5' },
            { type: 'write', text: r`6) $AD = 4$, $DB = 6$, $DE = 5$, $BC = ?$`, color: BLUE },
          ],
          check: {
            question: r`In $\triangle ABC$, $DE \parallel BC$ with $D$ on $AB$ and $E$ on $AC$. If $AD = 4$, $DB = 6$ and $DE = 5$, what is $BC$?`,
            choices: [r`$12.5$`, r`$7.5$`, r`$2$`, r`$15$`],
            answerIndex: 0,
            explanation: r`$AB = 4 + 6 = 10$, so $\frac{BC}{5} = \frac{10}{4}$ and $BC = 12.5$. Using $DB$ instead of $AB$ gives the trap $7.5$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: wrong correspondence]
In $\triangle PQR \sim \triangle XYZ$ the letters pair up in order: $P \leftrightarrow X$, $Q \leftrightarrow Y$, $R \leftrightarrow Z$. Pairing sides by how the picture looks (for example, "the bottom sides") can match the wrong sides. With $PQ = 4$, $QR = 6$, $XY = 6$: $k = \frac{6}{4} = 1.5$ and $YZ = 9$.
\end{remark}
\begin{remark}[mistake 2: part instead of whole]
For $DE \parallel BC$ the ratio is $\frac{AD}{AB}$, a part over the \emph{whole} side, not $\frac{AD}{DB}$. With $AD = 4$, $DB = 6$, $DE = 5$, writing $\frac{4}{6} = \frac{5}{BC}$ gives $7.5$, which is wrong; the correct ratio $\frac{4}{10}$ gives $12.5$.
\end{remark}
\begin{remark}[mistake 3: assumptions]
Same-side interior angles are supplementary, not equal. And never assume lines are parallel or an angle is right just because it looks so in the figure.
\end{remark}`,
      steps: [
        {
          say: r`Now the traps. Number one: correspondence. In $\triangle PQR \sim \triangle XYZ$ the letters pair up in order, whatever the picture looks like. With $PQ = 4$, $QR = 6$ and $XY = 6$, the factor is $1.5$, so $YZ = 9$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\triangle PQR \sim \triangle XYZ$: $P \leftrightarrow X$, $Q \leftrightarrow Y$`,
              color: BLUE,
            },
            { type: 'write', text: r`$k = \frac{XY}{PQ} = \frac{6}{4} = 1.5$` },
            { type: 'write', text: r`$YZ = 6 \cdot 1.5 = 9$`, color: GREEN },
          ],
        },
        {
          say: r`Trap two, the one we just saw: in a nested triangle the ratio is part over whole, $AD$ over $AB$. Writing four sixths uses two pieces of the same side and gives 7.5. The correct ratio four tenths gives 12.5.`,
          board: [
            { type: 'write', text: r`$\frac{4}{6} = \frac{5}{BC} \Rightarrow 7.5$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$\frac{4}{10} = \frac{5}{BC} \Rightarrow 12.5$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Trap three: assumptions. Same-side interior angles add to 180, they are not equal. And if the problem does not say the lines are parallel, the angle rules do not apply, however parallel they look. Which statement is always true?`,
          board: [
            { type: 'write', text: 'Use only what is STATED', color: RED },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`Lines $m$ and $n$ are parallel and cut by a transversal. Which statement must be true?`,
            choices: [
              'Same-side interior angles add to 180°',
              'Same-side interior angles are equal',
              'All eight angles are equal',
            ],
            answerIndex: 0,
            explanation: r`Same-side interior angles are supplementary. They are equal only in the special case when the transversal is perpendicular (both $90^\circ$).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Linear pair: sum $180^\circ$. Vertical angles: equal.
\item Parallel lines and a transversal: corresponding and alternate interior angles are equal, same-side interior angles add to $180^\circ$; only two measures $a$ and $180^\circ - a$ occur.
\item Triangle: angle sum $180^\circ$; exterior angle $=$ sum of the remote interior angles; isosceles $\Rightarrow$ equal base angles.
\item Similar triangles (AA): sides proportional with one scale factor, matched by the order of letters; a parallel segment cuts off a similar triangle — use part over whole.
\end{itemize}
\textbf{Next topic:} right triangles and trigonometry, where similar triangles explain why sine and cosine depend only on the angle.`,
      steps: [
        {
          say: r`Let us sum up. Linear pairs add to 180, vertical angles are equal, and parallel lines crossed by a transversal give only two angle sizes. In a triangle the angles add to 180, and an exterior angle equals the two remote interior angles together.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`parallel lines: only $a$ and $180^\circ - a$` },
            { type: 'write', text: r`triangle: sum $180^\circ$; exterior $=$ remote sum` },
          ],
        },
        {
          say: r`Similar triangles: two equal angles are enough, then sides are proportional — match them by the order of the letters, part over whole. Next lesson, right triangles and trigonometry, is built on exactly this idea. Well done!`,
          board: [
            {
              type: 'formula',
              latex: r`\triangle ABC \sim \triangle DEF:\ \frac{DE}{AB} = \frac{EF}{BC} = \frac{DF}{AC}`,
            },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
