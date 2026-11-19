import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 8. Concept lesson: the Pythagorean theorem and its converse — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s4',
  conceptId: 'g8-pythagoras',
  locale: 'en',
  grade: 8,
  plan: {
    title: 'The Pythagorean Theorem',
    objectives: [
      'Tell the hypotenuse from the legs of a right triangle',
      'Prove the Pythagorean theorem using areas',
      'Find the third side (the hypotenuse or a leg) from the other two',
      'Use the converse to decide whether a triangle is a right triangle',
      'Apply the theorem to the diagonal of a rectangle, the height of an isosceles triangle, a rhombus and the distance between points',
    ],
    prerequisites: [
      'Square root',
      'Area of a square and of a right triangle',
      'Special product formulas: (a + b)²',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the right triangle and square roots',
        goal: 'Review legs, the hypotenuse and the square root',
        keyPoints: ['The hypotenuse is opposite the right angle', '√49 = 7, √144 = 12'],
        exampleIdeas: ['√169 = 13'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'How far is it along the diagonal?',
        goal: 'Show that we need a way to find a distance we cannot measure',
        keyPoints: ['A 40 m × 30 m park: how long is the straight path from corner to corner?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Comparing the squares of the sides',
        goal: 'Notice that a² + b² = c² using triangles on grid paper',
        keyPoints: ['3, 4, 5: 9 + 16 = 25', '6, 8, 10: 36 + 64 = 100', '5, 12, 13: 25 + 144 = 169'],
        exampleIdeas: ['8 and 15 → 17'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'The theorem and its proof',
        goal: 'Prove the theorem with areas; the converse',
        keyPoints: [
          'c² = a² + b²',
          'A square with side a + b: 4 triangles + a square c²',
          '(a + b)² = 2ab + c²',
          'The converse',
        ],
        exampleIdeas: ['7, 24, 25 — a right triangle', '6, 7, 9 — not'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Finding the third side',
        goal: 'Formulas for the hypotenuse and a leg, Pythagorean triples',
        keyPoints: [
          'c = √(a² + b²)',
          'a = √(c² − b²)',
          'Identify the hypotenuse first',
          '3-4-5, 5-12-13, 8-15-17 and their multiples',
        ],
        exampleIdeas: ['c = 13, a = 5 → b = 12'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Diagonal → height → distance → rhombus → height to the hypotenuse',
        keyPoints: [
          'Diagonal of a 40 × 30 park',
          'Isosceles triangle 10, 10, 12: height and area',
          'Distance between A(−3, −2) and B(3, 6)',
          'A rhombus with diagonals 10 and 24',
          'Legs in the ratio 3 : 4, hypotenuse 20',
        ],
        exampleIdeas: ['50 m, saving 20 m', 'h = 8, S = 48', 'AB = 10', 'P = 52', 'h = 9.6'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Taking the root of a sum "term by term", mixing up the hypotenuse, using the theorem for any triangle',
        keyPoints: [
          'Writing √(a² + b²) = a + b',
          'Adding the squares when finding a leg',
          'Applying the theorem to a triangle that is not a right triangle',
        ],
        exampleIdeas: ['√(9 + 16) ≠ 3 + 4', 'leg 9, hypotenuse 15'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the theorem together',
        keyPoints: [
          'In a right triangle c² = a² + b².',
          'The converse: if a² + b² = c², the angle is a right angle.',
          'The hypotenuse is the longest side; it is opposite the right angle.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A triangle with one right angle ($90^\circ$) is called a \textbf{right triangle}. The side opposite the right angle is called the \textbf{hypotenuse} ($c$), and the two sides that form the right angle are the \textbf{legs} ($a$ and $b$). The hypotenuse is the longest side of the triangle.

The \textbf{square root} of a non-negative number $a$ is the non-negative number whose square is $a$: $\sqrt{49} = 7$, because $7^2 = 49$; $\ \sqrt{144} = 12$.`,
      steps: [
        {
          say: r`Hello! Today we'll learn the most famous theorem in geometry — the Pythagorean theorem. First, let's recall the right triangle. The side opposite the right angle is called the hypotenuse, and the other two sides are the legs. Look at the drawing: the hypotenuse is the longest side.`,
          board: [
            { type: 'write', text: 'Right triangle', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [4, -3],
                [-4, 3],
              ],
              labels: ['C', 'B', 'A'],
            },
            { type: 'angle', vertex: [-4, -3], a: [4, -3], b: [-4, 3] },
            { type: 'write', text: r`$AC = b$, $\ BC = a$ — legs` },
            { type: 'write', text: r`$AB = c$ — hypotenuse`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Today we'll also need square roots. The square root of forty-nine is seven, because seven squared is forty-nine. The square root of one hundred forty-four is twelve. A square root is the non-negative number whose square equals the given number.`,
          board: [
            { type: 'write', text: r`$\sqrt{49} = 7$, because $7^2 = 49$` },
            { type: 'write', text: r`$\sqrt{144} = 12$, because $12^2 = 144$` },
            { type: 'write', text: r`$\sqrt{25} = 5$, $\ \sqrt{100} = 10$` },
          ],
        },
        {
          say: r`Let's check. What is the square root of one hundred sixty-nine? Twelve squared was one hundred forty-four — try the next number.`,
          board: [{ type: 'write', text: r`$\sqrt{169} = \ ?$`, color: RED }],
          check: {
            question: r`What is $\sqrt{169}$?`,
            choices: ['$12$', '$13$', '$14$', r`$84.5$`],
            answerIndex: 1,
            explanation: r`$13^2 = 169$, so $\sqrt{169} = 13$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A park is a rectangle with sides $40$ m and $30$ m. Sardor walked from one corner of the park to the opposite one — not around the edge, but straight along the diagonal. How far did he walk, and how many meters did he save?
\end{example}
Along the edge the path is $40 + 30 = 70$ m. But we can't measure the diagonal — there is a lawn there, not a path. The diagonal is the hypotenuse of a right triangle; to compute it from the legs, we need a relationship between the sides.`,
      steps: [
        {
          say: r`Now a real-life problem. A park is a rectangle with sides forty and thirty meters. Sardor walked from one corner to the opposite one — not around, but straight along the diagonal. Along the edge it would be seventy meters. But how long is the diagonal?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Park: $40$ m $\times$ $30$ m`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [6, -3],
                [6, 3],
                [-6, 3],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-6, -3], to: [6, 3], color: RED },
            { type: 'write', text: r`Along the edge: $40 + 30 = 70$ m` },
            { type: 'write', text: r`Diagonal: $AC = \ ?$`, color: RED },
          ],
        },
        {
          say: r`We can't measure the diagonal with a tape measure — there's a lawn in the middle. But look: the diagonal is the hypotenuse of the right triangle A B C, and we know its legs. So we need a relationship between the legs and the hypotenuse. Today we'll find it.`,
          board: [
            { type: 'write', text: r`$\triangle ABC$: $\ \angle B = 90^\circ$` },
            { type: 'write', text: 'Legs known → hypotenuse = ?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's draw right triangles with whole-number legs on grid paper, measure the hypotenuse with a ruler and compare the squares of the sides:
\begin{center}
\begin{tabular}{ccc}
legs & hypotenuse & squares \\
$3;\ 4$ & $5$ & $9 + 16 = 25$ \\
$6;\ 8$ & $10$ & $36 + 64 = 100$ \\
$5;\ 12$ & $13$ & $25 + 144 = 169$
\end{tabular}
\end{center}
Every time, the sum of the squares of the legs turned out to equal the square of the hypotenuse.`,
      steps: [
        {
          say: r`Let's find the pattern ourselves. On grid paper we draw a triangle with legs of three and four squares. We measure the hypotenuse with a ruler — it comes out to exactly five squares. If we add the sides themselves, three plus four is seven, not five. But what about the squares?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-3, -2],
                [1, -2],
                [-3, 1],
              ],
            },
            { type: 'angle', vertex: [-3, -2], a: [1, -2], b: [-3, 1] },
            { type: 'point', at: [-1.2, -2.9], label: '4' },
            { type: 'point', at: [-3.9, -0.6], label: '3' },
            { type: 'point', at: [-0.6, 0], label: '5' },
            { type: 'write', text: r`$3,\ 4,\ 5$: $\ 3 + 4 \ne 5$` },
            { type: 'write', text: r`$3^2 + 4^2 = 9 + 16 = 25 = 5^2$`, color: GREEN },
          ],
        },
        {
          say: r`Let's check two more triangles. With legs six and eight, the hypotenuse is ten: thirty-six plus sixty-four is one hundred. With legs five and twelve, the hypotenuse is thirteen: twenty-five plus one hundred forty-four is one hundred sixty-nine. Every time, the sum of the squares of the legs equals the square of the hypotenuse!`,
          board: [
            { type: 'write', text: r`$6,\ 8,\ 10$: $\ 36 + 64 = 100 = 10^2$` },
            { type: 'write', text: r`$5,\ 12,\ 13$: $\ 25 + 144 = 169 = 13^2$` },
            { type: 'write', text: r`$a^2 + b^2 = c^2$ ?`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now apply the pattern yourself. The legs are eight and fifteen. Add their squares and figure out which number the sum is the square of.`,
          board: [{ type: 'write', text: r`Legs $8$ and $15$: $\ c = \ ?$`, color: RED }],
          check: {
            question: r`The hypotenuse of a right triangle with legs $8$ and $15$ is:`,
            choices: ['$23$', '$17$', '$16$', '$289$'],
            answerIndex: 1,
            explanation: r`$8^2 + 15^2 = 64 + 225 = 289 = 17^2$, so $c = 17$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[the Pythagorean theorem]
In a right triangle, the square of the hypotenuse equals the sum of the squares of the legs:
\[ c^2 = a^2 + b^2. \]
\end{theorem}
\begin{proof}
Build a square with side $a + b$ and divide each of its sides into segments $a$ and $b$. Joining the division points, we get four equal triangles with legs $a$, $b$ inside the square and a quadrilateral with side $c$. It is a square: its sides are equal, and each angle equals $180^\circ - (\alpha + \beta) = 180^\circ - 90^\circ = 90^\circ$ (here $\alpha$, $\beta$ are the acute angles of the triangle). Write the area of the big square in two ways:
\[ (a + b)^2 = 4 \cdot \frac{ab}{2} + c^2, \qquad a^2 + 2ab + b^2 = 2ab + c^2, \qquad a^2 + b^2 = c^2. \]
\end{proof}
\begin{theorem}[the converse]
If the sides of a triangle satisfy $a^2 + b^2 = c^2$, then the triangle is a right triangle, and the right angle is opposite the side $c$.
\end{theorem}
For example, $7^2 + 24^2 = 49 + 576 = 625 = 25^2$ — the triangle with sides $7$, $24$, $25$ is a right triangle.`,
      steps: [
        {
          say: r`Let's write what we found as a theorem. In a right triangle, the square of the hypotenuse equals the sum of the squares of the legs. But three examples are not a proof yet: we need to show that the theorem holds for every right triangle.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The Pythagorean theorem', color: BLUE },
            { type: 'formula', latex: r`c^2 = a^2 + b^2` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$c$ — hypotenuse, $\ a, b$ — legs` },
          ],
        },
        {
          say: r`For the proof, we build a square with side a plus b. We divide each side into segments a and b and join the division points. In the corners we get four identical triangles with legs a and b, and in the middle a square with side c. It really is a square: each of its angles is one hundred eighty minus ninety, that is, ninety degrees.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -5],
                [5, -5],
                [5, 5],
                [-5, 5],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-1, -5],
                [5, -1],
                [1, 5],
                [-5, 1],
              ],
            },
            { type: 'point', at: [-3.5, -6], label: 'a' },
            { type: 'point', at: [1.8, -6], label: 'b' },
            { type: 'point', at: [1.4, -2.2], label: 'c' },
            { type: 'write', text: r`Side of the big square: $a + b$` },
          ],
        },
        {
          say: r`Now let's write the area of the big square in two ways. On one hand, it's a plus b, squared. On the other, it's four triangles plus the inner square: four times one half a b, plus c squared. Expand the brackets: two a b appears on both sides — it cancels. What's left is a squared plus b squared equals c squared. The theorem is proved!`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`(a + b)^2 = 4 \cdot \frac{ab}{2} + c^2` },
            { type: 'formula', latex: r`a^2 + 2ab + b^2 = 2ab + c^2` },
            { type: 'formula', latex: r`a^2 + b^2 = c^2` },
            { type: 'underline', color: GREEN },
            { type: 'write', text: 'The converse:', color: BLUE },
            {
              type: 'write',
              text: r`$a^2 + b^2 = c^2 \Rightarrow$ the angle opposite $c$ is $90^\circ$`,
            },
          ],
        },
        {
          say: r`The converse is also true: if the sum of the squares of two sides equals the square of the third side, the triangle is a right triangle. In ancient Egypt, builders made right angles exactly this way — with a rope divided into three, four and five parts. Which of these triangles is a right triangle?`,
          board: [{ type: 'write', text: r`Which one is a right triangle?`, color: RED }],
          check: {
            question: r`Which triangle with the given sides is a right triangle?`,
            choices: [r`$6,\ 7,\ 9$`, r`$7,\ 24,\ 25$`, r`$4,\ 5,\ 6$`, r`$5,\ 6,\ 11$`],
            answerIndex: 1,
            explanation: r`$7^2 + 24^2 = 49 + 576 = 625 = 25^2$. The others: $36 + 49 = 85 \ne 81$, $16 + 25 = 41 \ne 36$; $5 + 6 = 11$ — such a triangle doesn't exist at all.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[finding the third side]
\begin{enumerate}
\item Identify the hypotenuse: it is opposite the right angle and is the longest side.
\item If the hypotenuse is unknown: $c = \sqrt{a^2 + b^2}$.
\item If a leg is unknown: $a = \sqrt{c^2 - b^2}$ (the squares are \emph{subtracted}).
\end{enumerate}
\end{rule}
\textbf{Pythagorean triples} are natural numbers that satisfy $a^2 + b^2 = c^2$: $3, 4, 5$; $\ 5, 12, 13$; $\ 8, 15, 17$; $\ 7, 24, 25$ and their multiples ($6, 8, 10$; $\ 9, 12, 15$; $\ 30, 40, 50$ …). Knowing the triples speeds up calculations.`,
      steps: [
        {
          say: r`Now the method. The first step is always to identify the hypotenuse: it's opposite the right angle. If the hypotenuse is unknown, we add the squares of the legs and take the square root. If a leg is unknown, we subtract the square of the known leg from the square of the hypotenuse.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Finding the third side', color: BLUE },
            { type: 'formula', latex: r`c = \sqrt{a^2 + b^2}` },
            { type: 'formula', latex: r`a = \sqrt{c^2 - b^2}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The secret of fast calculation is Pythagorean triples. Three, four, five; five, twelve, thirteen; eight, fifteen, seventeen. Their multiples are triples too: six, eight, ten or thirty, forty, fifty. Very often exactly such a triple is hidden in a problem.`,
          board: [
            { type: 'write', text: 'Pythagorean triples:', color: BLUE },
            { type: 'write', text: r`$3, 4, 5$; $\ 5, 12, 13$; $\ 8, 15, 17$; $\ 7, 24, 25$` },
            { type: 'write', text: r`Multiples: $6, 8, 10$; $\ 9, 12, 15$; $\ 30, 40, 50$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Your turn: the hypotenuse of a right triangle is thirteen, and one leg is five. Find the other leg. This time we don't add the squares — we subtract!`,
          board: [{ type: 'write', text: r`$c = 13$, $\ a = 5$, $\ b = \ ?$`, color: RED }],
          check: {
            question: r`The other leg of a right triangle with hypotenuse $13$ and leg $5$ is:`,
            choices: ['$12$', r`$\sqrt{194}$`, '$8$', '$144$'],
            answerIndex: 0,
            explanation: r`$b = \sqrt{13^2 - 5^2} = \sqrt{169 - 25} = \sqrt{144} = 12$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
The park from the beginning of the lesson: sides $40$ m and $30$ m. How long is the diagonal, and how many meters of walking does it save?
\end{example}
\begin{solution}
$AC = \sqrt{40^2 + 30^2} = \sqrt{1600 + 900} = \sqrt{2500} = 50$ m. Saving: $70 - 50 = 20$ m.
\end{solution}
\begin{example}
The legs of an isosceles triangle are $10$ and the base is $12$. Find the height drawn to the base, and the area.
\end{example}
\begin{solution}
The height bisects the base: $AH = 6$. $\triangle ABH$ is a right triangle: $BH = \sqrt{10^2 - 6^2} = \sqrt{64} = 8$. $\ S = \frac{1}{2} \cdot 12 \cdot 8 = 48$.
\end{solution}
\begin{example}
Find the distance between the points $A(-3, -2)$ and $B(3, 6)$.
\end{example}
\begin{solution}
Legs: $3 - (-3) = 6$ and $6 - (-2) = 8$. $\ AB = \sqrt{6^2 + 8^2} = \sqrt{100} = 10$.
\end{solution}
\begin{example}
The diagonals of a rhombus are $10$ and $24$. Find its perimeter.
\end{example}
\begin{solution}
The diagonals of a rhombus are perpendicular and bisect each other: the legs are $5$ and $12$. The side is $\sqrt{25 + 144} = 13$, $\ P = 4 \cdot 13 = 52$.
\end{solution}
\begin{example}[exam level]
The legs of a right triangle are in the ratio $3 : 4$, and the hypotenuse is $20$. Find the height drawn to the hypotenuse.
\end{example}
\begin{solution}
Legs $3k$ and $4k$: $9k^2 + 16k^2 = 400$, $k^2 = 16$, $k = 4$. The legs are $12$ and $16$. Write the area in two ways: $\frac{1}{2} \cdot 12 \cdot 16 = \frac{1}{2} \cdot 20 \cdot h$, so $h = \frac{12 \cdot 16}{20} = 9.6$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is the park from the beginning of the lesson. The diagonal is the hypotenuse: forty squared plus thirty squared is one thousand six hundred plus nine hundred, two thousand five hundred. The square root is fifty meters. Sardor walked fifty meters instead of seventy — he saved twenty. In fact, this is the three, four, five triple, scaled up ten times.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $AC = \sqrt{40^2 + 30^2}$`, color: BLUE },
            { type: 'write', text: r`$= \sqrt{1600 + 900} = \sqrt{2500} = 50$ m` },
            { type: 'write', text: r`Saving: $70 - 50 = 20$ m`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second: an isosceles triangle with legs of ten each and a base of twelve. The height drawn to the base cuts it in half — six each. In the left half we get a right triangle: hypotenuse ten, leg six. The height is the square root of one hundred minus thirty-six, that is, eight. And the area is one half of twelve times eight, forty-eight.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [6, -3],
                [0, 5],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [0, 5], to: [0, -3], color: RED },
            { type: 'point', at: [0, -3], label: 'H' },
            { type: 'angle', vertex: [0, -3], a: [6, -3], b: [0, 5] },
            { type: 'write', text: r`2) $AB = BC = 10$, $\ AC = 12$, $\ AH = 6$`, color: BLUE },
            { type: 'write', text: r`$BH = \sqrt{100 - 36} = \sqrt{64} = 8$` },
            { type: 'write', text: r`$S = \frac{1}{2} \cdot 12 \cdot 8 = 48$`, color: GREEN },
          ],
        },
        {
          say: r`The third: the distance between two points in the coordinate plane. A has coordinates minus three, minus two, and B has three, six. Complete a right triangle: the horizontal leg is the difference of the x-coordinates, the vertical leg is the difference of the y-coordinates. Compute the distance yourself.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            {
              type: 'polygon',
              points: [
                [-3, -2],
                [3, -2],
                [3, 6],
              ],
            },
            { type: 'point', at: [-3, -2], label: 'A' },
            { type: 'point', at: [3, 6], label: 'B' },
            { type: 'write', text: r`3) $A(-3, -2)$, $\ B(3, 6)$`, color: BLUE },
            { type: 'write', text: r`Legs: $3 - (-3) = 6$, $\ 6 - (-2) = 8$` },
          ],
          check: {
            question: r`The distance between the points $A(-3, -2)$ and $B(3, 6)$ is:`,
            choices: ['$14$', '$10$', r`$\sqrt{20}$`, '$8$'],
            answerIndex: 1,
            explanation: r`$AB = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10$.`,
          },
        },
        {
          say: r`The fourth is a rhombus with diagonals ten and twenty-four. The diagonals of a rhombus meet at a right angle and bisect each other. So the rhombus splits into four right triangles: legs five and twelve, and the hypotenuse — the side of the rhombus — is thirteen. The perimeter is fifty-two.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [0, 6],
                [2.5, 0],
                [0, -6],
                [-2.5, 0],
              ],
            },
            { type: 'line', from: [0, 6], to: [0, -6] },
            { type: 'line', from: [-2.5, 0], to: [2.5, 0] },
            { type: 'angle', vertex: [0, 0], a: [2.5, 0], b: [0, 6] },
            {
              type: 'write',
              text: r`4) $d_1 = 10$, $\ d_2 = 24$ → legs $5$ and $12$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$a = \sqrt{25 + 144} = 13$, $\ P = 4 \cdot 13 = 52$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`And an exam-level problem. The legs are in the ratio three to four, and the hypotenuse is twenty. Let the legs be three k and four k. By Pythagoras, twenty-five k squared equals four hundred, so k equals four. The legs are twelve and sixteen. Now the height drawn to the hypotenuse: write the area in two ways — using the legs, and using the hypotenuse and the height.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [4, -3],
                [-4, 3],
              ],
              labels: ['C', 'B', 'A'],
            },
            { type: 'line', from: [-4, -3], to: [-1.12, 0.84], color: RED },
            { type: 'point', at: [-1.12, 0.84], label: 'H' },
            { type: 'write', text: r`5) $a : b = 3 : 4$, $\ c = 20$`, color: BLUE },
            { type: 'write', text: r`$9k^2 + 16k^2 = 400$, $\ k = 4$: $\ 12$ and $16$` },
            {
              type: 'formula',
              latex: r`\frac{1}{2} \cdot 12 \cdot 16 = \frac{1}{2} \cdot 20 \cdot h`,
            },
          ],
          check: {
            question: r`What is the height $h$ drawn to the hypotenuse?`,
            choices: ['$10$', r`$9.6$`, '$12$', r`$4.8$`],
            answerIndex: 1,
            explanation: r`$h = \frac{ab}{c} = \frac{12 \cdot 16}{20} = \frac{192}{20} = 9.6$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Taking the root "term by term": "$\sqrt{a^2 + b^2} = a + b$" is \emph{wrong}. Check: $\sqrt{3^2 + 4^2} = \sqrt{25} = 5$, but $3 + 4 = 7$. The hypotenuse is always shorter than the sum of the legs (the triangle inequality).
\end{remark}
\begin{remark}[mistake 2]
Adding the squares when finding a leg. Leg $9$, hypotenuse $15$: "$\sqrt{81 + 225} = \sqrt{306}$" is \emph{wrong}: the leg came out longer than the hypotenuse! Correct: $\sqrt{225 - 81} = \sqrt{144} = 12$.
\end{remark}
\begin{remark}[mistake 3]
Applying the theorem to any triangle. In a triangle with sides $5$ and $7$ and a $60^\circ$ angle between them, the third side is \emph{not} $\sqrt{25 + 49}$: the Pythagorean theorem holds only for a right triangle.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is taking the square root of each term of a sum separately. The square root of three squared plus four squared is five, not seven! The hypotenuse is always shorter than the sum of the legs: otherwise you simply couldn't build the triangle.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\sqrt{a^2 + b^2} = a + b$ ✗`, color: RED },
            { type: 'write', text: r`$\sqrt{9 + 16} = 5$, $\ 3 + 4 = 7$`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`Leg: $\sqrt{c^2 - b^2}$ — subtract!`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake is adding the squares when finding a leg, too. Then the leg comes out longer than the hypotenuse — that gives the mistake away immediately. The third mistake is applying the theorem to a triangle without a right angle. The theorem holds only for a right triangle! So first find where the right angle is.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-4, -2],
                [3, -2],
                [-1.5, 2.33],
              ],
            },
            { type: 'angle', vertex: [-4, -2], a: [3, -2], b: [-1.5, 2.33] },
            {
              type: 'write',
              text: r`A triangle with a $60^\circ$ angle: $\ \sqrt{5^2 + 7^2}$ ✗`,
              color: RED,
            },
            { type: 'write', text: r`Pythagoras — only with a $90^\circ$ angle!`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. One leg of a right triangle is nine, and the hypotenuse is fifteen. What is the other leg? Careful — there's a trap among the answers.`,
          board: [{ type: 'write', text: r`$a = 9$, $\ c = 15$, $\ b = \ ?$`, color: RED }],
          check: {
            question: r`If a leg is $9$ and the hypotenuse is $15$, then the other leg is:`,
            choices: [r`$\sqrt{306}$`, '$6$', '$12$', '$24$'],
            answerIndex: 2,
            explanation: r`$b = \sqrt{15^2 - 9^2} = \sqrt{225 - 81} = \sqrt{144} = 12$ (the triple $9, 12, 15$).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item In a right triangle: $c^2 = a^2 + b^2$ ($c$ is the hypotenuse).
\item Hypotenuse: $c = \sqrt{a^2 + b^2}$; leg: $a = \sqrt{c^2 - b^2}$.
\item The converse: if $a^2 + b^2 = c^2$, the triangle is a right triangle.
\item Applications: the diagonal of a rectangle, the height of an isosceles triangle, the side of a rhombus, the distance between points.
\item Pythagorean triples: $3, 4, 5$; $\ 5, 12, 13$; $\ 8, 15, 17$; $\ 7, 24, 25$.
\end{itemize}
\textbf{Next:} similar triangles, the sine, cosine and tangent of an acute angle, the coordinate method.`,
      steps: [
        {
          say: r`Let's sum up. In a right triangle, the square of the hypotenuse equals the sum of the squares of the legs. To find the hypotenuse, we add the squares; to find a leg, we subtract. And the converse helps us check whether a triangle is a right triangle.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`c^2 = a^2 + b^2` },
            { type: 'formula', latex: r`c = \sqrt{a^2 + b^2},\qquad a = \sqrt{c^2 - b^2}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Triples: $3, 4, 5$; $\ 5, 12, 13$; $\ 8, 15, 17$` },
          ],
        },
        {
          say: r`The Pythagorean theorem works in almost every geometry problem: diagonals, heights, distances, and later trigonometry and solid geometry. On the National Certificate exam it's the most frequently used theorem. In the exercises, first find the right angle and the hypotenuse. Good luck!`,
          board: [
            { type: 'write', text: 'Next: similar triangles, sin, cos, tan' },
            { type: 'write', text: 'First: where is the hypotenuse?', color: GREEN },
          ],
        },
      ],
    },
  ],
};
