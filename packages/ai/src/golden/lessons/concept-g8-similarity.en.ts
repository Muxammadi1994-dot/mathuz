import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 8. Concept lesson: similar triangles and the similarity criteria — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s4',
  conceptId: 'g8-similarity',
  locale: 'en',
  grade: 8,
  plan: {
    title: 'Similar Triangles',
    objectives: [
      'Explain the definition of similar triangles and of the scale factor',
      'Justify the angle-angle (AA) similarity criterion and know the other criteria',
      'Match corresponding sides correctly and set up a proportion',
      'Use the fact that the areas of similar triangles are in the ratio k²',
      'Solve problems about shadows, a segment parallel to a side, the diagonals of a trapezoid and the altitude of a right triangle',
    ],
    prerequisites: [
      'Proportions and the cross-multiplication property',
      'Triangle congruence criteria',
      'Angles formed by parallel lines, the intercept theorem',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: proportions',
        goal: 'Review the main property of a proportion and congruent triangles',
        keyPoints: ['a/b = c/d ⇔ ad = bc', 'x/6 = 4/3 → x = 8'],
        exampleIdeas: ['x/10 = 3/5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "A tree's height from its shadow",
        goal: 'Show that we need a way to find a height we cannot measure',
        keyPoints: ["A 1.5 m pole — 2 m shadow, the tree's shadow is 12 m"],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'An enlarged triangle',
        goal: 'Notice that when the shape is kept, the angles are equal and the sides are proportional',
        keyPoints: [
          '3, 4, 5 → 6, 8, 10',
          'The angles do not change',
          'The ratios are the same: k = 2',
        ],
        exampleIdeas: ['4, 6, 8 and the shortest side 6'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Definition and similarity criteria',
        goal: 'The definition, the AA criterion with proof, the other criteria and the ratio of areas',
        keyPoints: [
          'Definition: equal angles, proportional sides',
          'Criterion I: two angles (proof: a parallel segment)',
          'Criteria II and III',
          'S₁ : S₂ = k²',
        ],
        exampleIdeas: ['Which pair is similar?'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'How to solve a problem',
        goal: 'Algorithm: find corresponding vertices and set up a proportion; two typical figures',
        keyPoints: [
          'Find the equal angles',
          'Write the vertices in the same order',
          'Set up the proportion',
          'DE ∥ AC and the "bow tie" figure',
        ],
        exampleIdeas: ['ΔABC ∼ ΔKLM: AB/KL = ?'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Shadow → parallel segment → trapezoid → areas → altitude',
        keyPoints: [
          'Height of a tree',
          'DE ∥ AC: BD = 4, DA = 2, DE = 6',
          'Trapezoid: bases 12 and 4, AC = 8',
          'k = 3, smaller area 5',
          'CH ⟂ AB, AH = 4, HB = 9',
        ],
        exampleIdeas: ['9 m', 'AC = 9', 'AO = 6', 'S = 45', 'CH = 6, S = 39'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Mixing up corresponding sides, using part of a side instead of the whole side, k instead of k² for areas',
        keyPoints: [
          'Matching sides that do not correspond',
          'Writing BD/DA = DE/AC',
          'Thinking that S₁ : S₂ = k',
        ],
        exampleIdeas: ['AC = 3 ?!', 'k = 2 : 5, S = 8 → 50'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the concept together',
        keyPoints: [
          'Similar: equal angles, proportional sides.',
          'The AA criterion is used most often.',
          'Perimeters are in the ratio k, areas in the ratio k².',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`An equation stating that two ratios are equal is called a \textbf{proportion}: $\frac{a}{b} = \frac{c}{d}$. The main property of a proportion: the product of the extremes equals the product of the means, $ad = bc$ (cross-multiplication).
\begin{example}
$\frac{x}{6} = \frac{4}{3}$: $\ 3x = 24$, $\ x = 8$.
\end{example}
Congruent triangles have the same shape and the same size. Today we'll study triangles that have the same shape but possibly different sizes.`,
      steps: [
        {
          say: r`Hello! Today's topic is similar triangles. With them we'll learn to find distances without measuring them. First, let's recall proportions: if two ratios are equal, the product of the extremes equals the product of the means — in other words, we can cross-multiply.`,
          board: [
            { type: 'write', text: 'Proportion', color: BLUE },
            { type: 'formula', latex: r`\frac{a}{b} = \frac{c}{d} \iff ad = bc` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`For example, x over six equals four thirds. Cross-multiply: three x equals twenty-four, so x equals eight. Also remember congruent triangles: they have the same shape and the same size. Today we'll talk about triangles with the same shape but different sizes.`,
          board: [
            { type: 'write', text: r`$\frac{x}{6} = \frac{4}{3}$: $\ 3x = 24$, $\ x = 8$` },
            { type: 'write', text: 'Congruent: same shape and same size' },
            { type: 'write', text: 'Similar: only the same shape', color: RED },
          ],
        },
        {
          say: r`Let's check. x over ten equals three fifths. What is x?`,
          board: [{ type: 'write', text: r`$\frac{x}{10} = \frac{3}{5}$`, color: RED }],
          check: {
            question: r`If $\frac{x}{10} = \frac{3}{5}$, then $x = \ ?$`,
            choices: ['$6$', r`$\frac{3}{50}$`, r`$16\frac{2}{3}$`, '$2$'],
            answerIndex: 0,
            explanation: r`$5x = 30$, $\ x = 6$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
On a sunny day, a vertical pole $1.5$ m tall casts a $2$ m shadow, and a tree casts a $12$ m shadow. How tall is the tree?
\end{example}
Climbing the tree to measure it is hard. But the sun's rays are parallel, so in the two right triangles formed by the pole and the tree, the angle between the ray and the ground is the same. These triangles are "enlarged copies" of each other. How are their sides related?`,
      steps: [
        {
          say: r`Now an interesting problem. A tall tree grows in the yard, and we can't climb it to measure it. On a sunny day we stand a pole one and a half meters tall upright — its shadow is two meters. The tree's shadow is twelve meters. How tall is the tree?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -4],
                [-7, -2.5],
                [-5, -4],
              ],
            },
            {
              type: 'polygon',
              points: [
                [0, -4],
                [0, 0.5],
                [6, -4],
              ],
            },
            { type: 'write', text: r`Pole $1.5$ m — shadow $2$ m`, color: BLUE },
            { type: 'write', text: r`Tree $h$ — shadow $12$ m`, color: BLUE },
          ],
        },
        {
          say: r`The sun's rays are parallel, so in both triangles the angle between the ray and the ground is the same, and both have a right angle. They're like a small and a large copy of the same picture. How are the sides of such triangles related? Once we know that, the problem takes one line.`,
          board: [
            { type: 'write', text: 'Same angles → same shape' },
            { type: 'write', text: 'How are the sides related?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's draw a triangle with sides $3$, $4$, $5$ and redraw it with each side doubled: $6$, $8$, $10$. Measuring with a protractor, we see that the angles have not changed. And the ratios of corresponding sides are the same:
\[ \frac{6}{3} = \frac{8}{4} = \frac{10}{5} = 2. \]
The shape is kept; only the size is multiplied by $2$. The converse is also true: if we draw triangles whose angles are equal in pairs, the ratios of their corresponding sides turn out to be the same.`,
      steps: [
        {
          say: r`Let's do an experiment ourselves. Draw a triangle with sides three, four, five. Now double each side: six, eight, ten. Look: the big triangle is an exact enlarged copy of the small one.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-4, -3],
                [-7, 1],
              ],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'polygon',
              points: [
                [-1, -3],
                [5, -3],
                [-1, 5],
              ],
              labels: ['A₁', 'B₁', 'C₁'],
            },
            { type: 'write', text: r`$3,\ 4,\ 5 \;\to\; 6,\ 8,\ 10$` },
          ],
        },
        {
          say: r`Measure the angles with a protractor — they haven't changed: angle A equals angle A one, angle B equals angle B one. And the ratio of corresponding sides is two every time: six to three, eight to four, ten to five. This common number is the scale factor.`,
          board: [
            {
              type: 'write',
              text: r`$\angle A = \angle A_1$, $\ \angle B = \angle B_1$, $\ \angle C = \angle C_1$`,
            },
            { type: 'formula', latex: r`\frac{6}{3} = \frac{8}{4} = \frac{10}{5} = 2 = k` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Your turn: the sides of a triangle are four, six and eight. The shortest side of a similar triangle is six. First find the scale factor, then the longest side.`,
          board: [{ type: 'write', text: r`$4,\ 6,\ 8 \;\to\; 6,\ ?,\ ?$`, color: RED }],
          check: {
            question: r`What is the longest side of the similar triangle?`,
            choices: ['$10$', '$12$', '$9$', '$16$'],
            answerIndex: 1,
            explanation: r`$k = \frac{6}{4} = 1.5$; the sides are $6$, $9$, $12$. The longest: $8 \cdot 1.5 = 12$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
Triangles $\triangle ABC$ and $\triangle A_1B_1C_1$ are called \textbf{similar} if $\angle A = \angle A_1$, $\angle B = \angle B_1$, $\angle C = \angle C_1$ and
\[ \frac{A_1B_1}{AB} = \frac{B_1C_1}{BC} = \frac{A_1C_1}{AC} = k. \]
We write $\triangle A_1B_1C_1 \sim \triangle ABC$; the number $k$ is called the \textbf{scale factor} (the ratio of similarity).
\end{definition}
\begin{theorem}[criterion I — angle-angle]
If two angles of one triangle are equal to two angles of another triangle, then the triangles are similar.
\end{theorem}
\begin{proof}
Let $\angle A = \angle A_1$, $\angle B = \angle B_1$. Then the third angles are equal too: $\angle C = 180^\circ - \angle A - \angle B = \angle C_1$. On the ray $AB$ mark off $AB_2 = A_1B_1$ and draw $B_2C_2 \parallel BC$. Corresponding angles: $\angle AB_2C_2 = \angle B = \angle B_1$, so $\triangle AB_2C_2 = \triangle A_1B_1C_1$ (by a side and the two adjacent angles, ASA). Parallel lines cut off proportional segments on the sides of an angle:
\[ \frac{AB_2}{AB} = \frac{AC_2}{AC}, \]
and similarly (drawing through $C_2$ a line parallel to $AB$) the ratio $\frac{B_2C_2}{BC}$ equals the same number. Hence the sides of $\triangle A_1B_1C_1$ are proportional to the sides of $\triangle ABC$.
\end{proof}
\begin{property}[other criteria and areas]
Criterion II (SAS): two sides are proportional and the angles between them are equal. Criterion III (SSS): all three sides are proportional. The perimeters of similar triangles are in the ratio $k$, and the areas are in the ratio $k^2$: $\frac{S_1}{S} = k^2$.
\end{property}`,
      steps: [
        {
          say: r`Now the exact definition. If the angles of two triangles are equal in pairs and the corresponding sides are proportional, the triangles are called similar. The symbol is a wavy line. The common ratio of corresponding sides, k, is the scale factor.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Similar triangles', color: BLUE },
            {
              type: 'write',
              text: r`$\angle A = \angle A_1$, $\ \angle B = \angle B_1$, $\ \angle C = \angle C_1$`,
            },
            {
              type: 'formula',
              latex: r`\frac{A_1B_1}{AB} = \frac{B_1C_1}{BC} = \frac{A_1C_1}{AC} = k`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`We don't need to check all six conditions — two angles are enough! That's the first criterion. The idea of the proof: on a side of the big triangle we mark off a segment equal to a side of the small one and draw a line parallel to the third side. The triangle we cut off is congruent to the small one, and the parallel line divides the sides into proportional segments.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -4],
                [5, -4],
                [1, 4],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'line', from: [0, -4], to: [-2, 0], color: RED },
            { type: 'point', at: [0, -4], label: 'B₂' },
            { type: 'point', at: [-2, 0], label: 'C₂' },
            { type: 'write', text: r`$AB_2 = A_1B_1$, $\ B_2C_2 \parallel BC$` },
            { type: 'write', text: r`$\triangle AB_2C_2 = \triangle A_1B_1C_1$` },
            { type: 'formula', latex: r`\frac{AB_2}{AB} = \frac{AC_2}{AC} = \frac{B_2C_2}{BC}` },
          ],
        },
        {
          say: r`There are two more criteria: two sides are proportional and the angles between them are equal, or all three sides are proportional. And an important property: perimeters are in the ratio k, and areas in the ratio k squared. That's because for area, two dimensions grow k times — both the base and the height.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'I: two angles', color: GREEN },
            { type: 'write', text: 'II: two proportional sides + the included angle' },
            { type: 'write', text: 'III: three proportional sides' },
            { type: 'formula', latex: r`\frac{P_1}{P} = k,\qquad \frac{S_1}{S} = k^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. The angles of the first triangle are fifty and seventy degrees. Which triangle is definitely similar to it? Don't forget to compute the third angle.`,
          board: [
            {
              type: 'write',
              text: r`$\triangle_1$: $\ 50^\circ$, $\ 70^\circ$, $\ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`Which triangle is definitely similar to a triangle with angles $50^\circ$ and $70^\circ$?`,
            choices: [
              r`One with angles $40^\circ$ and $70^\circ$`,
              r`One with angles $60^\circ$ and $70^\circ$`,
              r`One with angles $50^\circ$ and $80^\circ$`,
              r`One with two sides $2$ times as long`,
            ],
            answerIndex: 1,
            explanation: r`The third angle: $180^\circ - 50^\circ - 70^\circ = 60^\circ$. A triangle with angles $60^\circ$ and $70^\circ$ has a third angle of $50^\circ$ — two angles are equal, so the triangles are similar.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[solving a similarity problem]
\begin{enumerate}
\item Find pairs of equal angles (a common angle, vertical angles, angles formed by parallel lines).
\item Write the similarity listing the vertices \emph{in corresponding order}: $\triangle ABC \sim \triangle KLM$ means $A \leftrightarrow K$, $B \leftrightarrow L$, $C \leftrightarrow M$.
\item Set up the proportion $\frac{AB}{KL} = \frac{BC}{LM} = \frac{AC}{KM}$ and find the unknown.
\end{enumerate}
\end{rule}
Two typical figures: \textbf{1)} a segment inside a triangle parallel to a side, $DE \parallel AC$: $\triangle DBE \sim \triangle ABC$ (common $\angle B$ and corresponding angles); \textbf{2)} the "bow tie": if $AD \parallel BC$, then at the intersection point $O$ of the diagonals $\triangle AOD \sim \triangle COB$ (vertical angles and alternate interior angles).`,
      steps: [
        {
          say: r`Now the method — three steps. First: find the equal angles. Second, and most important: write the vertices in corresponding order — vertices with equal angles must be in the same positions. Third: set up the proportion.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Find the equal angles', color: BLUE },
            { type: 'write', text: '2) Write the vertices in corresponding order', color: BLUE },
            { type: 'underline', color: RED },
            { type: 'write', text: '3) Set up the proportion', color: BLUE },
          ],
        },
        {
          say: r`Remember two typical figures. The first: a segment inside a triangle parallel to a side. The small and the big triangles share angle B, and the other angles are corresponding angles formed by parallel lines. The second is the bow tie: if you join the ends of two parallel segments with crossing lines, you get vertical angles.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [0, 5],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [-4, -1], to: [4, -1], color: RED },
            { type: 'point', at: [-4, -1], label: 'D' },
            { type: 'point', at: [4, -1], label: 'E' },
            {
              type: 'write',
              text: r`$DE \parallel AC \Rightarrow \triangle DBE \sim \triangle ABC$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Your turn. It's written: triangle A B C is similar to triangle K L M. The ratio of A B to which side gives the scale factor? Look at the order of the vertices.`,
          board: [
            {
              type: 'write',
              text: r`$\triangle ABC \sim \triangle KLM$: $\ \frac{AB}{?}$`,
              color: RED,
            },
          ],
          check: {
            question: r`If $\triangle ABC \sim \triangle KLM$, which side corresponds to side $AB$?`,
            choices: ['$KM$', '$LM$', '$KL$', '$ML$'],
            answerIndex: 2,
            explanation: r`By the order, $A \leftrightarrow K$, $B \leftrightarrow L$, so $AB \leftrightarrow KL$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
The problem from the beginning of the lesson: a $1.5$ m pole, its shadow $2$ m; the tree's shadow $12$ m.
\end{example}
\begin{solution}
The triangles are similar by AA: $\frac{h}{1.5} = \frac{12}{2}$, $\ h = 1.5 \cdot 6 = 9$ m.
\end{solution}
\begin{example}
In $\triangle ABC$, the segment $DE \parallel AC$, $D \in AB$, $E \in BC$; $BD = 4$, $DA = 2$, $DE = 6$. Find $AC$.
\end{example}
\begin{solution}
$\triangle DBE \sim \triangle ABC$, $BA = 4 + 2 = 6$: $\frac{DE}{AC} = \frac{BD}{BA}$, $\ \frac{6}{AC} = \frac{4}{6}$, $\ AC = 9$.
\end{solution}
\begin{example}
The bases of trapezoid $ABCD$ are $AD = 12$, $BC = 4$; the diagonals meet at $O$, and $AC = 8$. Find $AO$.
\end{example}
\begin{solution}
$\triangle AOD \sim \triangle COB$, $k = \frac{AD}{CB} = 3$, so $AO = 3 \cdot OC$. $\ AO + OC = 8$: $\ 4 \cdot OC = 8$, $\ OC = 2$, $\ AO = 6$.
\end{solution}
\begin{example}
The scale factor of two similar triangles is $3$, and the area of the smaller one is $5$. What is the area of the larger one?
\end{example}
\begin{solution}
$S = 5 \cdot 3^2 = 45$.
\end{solution}
\begin{example}[exam level]
In $\triangle ABC$, $\angle C = 90^\circ$, $CH$ is the altitude, $AH = 4$, $HB = 9$. Find $CH$ and the area of the triangle.
\end{example}
\begin{solution}
$\angle ACH = 90^\circ - \angle A = \angle B$, so $\triangle ACH \sim \triangle CBH$ (AA): $\frac{AH}{CH} = \frac{CH}{HB}$, $\ CH^2 = 4 \cdot 9 = 36$, $\ CH = 6$. $\ S = \frac{1}{2} \cdot AB \cdot CH = \frac{1}{2} \cdot 13 \cdot 6 = 39$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is the tree. The triangles are similar: both have a right angle and the same angle of the sun's ray. The tree's shadow is six times as long as the pole's shadow, so the tree is six times as tall as the pole: one and a half times six — nine meters.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\frac{h}{1.5} = \frac{12}{2} = 6$`, color: BLUE },
            { type: 'write', text: r`$h = 1.5 \cdot 6 = 9$ m`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second: in a triangle, the segment D E is parallel to A C. B D is four, D A is two, D E is six. The small triangle D B E is similar to the big triangle A B C. Careful: in the proportion we divide B D by the whole side B A, and B A is four plus two, six. Find A C yourself.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [0, 5],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [-4, -1], to: [4, -1], color: RED },
            { type: 'point', at: [-4, -1], label: 'D' },
            { type: 'point', at: [4, -1], label: 'E' },
            { type: 'write', text: r`2) $BD = 4$, $\ DA = 2$, $\ DE = 6$`, color: BLUE },
            { type: 'formula', latex: r`\frac{DE}{AC} = \frac{BD}{BA} = \frac{4}{6}` },
          ],
          check: {
            question: r`What is $AC$?`,
            choices: ['$3$', '$9$', '$12$', '$8$'],
            answerIndex: 1,
            explanation: r`$\frac{6}{AC} = \frac{4}{6}$, $\ 4 \cdot AC = 36$, $\ AC = 9$.`,
          },
        },
        {
          say: r`The third is a trapezoid. The bases are twelve and four, and the diagonals meet at the point O. This is the bow-tie figure: in triangles A O D and C O B the angles at O are vertical angles, and the others are alternate interior angles formed by the parallel bases. The scale factor is three, so A O is three times as long as O C. Together they make eight, so O C is two and A O is six.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [-2, 3],
                [2, 3],
                [6, -3],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-6, -3], to: [2, 3], color: RED },
            { type: 'line', from: [-2, 3], to: [6, -3], color: RED },
            { type: 'point', at: [0, 1.5], label: 'O' },
            { type: 'write', text: r`3) $AD = 12$, $\ BC = 4$, $\ AC = 8$`, color: BLUE },
            { type: 'write', text: r`$\triangle AOD \sim \triangle COB$, $\ k = 3$` },
            { type: 'write', text: r`$4 \cdot OC = 8$: $\ OC = 2$, $\ AO = 6$`, color: GREEN },
          ],
        },
        {
          say: r`The fourth is about areas. The scale factor is three, and the area of the smaller triangle is five. Areas are in the ratio k squared, that is, nine. The area of the larger triangle is five times nine, forty-five. Not fifteen!`,
          board: [
            { type: 'write', text: r`4) $k = 3$, $\ S_1 = 5$`, color: BLUE },
            { type: 'write', text: r`$S = 5 \cdot 3^2 = 45$`, color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. In a right triangle, the altitude is drawn to the hypotenuse, and it divides the hypotenuse into segments of four and nine. The altitude forms two small triangles, and they are similar: angle A C H equals angle B, because both equal ninety minus A. From the proportion, C H squared equals four times nine. Now find C H and the area.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [7, -3],
                [-2, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'line', from: [-2, 3], to: [-2, -3], color: RED },
            { type: 'point', at: [-2, -3], label: 'H' },
            { type: 'write', text: r`5) $AH = 4$, $\ HB = 9$`, color: BLUE },
            {
              type: 'write',
              text: r`$\triangle ACH \sim \triangle CBH$: $\ \frac{AH}{CH} = \frac{CH}{HB}$`,
            },
            { type: 'write', text: r`$CH^2 = AH \cdot HB = 36$` },
          ],
          check: {
            question: r`What are $CH$ and $S_{ABC}$?`,
            choices: [
              r`$CH = 6$, $\ S = 39$`,
              r`$CH = 6$, $\ S = 78$`,
              r`$CH = 36$, $\ S = 234$`,
              r`$CH = 6.5$, $\ S = 42.25$`,
            ],
            answerIndex: 0,
            explanation: r`$CH = \sqrt{36} = 6$, $\ AB = 4 + 9 = 13$, $\ S = \frac{1}{2} \cdot 13 \cdot 6 = 39$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Matching sides that do not correspond. In a proportion we match only the sides that lie \emph{opposite equal angles}. If the triangle in the figure is rotated, matching "left with left, bottom with bottom" leads to a mistake.
\end{remark}
\begin{remark}[mistake 2]
In a problem with a parallel segment, using part of a side instead of the whole side: with $BD = 4$, $DA = 2$, $DE = 6$, writing "$\frac{BD}{DA} = \frac{DE}{AC}$, $AC = 3$" is \emph{wrong}. After all, $AC$ must be longer than $DE$! Correct: $\frac{BD}{BA} = \frac{DE}{AC}$.
\end{remark}
\begin{remark}[mistake 3]
Thinking that the areas are in the ratio $k$. With $k = 3$ the areas differ not $3$ times but $9$ times.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is matching sides that don't correspond. In a figure, a triangle may be rotated or flipped. So we match sides not by their position but by equal angles: corresponding sides lie opposite equal angles.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '"Left with left" ✗', color: RED },
            { type: 'write', text: 'Sides opposite equal angles ✓', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second mistake: in a problem with a parallel segment, dividing B D by D A. Then A C comes out as three — the big side is shorter than the small segment, which is absurd! A side of the small triangle is divided by the whole side of the big one. The third mistake is thinking that areas are in the ratio k: areas differ by a factor of k squared.`,
          board: [
            { type: 'write', text: r`$\frac{BD}{DA} = \frac{DE}{AC}$, $\ AC = 3$ ✗`, color: RED },
            { type: 'write', text: r`$\frac{BD}{BA} = \frac{DE}{AC}$, $\ AC = 9$ ✓`, color: GREEN },
            {
              type: 'write',
              text: r`$\frac{S_1}{S} = k$ ✗ $\qquad \frac{S_1}{S} = k^2$ ✓`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. The corresponding sides of two similar triangles are in the ratio two to five, and the area of the smaller one is eight. Find the area of the larger one.`,
          board: [
            { type: 'write', text: r`$k = \frac{2}{5}$, $\ S_1 = 8$, $\ S = \ ?$`, color: RED },
          ],
          check: {
            question: r`What is the area of the larger triangle?`,
            choices: ['$20$', '$50$', r`$3.2$`, '$40$'],
            answerIndex: 1,
            explanation: r`$\frac{S_1}{S} = \left(\frac{2}{5}\right)^2 = \frac{4}{25}$, $\ S = 8 \cdot \frac{25}{4} = 50$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Similar triangles: equal angles, proportional corresponding sides, $\frac{A_1B_1}{AB} = k$.
\item Criteria: angle-angle; two sides and the included angle; three sides.
\item Perimeters are in the ratio $k$, areas in the ratio $k^2$.
\item Typical figures: a segment parallel to a side; the diagonals of a trapezoid (the "bow tie"); the altitude to the hypotenuse of a right triangle: $CH^2 = AH \cdot HB$.
\end{itemize}
\textbf{Next:} the sine, cosine and tangent of an acute angle (thanks to similarity they depend only on the angle), proportional segments in a circle.`,
      steps: [
        {
          say: r`Let's sum up. Similar triangles have equal angles and proportional corresponding sides. In practice we most often use the angle-angle criterion. Write the vertices in corresponding order and remember: perimeters differ by a factor of k, and areas by a factor of k squared.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{A_1B_1}{AB} = \frac{B_1C_1}{BC} = \frac{A_1C_1}{AC} = k`,
            },
            { type: 'write', text: 'Criterion: two equal angles' },
            { type: 'formula', latex: r`\frac{P_1}{P} = k,\qquad \frac{S_1}{S} = k^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Similarity is the foundation of the next topics: the sine, cosine and tangent depend only on the angle precisely because of similarity. On the National Certificate exam, problems about the diagonals of a trapezoid and a parallel segment come up often. In every problem, look for equal angles first. Good luck!`,
          board: [
            { type: 'write', text: 'Next: sin, cos, tan — from similarity' },
            { type: 'write', text: 'First: find the equal angles!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
