import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 8. Concept lesson: the areas of a parallelogram, a triangle and a trapezoid — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s3',
  conceptId: 'g8-areas',
  locale: 'en',
  grade: 8,
  plan: {
    title: 'Area of a Parallelogram, a Triangle and a Trapezoid',
    objectives: [
      'Apply the basic properties of area (additivity, congruent figures)',
      'Justify the area formulas for a parallelogram, a triangle and a trapezoid by cutting and rearranging',
      'Choose a base and the height drawn to it correctly in every formula (including when the height falls outside the figure)',
      'Find an unknown height by writing the area in two ways',
      'Use the formulas together with the Pythagorean theorem in exam problems, for example with an isosceles trapezoid',
    ],
    prerequisites: [
      'Area of a rectangle',
      'Properties of a parallelogram and a trapezoid',
      'The Pythagorean theorem',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the area of a rectangle',
        goal: 'Review S = ab and the properties of area',
        keyPoints: ['S = ab', 'If a figure is split into parts, the areas add up'],
        exampleIdeas: ['S = 48, a = 6 → b = 8'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Same sides — different areas',
        goal: 'Show that the area of a parallelogram is not the product of its sides',
        keyPoints: ['A "collapsing" parallelogram with sides 10 and 6'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Cut and rearrange',
        goal: 'Cut a triangle off a parallelogram and get a rectangle',
        keyPoints: ['Base 8, height 5 → 40'],
        exampleIdeas: ['Base 9, height 4'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Three formulas and their proofs',
        goal: 'Prove S = ah, S = ah/2, S = (a + b)h/2',
        keyPoints: [
          'Parallelogram: S = ah',
          'A triangle is half a parallelogram',
          'A diagonal splits a trapezoid into two triangles',
        ],
        exampleIdeas: ['Trapezoid 5 and 12, h = 6'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Choosing the base and the height',
        goal: 'The height is perpendicular to the base; it may fall outside the figure; area in two ways',
        keyPoints: [
          'The height is perpendicular to the base',
          'In an obtuse triangle the height can be outside',
          'Right triangle: S = ab/2',
        ],
        exampleIdeas: ['Legs 6 and 9'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Triangle → outside height → trapezoid → second height → isosceles trapezoid',
        keyPoints: [
          'a = 10, h = 7',
          'Obtuse: AC = 4, h = 5',
          'Bases 7 and 13, h = 6',
          'Sides 12 and 8, h₁ = 6 → h₂',
          'Bases 6 and 16, leg 13',
        ],
        exampleIdeas: ['35', '10', '60', 'h₂ = 9', '132'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Multiplying the sides, forgetting the 1/2, using a leg instead of the height',
        keyPoints: [
          'Thinking that S = ab for a parallelogram',
          'Forgetting the ½ in the area of a triangle',
          'Taking the leg of a trapezoid as its height',
        ],
        exampleIdeas: ['Sides 10 and 6, angle 30° → S = 30'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the formulas together',
        keyPoints: [
          'S = ah, S = ah/2, S = (a + b)h/2.',
          'The height is perpendicular to the base.',
          'Area in two ways is a way to find a height.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The area of a rectangle with sides $a$ and $b$ is $S = ab$; the area of a square is $S = a^2$.

Properties of area: \textbf{1)} congruent figures have equal areas; \textbf{2)} if a figure is split into several parts, its area equals the sum of the areas of the parts. So if we cut a figure and rearrange the parts, the area does not change.
\begin{example}
The area of a rectangle is $48$, and one side is $6$. The other side: $48 \div 6 = 8$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we'll learn to find the areas of a parallelogram, a triangle and a trapezoid — and we'll derive every formula ourselves. First, let's recall: the area of a rectangle is the product of its sides.`,
          board: [
            { type: 'write', text: 'Rectangle', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -2],
                [4, -2],
                [4, 2],
                [-4, 2],
              ],
            },
            { type: 'point', at: [-0.3, -2.9], label: 'a' },
            { type: 'point', at: [4.3, 0], label: 'b' },
            { type: 'formula', latex: r`S = ab` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Area has two important properties. Congruent figures have equal areas. If we split a figure into parts, the areas add up. So if we cut a figure with scissors and rearrange the parts, the area doesn't change. Today we'll use exactly this idea.`,
          board: [
            { type: 'write', text: 'Congruent figures — equal areas' },
            { type: 'write', text: r`$S = S_1 + S_2$ — areas add up` },
            { type: 'write', text: 'Cut and rearranged — the area is the same', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's check. The area of a rectangle is forty-eight, and one side is six. What is the other side?`,
          board: [{ type: 'write', text: r`$S = 48$, $\ a = 6$, $\ b = \ ?$`, color: RED }],
          check: {
            question: r`The other side of a rectangle with area $48$ and side $6$ is:`,
            choices: ['$42$', '$8$', '$18$', '$12$'],
            answerIndex: 1,
            explanation: r`$S = ab$: $\ 6b = 48$, $\ b = 8$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Imagine a frame shaped like a parallelogram with sides $10$ and $6$. If we push it from the side, the sides stay the same, but the parallelogram "collapses" and its area decreases; eventually the area gets close to zero. So the area of a parallelogram depends on more than its sides: $10 \cdot 6 = 60$ is true only for a rectangle. What else does the area depend on?`,
      steps: [
        {
          say: r`Let's do an experiment. We join four sticks of lengths ten and six into a frame. At first it's a rectangle — its area is sixty. Now let's push the frame from the side: the sides are the same, but the parallelogram collapses. What about the area?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, 0],
                [5, 0],
                [5, 6],
                [-5, 6],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-7, -7],
                [3, -7],
                [7.47, -3],
                [-2.53, -3],
              ],
            },
            { type: 'write', text: r`Sides $10$ and $6$: $\ S = 60$ ?`, color: BLUE },
          ],
        },
        {
          say: r`Look: the lower figure is much shorter — its area is clearly smaller. And if we lay the frame completely flat, the area becomes almost zero. So the area of a parallelogram is not the product of its sides. What else does it depend on? Guess from the picture: did the word "height" come to mind?`,
          board: [
            { type: 'write', text: r`Same sides, smaller area` },
            { type: 'write', text: r`$S \ne 10 \cdot 6$`, color: RED },
            { type: 'write', text: 'What else does the area depend on?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`In a parallelogram with base $AD = 8$, drop the perpendicular $BH$ from the vertex $B$ to the base, $BH = 5$. Cut off the left triangle $ABH$ and move it to the right — to the side $CD$. We get a rectangle with base $8$ and height $5$; its area is $8 \cdot 5 = 40$. The area hasn't changed, so the area of the parallelogram is also $40$ — the product of the \textbf{base} and the \textbf{height}.`,
      steps: [
        {
          say: r`Let's find the answer ourselves. Draw a parallelogram with base eight. From the top vertex B, drop a perpendicular to the base — that's the height, and its length is five. Now cut off the small triangle on the left with scissors.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [3, -3],
                [5, 2],
                [-3, 2],
              ],
              labels: ['A', 'D', 'C', 'B'],
            },
            { type: 'line', from: [-3, 2], to: [-3, -3], color: RED },
            { type: 'point', at: [-3, -3], label: 'H' },
            { type: 'angle', vertex: [-3, -3], a: [3, -3], b: [-3, 2] },
            { type: 'write', text: r`$AD = 8$, $\ BH = 5$ — height`, color: BLUE },
          ],
        },
        {
          say: r`Attach the cut-off triangle on the right, to the side D C — it fits exactly. What figure did we get? A rectangle! Its base is eight, its height is five, its area is forty. The area hasn't changed, so the area of the parallelogram is the base times the height.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [5, -3],
                [5, 2],
                [-3, 2],
              ],
            },
            { type: 'line', from: [3, -3], to: [5, 2], color: RED },
            { type: 'write', text: r`$S = 8 \cdot 5 = 40$` },
            { type: 'write', text: r`$S = $ base $\cdot$ height`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now on your own: the base of a parallelogram is nine, the height drawn to it is four, and the slanted side is five. What is the area? One of the answers is a trap.`,
          board: [{ type: 'write', text: r`$a = 9$, $\ h = 4$, slanted side $5$`, color: RED }],
          check: {
            question: r`What is the area of the parallelogram?`,
            choices: ['$45$', '$36$', '$18$', '$20$'],
            answerIndex: 1,
            explanation: r`$S = a \cdot h = 9 \cdot 4 = 36$. The slanted side $5$ isn't needed for the area.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[area of a parallelogram]
The area of a parallelogram equals the product of its base and the height drawn to that base: $S = ah$.
\end{theorem}
\begin{proof}
In parallelogram $ABCD$ draw $BH \perp AD$, $CK \perp AD$ (or to its extension). $\triangle ABH = \triangle DCK$ (by the hypotenuse and an acute angle). If we remove $\triangle ABH$ from $ABCD$ and add $\triangle DCK$, we get the rectangle $HBCK$: $S = HK \cdot BH = AD \cdot BH = ah$.
\end{proof}
\begin{theorem}[area of a triangle]
$S = \frac{1}{2}ah$, where $h$ is the height drawn to the side $a$.
\end{theorem}
\begin{proof}
Complete $\triangle ABC$ to the parallelogram $ABDC$. The diagonal $BC$ divides it into two congruent triangles, so $S_{ABC} = \frac{1}{2}S_{ABDC} = \frac{1}{2}ah$.
\end{proof}
\begin{theorem}[area of a trapezoid]
The area of a trapezoid with bases $a$, $b$ and height $h$ is $S = \frac{a + b}{2} \cdot h$.
\end{theorem}
\begin{proof}
The diagonal $BD$ divides the trapezoid into $\triangle ABD$ and $\triangle BCD$. The height of each of them equals the height of the trapezoid $h$: $S = \frac{1}{2}ah + \frac{1}{2}bh = \frac{a + b}{2} \cdot h$.
\end{proof}`,
      steps: [
        {
          say: r`Let's write what we found as a theorem: the area of a parallelogram is the base times the height drawn to that base. The proof is exactly the cutting we did: the left triangle is congruent to the right one, and if we swap them, we get a rectangle.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Parallelogram', color: BLUE },
            { type: 'formula', latex: r`S = a \cdot h` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\triangle ABH = \triangle DCK$ → $S = HK \cdot BH = ah$` },
          ],
        },
        {
          say: r`Now the triangle. Complete it to a parallelogram with a second, identical triangle. The diagonal divides the parallelogram into two congruent triangles. So the area of the triangle is half the area of the parallelogram: one half of the base times the height.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [3, -3],
                [-1, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'line', from: [3, -3], to: [7, 3], color: RED },
            { type: 'line', from: [7, 3], to: [-1, 3], color: RED },
            { type: 'point', at: [7, 3], label: 'D' },
            { type: 'line', from: [-1, 3], to: [-1, -3], color: BLUE },
            { type: 'formula', latex: r`S_{\triangle} = \frac{1}{2}\,a h` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And the trapezoid. The diagonal B D divides it into two triangles: the base of one is the lower base a, and the base of the other is the upper base b. Both have the same height — the height of the trapezoid. Add the areas: one half a h plus one half b h, that is, half the sum of the bases times the height.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [-3, 3],
                [2, 3],
                [6, -3],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-3, 3], to: [6, -3], color: RED },
            { type: 'line', from: [-3, 3], to: [-3, -3], color: BLUE },
            {
              type: 'formula',
              latex: r`S = \frac{1}{2}ah + \frac{1}{2}bh = \frac{a + b}{2} \cdot h`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. The bases of the trapezoid in the drawing are twelve and five squares, and the height is six squares. How many squares does its area cover?`,
          board: [{ type: 'write', text: r`$a = 12$, $\ b = 5$, $\ h = 6$`, color: RED }],
          check: {
            question: r`The area of a trapezoid with bases $12$ and $5$ and height $6$ is:`,
            choices: ['$102$', '$360$', '$51$', '$17$'],
            answerIndex: 2,
            explanation: r`$S = \frac{12 + 5}{2} \cdot 6 = \frac{17}{2} \cdot 6 = 51$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[finding an area]
\begin{enumerate}
\item Choose a base and find the height \emph{perpendicular} to it (a slanted side is not a height!).
\item In an obtuse triangle, the height drawn from the vertex of an acute angle falls on the \emph{extension} of the side — it lies outside the triangle.
\item In a right triangle, one leg is the base and the other is the height: $S = \frac{1}{2}ab$.
\item To find an unknown height, write the area in two ways: $a_1 h_1 = a_2 h_2$.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Now the method. Every formula uses a base and the height drawn to that very base. The height is a segment perpendicular to the base, not a slanted side. Any side can be the base, but the height must be drawn to that side.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Base and height', color: BLUE },
            { type: 'write', text: r`$h \perp a$ — not a slanted side!`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`Right triangle: $\ S = \frac{1}{2}ab$ (legs)` },
          ],
        },
        {
          say: r`In an obtuse triangle, be careful: the height from the vertex of an acute angle falls on the extension of the side, outside the triangle. The formula is still the same: one half of the base times the height. And one more trick — write the area in two ways: a side times its height equals another side times its height.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-1, -3],
                [3, -3],
                [-5, 2],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [-5, -3], to: [-1, -3], color: RED },
            { type: 'line', from: [-5, 2], to: [-5, -3], color: RED },
            { type: 'point', at: [-5, -3], label: 'H' },
            { type: 'angle', vertex: [-5, -3], a: [-1, -3], b: [-5, 2] },
            { type: 'write', text: r`$S = \frac{1}{2}\,AC \cdot BH$` },
            { type: 'write', text: r`$a_1 h_1 = a_2 h_2$`, color: GREEN },
          ],
        },
        {
          say: r`Your turn: the legs of a right triangle are six and nine. What is its area? You don't need to look for a height separately here.`,
          board: [{ type: 'write', text: r`Legs $6$ and $9$: $\ S = \ ?$`, color: RED }],
          check: {
            question: r`The area of a right triangle with legs $6$ and $9$ is:`,
            choices: ['$54$', '$27$', '$15$', r`$7.5$`],
            answerIndex: 1,
            explanation: r`One leg is the base, the other is the height: $S = \frac{1}{2} \cdot 6 \cdot 9 = 27$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
The base of a triangle is $10$, and the height drawn to it is $7$. Find the area.
\end{example}
\begin{solution}
$S = \frac{1}{2} \cdot 10 \cdot 7 = 35$.
\end{solution}
\begin{example}
In $\triangle ABC$ the angle $A$ is obtuse, $AC = 4$, and the height drawn from the vertex $B$ to the extension of $AC$ is $BH = 5$. Find the area.
\end{example}
\begin{solution}
$S = \frac{1}{2} \cdot AC \cdot BH = \frac{1}{2} \cdot 4 \cdot 5 = 10$.
\end{solution}
\begin{example}
The bases of a trapezoid are $7$ and $13$, and the height is $6$. Find the area.
\end{example}
\begin{solution}
$S = \frac{7 + 13}{2} \cdot 6 = 10 \cdot 6 = 60$.
\end{solution}
\begin{example}
The sides of a parallelogram are $12$ and $8$, and the height drawn to the longer side is $6$. Find the height drawn to the shorter side.
\end{example}
\begin{solution}
$S = 12 \cdot 6 = 72$; $\ 8 \cdot h_2 = 72$, $\ h_2 = 9$.
\end{solution}
\begin{example}[exam level]
The bases of an isosceles trapezoid are $6$ and $16$, and the leg is $13$. Find the area.
\end{example}
\begin{solution}
Drop heights from the ends of the upper base: at each end of the lower base there remains $\frac{16 - 6}{2} = 5$. $h = \sqrt{13^2 - 5^2} = \sqrt{144} = 12$. $\ S = \frac{6 + 16}{2} \cdot 12 = 11 \cdot 12 = 132$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is simple: the base of a triangle is ten, the height is seven. Ten times seven is seventy, and half of that is thirty-five. The second is an obtuse triangle. The base A C is four, and the height falls outside, onto the extension of A C, and equals five. The formula doesn't change: one half of four times five — ten.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $S = \frac{1}{2} \cdot 10 \cdot 7 = 35$`, color: GREEN },
            {
              type: 'polygon',
              points: [
                [-1, -3],
                [3, -3],
                [-5, 2],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [-5, -3], to: [-1, -3], color: RED },
            { type: 'line', from: [-5, 2], to: [-5, -3], color: RED },
            { type: 'point', at: [-5, -3], label: 'H' },
            { type: 'write', text: r`2) $AC = 4$, $\ BH = 5$`, color: BLUE },
            { type: 'write', text: r`$S = \frac{1}{2} \cdot 4 \cdot 5 = 10$`, color: GREEN },
          ],
        },
        {
          say: r`The third is a trapezoid: bases seven and thirteen, height six. Apply the formula: half the sum of the bases times the height.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6.5, -3],
                [-3.5, 3],
                [3.5, 3],
                [6.5, -3],
              ],
            },
            { type: 'line', from: [-3.5, 3], to: [-3.5, -3], color: RED },
            { type: 'write', text: r`3) $a = 13$, $\ b = 7$, $\ h = 6$`, color: BLUE },
            { type: 'formula', latex: r`S = \frac{a + b}{2} \cdot h = \ ?` },
          ],
          check: {
            question: r`The area of a trapezoid with bases $7$ and $13$ and height $6$ is:`,
            choices: ['$120$', '$60$', '$546$', '$26$'],
            answerIndex: 1,
            explanation: r`$S = \frac{7 + 13}{2} \cdot 6 = 10 \cdot 6 = 60$.`,
          },
        },
        {
          say: r`The fourth is area in two ways. The sides of a parallelogram are twelve and eight, and the height to the longer side is six. The area is twelve times six, seventy-two. The same area is the shorter side times its height: eight times h two equals seventy-two, so h two is nine. The height to the shorter side came out longer — that's natural.`,
          board: [
            { type: 'write', text: r`4) $S = 12 \cdot 6 = 72$`, color: BLUE },
            { type: 'write', text: r`$8 \cdot h_2 = 72$` },
            { type: 'write', text: r`$h_2 = 9$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. An isosceles trapezoid: bases six and sixteen, leg thirteen. The height isn't given — let's find it ourselves. Drop heights from the ends of the upper base: at each end of the lower base there remains half of sixteen minus six, that is, five. The leg, the height and this segment form a right triangle.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [-1.5, 3],
                [1.5, 3],
                [4, -3],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-1.5, 3], to: [-1.5, -3], color: RED },
            { type: 'point', at: [-1.5, -3], label: 'H' },
            { type: 'write', text: r`5) $AD = 16$, $\ BC = 6$, $\ AB = 13$`, color: BLUE },
            { type: 'write', text: r`$AH = \frac{16 - 6}{2} = 5$` },
            { type: 'write', text: r`$BH = \sqrt{13^2 - 5^2} = \sqrt{144} = 12$` },
          ],
        },
        {
          say: r`The height came out as twelve. Now apply the formula for the area of a trapezoid: half the sum of the bases times the height.`,
          board: [{ type: 'formula', latex: r`S = \frac{6 + 16}{2} \cdot 12 = \ ?` }],
          check: {
            question: r`The area of the isosceles trapezoid is:`,
            choices: ['$264$', '$143$', '$132$', '$110$'],
            answerIndex: 2,
            explanation: r`$S = \frac{6 + 16}{2} \cdot 12 = 11 \cdot 12 = 132$. ($143 = 11 \cdot 13$ is a mistake: the leg was taken as the height.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Taking the area of a parallelogram to be the product of its sides. For a parallelogram with sides $10$ and $6$ and an acute angle of $30^\circ$, "$S = 60$" is \emph{wrong}. The height is the leg opposite the $30^\circ$ angle: $h = \frac{6}{2} = 3$, $\ S = 10 \cdot 3 = 30$.
\end{remark}
\begin{remark}[mistake 2]
Forgetting the $\frac{1}{2}$ in the area of a triangle: with base $10$ and height $7$ the area is $S = 35$, not $70$.
\end{remark}
\begin{remark}[mistake 3]
Taking the leg of a trapezoid as its height: in the previous example "$S = 11 \cdot 13 = 143$" is \emph{wrong}. A leg is the height only in a right trapezoid.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is multiplying the sides of a parallelogram. For example, the sides are ten and six, and the acute angle is thirty degrees. The height is not six! It's the leg opposite the thirty-degree angle, that is, half the hypotenuse — three. The area is thirty, not sixty.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [3, -2],
                [7.16, 0.4],
                [-0.84, 0.4],
              ],
            },
            { type: 'line', from: [-0.84, 0.4], to: [-0.84, -2], color: RED },
            { type: 'angle', vertex: [-5, -2], a: [3, -2], b: [-0.84, 0.4] },
            { type: 'write', text: r`$10$ and $6$, $\ 30^\circ$: $\ S = 60$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$h = \frac{6}{2} = 3$, $\ S = 10 \cdot 3 = 30$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The second mistake is forgetting the one half in the area of a triangle: remember that a triangle is half a parallelogram. The third mistake is taking the leg of a trapezoid as its height. If you do that in the previous example, you get one hundred forty-three — wrong. A leg is the height only in a right trapezoid.`,
          board: [
            { type: 'write', text: r`$S_{\triangle} = ah$ ✗ $\qquad \frac{1}{2}ah$ ✓`, color: RED },
            {
              type: 'write',
              text: r`Trapezoid: $11 \cdot 13 = 143$ ✗ $\quad 11 \cdot 12$ ✓`,
              color: RED,
            },
            { type: 'write', text: 'A height is always a perpendicular!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. The side of a rhombus is eight, and the acute angle is thirty degrees. A rhombus is a parallelogram too. What is its area?`,
          board: [{ type: 'write', text: r`Rhombus: $a = 8$, $\ 30^\circ$`, color: RED }],
          check: {
            question: r`The area of a rhombus with side $8$ and an acute angle of $30^\circ$ is:`,
            choices: ['$64$', '$32$', '$16$', '$24$'],
            answerIndex: 1,
            explanation: r`The height is the leg opposite the $30^\circ$ angle: $h = \frac{8}{2} = 4$, $\ S = 8 \cdot 4 = 32$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Parallelogram: $S = ah$.
\item Triangle: $S = \frac{1}{2}ah$; in a right triangle $S = \frac{1}{2}ab$ (legs).
\item Trapezoid: $S = \frac{a + b}{2} \cdot h$.
\item The height is perpendicular to the base; it may fall outside the figure.
\item An unknown height: write the area in two ways.
\end{itemize}
\textbf{Next:} area problems with the Pythagorean theorem, the ratio of areas of similar figures, the formula $S = \frac{1}{2}ab\sin C$.`,
      steps: [
        {
          say: r`Let's sum up. All three formulas grew from one idea: cut, rearrange and reduce to a rectangle. A parallelogram is base times height, a triangle is half of that, and a trapezoid is the sum of two triangles. Always take the height perpendicular to the base.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`S_{\text{par}} = ah,\qquad S_{\triangle} = \frac{1}{2}ah`,
            },
            { type: 'formula', latex: r`S_{\text{trap}} = \frac{a + b}{2} \cdot h` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$h \perp a$`, color: RED },
          ],
        },
        {
          say: r`On the National Certificate exam, area problems almost always come together with the Pythagorean theorem: first we find the height from a right triangle. In the exercises, always make a drawing and mark the height. Good luck!`,
          board: [
            { type: 'write', text: 'Next: area + Pythagoras, similar figures' },
            { type: 'write', text: 'Make a drawing, mark the height!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
