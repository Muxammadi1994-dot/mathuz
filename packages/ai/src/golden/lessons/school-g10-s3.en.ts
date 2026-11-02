import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type P = [number, number];
/** A cube (or cuboid) in perspective: lower base ABCD, upper base A₁B₁C₁D₁. */
const V: Record<string, P> = {
  A: [-4, -4],
  B: [2, -4],
  C: [4, -2],
  D: [-2, -2],
  A1: [-4, 2],
  B1: [2, 2],
  C1: [4, 4],
  D1: [-2, 4],
};
const seg = (a: string, b: string, color?: string) => ({
  type: 'line' as const,
  from: V[a]!,
  to: V[b]!,
  color,
});
const NAMES: Record<string, string> = {
  A: 'A',
  B: 'B',
  C: 'C',
  D: 'D',
  A1: 'A₁',
  B1: 'B₁',
  C1: 'C₁',
  D1: 'D₁',
};
/** Visible edges are black, hidden ones (at vertex D) are grey. */
const cube = () => [
  ...[
    ['A', 'B'],
    ['B', 'C'],
    ['A', 'A1'],
    ['B', 'B1'],
    ['C', 'C1'],
    ['A1', 'B1'],
    ['B1', 'C1'],
    ['C1', 'D1'],
    ['D1', 'A1'],
  ].map(([a, b]) => seg(a!, b!)),
  ...[
    ['A', 'D'],
    ['D', 'C'],
    ['D', 'D1'],
  ].map(([a, b]) => seg(a!, b!, GRAY)),
  ...Object.keys(V).map((k) => ({ type: 'point' as const, at: V[k]!, label: NAMES[k]! })),
];

/** Grade 10. Parallel and perpendicular lines and planes in space, the theorem of three perpendiculars — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s3',
  locale: 'en',
  grade: 10,
  plan: {
    title: 'Solid geometry: parallel and perpendicular in space',
    objectives: [
      'Identify how two lines in space can be positioned (intersecting, parallel, skew)',
      'Apply the tests for a line parallel to a plane and for two parallel planes',
      'Know the test for a line perpendicular to a plane and the ideas of perpendicular, oblique line and projection',
      'Prove the theorem of three perpendiculars and use it to find distances',
      'Calculate distances and cross-section areas in a cube and a pyramid',
    ],
    prerequisites: [
      'Parallel lines in the plane',
      'Pythagoras’ theorem',
      'The midsegment of a triangle',
      'The ratio of areas of similar figures',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'From plane geometry to solid geometry',
        goal: 'Recall ideas from plane geometry and introduce the axioms of space',
        keyPoints: [
          'In a plane, two lines either intersect or are parallel',
          'Exactly one plane passes through three points not on one line',
          'A line with two points in a plane lies entirely in that plane',
        ],
        exampleIdeas: ['Why a three-legged stool never wobbles'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'They don’t meet, but they aren’t parallel',
        goal: 'Show a new situation in space — skew lines',
        keyPoints: [
          'In a room: an edge of the floor and an edge of the ceiling going another way',
          'In a cube: AB and CC₁',
          'The plane rule “if they don’t meet, they’re parallel” fails in space',
        ],
        exampleIdeas: ['AB and CC₁ do not meet, but are not parallel'],
      },
      {
        id: 'parallel',
        kind: 'define',
        title: 'Parallelism in space',
        goal: 'Parallel lines, a line parallel to a plane, parallel planes, and their tests',
        keyPoints: [
          'Parallel: lie in one plane and do not meet; skew: do not lie in one plane',
          'a ∥ b, b ⊂ α, a ⊄ α ⇒ a ∥ α',
          'Two intersecting lines of one plane parallel to another plane ⇒ the planes are parallel',
          'A third plane cuts two parallel planes along parallel lines',
        ],
        exampleIdeas: ['A₁B₁ ∥ (ABC)', '(ABC) ∥ (A₁B₁C₁)'],
      },
      {
        id: 'perpendicular',
        kind: 'theorem',
        title: 'A line perpendicular to a plane',
        goal: 'The perpendicularity test, perpendicular, oblique line and projection',
        keyPoints: [
          'Perpendicular to two intersecting lines in the plane ⇒ perpendicular to the plane',
          'AH is the perpendicular, AB is an oblique line, HB is its projection',
          'AB² = AH² + HB², the perpendicular is the shortest distance',
        ],
        exampleIdeas: ['AA₁ ⊥ (ABC), because AA₁ ⊥ AB and AA₁ ⊥ AD'],
      },
      {
        id: 'three-perp',
        kind: 'theorem',
        title: 'The theorem of three perpendiculars',
        goal: 'Prove the theorem and use it to find the distance from a point to a line',
        keyPoints: [
          'If a line a in the plane is perpendicular to the projection of an oblique line, it is perpendicular to the oblique line itself',
          'Proof: a ⊥ HB and a ⊥ SH ⇒ a ⊥ (SHB) ⇒ a ⊥ SB',
          'The converse also holds',
        ],
        exampleIdeas: ['SA ⊥ (ABCD), ABCD is a square ⇒ SB ⊥ BC'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'An algorithm for finding distances',
        goal: 'A plan for finding the distance from a point to a plane and from a point to a line',
        keyPoints: [
          'Point to plane: the length of the perpendicular',
          'Point to line: drop a perpendicular from the foot to the line in the plane, then use three perpendiculars',
          'In a cube, a face diagonal is a√2 and the space diagonal is a√3',
        ],
        exampleIdeas: ['a = 4: AC = 4√2, AC₁ = 4√3'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: midsegment → cross-section area → distance in a pyramid → point-to-line distance in a cube',
        keyPoints: [
          'In a tetrahedron, a midsegment is parallel to a plane',
          'A parallel cross-section area scales by k²',
          'A distance via three perpendiculars',
          'In a cube, the distance from A₁ to BD',
        ],
        exampleIdeas: [
          'DABC, AB = 10 → MN = 5, MN ∥ (ABC)',
          'Base area 36, section through the midpoint → 9',
          'SA = 4, a = 3 → SC = √34, d(S, BC) = 5',
          'Cube, a = 2: d(A₁, BD) = √6',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent logical and calculation mistakes',
        keyPoints: [
          'Thinking “if they don’t meet, they’re parallel”',
          'Thinking perpendicular to one line ⇒ perpendicular to the plane',
          'Multiplying the cross-section area by k (not k²)',
          'Taking a segment that is not perpendicular as the distance',
        ],
        exampleIdeas: ['Taking SC as the distance from S to BC'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull together the main tests and theorems',
        keyPoints: [
          'In space, two lines are intersecting, parallel or skew, and the tests for parallelism reduce a problem in space to parallel lines in a single plane.',
          'For a line to be perpendicular to a plane, it is enough that it is perpendicular to two intersecting lines in the plane, and the perpendicular is the shortest distance from a point to a plane.',
          'The theorem of three perpendiculars: if a line in the plane is perpendicular to the projection of an oblique line, it is perpendicular to the oblique line itself — the main tool for finding the distance from a point to a line.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Solid geometry} is the branch of geometry that studies figures in space. The basic figures are the point, the line and the \textbf{plane} (planes are denoted $\alpha$, $\beta$, or by three of their points, for example $(ABC)$).
\begin{property}[axioms of solid geometry]
\begin{enumerate}
\item Through three points not on one line there passes one and only one plane.
\item If two points of a line lie in a plane, then every point of the line lies in that plane.
\item If two planes have a common point, they intersect along a line through that point.
\end{enumerate}
\end{property}
\begin{remark}
In a plane, two lines either intersect or are parallel. In space, a third possibility appears.
\end{remark}`,
      steps: [
        {
          say: r`Hello everyone! Today we take geometry off the flat page and into space — this is solid geometry. Let's start with the basics: exactly one plane passes through three points that are not on one line. That's why a three-legged stool never wobbles, but a four-legged chair can.`,
          board: [
            { type: 'write', text: 'Axioms of solid geometry', color: BLUE },
            { type: 'write', text: '1) 3 points (not on a line) → 1 plane' },
            { type: 'write', text: '2) 2 points in the plane → line in the plane' },
            { type: 'write', text: '3) 2 planes meet → along a line' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`In a plane, two lines can be positioned in only two ways: they either intersect or are parallel. What do you think — is it the same in space? In a moment we'll take an example from our classroom.`,
          board: [
            { type: 'write', text: 'In a plane: intersect or parallel', color: GREEN },
            { type: 'write', text: 'In space: ... ?', color: RED },
          ],
          check: {
            question: 'Can a plane always be drawn through four points that are not on one line?',
            choices: ['No, not always', 'Yes, always', 'Only one plane'],
            answerIndex: 0,
            explanation:
              'Three points determine a plane, and the fourth may not lie in it (for example, the vertices of a tetrahedron).',
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Consider the cube $ABCDA_1B_1C_1D_1$ (or a room). $AB$ is an edge of the floor, $CC_1$ is the vertical edge in the corner between walls. They do not meet. But they are not parallel either: no plane passes through both of them.
\begin{definition}
Two lines that do not lie in one plane are called \textbf{skew} lines.
\end{definition}`,
      steps: [
        {
          say: r`Look, there's a cube on the board — just like our classroom. The lower base $ABCD$ is the floor and the upper base $A_1B_1C_1D_1$ is the ceiling. The grey lines are the edges at the back, hidden from us. Now look at edge $AB$ and edge $CC_1$.`,
          board: [{ type: 'newPage' }, ...cube(), seg('A', 'B', RED), seg('C', 'C1', RED)],
        },
        {
          say: r`$AB$ runs along the floor, and $CC_1$ is the vertical line in the corner. However far you extend them, they never meet. But they aren't parallel either — they go in different directions. That can't happen in a plane! Lines like these are called skew.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$AB \cap CC_1 = \varnothing$, but $AB \not\parallel CC_1$`,
              color: RED,
            },
            { type: 'write', text: 'Not in one plane → skew', color: BLUE },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. parallel (define) */
    {
      materialLatex: r`\begin{definition}
Two lines in space are:
\begin{itemize}
\item \textbf{intersecting} if they have exactly one common point;
\item \textbf{parallel} if they lie in one plane and do not meet;
\item \textbf{skew} if they do not lie in one plane.
\end{itemize}
A line and a plane with no common point are \textbf{parallel}; two planes with no common point are \textbf{parallel}.
\end{definition}
\begin{theorem}[test for a line parallel to a plane]
If a line $a$ not lying in the plane $\alpha$ is parallel to some line $b$ in that plane, then $a \parallel \alpha$.
\end{theorem}
\begin{theorem}[test for parallel planes]
If two intersecting lines of one plane are each parallel to a second plane, then the planes are parallel.
\end{theorem}
\begin{property}
A third plane cuts two parallel planes along parallel lines. Parallel segments between parallel planes are equal. A cross-section of a pyramid parallel to the base is similar to the base with scale factor $k = \frac{SA_1}{SA}$, and the ratio of the areas is $k^2$.
\end{property}
\begin{example}
In the cube, $A_1B_1 \parallel AB$ and $AB \subset (ABC)$, so $A_1B_1 \parallel (ABC)$. The intersecting lines $A_1B_1$ and $B_1C_1$ of the plane $(A_1B_1C_1)$ are parallel to $(ABC)$, so $(A_1B_1C_1) \parallel (ABC)$.
\end{example}`,
      steps: [
        {
          say: r`So in space two lines can be positioned in three ways: intersecting, parallel or skew. Notice: for lines to be parallel, "they don't meet" isn't enough — they must also lie in one plane. Find the edges of the cube that are skew to $AB$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Two lines in space:', color: BLUE },
            { type: 'write', text: '1) intersecting — 1 common point' },
            { type: 'write', text: '2) parallel — in 1 plane, do not meet' },
            { type: 'write', text: '3) skew — not in 1 plane' },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`How many edges of the cube are skew to edge $AB$?`,
            choices: ['$4$', '$3$', '$2$', '$6$'],
            answerIndex: 0,
            explanation: r`Parallel to $AB$: $DC$, $A_1B_1$, $D_1C_1$; intersecting: $AD$, $AA_1$, $BC$, $BB_1$. The remaining $4$ are skew: $CC_1$, $DD_1$, $A_1D_1$, $B_1C_1$.`,
          },
        },
        {
          say: r`Now a line and a plane. The test: if a line is parallel to some line in the plane, it is parallel to the plane itself. For example, edge $A_1B_1$ is parallel to $AB$, and $AB$ lies in the floor plane — so $A_1B_1$ is parallel to the floor.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            seg('A1', 'B1', RED),
            seg('A', 'B', BLUE),
            {
              type: 'write',
              text: r`$A_1B_1 \parallel AB \subset (ABC) \Rightarrow A_1B_1 \parallel (ABC)$`,
            },
          ],
        },
        {
          say: r`The test for planes asks for more: two intersecting lines of one plane must be parallel to the other plane. In the ceiling plane, $A_1B_1$ and $B_1C_1$ intersect and both are parallel to the floor — so the ceiling and the floor are parallel planes.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            seg('A1', 'B1', RED),
            seg('B1', 'C1', RED),
            {
              type: 'write',
              text: r`$A_1B_1, B_1C_1 \parallel (ABC) \Rightarrow (A_1B_1C_1) \parallel (ABC)$`,
            },
          ],
        },
        {
          say: r`One important property: a third plane cuts two parallel planes along parallel lines. From this it follows that a cross-section of a pyramid parallel to the base is similar to the base. If the lengths shrink by a factor of $k$, the area shrinks by $k^2$.`,
          board: [
            {
              type: 'write',
              text: r`$\alpha \parallel \beta$, $\gamma$ cuts them $\Rightarrow a \parallel b$`,
            },
            { type: 'write', text: r`Parallel section: $k = \frac{SA_1}{SA}$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{S_{\text{section}}}{S_{\text{base}}} = k^2`,
            },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 4. perpendicular (theorem) */
    {
      materialLatex: r`\begin{definition}
A line is \textbf{perpendicular to a plane} if it is perpendicular to every line in that plane.
\end{definition}
\begin{theorem}[test for perpendicularity]
If a line is perpendicular to two \emph{intersecting} lines in a plane, then it is perpendicular to the plane.
\end{theorem}
\begin{definition}
Let $AH$ be the perpendicular from the point $A$ to the plane $\alpha$ ($H$ is the foot of the perpendicular). If $B \in \alpha$, $B \ne H$, then $AB$ is an \textbf{oblique line} and $HB$ is its \textbf{projection}.
\end{definition}
\begin{property}
$\triangle AHB$ is right-angled, so $AB^2 = AH^2 + HB^2$ and $AH < AB$: the perpendicular is the shortest distance from a point to a plane.
\end{property}
\begin{example}
In the cube, $AA_1 \perp AB$ and $AA_1 \perp AD$; $AB$ and $AD$ intersect, so $AA_1 \perp (ABC)$.
\end{example}`,
      steps: [
        {
          say: r`Now perpendicularity. By definition, a line is perpendicular to a plane if it is perpendicular to every line in the plane. We can't check them all, so here's the test: it's enough to be perpendicular to two intersecting lines. In the cube, edge $AA_1$ is perpendicular to both $AB$ and $AD$.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            seg('A', 'A1', RED),
            seg('A', 'B', BLUE),
            seg('A', 'D', BLUE),
            { type: 'angle', vertex: V.A!, a: V.B!, b: V.A1! },
            {
              type: 'write',
              text: r`$AA_1 \perp AB$, $AA_1 \perp AD \Rightarrow AA_1 \perp (ABC)$`,
            },
          ],
        },
        {
          say: r`Now three important names. $AH$, dropped from the point $A$ above the plane, is the perpendicular. If we join $A$ to another point $B$ in the plane, $AB$ is an oblique line and $HB$ is its projection. Together they form a right triangle.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -5],
                [3, -5],
                [7, 0],
                [-3, 0],
              ],
            },
            { type: 'point', at: [-6, -4.3], label: 'α' },
            { type: 'line', from: [-1, 5], to: [-1, -2.5], color: RED },
            { type: 'line', from: [-1, 5], to: [3, -2.5], color: BLUE },
            { type: 'line', from: [-1, -2.5], to: [3, -2.5], color: GREEN },
            { type: 'point', at: [-1, 5], label: 'A' },
            { type: 'point', at: [-1, -2.5], label: 'H' },
            { type: 'point', at: [3, -2.5], label: 'B' },
          ],
        },
        {
          say: r`By Pythagoras, the square of the oblique line equals the sum of the squares of the perpendicular and the projection. So the oblique line is always longer than the perpendicular: the perpendicular is the shortest distance from a point to a plane. Check it: if the perpendicular is 4 and the projection is 3, how long is the oblique line?`,
          board: [
            { type: 'write', text: r`$AH$ — perpendicular, $AB$ — oblique`, color: RED },
            { type: 'write', text: r`$HB$ — projection of the oblique line`, color: GREEN },
            { type: 'formula', latex: r`AB^2 = AH^2 + HB^2` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`If $AH = 4$ and $HB = 3$, how long is the oblique line $AB$?`,
            choices: ['$5$', '$7$', r`$\sqrt{7}$`, '$1$'],
            answerIndex: 0,
            explanation: r`$AB = \sqrt{4^2 + 3^2} = \sqrt{25} = 5$.`,
          },
        },
      ],
    },
    /* 5. three perpendiculars (theorem) */
    {
      materialLatex: r`\begin{theorem}[of three perpendiculars]
Let $SH \perp \alpha$, let $SB$ be an oblique line and $HB$ its projection, and let the line $a \subset \alpha$ pass through $B$. If $a \perp HB$, then $a \perp SB$. Conversely, if $a \perp SB$, then $a \perp HB$.
\end{theorem}
\begin{proof}
$SH \perp \alpha$, so $SH \perp a$. By hypothesis $a \perp HB$. $SH$ and $HB$ are intersecting lines in the plane $(SHB)$, so by the test $a \perp (SHB)$. $SB$ lies in this plane, so $a \perp SB$. The converse is proved in the same way: from $a \perp SB$ and $a \perp SH$ we get $a \perp (SHB)$, so $a \perp HB$.
\end{proof}
\begin{remark}
The name comes from the three perpendiculars: $SH \perp \alpha$, $HB \perp a$, $SB \perp a$. The theorem lets us find the distance from a point to a line in a plane: the distance from $S$ to $a$ equals $SB$.
\end{remark}`,
      steps: [
        {
          say: r`Now the main theorem of today's lesson. There's a point $S$ above the plane; $SH$ is the perpendicular, $SB$ is an oblique line and $HB$ is its projection. In the plane we draw a line $a$ through $B$. The theorem: if $a$ is perpendicular to the projection, it is also perpendicular to the oblique line itself!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -5],
                [3, -5],
                [7, 0],
                [-3, 0],
              ],
            },
            { type: 'line', from: [-1, 5], to: [-1, -2.5], color: RED },
            { type: 'line', from: [-1, 5], to: [3, -2.5], color: BLUE },
            { type: 'line', from: [-1, -2.5], to: [3, -2.5], color: GREEN },
            { type: 'line', from: [1.4, -4.5], to: [4.6, -0.5] },
            { type: 'point', at: [-1, 5], label: 'S' },
            { type: 'point', at: [-1, -2.5], label: 'H' },
            { type: 'point', at: [3, -2.5], label: 'B' },
            { type: 'point', at: [4.6, -0.5], label: 'a' },
          ],
        },
        {
          say: r`The proof is short and neat. $SH$ is perpendicular to the plane, so it is perpendicular to $a$, which lies in the plane. By hypothesis $a \perp HB$. So $a$ is perpendicular to two intersecting lines, $SH$ and $HB$, which means it is perpendicular to the plane $(SHB)$. $SB$ lies in that plane — done.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Proof', color: BLUE },
            { type: 'write', text: r`$SH \perp \alpha \Rightarrow SH \perp a$` },
            { type: 'write', text: r`$a \perp HB$ (given)` },
            { type: 'write', text: r`$\Rightarrow a \perp (SHB)$ (test)` },
            { type: 'write', text: r`$SB \subset (SHB) \Rightarrow a \perp SB$`, color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The converse is true as well: if $a$ is perpendicular to the oblique line, it is also perpendicular to the projection. And the name comes from the three perpendiculars: $SH$ to the plane, and $HB$ and $SB$ to $a$. Now check: without which condition can't we use the theorem?`,
          board: [
            {
              type: 'write',
              text: r`$SH \perp \alpha$, $\ HB \perp a \iff SB \perp a$`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
          check: {
            question: 'Which condition is essential in the theorem of three perpendiculars?',
            choices: [
              'The line a must lie in the plane α',
              'The line a must be parallel to SH',
              'The oblique line SB must be shorter than SH',
            ],
            answerIndex: 0,
            explanation:
              'In the proof, to get SH ⊥ a, the line a must lie in the plane. An oblique line is always longer than the perpendicular.',
          },
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}[finding distances]
\begin{enumerate}
\item The distance from a point to a plane is the length of the perpendicular to the plane.
\item The distance from a point $S$ to a line $a$ in a plane: find the projection $H$ of $S$, then in the plane drop $HB \perp a$; by the theorem of three perpendiculars $SB \perp a$, and the distance is $SB = \sqrt{SH^2 + HB^2}$.
\end{enumerate}
\end{rule}
\begin{property}
In a cube with edge $a$, a face diagonal is $a\sqrt{2}$ and the space diagonal is $a\sqrt{3}$: $AC_1^2 = AC^2 + CC_1^2 = 2a^2 + a^2 = 3a^2$ ($CC_1 \perp (ABC)$, so $CC_1 \perp AC$).
\end{property}`,
      steps: [
        {
          say: r`Now the algorithm. From a point to a plane, the distance is the perpendicular. From a point to a line: first project the point onto the plane, then in the plane drop a perpendicular from the projection to the line, and the theorem of three perpendiculars does the rest.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Distance: point to line', color: BLUE },
            { type: 'write', text: r`1) $SH \perp \alpha$ — projection $H$` },
            { type: 'write', text: r`2) in the plane, $HB \perp a$` },
            { type: 'write', text: r`3) three perpendiculars: $SB \perp a$` },
            { type: 'formula', latex: r`d(S, a) = SB = \sqrt{SH^2 + HB^2}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Two formulas you'll need most often in a cube. A face diagonal is the diagonal of a square, $a\sqrt{2}$. The space diagonal $AC_1$: $CC_1$ is perpendicular to the base, so it is perpendicular to $AC$ — and Pythagoras gives $a\sqrt{3}$.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            seg('A', 'C', BLUE),
            seg('A', 'C1', RED),
            { type: 'write', text: r`$AC = a\sqrt{2}$, $\ AC_1^2 = 2a^2 + a^2$` },
            { type: 'write', text: r`$AC_1 = a\sqrt{3}$`, color: GREEN },
          ],
          check: {
            question: r`A cube has edge $4$. How long is its space diagonal?`,
            choices: [r`$4\sqrt{3}$`, r`$4\sqrt{2}$`, '$12$', '$8$'],
            answerIndex: 0,
            explanation: r`$d = a\sqrt{3} = 4\sqrt{3}$, because $d^2 = 16 + 16 + 16 = 48$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
In the tetrahedron $DABC$, $M$ and $N$ are the midpoints of the edges $DA$ and $DB$, and $AB = 10$. Find $MN$ and prove that $MN \parallel (ABC)$.
\end{example}
\begin{solution}
$MN$ is a midsegment of $\triangle DAB$: $MN = \frac{1}{2}AB = 5$ and $MN \parallel AB$. $AB \subset (ABC)$, $MN \not\subset (ABC)$, so by the test $MN \parallel (ABC)$.
\end{solution}
\begin{example}
The base of a pyramid has area $36$. A cross-section parallel to the base is drawn through the midpoint of the height. Find the area of the cross-section.
\end{example}
\begin{solution}
$k = \frac{1}{2}$, and the ratio of the areas is $k^2 = \frac{1}{4}$: $S = 36 \cdot \frac{1}{4} = 9$.
\end{solution}
\begin{example}
$SA \perp (ABCD)$, $ABCD$ is a square with side $3$, $SA = 4$. Find $SC$ and the distance from $S$ to $BC$.
\end{example}
\begin{solution}
$AC = 3\sqrt{2}$, $SC = \sqrt{16 + 18} = \sqrt{34}$. $AB \perp BC$, and $AB$ is the projection of the oblique line $SB$, so by the theorem of three perpendiculars $SB \perp BC$. The distance is $SB = \sqrt{16 + 9} = 5$.
\end{solution}
\begin{example}[exam level]
In the cube $ABCDA_1B_1C_1D_1$ with edge $2$, find the distance from the point $A_1$ to the line $BD$.
\end{example}
\begin{solution}
Let $O$ be the centre of the square $ABCD$. The diagonals of a square are perpendicular: $AO \perp BD$. $AA_1 \perp (ABC)$, and $AO$ is the projection of the oblique line $A_1O$, so $A_1O \perp BD$. $AO = \frac{2\sqrt{2}}{2} = \sqrt{2}$, $A_1O = \sqrt{AA_1^2 + AO^2} = \sqrt{4 + 2} = \sqrt{6}$.
\end{solution}`,
      steps: [
        {
          say: r`Now some examples. First, the tetrahedron $DABC$, where $M$ and $N$ are the midpoints of $DA$ and $DB$. $MN$ is a midsegment of triangle $DAB$: it is half of $AB$ and parallel to it. And $AB$ lies in the base plane, so $MN$ is parallel to the base plane.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-5, -4], to: [4, -4] },
            { type: 'line', from: [4, -4], to: [1, -1] },
            { type: 'line', from: [-5, -4], to: [1, -1], color: GRAY },
            { type: 'line', from: [-1, 5], to: [-5, -4] },
            { type: 'line', from: [-1, 5], to: [4, -4] },
            { type: 'line', from: [-1, 5], to: [1, -1] },
            { type: 'line', from: [-3, 0.5], to: [1.5, 0.5], color: RED },
            { type: 'point', at: [-5, -4], label: 'A' },
            { type: 'point', at: [4, -4], label: 'B' },
            { type: 'point', at: [1, -1], label: 'C' },
            { type: 'point', at: [-1, 5], label: 'D' },
            { type: 'point', at: [-3, 0.5], label: 'M' },
            { type: 'point', at: [1.5, 0.5], label: 'N' },
            {
              type: 'write',
              text: r`$MN = \frac{1}{2}AB = 5$, $\ MN \parallel AB \Rightarrow MN \parallel (ABC)$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Second: the base area is 36, and the section goes through the midpoint of the height, parallel to the base. Lengths are halved, so the area is divided by four: nine. Not eighteen — that's a classic trap!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $S_{\text{base}} = 36$, $\ k = \frac{1}{2}$`, color: BLUE },
            {
              type: 'write',
              text: r`$S_{\text{section}} = 36 \cdot \left(\frac{1}{2}\right)^2 = 9$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`A cross-section parallel to the base is drawn $\frac{1}{3}$ of the way down the height from the apex of a pyramid. The base area is $45$. What is the area of the cross-section?`,
            choices: ['$5$', '$15$', '$9$', '$20$'],
            answerIndex: 0,
            explanation: r`$k = \frac{1}{3}$, $k^2 = \frac{1}{9}$: $45 \cdot \frac{1}{9} = 5$.`,
          },
        },
        {
          say: r`Third: $SA$ is perpendicular to the plane of the square, $SA = 4$, and the side of the square is 3. Finding $SC$ is easy: $AC = 3\sqrt{2}$, then Pythagoras. Now the distance from $S$ to $BC$. $AB$ is the projection of the oblique line $SB$, and $AB \perp BC$. By three perpendiculars, $SB \perp BC$!`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-4, -4], to: [2, -4] },
            { type: 'line', from: [2, -4], to: [4, -1] },
            { type: 'line', from: [4, -1], to: [-2, -1], color: GRAY },
            { type: 'line', from: [-2, -1], to: [-4, -4], color: GRAY },
            { type: 'line', from: [-4, 4], to: [-4, -4], color: RED },
            { type: 'line', from: [-4, 4], to: [2, -4], color: GREEN },
            { type: 'line', from: [-4, 4], to: [4, -1] },
            { type: 'line', from: [-4, 4], to: [-2, -1], color: GRAY },
            { type: 'point', at: [-4, -4], label: 'A' },
            { type: 'point', at: [2, -4], label: 'B' },
            { type: 'point', at: [4, -1], label: 'C' },
            { type: 'point', at: [-2, -1], label: 'D' },
            { type: 'point', at: [-4, 4], label: 'S' },
          ],
        },
        {
          say: r`Let's calculate. $SC$ is the square root of thirty-four. The distance is $SB$: $16 + 9 = 25$, so it's five. Careful: $SC$ also reaches $BC$, but it isn't perpendicular to $BC$ — so it's not the distance.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $SA = 4$, $AB = 3$`, color: BLUE },
            { type: 'write', text: r`$SC = \sqrt{SA^2 + AC^2} = \sqrt{16 + 18} = \sqrt{34}$` },
            { type: 'write', text: r`$AB \perp BC \Rightarrow SB \perp BC$ (3 perp.)` },
            { type: 'write', text: r`$d(S, BC) = SB = \sqrt{16 + 9} = 5$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Exam level: in a cube with edge 2, find the distance from $A_1$ to the diagonal $BD$. Let $O$ be the centre of the base. The diagonals of a square are perpendicular: $AO \perp BD$. $AO$ is the projection of the oblique line $A_1O$, so by three perpendiculars $A_1O \perp BD$.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            seg('B', 'D', RED),
            { type: 'line', from: V.A!, to: [0, -3], color: BLUE },
            { type: 'line', from: V.A1!, to: [0, -3], color: GREEN },
            { type: 'point', at: [0, -3], label: 'O' },
          ],
        },
        {
          say: r`Let's calculate: $AO$ is half the diagonal, $\frac{2\sqrt{2}}{2} = \sqrt{2}$. From the right triangle $AA_1O$, $A_1O = \sqrt{4 + 2} = \sqrt{6}$. See how a whole tricky 3D problem was solved with one theorem and one Pythagoras.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $AO \perp BD \Rightarrow A_1O \perp BD$`, color: BLUE },
            { type: 'write', text: r`$AO = \frac{AC}{2} = \frac{2\sqrt{2}}{2} = \sqrt{2}$` },
            { type: 'write', text: r`$A_1O = \sqrt{AA_1^2 + AO^2} = \sqrt{4 + 2}$` },
            { type: 'write', text: r`$d(A_1, BD) = \sqrt{6}$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`In a cube with edge $a$, what is the distance from $A_1$ to $BD$?`,
            choices: [
              r`$\frac{a\sqrt{6}}{2}$`,
              r`$a\sqrt{2}$`,
              r`$a\sqrt{3}$`,
              r`$\frac{a\sqrt{3}}{2}$`,
            ],
            answerIndex: 0,
            explanation: r`$A_1O^2 = a^2 + \frac{a^2}{2} = \frac{3a^2}{2}$, $A_1O = a\sqrt{\frac{3}{2}} = \frac{a\sqrt{6}}{2}$. For $a = 2$ this is $\sqrt{6}$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Assuming that "lines that do not meet are parallel". In space they may be skew ($AB$ and $CC_1$ in the cube).
\end{remark}
\begin{remark}[Mistake 2]
Assuming that a line perpendicular to \emph{one} line in a plane is perpendicular to the plane. For example, in the cube $A_1B \perp BC$, but $A_1B$ is not perpendicular to the base plane. The test needs two \emph{intersecting} lines.
\end{remark}
\begin{remark}[Mistake 3]
Multiplying the area of a parallel cross-section by $k$: the area changes by a factor of $k^2$.
\end{remark}
\begin{remark}[Mistake 4]
Taking a segment that is not perpendicular as the distance from a point to a line: in the example above, $SC = \sqrt{34}$ is not the distance from $S$ to $BC$; the distance is $SB = 5$.
\end{remark}`,
      steps: [
        {
          say: r`Common mistakes. The first is a habit from plane geometry: "if they don't meet, they're parallel". In space there's a third option — skew. The second: being perpendicular to one line isn't enough. In the cube, the diagonal $A_1B$ is perpendicular to $BC$, but it is slanted to the base plane.`,
          board: [
            { type: 'newPage' },
            ...cube(),
            seg('A1', 'B', RED),
            seg('B', 'C', BLUE),
            { type: 'write', text: r`$A_1B \perp BC$, but $A_1B \not\perp (ABC)$`, color: RED },
          ],
        },
        {
          say: r`The third mistake is with areas: if lengths are halved, the area is divided by four, not by two. The fourth is about distance: taking $SC$ as the distance from $S$ to $BC$. Distance is always measured along a perpendicular!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$S_{\text{section}} = k \cdot S$ ✗ $\quad k^2 \cdot S$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`$d(S, BC) = SC = \sqrt{34}$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$d(S, BC) = SB = 5$ ✓ (since $SB \perp BC$)`,
              color: GREEN,
            },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`$SA \perp (ABC)$, $\angle ACB = 90^\circ$. Which segment is the distance from $S$ to $BC$?`,
            choices: ['$SC$', '$SB$', '$SA$', '$AB$'],
            answerIndex: 0,
            explanation: r`$AC \perp BC$, and $AC$ is the projection of the oblique line $SC$, so by the theorem of three perpendiculars $SC \perp BC$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Two lines in space: intersecting, parallel or skew.
\item $a \parallel b \subset \alpha$, $a \not\subset \alpha \Rightarrow a \parallel \alpha$; two intersecting lines of one plane parallel to another plane $\Rightarrow$ the planes are parallel; a parallel cross-section's area scales by $k^2$.
\item Perpendicular to two intersecting lines $\Rightarrow$ perpendicular to the plane; $AB^2 = AH^2 + HB^2$.
\item Theorem of three perpendiculars: $a \perp HB \iff a \perp SB$.
\end{itemize}
\textbf{Next topics:} dihedral angles, the angle between a line and a plane, polyhedra.`,
      steps: [
        {
          say: r`Let's sum up. In space, lines can be positioned in three ways, and skew lines are the new case. The tests for parallel and perpendicular reduce a problem in space to lines in a plane. And the main tool is the theorem of three perpendiculars.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'intersecting / parallel / skew' },
            {
              type: 'write',
              text: r`$a \perp b, c$ (intersecting) $\Rightarrow a \perp \alpha$`,
            },
            { type: 'write', text: r`$AB^2 = AH^2 + HB^2$` },
            { type: 'write', text: r`$a \perp HB \iff a \perp SB$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`For distance problems the plan is simple: projection, a perpendicular in the plane, three perpendiculars, Pythagoras. Next lesson we'll study the angle between a line and a plane — and it is defined through a projection too. Good luck!`,
          board: [
            { type: 'write', text: 'projection → perpendicular → Pythagoras', color: GREEN },
            { type: 'underline', color: GREEN },
            { type: 'write', text: 'Next: the angle between a line and a plane' },
          ],
        },
      ],
    },
  ],
};
