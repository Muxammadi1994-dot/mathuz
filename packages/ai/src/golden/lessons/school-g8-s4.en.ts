import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 8. Pythagoras' theorem (proof via similar triangles) — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s4',
  locale: 'en',
  grade: 8,
  plan: {
    title: "Pythagoras' theorem and similar triangles",
    objectives: [
      'Identify the hypotenuse and the legs of a right-angled triangle',
      "State Pythagoras' theorem and prove it using similar triangles",
      'Find the third side of a right-angled triangle when two sides are given',
      'Use the converse theorem to check whether a triangle is right-angled',
      "Turn real-life problems (a ladder, a screen diagonal, a distance) into Pythagoras' theorem",
    ],
    prerequisites: [
      'Right-angled triangles',
      'Tests for similar triangles',
      'Square roots',
      'Proportion',
    ],
    durationMin: 28,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: the right-angled triangle',
        goal: 'Refresh the ideas of hypotenuse, legs and similarity',
        keyPoints: [
          'The side opposite the right angle is the hypotenuse; the other two are the legs',
          'The hypotenuse is the longest side',
          'Triangles with two equal angles are similar, and their sides are proportional',
        ],
        exampleIdeas: ['ABC, C = 90°: the hypotenuse is AB'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'A real-life question: calculating a length we cannot measure',
        keyPoints: [
          'How high up the wall does a ladder reach?',
          "What does a screen's diagonal 'in inches' mean?",
        ],
        exampleIdeas: ['a 5 m ladder, 3 m from the wall'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Discovering the pattern',
        goal: 'Let students notice for themselves, with real numbers, that a² + b² = c²',
        keyPoints: [
          'The 3, 4, 5 triangle',
          'The 5, 12, 13 triangle',
          'Comparing the areas of the squares',
        ],
        exampleIdeas: ['9 + 16 = 25', '25 + 144 = 169'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'The theorem and its proof',
        goal: 'State the theorem precisely and prove it using similar triangles',
        keyPoints: [
          'Theorem: c² = a² + b²',
          'Drop the height CH to the hypotenuse',
          '△ACH ~ △ABC and △CBH ~ △ABC',
          'b² = c·AH, a² = c·HB, add them',
        ],
        exampleIdeas: [],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Finding the third side and the converse theorem',
        goal: 'Formulas for the hypotenuse and a leg; the converse theorem',
        keyPoints: ['c = √(a² + b²)', 'a = √(c² − b²)', 'Converse: c² = a² + b² ⇒ C = 90°'],
        exampleIdeas: ['6, 8 → 10', '13 and 5 → 12', '7, 24, 25 — right-angled'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A ladder: simple → standard → real-life → exam',
        keyPoints: [
          'Legs 9 and 12',
          'The ladder problem',
          'The diagonals of a rhombus',
          'The height of an isosceles triangle',
        ],
        exampleIdeas: [
          '9, 12 → 15',
          '5 m ladder, 3 m → 4 m',
          'diagonals 12 and 16 → side 10',
          'equal sides 13, base 10 → h = 12',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Adding the squares when finding a leg',
          'Taking √(a² + b²) to be a + b',
          'Using the theorem on a triangle that is not right-angled',
        ],
        exampleIdeas: ['c = 13, a = 5 → b = √194 (wrong)', '√(9 + 16) ≠ 3 + 4'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together and link them to the next topics',
        keyPoints: [
          'In a right-angled triangle the square of the hypotenuse equals the sum of the squares of the legs: c² = a² + b².',
          'The theorem is proved using similar triangles; the converse theorem checks for a right angle.',
          'Next topics: the distance between points with coordinates, trigonometry, the sine and cosine rules.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`If one of the angles of a triangle is $90^\circ$, it is called a \textbf{right-angled triangle}.
\begin{definition}
The side opposite the right angle is called the \textbf{hypotenuse}; the two sides that form the right angle are called the \textbf{legs}.
\end{definition}
If $\angle C = 90^\circ$ in $\triangle ABC$, then $AB$ is the hypotenuse and $AC$ and $BC$ are the legs. We usually write $BC=a$, $AC=b$, $AB=c$.
\begin{remark}
The hypotenuse is always the longest side, because it is opposite the largest angle ($90^\circ$).
\end{remark}
Reminder: triangles with two pairs of equal angles are \emph{similar}; the corresponding sides of similar triangles are proportional.`,
      steps: [
        {
          say: r`Hello! Today's lesson is about one of the most famous theorems in geometry. First I'll draw a right-angled triangle on the board: the right angle is at vertex C.`,
          board: [
            { type: 'write', text: 'A right-angled triangle', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [3, -3],
                [-5, 3],
              ],
              labels: ['C', 'B', 'A'],
            },
            { type: 'angle', vertex: [-5, -3], a: [3, -3], b: [-5, 3] },
          ],
        },
        {
          say: r`The side opposite the right angle is the hypotenuse — we'll call it $c$. The other two sides are the legs: $a$ and $b$. Look, the hypotenuse is the longest side.`,
          board: [
            { type: 'write', text: '$AB = c$ — the hypotenuse', color: RED },
            { type: 'write', text: '$BC = a$, $AC = b$ — the legs' },
          ],
        },
        {
          say: r`Let's check. In this triangle $\angle C = 90^\circ$. Now try a new one: which side is the hypotenuse?`,
          board: [],
          check: {
            question: r`In $\triangle MNK$, $\angle N = 90^\circ$. Which side is the hypotenuse?`,
            choices: ['$MK$', '$MN$', '$NK$'],
            answerIndex: 0,
            explanation: r`The hypotenuse is opposite the right-angle vertex $N$ — that's side $MK$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A ladder $5$ m long leans against a wall. The foot of the ladder is $3$ m from the wall. How high up the wall does the top of the ladder reach?
\end{example}
The height is hard to measure, but the ladder, the wall and the ground form a right-angled triangle. Two of its sides are known — how do we find the third? Today's theorem answers this question.`,
      steps: [
        {
          say: r`Now a real-life question. A ladder 5 metres long leans against a wall, and its foot is 3 metres from the wall. How high up the wall does the ladder reach? We can't measure it with a tape — it's too high.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The ladder problem', color: BLUE },
            { type: 'line', from: [-4, -4], to: [-4, 5] },
            { type: 'line', from: [-4, -4], to: [5, -4] },
            { type: 'line', from: [1, -4], to: [-4, 3], color: RED },
            { type: 'write', text: 'ladder $= 5$ m, $3$ m from the wall, $h = ?$' },
          ],
        },
        {
          say: r`Look: the wall, the ground and the ladder form a right-angled triangle. The ladder is the hypotenuse. We know two sides and need to find the third. Today we'll learn how to do that.`,
          board: [
            { type: 'write', text: 'Two sides known → the third?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`We draw a few right-angled triangles, measure their sides and square them:
\begin{center}
\begin{tabular}{ccc}
$a, b$ & $a^2 + b^2$ & $c^2$ \\
$3, 4$ & $9 + 16 = 25$ & $5^2 = 25$ \\
$5, 12$ & $25 + 144 = 169$ & $13^2 = 169$ \\
$6, 8$ & $36 + 64 = 100$ & $10^2 = 100$
\end{tabular}
\end{center}
Every time, the sum of the squares of the legs equals the square of the hypotenuse. Geometric meaning: the areas of the squares built on the legs add up to the area of the square built on the hypotenuse.`,
      steps: [
        {
          say: r`Let's discover the pattern ourselves. If we draw a triangle with legs 3 and 4, the hypotenuse comes out exactly 5. Now I'll square each side.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a=3,\ b=4,\ c=5$`, color: BLUE },
            { type: 'write', text: '$3^2 + 4^2 = 9 + 16 = 25$' },
            { type: 'write', text: '$5^2 = 25$', color: GREEN },
          ],
        },
        {
          say: r`Wonderful, they're equal! Is it a coincidence? Another triangle: legs 5 and 12, hypotenuse 13. Let's calculate: 25 plus 144 is 169. And 13 squared is also 169!`,
          board: [
            { type: 'write', text: '$5^2 + 12^2 = 25 + 144 = 169$' },
            { type: 'write', text: '$13^2 = 169$', color: GREEN },
          ],
        },
        {
          say: r`What pattern do you think there is? Think about it and choose your answer.`,
          board: [{ type: 'write', text: r`$a^2 + b^2 \ ?\ c^2$`, color: RED }],
          check: {
            question:
              'In a triangle with legs 6 and 8, what is $a^2+b^2$, and what is the hypotenuse?',
            choices: ['$100$, $c=10$', '$14$, $c=14$', '$48$, $c=7$'],
            answerIndex: 0,
            explanation: r`$36 + 64 = 100 = 10^2$, so $c = 10$. The pattern holds again: $a^2 + b^2 = c^2$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[Pythagoras' theorem]
In a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the legs:
\[ c^2 = a^2 + b^2. \]
\end{theorem}
\begin{proof}
Let $\angle C = 90^\circ$ in $\triangle ABC$. Drop the height $CH$ to the hypotenuse; it divides $AB$ into the parts $AH$ and $HB$.

In $\triangle ACH$ and $\triangle ABC$, $\angle A$ is shared and $\angle AHC = \angle ACB = 90^\circ$, so they are similar. Hence
\[ \frac{AC}{AB} = \frac{AH}{AC} \;\Rightarrow\; b^2 = c \cdot AH. \]
In the same way $\triangle CBH \sim \triangle ABC$ ($\angle B$ is shared), so
\[ \frac{BC}{AB} = \frac{HB}{BC} \;\Rightarrow\; a^2 = c \cdot HB. \]
Add the equalities: $a^2 + b^2 = c\,(AH + HB) = c \cdot c = c^2$.
\end{proof}`,
      steps: [
        {
          say: r`Now let's write the pattern as a theorem. In a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the legs. Let's put a box around it — this is the most important formula of the lesson.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Pythagoras' theorem", color: BLUE },
            { type: 'formula', latex: 'c^2 = a^2 + b^2' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`But three examples are not a proof. Let's prove it! From the right-angle vertex I drop a height to the hypotenuse. It divides the hypotenuse into two parts: AH and HB.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [6, -3],
                [-2, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'line', from: [-2, 3], to: [-2, -3], color: RED },
            { type: 'point', at: [-2, -3], label: 'H' },
          ],
        },
        {
          say: r`Compare triangle A C H with the big triangle A B C: angle A is shared, and both have a right angle. So they are similar, and their sides are proportional. From this we get $b^2 = c \cdot AH$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\triangle ACH \sim \triangle ABC$ ($\angle A$ shared)` },
            {
              type: 'formula',
              latex: r`\frac{AC}{AB} = \frac{AH}{AC} \Rightarrow b^2 = c\cdot AH`,
            },
          ],
        },
        {
          say: r`In the same way, since angle B is shared, the second small triangle is also similar to the big one: $a^2 = c \cdot HB$. We add the two equalities. AH plus HB is the whole hypotenuse, that is c. The result is $a^2 + b^2 = c^2$ — the theorem is proved!`,
          board: [
            { type: 'formula', latex: r`a^2 = c\cdot HB` },
            { type: 'formula', latex: r`a^2 + b^2 = c\,(AH + HB) = c^2` },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: 'Which idea played the key role in the proof?',
            choices: ['Similar triangles', 'The circumference of a circle', 'Parallel lines'],
            answerIndex: 0,
            explanation:
              'The height splits the big triangle into two triangles similar to it; the proportions give $a^2$ and $b^2$.',
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`Two formulas follow directly from the theorem:
\[ c = \sqrt{a^2 + b^2}, \qquad a = \sqrt{c^2 - b^2}. \]
\begin{rule}
\begin{enumerate}
\item Mark the right angle and the hypotenuse on the diagram.
\item If the hypotenuse is unknown, \textbf{add} the squares; if a leg is unknown, \textbf{subtract} from the square of the hypotenuse.
\item Take the square root and check that the answer fits: the hypotenuse is the longest side.
\end{enumerate}
\end{rule}
\begin{theorem}[converse theorem]
If the sides of a triangle satisfy $c^2 = a^2 + b^2$, then the angle opposite $c$ is a right angle.
\end{theorem}
For example, $7, 24, 25$: $49 + 576 = 625 = 25^2$, so the triangle is right-angled.`,
      steps: [
        {
          say: r`Two working formulas follow from the theorem. If the hypotenuse is unknown, we add the squares of the legs and take the square root. If a leg is unknown, we subtract the square of the known leg from the square of the hypotenuse.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`c = \sqrt{a^2 + b^2}` },
            { type: 'formula', latex: r`a = \sqrt{c^2 - b^2}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Example: legs 6 and 8 — the hypotenuse is the square root of 36 plus 64, that is 10. If the hypotenuse is 13 and a leg is 5, the other leg is the square root of 169 minus 25, that is 12.`,
          board: [
            { type: 'write', text: r`$c = \sqrt{36 + 64} = \sqrt{100} = 10$`, color: GREEN },
            { type: 'write', text: r`$b = \sqrt{169 - 25} = \sqrt{144} = 12$`, color: GREEN },
          ],
        },
        {
          say: r`The theorem also works the other way round: if three sides satisfy $c^2 = a^2 + b^2$, the triangle is definitely right-angled. Since ancient times, builders have made right angles using a rope marked in the ratio 3, 4, 5.`,
          board: [
            { type: 'write', text: 'Converse theorem:', color: BLUE },
            { type: 'write', text: r`$c^2 = a^2 + b^2 \Rightarrow \angle C = 90^\circ$` },
          ],
          check: {
            question: 'Which set of numbers are the sides of a right-angled triangle?',
            choices: ['$7, 24, 25$', '$4, 5, 6$', '$5, 6, 8$'],
            answerIndex: 0,
            explanation: r`$7^2 + 24^2 = 49 + 576 = 625 = 25^2$. For the others the equality fails: $16+25 \ne 36$, $25+36 \ne 64$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Find the hypotenuse of a right-angled triangle with legs $9$ and $12$.
\end{example}
\begin{solution}
$c = \sqrt{81 + 144} = \sqrt{225} = 15$.
\end{solution}
\begin{example}[the ladder]
The foot of a $5$ m ladder is $3$ m from the wall. How high does it reach?
\end{example}
\begin{solution}
The ladder is the hypotenuse: $h = \sqrt{5^2 - 3^2} = \sqrt{16} = 4$ m.
\end{solution}
\begin{example}
The diagonals of a rhombus are $12$ and $16$. Find its side.
\end{example}
\begin{solution}
The diagonals of a rhombus bisect each other at right angles. The right-angled triangle formed has legs $6$ and $8$: side $= \sqrt{36 + 64} = 10$.
\end{solution}
\begin{example}[exam level]
An isosceles triangle has equal sides $13$ and base $10$. Find the height to the base and the area of the triangle.
\end{example}
\begin{solution}
The height bisects the base: $5$ and $5$. $h = \sqrt{13^2 - 5^2} = \sqrt{144} = 12$, $A = \frac{1}{2}\cdot 10 \cdot 12 = 60$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples — from easy to hard. The first: legs 9 and 12. The squares are 81 and 144, their sum is 225, and its square root is 15. The hypotenuse is 15.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $a = 9,\ b = 12$`, color: BLUE },
            { type: 'write', text: r`$c = \sqrt{81 + 144} = \sqrt{225}$` },
            { type: 'write', text: '$c = 15$', color: GREEN },
          ],
        },
        {
          say: r`Now back to the ladder problem. The ladder is the hypotenuse, 5 metres; the distance from the wall is a leg, 3 metres. The height is the other leg: the square root of 25 minus 9, that is the square root of 16 — 4 metres. We've answered the question from the start of the lesson!`,
          board: [
            { type: 'write', text: '2) Ladder: $c = 5$, $a = 3$', color: BLUE },
            { type: 'write', text: r`$h = \sqrt{25 - 9} = \sqrt{16} = 4$ m`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third is a rhombus. The diagonals are 12 and 16. They cross, bisect each other and form a right angle. So the side of the rhombus is the hypotenuse of a triangle with legs 6 and 8. You calculate it!`,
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
            { type: 'write', text: '3) $d_1 = 12$, $d_2 = 16$ → legs $6$ and $8$' },
          ],
          check: {
            question: 'What is the side of a rhombus with diagonals 12 and 16?',
            choices: ['$10$', '$14$', '$20$', '$28$'],
            answerIndex: 0,
            explanation: r`The legs are half the diagonals: $6$ and $8$. Side $= \sqrt{36 + 64} = 10$.`,
          },
        },
        {
          say: r`And an exam-level problem. An isosceles triangle: the equal sides are 13 and the base is 10. The height bisects the base — 5 and 5. So the height is the square root of 169 minus 25, that is 12.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [5, -3],
                [0, 5],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [0, 5], to: [0, -3], color: RED },
            { type: 'write', text: r`4) $h = \sqrt{13^2 - 5^2} = \sqrt{144} = 12$` },
          ],
        },
        {
          say: r`Once we have the height, the area is easy: half of base times height — five times twelve, sixty. See? Even a tricky problem comes down to Pythagoras' theorem.`,
          board: [
            { type: 'write', text: r`$A = \frac{1}{2}\cdot 10 \cdot 12 = 60$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question:
              'An isosceles triangle has equal sides 10 and base 12. What is the height to the base?',
            choices: ['$8$', '$6$', r`$\sqrt{136}$`, '$4$'],
            answerIndex: 0,
            explanation: r`Half the base is $6$: $h = \sqrt{100 - 36} = \sqrt{64} = 8$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Adding the squares when finding a leg: if $c = 13$ and $a = 5$, then $b = \sqrt{169 + 25}$ is \emph{wrong}. A leg is shorter than the hypotenuse, so we \textbf{subtract}: $b = \sqrt{169 - 25} = 12$.
\end{remark}
\begin{remark}[Mistake 2]
Taking $\sqrt{a^2 + b^2} = a + b$. For example, $\sqrt{9 + 16} = \sqrt{25} = 5$, but $3 + 4 = 7$. A square root does not "split" over a sum.
\end{remark}
\begin{remark}[Mistake 3]
Using the theorem on any triangle. $c^2 = a^2 + b^2$ holds only in a \textbf{right-angled} triangle; first find where the right angle is.
\end{remark}`,
      steps: [
        {
          say: r`Now the mistakes students often make. The first: adding the squares even when finding a leg. Hypotenuse 13, leg 5 — people write the square root of 169 plus 25. That's wrong! A leg must be shorter than the hypotenuse, so we subtract.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$b = \sqrt{169 + 25}$ ✗`, color: RED },
            { type: 'write', text: r`$b = \sqrt{169 - 25} = 12$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Second mistake: splitting the square root over a sum. The square root of 9 plus 16 is 5, but 3 plus 4 is 7. You can't take the square root of each term separately.`,
          board: [
            { type: 'write', text: r`$\sqrt{9 + 16} = 5 \ne 3 + 4$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Third mistake: using the theorem on a triangle with no right angle. The theorem is only for right-angled triangles. Let's check: which working is correct?`,
          board: [{ type: 'write', text: r`Only if $\angle C = 90^\circ$!`, color: RED }],
          check: {
            question: 'The hypotenuse is 25 and one leg is 7. How do we find the other leg?',
            choices: [r`$\sqrt{625 - 49} = 24$`, r`$\sqrt{625 + 49}$`, '$25 - 7 = 18$'],
            answerIndex: 0,
            explanation: r`For a leg we subtract from the square of the hypotenuse: $\sqrt{625 - 49} = \sqrt{576} = 24$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item In a right-angled triangle $c^2 = a^2 + b^2$ ($c$ is the hypotenuse).
\item Hypotenuse: $c = \sqrt{a^2 + b^2}$; leg: $a = \sqrt{c^2 - b^2}$.
\item Converse theorem: if $c^2 = a^2 + b^2$, the triangle is right-angled.
\item The theorem is proved using similar triangles.
\end{itemize}
\textbf{Next topics:} the distance between two points on the coordinate plane $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$, trigonometry and the cosine rule — all of them rest on Pythagoras' theorem.`,
      steps: [
        {
          say: r`Let's sum up. In a right-angled triangle, the square of the hypotenuse equals the sum of the squares of the legs. To find the hypotenuse we add; to find a leg we subtract. And the converse theorem helps us check for a right angle.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: 'c^2 = a^2 + b^2' },
            { type: 'write', text: '$c$: add · a leg: subtract' },
            { type: 'write', text: r`Converse: $c^2 = a^2 + b^2 \Rightarrow 90^\circ$` },
          ],
        },
        {
          say: r`This theorem is the foundation for the next topics: the distance between points, trigonometry, the cosine rule. Now do your homework — 6 problems from easy to hard are waiting for you. Good luck!`,
          board: [
            { type: 'write', text: 'Next: the distance formula, trigonometry' },
            { type: 'formula', latex: r`d = \sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}` },
          ],
        },
      ],
    },
  ],
};
