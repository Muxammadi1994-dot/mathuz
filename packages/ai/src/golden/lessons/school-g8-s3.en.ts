import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 8. Quadrilaterals (parallelogram, rhombus, trapezium) and their areas — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s3',
  locale: 'en',
  grade: 8,
  plan: {
    title: 'Quadrilaterals and their areas',
    objectives: [
      r`Explain why the angles of a quadrilateral add up to $360^\circ$`,
      'Tell apart the properties of a parallelogram, rectangle, rhombus, square and trapezium',
      'Derive the area formulas for a parallelogram, triangle, rhombus and trapezium',
      'Find a height from a right-angled triangle and use it to calculate an area',
      r`Apply the fact that when lengths are multiplied by $k$, the area is multiplied by $k^2$`,
    ],
    prerequisites: [
      'The angle sum of a triangle',
      'Parallel lines and the angles formed by a transversal',
      'The area of a rectangle',
      "Pythagoras' theorem",
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: a quadrilateral and its angles',
        goal: 'Derive the angle sum of a quadrilateral from the angle sum of a triangle',
        keyPoints: [
          'A diagonal splits a quadrilateral into two triangles',
          r`The angle sum is $2\cdot180^\circ = 360^\circ$`,
        ],
        exampleIdeas: ['80°, 100°, 70° → 110°'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'The question of finding the area of a field shaped like a trapezium',
        keyPoints: [
          'We know the area of a rectangle, but the field is slanted',
          'Splitting it into unit squares and counting is awkward',
        ],
        exampleIdeas: ['parallel sides 30 m and 50 m, height 20 m'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Cut and rearrange',
        goal: r`Turn a parallelogram into a rectangle and discover $A = bh$`,
        keyPoints: [
          'Cut off the triangle along the height and slide it to the other side',
          'A parallelogram = a rectangle with the same base and height',
          'A diagonal splits a parallelogram into two equal triangles',
        ],
        exampleIdeas: ['base 8, height 4 → 32'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'The quadrilateral family',
        goal: 'Definitions and properties of the parallelogram, rectangle, rhombus, square and trapezium',
        keyPoints: [
          'Parallelogram: opposite sides parallel; opposite sides and angles equal; the diagonals bisect each other',
          'Rectangle: the diagonals are equal; rhombus: the diagonals are perpendicular',
          r`Trapezium: only one pair of parallel sides, midline $\frac{a+b}{2}$`,
          'An angle bisector cuts off an isosceles triangle',
        ],
        exampleIdeas: ['one angle 65° → 115°, 65°, 115°'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Area formulas',
        goal: 'Derive all the formulas from one idea — base × height',
        keyPoints: [
          r`$A = bh$, $A = \frac12 bh$, $A = \frac12 d_1d_2$, $A = \frac{a+b}{2}h$`,
          'A diagonal splits a trapezium into two triangles',
          r`If lengths are multiplied by $k$, the area is multiplied by $k^2$`,
        ],
        exampleIdeas: ['the field: 800 m²'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A ladder: properties → finding the height → rhombus → exam',
        keyPoints: [
          'An angle bisector problem',
          'An isosceles trapezium, 45°',
          'A parallelogram, 30°',
          'A rhombus: side and diagonal → area and height',
        ],
        exampleIdeas: [
          'BK = 5, KC = 3 → P = 26',
          'parallel sides 4 and 10, 45° → A = 21',
          'sides 8 and 6, 30° → A = 24',
          'side 10, diagonal 12 → A = 96, h = 9.6',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and correct them',
        keyPoints: [
          r`Forgetting the $\frac12$ in the area of a triangle`,
          'Using the slanted side instead of the height',
          r`Taking the area of a rhombus to be $d_1 d_2$`,
        ],
        exampleIdeas: ['sides 8 and 6, 30°: 24, not 48', 'd = 6, 8: 24, not 48'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together and link them to the next topics',
        keyPoints: [
          r`The angles of a quadrilateral add up to $360^\circ$; in a parallelogram opposite sides and angles are equal, and the diagonals bisect each other.`,
          r`All the area formulas rest on one idea: parallelogram $A = bh$, triangle — half of it, $\frac12 bh$, rhombus $\frac12 d_1d_2$, trapezium $\frac{a+b}{2}\cdot h$.`,
          r`The height is often found from a right-angled triangle; if lengths are multiplied by $k$, the area is multiplied by $k^2$.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A polygon with four vertices and four sides is called a \textbf{quadrilateral}. A line segment joining two non-adjacent vertices is called a \textbf{diagonal}.
\begin{theorem}
The angles of a convex quadrilateral add up to $360^\circ$.
\end{theorem}
\begin{proof}
The diagonal $AC$ splits the quadrilateral into two triangles: $\triangle ABC$ and $\triangle ACD$. The angles of each add up to $180^\circ$, and the angles of the quadrilateral are made up of exactly these six angles. So the sum is $2\cdot 180^\circ = 360^\circ$.
\end{proof}
\begin{example}
If three angles are $80^\circ$, $100^\circ$ and $70^\circ$, the fourth is $360^\circ - 250^\circ = 110^\circ$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we're talking about quadrilaterals and their areas. First, I'll draw any quadrilateral on the board and add one diagonal. Look — what do we get?`,
          board: [
            { type: 'write', text: 'Angles of a quadrilateral', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [4, -4],
                [5, 3],
                [-3, 4],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-5, -3], to: [5, 3], color: RED },
          ],
        },
        {
          say: r`The diagonal has split the quadrilateral into two triangles. You know that the angles of a triangle add up to $180^\circ$. Two triangles — so the angles of a quadrilateral add up to $360^\circ$.`,
          board: [
            { type: 'write', text: r`$180^\circ + 180^\circ = 360^\circ$` },
            { type: 'formula', latex: r`\angle A + \angle B + \angle C + \angle D = 360^\circ` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check straight away. Three angles of a quadrilateral are known — can you find the fourth?`,
          board: [],
          check: {
            question: r`Three angles of a quadrilateral are $80^\circ$, $100^\circ$ and $70^\circ$. What is the fourth angle?`,
            choices: [r`$110^\circ$`, r`$10^\circ$`, r`$130^\circ$`],
            answerIndex: 0,
            explanation: r`$80 + 100 + 70 = 250$, so $360^\circ - 250^\circ = 110^\circ$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A farmer's field is shaped like a trapezium: its parallel sides are $30$ m and $50$ m, and the distance between them is $20$ m. What is the area of the field?
\end{example}
We know how to find the area of a rectangle with $A = lw$. But the field is not a rectangle: its other two sides are slanted. How do we find the area of shapes like this? To do it, we'll study the properties of quadrilaterals and reduce them to shapes we already know.`,
      steps: [
        {
          say: r`Now a real-life question. A farmer's field has this shape: two sides are parallel — 30 metres and 50 metres — and the distance between them is 20 metres. To know how much seed the field needs, we have to find its area in square metres.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The field', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [5, -2],
                [2, 3],
                [-4, 3],
              ],
            },
            { type: 'write', text: '$30$ m and $50$ m parallel, $20$ m apart' },
          ],
        },
        {
          say: r`If it were a rectangle, we'd multiply the length by the width. But here the sides are slanted. Splitting it into little squares and counting is awkward too. Today we'll work out exact formulas for shapes like this ourselves.`,
          board: [
            { type: 'write', text: '$A = lw$ — only for a rectangle', color: RED },
            { type: 'write', text: '$A = ?$', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`From one vertex of a parallelogram we drop a perpendicular to the opposite side — this is the \textbf{height} $h$. If we move the right-angled triangle cut off by the height to the other side of the parallelogram, we get a \textbf{rectangle} with base $b$ and height $h$. The area has not changed (nothing was added or taken away), so
\[ A_{\text{parallelogram}} = b\cdot h. \]
A diagonal splits a parallelogram into two equal triangles. Therefore the area of a triangle with base $b$ and height $h$ is
\[ A_{\triangle} = \frac{1}{2}\, b\cdot h. \]`,
      steps: [
        {
          say: r`Let's discover the rule ourselves. On the board is a parallelogram: its base is 8 squares and its height is 4 squares. From vertex B I drop a perpendicular down — that's the height. It cuts off a small right-angled triangle on the left.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [-2, 2],
                [6, 2],
                [3, -2],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-2, 2], to: [-2, -2], color: RED },
            { type: 'point', at: [-2, -2], label: 'H' },
          ],
        },
        {
          say: r`Now we cut this triangle off with scissors and slide it to the right. Look, it fits exactly into place after point D, and we get a rectangle! Its length is 8, its width is 4, its area is 32. The area of the parallelogram is also 32 — we didn't lose anything.`,
          board: [
            { type: 'line', from: [3, -2], to: [6, -2], color: GREEN },
            { type: 'line', from: [6, 2], to: [6, -2], color: GREEN },
            { type: 'write', text: r`$A = 8 \cdot 4 = 32$`, color: GREEN },
            { type: 'formula', latex: r`A = b \cdot h` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now if we draw a diagonal in the parallelogram, it splits into two equal triangles. So the area of each triangle is half the parallelogram. What do you think — how do we write the area of a triangle?`,
          board: [{ type: 'write', text: 'Diagonal → two equal triangles' }],
          check: {
            question: 'What is the area of a triangle with base 8 and height 4 (to that base)?',
            choices: ['$16$', '$32$', '$12$'],
            answerIndex: 0,
            explanation: r`A triangle is half a parallelogram: $A = \frac{1}{2}\cdot 8 \cdot 4 = 16$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
A quadrilateral whose opposite sides are parallel in pairs is called a \textbf{parallelogram}.
\end{definition}
\begin{property}
In a parallelogram: 1) opposite sides are equal; 2) opposite angles are equal; 3) the angles next to one side add up to $180^\circ$; 4) the diagonals bisect each other.
\end{property}
\begin{itemize}
\item A \textbf{rectangle} is a parallelogram with all angles right angles; its diagonals are equal.
\item A \textbf{rhombus} is a parallelogram with all sides equal; its diagonals are perpendicular and bisect its angles.
\item A \textbf{square} is both a rectangle and a rhombus.
\item A \textbf{trapezium} is a quadrilateral with only one pair of parallel sides (the bases). Its midline is parallel to the bases and $m = \frac{a+b}{2}$.
\end{itemize}
\begin{remark}
If the bisector of angle $A$ of parallelogram $ABCD$ meets $BC$ at $K$, then $\angle BKA = \angle KAD = \angle BAK$, so $\triangle ABK$ is isosceles: $AB = BK$.
\end{remark}`,
      steps: [
        {
          say: r`Now let's meet the quadrilateral family. A quadrilateral whose opposite sides are parallel in pairs is called a parallelogram. Its opposite sides and opposite angles are equal, and the angles next to one side add up to $180^\circ$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Parallelogram: $AB \parallel CD$, $BC \parallel AD$`,
              color: BLUE,
            },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [-2, 2],
                [6, 2],
                [3, -3],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-5, -3], to: [6, 2] },
            { type: 'line', from: [-2, 2], to: [3, -3] },
            { type: 'write', text: r`$\angle A + \angle B = 180^\circ$` },
          ],
        },
        {
          say: r`Look at the diagonals: they bisect each other at the point where they cross. Special cases of the parallelogram: in a rectangle the diagonals are equal, and in a rhombus they are perpendicular. A square is both a rectangle and a rhombus, so it has both properties.`,
          board: [
            { type: 'write', text: 'The diagonals bisect each other' },
            { type: 'write', text: 'Rectangle: the diagonals are equal' },
            { type: 'write', text: 'Rhombus: the diagonals are perpendicular' },
            { type: 'write', text: 'Square = rectangle + rhombus', color: GREEN },
          ],
        },
        {
          say: r`In a trapezium only one pair of sides is parallel — they are called the bases. The segment joining the midpoints of the other two sides is the midline, and it equals the mean of the bases. For example, if the bases are 4 and 10, the midline is 7.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [5, -3],
                [2, 2],
                [-2, 2],
              ],
              labels: ['A', 'D', 'C', 'B'],
            },
            { type: 'line', from: [-3.5, -0.5], to: [3.5, -0.5], color: RED },
            { type: 'formula', latex: r`m = \frac{a + b}{2} = \frac{4 + 10}{2} = 7` },
          ],
        },
        {
          say: r`Now a question. One angle of a parallelogram is $65^\circ$. What are the other three angles? Think it through and choose your answer.`,
          board: [],
          check: {
            question: r`One angle of a parallelogram is $65^\circ$. What are the other angles?`,
            choices: [
              r`$115^\circ, 65^\circ, 115^\circ$`,
              r`$65^\circ, 65^\circ, 65^\circ$`,
              r`$115^\circ, 115^\circ, 65^\circ$`,
              r`$25^\circ, 65^\circ, 25^\circ$`,
            ],
            answerIndex: 0,
            explanation: r`The adjacent angle is $180^\circ - 65^\circ = 115^\circ$, and opposite angles are equal: $65^\circ$, $115^\circ$, $65^\circ$, $115^\circ$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`All the formulas come from one idea: the area of a parallelogram is $A = b h$.
\begin{rule}
\begin{itemize}
\item Rectangle: $A = lw$.
\item Parallelogram: $A = b\cdot h$ ($h$ is the height to the base $b$).
\item Triangle: $A = \frac{1}{2} b\cdot h$.
\item Rhombus: $A = \frac{1}{2} d_1 d_2$ (or $A = b h$, since a rhombus is also a parallelogram).
\item Trapezium: $A = \frac{a+b}{2}\cdot h$.
\end{itemize}
\end{rule}
\begin{proof}[for the trapezium]
The diagonal $AC$ splits the trapezium into two triangles: one with base $a$ and one with base $b$, both with the same height $h$. So $A = \frac{1}{2} a h + \frac{1}{2} b h = \frac{a+b}{2}\cdot h$.
\end{proof}
The diagonals of a rhombus are perpendicular and split it into four equal right-angled triangles; their total area is $\frac{1}{2}d_1 d_2$.
\begin{property}
If all the lengths of a shape are multiplied by $k$, its area is multiplied by $k^2$.
\end{property}
The field: $A = \frac{30 + 50}{2}\cdot 20 = 800$ m$^2$.`,
      steps: [
        {
          say: r`Now let's gather all the area formulas in one place. They all rest on one idea: the area of a parallelogram is base times height. A triangle is half of it. And a rhombus uses its diagonals: half their product.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Area formulas', color: BLUE },
            { type: 'write', text: r`Parallelogram: $A = b h$` },
            { type: 'write', text: r`Triangle: $A = \frac{1}{2} b h$` },
            { type: 'write', text: r`Rhombus: $A = \frac{1}{2} d_1 d_2$` },
          ],
        },
        {
          say: r`We'll derive the trapezium formula ourselves. A diagonal splits it into two triangles: one with base $a$, the other with base $b$, and both have height $h$. We add the areas and take $h$ outside the bracket.`,
          board: [
            { type: 'formula', latex: r`A = \frac{1}{2}ah + \frac{1}{2}bh` },
            { type: 'formula', latex: r`A = \frac{a + b}{2}\cdot h` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`Field: $A = \frac{30 + 50}{2}\cdot 20 = 800$ m²`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`One more important fact. If all the lengths of a shape are multiplied by $k$, its area is multiplied by $k^2$. For example, if we double the side of a square, its area becomes four times bigger — it splits into four of the old squares.`,
          board: [
            {
              type: 'write',
              text: r`Lengths $\times k$ $\Rightarrow$ area $\times k^2$`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
          check: {
            question:
              'The area of a triangle is 12. All its sides are made 3 times longer. What is the new area?',
            choices: ['$108$', '$36$', '$72$', '$24$'],
            answerIndex: 0,
            explanation: r`The area is multiplied by $k^2 = 3^2 = 9$: $12 \cdot 9 = 108$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
In parallelogram $ABCD$ the bisector of angle $A$ meets side $BC$ at $K$, $BK = 5$, $KC = 3$. Find the perimeter.
\end{example}
\begin{solution}
$\angle BKA = \angle KAD$ (alternate angles, $BC \parallel AD$) and $\angle KAD = \angle BAK$ (bisector). So $\triangle ABK$ is isosceles: $AB = BK = 5$. $BC = 5 + 3 = 8$, $P = 2(5 + 8) = 26$.
\end{solution}
\begin{example}
An isosceles trapezium has bases $4$ and $10$ and an acute angle of $45^\circ$. Find its area.
\end{example}
\begin{solution}
Drop heights from the ends of the shorter base. They cut off $\frac{10 - 4}{2} = 3$ from each end of the longer base. A right-angled triangle with a $45^\circ$ angle is isosceles, so $h = 3$. $A = \frac{4 + 10}{2}\cdot 3 = 21$.
\end{solution}
\begin{example}
A parallelogram has sides $8$ and $6$ with an angle of $30^\circ$ between them. Find its area.
\end{example}
\begin{solution}
The height is the leg opposite the $30^\circ$ angle, so it is half the hypotenuse (the slanted side): $h = \frac{6}{2} = 3$. $A = 8\cdot 3 = 24$.
\end{solution}
\begin{example}[exam level]
A rhombus has side $10$ and one diagonal $12$. Find its area and its height.
\end{example}
\begin{solution}
The diagonals are perpendicular and bisect each other: the legs are $6$ and $x$, the hypotenuse is $10$. $x = \sqrt{100 - 36} = 8$, so the second diagonal is $16$. $A = \frac{1}{2}\cdot 12\cdot 16 = 96$. A rhombus is also a parallelogram: $A = b h$, so $h = \frac{96}{10} = 9.6$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is the famous bisector problem. The bisector of angle A meets BC at point K, BK is 5 and KC is 3. Look: AD and BC are parallel, so angles BKA and KAD are alternate angles — they're equal.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -2],
                [-3, 2],
                [5, 2],
                [2, -2],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-6, -2], to: [2, 2], color: RED },
            { type: 'point', at: [2, 2], label: 'K' },
            { type: 'write', text: r`1) $BK = 5$, $KC = 3$, $P = ?$`, color: BLUE },
          ],
        },
        {
          say: r`Because it's a bisector, angle KAD also equals angle BAK. So triangle ABK has two equal angles — it's isosceles, and side AB equals BK, that is 5. Now the perimeter is easy.`,
          board: [
            { type: 'write', text: r`$\angle BKA = \angle KAD = \angle BAK$` },
            { type: 'write', text: r`$\Rightarrow AB = BK = 5$, $BC = 8$` },
            { type: 'write', text: r`$P = 2(5 + 8) = 26$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Second example — an isosceles trapezium with bases 4 and 10 and an acute angle of $45^\circ$. We drop heights from the ends of the shorter base. They cut off 3 at each end of the longer base, because 10 minus 4 is 6, and half of that is 3.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [5, -2],
                [2, 1],
                [-2, 1],
              ],
              labels: ['A', 'D', 'C', 'B'],
            },
            { type: 'line', from: [-2, 1], to: [-2, -2], color: RED },
            { type: 'line', from: [2, 1], to: [2, -2], color: RED },
            { type: 'write', text: r`2) $AH = \frac{10 - 4}{2} = 3$`, color: BLUE },
          ],
        },
        {
          say: r`Triangle ABH has a $45^\circ$ angle and a right angle, so it's isosceles: the height is also 3. Now the trapezium formula: half the sum of the bases is 7, times 3 — 21.`,
          board: [
            { type: 'write', text: r`$\angle A = 45^\circ \Rightarrow h = AH = 3$` },
            { type: 'write', text: r`$A = \frac{4 + 10}{2}\cdot 3 = 21$`, color: GREEN },
          ],
          check: {
            question: r`An isosceles trapezium has bases $6$ and $14$ and an acute angle of $45^\circ$. What is its area?`,
            choices: ['$40$', '$80$', '$20$', '$48$'],
            answerIndex: 0,
            explanation: r`$h = \frac{14 - 6}{2} = 4$, $A = \frac{6 + 14}{2}\cdot 4 = 40$.`,
          },
        },
        {
          say: r`Third example: a parallelogram with sides 8 and 6 and an angle of $30^\circ$. The height is the leg opposite the $30^\circ$ angle, so it's half the hypotenuse. Here the hypotenuse is the slanted side, 6, so the height is 3, and the area is 8 times 3 — 24.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -2],
                [-0.8, 1],
                [7.2, 1],
                [2, -2],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-0.8, 1], to: [-0.8, -2], color: RED },
            { type: 'angle', vertex: [-6, -2], a: [2, -2], b: [-0.8, 1] },
            {
              type: 'write',
              text: r`3) $h = \frac{6}{2} = 3$, $A = 8 \cdot 3 = 24$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`And an exam-level problem: a rhombus has side 10 and one diagonal 12. The diagonals are perpendicular and bisect each other. The legs are 6 and an unknown, the hypotenuse is 10 — by Pythagoras the other half is 8, so the whole diagonal is 16.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [0, 4],
                [3, 0],
                [0, -4],
                [-3, 0],
              ],
            },
            { type: 'line', from: [0, 4], to: [0, -4] },
            { type: 'line', from: [-3, 0], to: [3, 0] },
            { type: 'write', text: r`4) $\frac{d_2}{2} = \sqrt{10^2 - 6^2} = 8$, $d_2 = 16$` },
            { type: 'write', text: r`$A = \frac{1}{2}\cdot 12 \cdot 16 = 96$`, color: GREEN },
          ],
        },
        {
          say: r`A rhombus is also a parallelogram, so its area is side times height. That means the height is the area divided by the side. You calculate it: what do we get when we divide 96 by 10?`,
          board: [
            { type: 'write', text: r`$A = b h \Rightarrow h = \frac{A}{b}$` },
            { type: 'box', color: RED },
          ],
          check: {
            question: 'What is the height of a rhombus with side 10 and area 96?',
            choices: ['$9.6$', '$960$', '$19.2$', '$8$'],
            answerIndex: 0,
            explanation: r`$h = \frac{A}{b} = \frac{96}{10} = 9.6$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Forgetting the $\frac{1}{2}$ in the area of a triangle. With base $8$ and height $5$, the area is not $40$ but $A = \frac{1}{2}\cdot 8\cdot 5 = 20$.
\end{remark}
\begin{remark}[Mistake 2]
Using the slanted side instead of the height. A parallelogram with sides $8$ and $6$ and an angle of $30^\circ$ does not have area $8\cdot 6 = 48$: the height is $3$, so $A = 24$. The height is always \textbf{perpendicular} to the base.
\end{remark}
\begin{remark}[Mistake 3]
Taking the area of a rhombus to be $d_1 d_2$. Correct: $A = \frac{1}{2}d_1 d_2$. For example, if $d_1 = 6$ and $d_2 = 8$, then $A = 24$.
\end{remark}
\begin{remark}[Mistake 4]
Thinking that adjacent angles of a parallelogram are equal: it is the \emph{opposite} angles that are equal; adjacent angles add up to $180^\circ$.
\end{remark}`,
      steps: [
        {
          say: r`Now some frequent mistakes. The first: forgetting the half in the area of a triangle. Base 8, height 5 — people write 40. But a triangle is half a parallelogram, so the correct answer is 20.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$A_\triangle = 8 \cdot 5 = 40$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$A_\triangle = \frac{1}{2}\cdot 8 \cdot 5 = 20$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Second mistake: using the slanted side instead of the height. People work out the area of a parallelogram with sides 8 and 6 as 48. But the side is slanted, and the height is shorter than it! The height must be perpendicular to the base.`,
          board: [
            { type: 'write', text: r`$A = 8 \cdot 6 = 48$ ✗`, color: RED },
            { type: 'write', text: r`$h = 3$, $A = 8 \cdot 3 = 24$ ✓`, color: GREEN },
            { type: 'write', text: 'Height ⊥ base!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Third mistake: taking the area of a rhombus to be the product of its diagonals. In fact, the product of the diagonals is the area of the rectangle around the rhombus, and the rhombus is half of it. Let's check.`,
          board: [{ type: 'write', text: r`Rhombus: $A = \frac{1}{2} d_1 d_2$`, color: RED }],
          check: {
            question: 'The diagonals of a rhombus are 6 and 8. What is its area?',
            choices: ['$24$', '$48$', '$14$', '$10$'],
            answerIndex: 0,
            explanation: r`$A = \frac{1}{2}\cdot 6 \cdot 8 = 24$. $48$ is the area of the rectangle around the rhombus.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item The angles of a quadrilateral add up to $360^\circ$.
\item In a parallelogram opposite sides and angles are equal and the diagonals bisect each other; the diagonals of a rectangle are equal, the diagonals of a rhombus are perpendicular.
\item Areas: $A = bh$, $A_\triangle = \frac{1}{2}bh$, $A_{\text{rhombus}} = \frac{1}{2}d_1d_2$, $A_{\text{trap}} = \frac{a+b}{2}\cdot h$.
\item If lengths are multiplied by $k$, the area is multiplied by $k^2$.
\end{itemize}
\textbf{Next topics:} Pythagoras' theorem (it helps to find heights), the ratio of areas of similar triangles, the coordinate method and volumes.`,
      steps: [
        {
          say: r`Let's sum up. The angles of a quadrilateral add up to $360^\circ$. If we know the properties of the parallelogram, rhombus and trapezium, we can find their areas with one idea — base times height.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$\angle A + \angle B + \angle C + \angle D = 360^\circ$` },
            {
              type: 'write',
              text: r`$A = bh$, $A_\triangle = \frac{1}{2}bh$, $A = \frac{1}{2}d_1d_2$`,
            },
            { type: 'formula', latex: r`A_{\text{trap}} = \frac{a + b}{2}\cdot h` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`We often find the height from a right-angled triangle, so Pythagoras' theorem in the next lesson will be really useful. Now do the homework problems, from easiest to hardest. Good luck!`,
          board: [
            { type: 'write', text: 'Next: Pythagoras, similarity, volumes' },
            { type: 'write', text: r`Lengths $\times k$ → area $\times k^2$`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
