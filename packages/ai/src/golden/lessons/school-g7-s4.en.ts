import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 7. Basics of geometry: segments and angles, parallel lines, the angle sum of a triangle, congruence tests — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s4',
  locale: 'en',
  grade: 7,
  plan: {
    title: 'Basics of geometry: angles, triangles and congruence',
    objectives: [
      'Tell apart a point, a line, a ray, a segment and the types of angles',
      'Find an unknown angle using the properties of adjacent and vertical angles',
      'Find the angles formed when a transversal crosses two parallel lines',
      'Prove the angle sum theorem for a triangle and calculate an exterior angle',
      'Apply the three tests for congruent triangles',
    ],
    prerequisites: [
      'Measuring with a ruler and a protractor',
      'Linear equations in one unknown',
      'Degrees as a measure of angles',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: points, lines and segments',
        goal: 'Refresh the basic figures and the rule for adding segments',
        keyPoints: [
          'A line is infinite, a ray is infinite in one direction, a segment has two endpoints',
          'If B lies between A and C, then AC = AB + BC',
        ],
        exampleIdeas: ['AB = 7, BC = 5 → AC = 12'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this? Measuring without a protractor',
        goal: 'Show that knowing one angle lets us find the others by reasoning',
        keyPoints: [
          'Two crossing streets: one angle is known',
          'We find the other three without measuring',
        ],
        exampleIdeas: ['An angle of 50° → 130°, 50°, 130°'],
      },
      {
        id: 'angles',
        kind: 'define',
        title: 'Angles: types, adjacent and vertical angles',
        goal: 'Types of angles, the sum of adjacent angles and a proof that vertical angles are equal',
        keyPoints: [
          'Acute < 90°, right = 90°, obtuse > 90°, straight = 180°',
          'Adjacent angles add up to 180°',
          'Vertical angles are equal (proof)',
          'An angle bisector divides an angle into two equal parts',
        ],
        exampleIdeas: ['50° → 130°', 'vertical: 72° → 72°'],
      },
      {
        id: 'parallel',
        kind: 'theorem',
        title: 'Parallel lines and a transversal',
        goal: 'Properties of corresponding, alternate interior and co-interior angles',
        keyPoints: [
          'Corresponding angles are equal',
          'Alternate interior angles are equal',
          'Co-interior angles add up to 180°',
        ],
        exampleIdeas: ['65° → 65°, 115°'],
      },
      {
        id: 'angle-sum',
        kind: 'theorem',
        title: 'The angle sum of a triangle',
        goal: 'Prove ∠A + ∠B + ∠C = 180° with a parallel line, and the exterior angle property',
        keyPoints: [
          'A line through a vertex parallel to the opposite side',
          'Alternate interior angles → a straight angle',
          'An exterior angle = the sum of the two interior angles not adjacent to it',
        ],
        exampleIdeas: ['47° and 68° → 65°', 'A = 50°, B = 60° → exterior angle at C = 110°'],
      },
      {
        id: 'congruence',
        kind: 'theorem',
        title: 'Tests for congruent triangles',
        goal: 'State the SAS, ASA and SSS tests clearly and tell them apart',
        keyPoints: [
          'Test 1 (SAS): two sides and the angle between them',
          'Test 2 (ASA): a side and the two angles on it',
          'Test 3 (SSS): all three sides',
          'Three equal angles are not enough',
        ],
        exampleIdeas: ['AB = DE, ∠A = ∠D, ∠B = ∠E → ASA'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A staircase: adjacent angles → parallel lines → ratio → congruence → bisectors',
        keyPoints: [
          'Adjacent angles that differ by 40°',
          'Angles in the ratio 2 : 3 : 4',
          'Segments bisect each other → AC = BD',
          'The angle between two angle bisectors',
        ],
        exampleIdeas: [
          '70° and 110°',
          '40°, 60°, 80°',
          'SAS, vertical angles',
          'A = 50°, B = 70° → 120°',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they are wrong',
        keyPoints: [
          'Treating vertical angles as adjacent and setting their sum to 180°',
          'Mixing up an exterior angle with an interior angle',
          'Using SAS when the angle is not between the two sides',
        ],
        exampleIdeas: ['x + 72 = 180 ✗', 'exterior 110° ≠ 70°'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the key ideas together and link them to the next topics',
        keyPoints: [
          'Adjacent angles add up to 180°, vertical angles are equal, and with parallel lines alternate interior angles are equal.',
          'The angles of any triangle add up to 180°, and an exterior angle equals the sum of the two interior angles not adjacent to it.',
          'Triangles are congruent by SAS, ASA or SSS; this is the foundation for the next topics — isosceles triangles, similarity and the Pythagorean theorem.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The basic figures of geometry are the \textbf{point}, the \textbf{line}, the \textbf{ray} and the \textbf{segment}.
\begin{itemize}
\item A line goes on forever in both directions.
\item A ray starts at a point and goes on forever in one direction.
\item A segment has two endpoints, so its length can be measured.
\end{itemize}
\begin{property}
If point $B$ lies between points $A$ and $C$, then $AC = AB + BC$.
\end{property}
The \emph{midpoint} of a segment divides it into two equal segments.
\begin{example}
Point $B$ lies on segment $AC$, $AB = 7$, $BC = 5$. Then $AC = 7 + 5 = 12$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we're working with the most basic ideas in geometry: segments, angles and triangles. First I'll draw a line on the board and mark three points on it: A, B and C.`,
          board: [
            { type: 'write', text: 'Lines, points and segments', color: BLUE },
            { type: 'line', from: [-7, 0], to: [7, 0] },
            { type: 'point', at: [-5, 0], label: 'A' },
            { type: 'point', at: [1, 0], label: 'B' },
            { type: 'point', at: [5, 0], label: 'C' },
          ],
        },
        {
          say: r`Look, point B lies between A and C. So segment AC is made of two pieces: AB and BC. That's why the lengths add up: $AC = AB + BC$.`,
          board: [
            { type: 'write', text: 'If $B$ lies between $A$ and $C$:' },
            { type: 'formula', latex: r`AC = AB + BC` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. Segment AB is 7 and segment BC is 5. How long is segment AC? Think about it and choose your answer.`,
          board: [],
          check: {
            question: r`Point $B$ lies on segment $AC$, $AB = 7$, $BC = 5$. $AC = ?$`,
            choices: ['$12$', '$2$', '$35$'],
            answerIndex: 0,
            explanation: r`$B$ lies in between, so the pieces add up: $AC = 7 + 5 = 12$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Two straight streets cross at a junction and form four angles. We know that one of them is $50^\circ$.
\begin{example}
Can we find the other three angles without a protractor?
\end{example}
Yes! Geometry teaches us to \emph{reason} rather than just measure: if we know how angles are related, one measurement gives us all the others.`,
      steps: [
        {
          say: r`Now a question. Two streets cross at a junction and make four angles. The architect measured only one angle — it's 50 degrees. Can we find the other three without measuring?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Junction: one angle is $50^\circ$`, color: BLUE },
            { type: 'line', from: [-6, 0], to: [6, 0] },
            { type: 'line', from: [-4, -5], to: [4, 5] },
            { type: 'angle', vertex: [0, 0], a: [6, 0], b: [4, 5] },
          ],
        },
        {
          say: r`The answer is yes, we can! All we need is to know the rules connecting angles. Today we'll learn these rules, and by the end we'll reach some important theorems about triangles.`,
          board: [
            { type: 'write', text: 'One angle → the rest by reasoning', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. angles */
    {
      materialLatex: r`\begin{definition}
Two rays starting from the same point form an \textbf{angle}; the point is the vertex of the angle, and the rays are its arms.
\end{definition}
Types of angles: \textbf{acute} ($< 90^\circ$), \textbf{right} ($= 90^\circ$), \textbf{obtuse} ($> 90^\circ$), \textbf{straight} ($= 180^\circ$).
\begin{definition}
Two angles that share one arm, while their other two arms form a straight line, are called \textbf{adjacent angles} (on a straight line). When two lines intersect, the angles opposite each other are called \textbf{vertical angles}.
\end{definition}
\begin{theorem}
Adjacent angles add up to $180^\circ$. Vertical angles are equal.
\end{theorem}
\begin{proof}
Together, adjacent angles make a straight angle, so their sum is $180^\circ$.
Let $\angle 1$ and $\angle 3$ be vertical angles. Both are adjacent to $\angle 2$: $\angle 1 + \angle 2 = 180^\circ$ and $\angle 3 + \angle 2 = 180^\circ$. Hence $\angle 1 = 180^\circ - \angle 2 = \angle 3$.
\end{proof}
\begin{definition}
The ray that divides an angle into two equal angles is called the \textbf{angle bisector}.
\end{definition}`,
      steps: [
        {
          say: r`An angle is two rays coming out of one point. An angle smaller than 90 degrees is acute, 90 degrees is a right angle, bigger than 90 is obtuse, and 180 degrees is a straight angle. The arms of a straight angle form one straight line.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Acute $< 90^\circ$, right $= 90^\circ$`, color: BLUE },
            { type: 'write', text: r`Obtuse $> 90^\circ$, straight $= 180^\circ$`, color: BLUE },
          ],
        },
        {
          say: r`Now look: a line and a ray coming out of it. We get two angles that share one arm. These are adjacent angles. Together they fill a straight angle, so they add up to 180 degrees.`,
          board: [
            { type: 'line', from: [-6, -2], to: [6, -2] },
            { type: 'line', from: [0, -2], to: [3, 3] },
            { type: 'angle', vertex: [0, -2], a: [6, -2], b: [3, 3] },
            { type: 'angle', vertex: [0, -2], a: [3, 3], b: [-6, -2] },
            { type: 'write', text: r`$\angle 1 + \angle 2 = 180^\circ$ (adjacent)`, color: RED },
          ],
        },
        {
          say: r`When two lines cross, they make four angles. The ones opposite each other are vertical angles. Let's prove it: angle 1 and angle 3 are both adjacent to angle 2. So each of them equals 180 minus angle 2 — which means they're equal!`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-6, -3], to: [6, 3] },
            { type: 'line', from: [-6, 3], to: [6, -3] },
            { type: 'angle', vertex: [0, 0], a: [6, 3], b: [6, -3] },
            { type: 'angle', vertex: [0, 0], a: [-6, -3], b: [-6, 3] },
            { type: 'write', text: r`$\angle 1 = 180^\circ - \angle 2 = \angle 3$` },
            { type: 'write', text: 'Vertical angles are equal', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now back to the junction. One angle was 50 degrees. The angle adjacent to it is 130 degrees, and the vertical angle is 50 degrees again. There they are, all four angles: 50, 130, 50, 130. Now you try.`,
          board: [
            { type: 'write', text: r`$50^\circ,\ 130^\circ,\ 50^\circ,\ 130^\circ$`, color: GREEN },
          ],
          check: {
            question: r`Two lines intersect and one of the angles is $72^\circ$. What is the vertical angle to it?`,
            choices: [r`$72^\circ$`, r`$108^\circ$`, r`$18^\circ$`],
            answerIndex: 0,
            explanation: r`Vertical angles are equal: $72^\circ$. $108^\circ$ is the adjacent angle ($180^\circ - 72^\circ$).`,
          },
        },
      ],
    },
    /* 4. parallel */
    {
      materialLatex: r`When a third line — a \textbf{transversal} — crosses two parallel lines, eight angles are formed.
\begin{theorem}
When a transversal crosses two parallel lines:
\begin{enumerate}
\item \textbf{corresponding angles} are equal;
\item \textbf{alternate interior angles} are equal;
\item \textbf{co-interior angles} (same-side interior angles) add up to $180^\circ$.
\end{enumerate}
\end{theorem}
The converse is also true: if alternate interior angles are equal, the lines are parallel.
\begin{example}
$a \parallel b$, and the transversal makes a $65^\circ$ angle with $a$. The alternate interior angle to it is $65^\circ$, and the co-interior angle is $180^\circ - 65^\circ = 115^\circ$.
\end{example}`,
      steps: [
        {
          say: r`Now I'll draw two parallel lines, a and b. A third line — a transversal — crosses them both. The angles it makes also follow strict rules.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a \parallel b$, $c$ is a transversal`, color: BLUE },
            { type: 'line', from: [-7, 2], to: [7, 2] },
            { type: 'line', from: [-7, -2], to: [7, -2] },
            { type: 'line', from: [-4, -5], to: [4, 5], color: RED },
            { type: 'point', at: [6, 2], label: 'a' },
            { type: 'point', at: [6, -2], label: 'b' },
          ],
        },
        {
          say: r`Look: angles in the same position at the top crossing and at the bottom crossing are corresponding angles, and they're equal. Angles between the lines, on opposite sides of the transversal, are alternate interior angles — they're equal too. And interior angles on the same side add up to 180 degrees.`,
          board: [
            { type: 'angle', vertex: [1.6, 2], a: [7, 2], b: [4, 5] },
            { type: 'angle', vertex: [-1.6, -2], a: [7, -2], b: [1.6, 2] },
            { type: 'angle', vertex: [1.6, 2], a: [-7, 2], b: [-1.6, -2] },
            { type: 'write', text: 'Corresponding angles are equal' },
            { type: 'write', text: 'Alternate interior angles are equal' },
            { type: 'write', text: r`Co-interior angles: sum $180^\circ$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`An example: the transversal makes a 65 degree angle with line a. The alternate interior angle to it is also 65 degrees. What about the co-interior angle? You work it out.`,
          board: [{ type: 'write', text: r`Given: $65^\circ$`, color: BLUE }],
          check: {
            question: r`$a \parallel b$. An angle formed with the transversal is $65^\circ$. What is the co-interior angle to it?`,
            choices: [r`$115^\circ$`, r`$65^\circ$`, r`$25^\circ$`, r`$130^\circ$`],
            answerIndex: 0,
            explanation: r`Co-interior angles add up to $180^\circ$: $180^\circ - 65^\circ = 115^\circ$.`,
          },
        },
      ],
    },
    /* 5. angle-sum */
    {
      materialLatex: r`\begin{theorem}
The interior angles of any triangle add up to $180^\circ$:
\[ \angle A + \angle B + \angle C = 180^\circ. \]
\end{theorem}
\begin{proof}
Through vertex $C$ draw the line $DE$ parallel to $AB$ ($D$ on the side of $A$, $E$ on the side of $B$). With transversal $AC$ we get $\angle DCA = \angle A$, and with transversal $BC$ we get $\angle ECB = \angle B$ (alternate interior angles). Together, $\angle DCA$, $\angle ACB$ and $\angle ECB$ form a straight angle:
\[ \angle A + \angle C + \angle B = 180^\circ. \]
\end{proof}
\begin{definition}
The angle adjacent to an interior angle of a triangle is called an \textbf{exterior angle}.
\end{definition}
\begin{property}
An exterior angle equals the sum of the two interior angles not adjacent to it: $\angle C_{\text{ext}} = \angle A + \angle B$.
\end{property}
Consequences: in a right triangle the two acute angles add up to $90^\circ$; each angle of an equilateral triangle is $60^\circ$.`,
      steps: [
        {
          say: r`Now the central theorem of the lesson. The angles of any triangle add up to 180 degrees. Big or small, acute or obtuse — it makes no difference!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Angle sum of a triangle', color: BLUE },
            { type: 'formula', latex: r`\angle A + \angle B + \angle C = 180^\circ` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's prove it. Through vertex C I draw a line parallel to AB. Now AC and BC are transversals! Look: angle D C A and angle A are alternate interior angles, and so are angle E C B and angle B — so they're equal.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [5, -3],
                [-1, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'line', from: [-7, 3], to: [6, 3], color: RED },
            { type: 'point', at: [-6, 3], label: 'D' },
            { type: 'point', at: [5, 3], label: 'E' },
            { type: 'angle', vertex: [-5, -3], a: [5, -3], b: [-1, 3] },
            { type: 'angle', vertex: [-1, 3], a: [-6, 3], b: [-5, -3] },
          ],
        },
        {
          say: r`The three angles at vertex C — D C A, A C B and E C B — together make a straight angle, that's 180 degrees. Let's replace them with the equal angles: A plus C plus B is 180 degrees. The theorem is proved!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\angle DCA = \angle A$, $\angle ECB = \angle B$` },
            { type: 'write', text: r`$\angle DCA + \angle ACB + \angle ECB = 180^\circ$` },
            { type: 'write', text: r`$\angle A + \angle C + \angle B = 180^\circ$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`In a triangle $\angle A = 47^\circ$, $\angle B = 68^\circ$. $\angle C = ?$`,
            choices: [r`$65^\circ$`, r`$115^\circ$`, r`$75^\circ$`],
            answerIndex: 0,
            explanation: r`$\angle C = 180^\circ - 47^\circ - 68^\circ = 65^\circ$.`,
          },
        },
        {
          say: r`An important consequence follows from the theorem. The angle adjacent to the interior angle at C is called an exterior angle. It equals 180 minus C, and that's exactly A plus B. For example, if A is 50 and B is 60, the exterior angle is 110 degrees.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -4],
                [1, -4],
                [-2, 1],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [1, -4], to: [6, -4], color: RED },
            { type: 'angle', vertex: [1, -4], a: [6, -4], b: [-2, 1] },
            {
              type: 'write',
              text: r`$\angle C_{\text{ext}} = \angle A + \angle B$`,
              color: RED,
            },
            { type: 'write', text: r`$50^\circ + 60^\circ = 110^\circ$`, color: GREEN },
          ],
        },
      ],
    },
    /* 6. congruence */
    {
      materialLatex: r`\begin{definition}
Two triangles are called \textbf{congruent} if one can be placed exactly on top of the other. In congruent triangles the corresponding sides and corresponding angles are equal; equal angles lie opposite equal sides.
\end{definition}
\begin{theorem}[tests for congruence]
Two triangles are congruent if:
\begin{enumerate}
\item (SAS) two sides of one triangle and the angle \emph{between} them are equal to the corresponding parts of the other;
\item (ASA) one side and the two angles \emph{on} that side are equal;
\item (SSS) all three sides are equal, side for side.
\end{enumerate}
\end{theorem}
\begin{remark}
Three equal angles are not enough: there are triangles with the same angles but different sizes.
\end{remark}`,
      steps: [
        {
          say: r`Now let's compare two triangles. If one can be placed exactly on top of the other, they're called congruent. But we don't have to check all six parts — three sides and three angles — every time. Three parts are enough, as long as we choose the right ones.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Tests for congruent triangles', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-7, -2],
                [-2, -2],
                [-5, 2],
              ],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'polygon',
              points: [
                [1, -2],
                [6, -2],
                [3, 2],
              ],
              labels: ['D', 'E', 'F'],
            },
          ],
        },
        {
          say: r`The first test is SAS: two sides and the angle between them. The second is ASA: one side and the two angles on it. The third is SSS: all three sides. Careful: in SAS the angle must be exactly between the two given sides!`,
          board: [
            { type: 'write', text: '1) SAS: two sides and the angle between them' },
            { type: 'write', text: '2) ASA: a side and the 2 angles on it' },
            { type: 'write', text: '3) SSS: all three sides' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Three equal angles, however, are not enough — a small triangle and a big triangle can have the same angles. Let's check: which test works here?`,
          board: [{ type: 'write', text: 'Three equal angles — not enough!', color: RED }],
          check: {
            question: r`$AB = DE$, $\angle A = \angle D$, $\angle B = \angle E$. By which test is $\triangle ABC \cong \triangle DEF$?`,
            choices: ['ASA', 'SAS', 'SSS'],
            answerIndex: 0,
            explanation: r`$\angle A$ and $\angle B$ are the angles on side $AB$. A side and the two angles on it — that's ASA.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
One of two adjacent angles is $40^\circ$ bigger than the other. Find the angles.
\end{example}
\begin{solution}
Let the smaller one be $x$: $x + (x + 40^\circ) = 180^\circ$, $2x = 140^\circ$, $x = 70^\circ$. The bigger one is $110^\circ$.
\end{solution}
\begin{example}
The angles of a triangle are in the ratio $2 : 3 : 4$. Find the angles.
\end{example}
\begin{solution}
The angles are $2k$, $3k$, $4k$: $9k = 180^\circ$, $k = 20^\circ$. Answer: $40^\circ$, $60^\circ$, $80^\circ$.
\end{solution}
\begin{example}
Segments $AB$ and $CD$ intersect at point $O$, and $O$ is the midpoint of both. Prove that $AC = BD$.
\end{example}
\begin{solution}
$AO = OB$, $CO = OD$ (given), $\angle AOC = \angle BOD$ (vertical angles). By SAS, $\triangle AOC \cong \triangle BOD$, so $AC = BD$.
\end{solution}
\begin{example}[exam level]
In $\triangle ABC$, $\angle A = 50^\circ$, $\angle B = 70^\circ$. The bisectors of angles $A$ and $B$ meet at point $O$. Find $\angle AOB$.
\end{example}
\begin{solution}
$\angle OAB = 25^\circ$, $\angle OBA = 35^\circ$. In $\triangle AOB$: $\angle AOB = 180^\circ - 25^\circ - 35^\circ = 120^\circ$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. First: one of two adjacent angles is 40 degrees bigger than the other. Let's call the smaller one x, so the bigger one is x plus 40. Their sum is 180 — let's write an equation.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) Adjacent angles, difference $40^\circ$`, color: BLUE },
            { type: 'write', text: '$x + (x + 40) = 180$' },
            { type: 'write', text: '$2x = 140$, $x = 70$' },
            { type: 'write', text: r`Answer: $70^\circ$ and $110^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Second: the angles of a triangle are in the ratio 2 to 3 to 4. Let's call the angles 2k, 3k and 4k. Their sum is 9k, and that equals 180. So k is 20 degrees, and the angles are 40, 60 and 80 degrees.`,
          board: [
            { type: 'write', text: '2) Ratio $2 : 3 : 4$', color: BLUE },
            { type: 'write', text: '$2k + 3k + 4k = 180$, $k = 20$' },
            { type: 'write', text: r`$40^\circ,\ 60^\circ,\ 80^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Third — a proof. Segments AB and CD meet at point O, and O is the midpoint of both. Look: AO equals OB, CO equals OD, and the angles between them are vertical angles — so they're equal. Which test is this?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, 3],
                [0, 0],
                [-5, -3],
              ],
              labels: ['A', 'O', 'C'],
            },
            {
              type: 'polygon',
              points: [
                [5, -3],
                [0, 0],
                [5, 3],
              ],
              labels: ['B', '', 'D'],
            },
            { type: 'write', text: '3) $AO = OB$, $CO = OD$', color: BLUE },
            { type: 'write', text: r`$\angle AOC = \angle BOD$ (vertical)` },
          ],
          check: {
            question: r`From this information, by which test does $\triangle AOC \cong \triangle BOD$ follow?`,
            choices: ['SAS', 'ASA', 'SSS'],
            answerIndex: 0,
            explanation: r`Two sides ($AO = OB$, $CO = OD$) and the angle between them (vertical angles) are equal — that's SAS.`,
          },
        },
        {
          say: r`The triangles are congruent, so their corresponding sides are equal too: AC equals BD. See? We didn't measure AC — we carried it over from a congruent triangle. That's the power of the congruence tests.`,
          board: [
            { type: 'write', text: r`$\triangle AOC \cong \triangle BOD$ (SAS)` },
            { type: 'write', text: r`$\Rightarrow AC = BD$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`And now an exam-level problem. In a triangle, angle A is 50 and angle B is 70 degrees. The bisectors of angles A and B meet at point O. A bisector cuts an angle in half: 25 and 35 degrees. Now let's find angle O in triangle A O B.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [1, 5],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'line', from: [-6, -4], to: [3, 1.4], color: RED },
            { type: 'line', from: [6, -4], to: [-1.8, 0.4], color: RED },
            { type: 'point', at: [-0.2, -0.5], label: 'O' },
            { type: 'write', text: r`$\angle OAB = 25^\circ$, $\angle OBA = 35^\circ$` },
          ],
        },
        {
          say: r`The angles of triangle A O B also add up to 180. So angle O is 180 minus 25 minus 35, that's 120 degrees. By combining two theorems we solved a tricky problem in just a few lines.`,
          board: [
            { type: 'write', text: r`$\angle AOB = 180^\circ - 25^\circ - 35^\circ$` },
            { type: 'write', text: r`$\angle AOB = 120^\circ$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`If $\angle A = 60^\circ$, $\angle B = 80^\circ$, what is the angle $\angle AOB$ between the bisectors of $A$ and $B$?`,
            choices: [r`$110^\circ$`, r`$140^\circ$`, r`$70^\circ$`, r`$40^\circ$`],
            answerIndex: 0,
            explanation: r`The half-angles are $30^\circ$ and $40^\circ$: $\angle AOB = 180^\circ - 30^\circ - 40^\circ = 110^\circ$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Treating vertical angles as adjacent and setting their sum to $180^\circ$. Vertical angles are \textbf{equal}: if one is $72^\circ$, the other is also $72^\circ$, not $108^\circ$.
\end{remark}
\begin{remark}[Mistake 2]
Taking the exterior angle to be the interior angle. If $\angle A = 50^\circ$ and $\angle B = 60^\circ$, the interior $\angle C = 70^\circ$, while the exterior angle is $110^\circ$. Check which angle the diagram asks for.
\end{remark}
\begin{remark}[Mistake 3]
Using SAS when the angle is not \emph{between} the given sides. $AB = DE$, $BC = EF$, $\angle A = \angle D$ is not SAS, because $\angle A$ is not between $AB$ and $BC$; this information does not guarantee congruence.
\end{remark}`,
      steps: [
        {
          say: r`Now some common mistakes. The first: treating vertical angles as adjacent and writing x plus 72 equals 180. But vertical angles are equal! The correct answer is 72 degrees.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Vertical: $x + 72 = 180$ ✗', color: RED },
            { type: 'write', text: r`Vertical: $x = 72^\circ$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The second mistake: finding the interior angle when the exterior angle is asked for. If A is 50 and B is 60, the interior angle C is 70 degrees, but the exterior angle is 110 degrees. Look carefully at which angle the diagram asks for.`,
          board: [
            { type: 'write', text: r`Interior $\angle C = 70^\circ$`, color: BLUE },
            { type: 'write', text: r`Exterior $= 50^\circ + 60^\circ = 110^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake is the most subtle: using SAS even when the angle isn't between the sides. Two sides and an angle opposite one of them don't guarantee congruence. Let's check: in which case are the triangles definitely congruent?`,
          board: [
            { type: 'write', text: 'SAS: the angle is BETWEEN the sides!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`In which case is $\triangle ABC \cong \triangle DEF$ guaranteed?`,
            choices: [
              r`$AB = DE$, $AC = DF$, $\angle A = \angle D$`,
              r`$AB = DE$, $BC = EF$, $\angle A = \angle D$`,
              r`$\angle A = \angle D$, $\angle B = \angle E$, $\angle C = \angle F$`,
            ],
            answerIndex: 0,
            explanation: r`$\angle A$ is the angle between $AB$ and $AC$, so this is SAS. In the second case the angle is not between the sides, and in the third only the angles are equal.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item If point $B$ lies between $A$ and $C$, then $AC = AB + BC$.
\item Adjacent angles add up to $180^\circ$; vertical angles are equal.
\item With parallel lines, corresponding and alternate interior angles are equal, and co-interior angles add up to $180^\circ$.
\item $\angle A + \angle B + \angle C = 180^\circ$; an exterior angle $=$ the sum of the two interior angles not adjacent to it.
\item Tests for congruence: SAS, ASA, SSS.
\end{itemize}
\textbf{Next topics:} properties of isosceles triangles, similar triangles and the Pythagorean theorem — all of them rely on today's rules.`,
      steps: [
        {
          say: r`Let's sum up. Adjacent angles add up to 180, vertical angles are equal. With parallel lines, alternate interior angles are equal. Using that fact, we proved that the angles of a triangle add up to 180 degrees.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`Adjacent: $180^\circ$ · vertical: equal` },
            { type: 'write', text: r`$\angle A + \angle B + \angle C = 180^\circ$`, color: RED },
            { type: 'write', text: r`Exterior angle $= \angle A + \angle B$` },
          ],
        },
        {
          say: r`Triangles are congruent by three tests: SAS, ASA and SSS. You'll need them again and again for isosceles triangles, similarity and the Pythagorean theorem. Now go and do your homework — good luck!`,
          board: [
            { type: 'write', text: 'Congruence: SAS, ASA, SSS', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
