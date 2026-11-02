import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const O: P = [0, 0];
/** A circle centred at the origin with radius 4. */
const circle4 = { type: 'circle' as const, center: O, r: 4 };
const seg = (from: P, to: P, color?: string) => ({ type: 'line' as const, from, to, color });
const pt = (at: P, label: string) => ({ type: 'point' as const, at, label });

// Points on the circle (R = 4)
const A: P = [-3.06, -2.57]; // 220°
const B: P = [3.06, -2.57]; // 320°
const C: P = [0, 4]; // 90°
const D: P = [-3.46, 2]; // 150°

/** Grade 8. Central and inscribed angles; inscribed and circumscribed circles — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s6',
  locale: 'en',
  grade: 8,
  plan: {
    title: 'Circles: inscribed angles and inscribed and circumscribed circles',
    objectives: [
      'Tell a central angle from an inscribed angle and link them to an arc',
      'State and prove the inscribed angle theorem',
      'Apply the properties of the angle in a semicircle and of a cyclic quadrilateral',
      'Locate the centres of the inscribed and circumscribed circles of a triangle',
      'Solve problems using $R$, $r$ and the formula $A = sr$',
    ],
    prerequisites: [
      'Circle, radius, diameter, chord',
      'The angle sum of a triangle',
      'Properties of an isosceles triangle',
      "Pythagoras' theorem",
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: the circle and its parts',
        goal: 'Refresh the ideas of radius, chord, diameter and arc',
        keyPoints: [
          'All points of a circle are the same distance from the centre',
          'A chord is a line segment joining two points of a circle',
          r`The whole circle is an arc of $360^\circ$`,
        ],
        exampleIdeas: ['The diameter is the longest chord'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'A real-life question: from where is the goal seen at the same angle?',
        keyPoints: ['From which points can a footballer shoot at the same angle?'],
        exampleIdeas: ['The goalposts are the ends of a chord'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Discovering the pattern',
        goal: 'Notice that an inscribed angle is half the central angle',
        keyPoints: [
          r`Central angle $100^\circ$`,
          r`Inscribed angle $50^\circ$`,
          'All inscribed angles standing on the same arc are equal',
        ],
        exampleIdeas: [r`$\angle AOB = 100^\circ$, $\angle ACB = \angle ADB = 50^\circ$`],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'The inscribed angle theorem',
        goal: 'State the theorem, prove it and derive its corollaries',
        keyPoints: [
          r`$\angle ACB = \frac{1}{2}\angle AOB$`,
          'Proof: an isosceles triangle and an exterior angle',
          r`The angle in a semicircle is $90^\circ$`,
          r`In a cyclic quadrilateral $\angle A + \angle C = 180^\circ$`,
        ],
        exampleIdeas: [],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Inscribed and circumscribed circles',
        goal: 'Where the centres lie and the main formulas',
        keyPoints: [
          'The centre of the inscribed circle is where the angle bisectors meet',
          'The centre of the circumscribed circle is where the perpendicular bisectors meet',
          r`In a right-angled triangle $R = \frac{c}{2}$, $r = \frac{a + b - c}{2}$`,
          '$A = sr$',
        ],
        exampleIdeas: ['6, 8, 10: $R = 5$, $r = 2$'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'A ladder: angle → quadrilateral → radii → trapezium',
        keyPoints: [
          'An inscribed angle from a central angle',
          'A cyclic quadrilateral',
          '$r$ in an isosceles triangle',
          'A trapezium circumscribed about a circle',
        ],
        exampleIdeas: [
          r`$110^\circ \to 55^\circ$`,
          r`$\angle A = 75^\circ \to \angle C = 105^\circ$`,
          '10, 10, 12: $r = 3$',
          'parallel sides 2 and 8: slanted side 5, $h = 4$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they happen',
        keyPoints: [
          'Taking an inscribed angle to be equal to the central angle',
          'Using the full perimeter in $A = sr$',
          'Mixing up $R$ and $r$',
        ],
        exampleIdeas: [r`$110^\circ$ ✗`, r`$A = 2\cdot 12 \cdot 2$ ✗`],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together and link them to the next topics',
        keyPoints: [
          r`An inscribed angle is half the arc it stands on, that is half the central angle on the same arc; the angle in a semicircle is $90^\circ$.`,
          r`In a quadrilateral inscribed in a circle, opposite angles add up to $180^\circ$; in a quadrilateral circumscribed about a circle, the sums of opposite sides are equal.`,
          r`The centre of the inscribed circle is where the angle bisectors meet, the centre of the circumscribed circle is where the perpendicular bisectors meet; $A = sr$, and in a right-angled triangle $R = \frac{c}{2}$.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
The set of all points of a plane at the same distance $R$ from a given point $O$ is called a \textbf{circle}; $O$ is the centre and $R$ is the radius.
\end{definition}
A line segment joining two points of a circle is called a \textbf{chord}; a chord through the centre is called a \textbf{diameter} ($d = 2R$; the diameter is the longest chord). The ends of a chord divide the circle into two \textbf{arcs}; the whole circle is $360^\circ$.
\begin{definition}
An angle whose vertex is at the centre of a circle is called a \textbf{central angle}. The degree measure of an arc equals the central angle standing on it: $\smile AB = \angle AOB$.
\end{definition}`,
      steps: [
        {
          say: r`Hello! Today we're studying angles connected with a circle. First I'll draw a circle on the board: centre $O$, radius 4. Every point on the circle is exactly 4 units from the centre.`,
          board: [
            { type: 'write', text: 'The circle and its parts', color: BLUE },
            circle4,
            pt(O, 'O'),
            seg(O, C, BLUE),
            pt(C, 'C'),
            seg(A, B),
            pt(A, 'A'),
            pt(B, 'B'),
            { type: 'write', text: '$OC = R$ — radius, $AB$ — chord' },
          ],
        },
        {
          say: r`Points $A$ and $B$ divide the circle into two arcs. Angle $AOB$, with its vertex at the centre, is a central angle. The degree measure of an arc is taken to be exactly this central angle. And the whole circle is $360^\circ$.`,
          board: [
            seg(O, A, RED),
            seg(O, B, RED),
            { type: 'angle', vertex: O, a: A, b: B },
            { type: 'write', text: r`$\smile AB = \angle AOB$`, color: RED },
            { type: 'write', text: r`The whole circle: $360^\circ$` },
          ],
          check: {
            question: r`If $\angle AOB = 100^\circ$, how many degrees is the major arc $AB$?`,
            choices: [r`$260^\circ$`, r`$100^\circ$`, r`$200^\circ$`],
            answerIndex: 0,
            explanation: r`The two arcs together make the whole circle: $360^\circ - 100^\circ = 260^\circ$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A footballer wants to shoot at goal. The goalposts are at points $A$ and $B$. From which points on the pitch is the goal seen at the same angle?
\end{example}
The answer is surprising: from all the points on one arc of a circle through $A$ and $B$, the goal is seen at \emph{the same} angle. The reason is the inscribed angle theorem.`,
      steps: [
        {
          say: r`A real-life question. A footballer wants to shoot at goal. The goalposts are $A$ and $B$. From where the footballer stands, the goal is seen at some angle — the bigger the angle, the easier it is to score.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'At what angle is the goal seen?', color: BLUE },
            seg([-2, -5], [2, -5], RED),
            pt([-2, -5], 'A'),
            pt([2, -5], 'B'),
            seg([-2, -5], [-1, 2]),
            seg([2, -5], [-1, 2]),
            pt([-1, 2], 'F'),
          ],
        },
        {
          say: r`The question: from which points on the pitch is the goal seen at exactly the same angle? Along a straight line, or along a circle? The answer is along a circle! Today's theorem explains why.`,
          board: [
            { type: 'write', text: r`$\angle AFB$ — the same at which points?`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\begin{definition}
An angle whose vertex lies on a circle and whose sides cut the circle (that is, are chords) is called an \textbf{inscribed angle}.
\end{definition}
Experiment: draw a circle with $\angle AOB = 100^\circ$ and take points $C$ and $D$ on the major arc. Measuring with a protractor gives $\angle ACB = 50^\circ$ and $\angle ADB = 50^\circ$. The inscribed angle equals \emph{half} the central angle and does not depend on where the point is taken.`,
      steps: [
        {
          say: r`Let's discover the pattern ourselves. The central angle $AOB$ is 100 degrees. Now I take a point $C$ on the upper part of the circle and join it to $A$ and $B$. This angle, with its vertex on the circle, is an inscribed angle.`,
          board: [
            { type: 'newPage' },
            circle4,
            pt(O, 'O'),
            seg(O, A, RED),
            seg(O, B, RED),
            { type: 'angle', vertex: O, a: A, b: B },
            pt(A, 'A'),
            pt(B, 'B'),
            seg(C, A, BLUE),
            seg(C, B, BLUE),
            pt(C, 'C'),
            { type: 'angle', vertex: C, a: A, b: B },
          ],
        },
        {
          say: r`If we measure with a protractor, angle $ACB$ comes out as 50 degrees — exactly half the central angle. Now let's take another point, $D$. 50 degrees again! Wherever the point is, inscribed angles standing on the same arc are equal.`,
          board: [
            seg(D, A, GREEN),
            seg(D, B, GREEN),
            pt(D, 'D'),
            { type: 'write', text: r`$\angle AOB = 100^\circ$`, color: RED },
            { type: 'write', text: r`$\angle ACB = \angle ADB = 50^\circ$`, color: BLUE },
          ],
        },
        {
          say: r`What do you think the pattern is? If the central angle is 140 degrees, how many degrees is the inscribed angle standing on the same arc?`,
          board: [{ type: 'write', text: r`$\angle AOB = 140^\circ \Rightarrow \angle ACB = ?$` }],
          check: {
            question: r`The central angle is $140^\circ$. What is the inscribed angle standing on the same arc?`,
            choices: [r`$70^\circ$`, r`$140^\circ$`, r`$280^\circ$`, r`$40^\circ$`],
            answerIndex: 0,
            explanation: r`An inscribed angle is half the central angle: $140^\circ \div 2 = 70^\circ$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[the inscribed angle theorem]
An inscribed angle equals half the arc it stands on:
\[ \angle ACB = \tfrac{1}{2}\smile AB = \tfrac{1}{2}\angle AOB. \]
\end{theorem}
\begin{proof}
Consider the case where one side of the angle is a diameter: $\angle ABC$, where $BC$ passes through the centre $O$. $OA = OB = R$, so $\triangle AOB$ is isosceles and $\angle OAB = \angle OBA = x$. $\angle AOC$ is an exterior angle of $\triangle AOB$, therefore
\[ \angle AOC = \angle OAB + \angle OBA = 2x. \]
So $\angle ABC = x = \frac{1}{2}\angle AOC$. In the general case, a diameter splits the angle into the sum or difference of two such angles.
\end{proof}
\begin{corollary}
\begin{enumerate}
\item Inscribed angles standing on the same arc are equal.
\item An inscribed angle standing on a diameter is a right angle ($90^\circ$).
\item Opposite angles of a quadrilateral inscribed in a circle add up to $180^\circ$.
\end{enumerate}
\end{corollary}`,
      steps: [
        {
          say: r`Now let's write the pattern as a theorem: an inscribed angle equals half the arc it stands on. Let's prove it. We take the simplest case: one side of the angle, $BC$, is a diameter, that is, it passes through the centre.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\angle ACB = \tfrac{1}{2}\angle AOB` },
            { type: 'box', color: RED },
            circle4,
            seg([-4, 0], [4, 0]),
            seg([-4, 0], [1.37, 3.76], BLUE),
            seg(O, [1.37, 3.76], RED),
            pt([-4, 0], 'B'),
            pt([4, 0], 'C'),
            pt([1.37, 3.76], 'A'),
            pt(O, 'O'),
          ],
        },
        {
          say: r`$OA$ and $OB$ are both radii, so triangle $AOB$ is isosceles and its base angles are equal — let's call them $x$. Angle $AOC$ is an exterior angle of this triangle, so it equals the sum of the two interior angles: $2x$. So angle $ABC$ is half the central angle!`,
          board: [
            { type: 'write', text: r`$OA = OB = R \Rightarrow \angle OAB = \angle OBA = x$` },
            { type: 'write', text: r`$\angle AOC = x + x = 2x$ (exterior angle)` },
            { type: 'write', text: r`$\angle ABC = x = \frac{1}{2}\angle AOC$`, color: GREEN },
          ],
        },
        {
          say: r`Three important corollaries follow from the theorem. An angle standing on a diameter stands on a semicircle, that is half of 180 degrees — 90 degrees. In a cyclic quadrilateral, opposite angles together stand on the whole circle, so they add up to 180 degrees.`,
          board: [
            { type: 'newPage' },
            circle4,
            seg([-4, 0], [4, 0]),
            {
              type: 'polygon',
              points: [
                [-4, 0],
                [4, 0],
                [2, 3.46],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'angle', vertex: [2, 3.46], a: [-4, 0], b: [4, 0] },
            {
              type: 'write',
              text: r`$AB$ — diameter $\Rightarrow \angle ACB = 90^\circ$`,
              color: RED,
            },
            { type: 'write', text: r`Cyclic quadrilateral: $\angle A + \angle C = 180^\circ$` },
          ],
          check: {
            question: r`$AB$ is a diameter of the circle, $C$ is a point on the circle, $\angle CAB = 35^\circ$. Find $\angle CBA$.`,
            choices: [r`$55^\circ$`, r`$35^\circ$`, r`$145^\circ$`, r`$90^\circ$`],
            answerIndex: 0,
            explanation: r`The angle in a semicircle $\angle ACB = 90^\circ$, so $\angle CBA = 180^\circ - 90^\circ - 35^\circ = 55^\circ$.`,
          },
        },
      ],
    },
    /* 5. define */
    {
      materialLatex: r`\begin{definition}
If a circle touches all the sides of a triangle, it is \textbf{inscribed} in the triangle (the incircle); if a circle passes through all the vertices of a triangle, it is \textbf{circumscribed} about the triangle (the circumcircle).
\end{definition}
\begin{theorem}
The centre of the inscribed circle is the point where the angle bisectors of the triangle meet; the centre of the circumscribed circle is the point where the perpendicular bisectors of the sides meet.
\end{theorem}
\begin{property}
\begin{itemize}
\item For any triangle $A = sr$, where $s = \frac{a + b + c}{2}$ is the semi-perimeter.
\item In a right-angled triangle the circumcentre is the midpoint of the hypotenuse: $R = \frac{c}{2}$; the inradius is $r = \frac{a + b - c}{2}$.
\item A circle can be inscribed in a quadrilateral $\iff$ $AB + CD = BC + AD$; a circle can be circumscribed about it $\iff$ $\angle A + \angle C = 180^\circ$.
\end{itemize}
\end{property}
\begin{example}
Legs $6$ and $8$: $c = 10$, $R = 5$, $r = \frac{6 + 8 - 10}{2} = 2$. Check: area $= 24$, $s = 12$, $sr = 24$.
\end{example}`,
      steps: [
        {
          say: r`Now the second way a circle and a triangle can be related. If a circle passes through the vertices of a triangle, it's circumscribed; if it touches the sides, it's inscribed. Look: a triangle with legs 6 and 8, a small circle inside it and a big circle around it.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, 3],
                [4, -3],
                [-4, -3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'angle', vertex: [-4, -3], a: [4, -3], b: [-4, 3] },
            { type: 'circle', center: [-2, -1], r: 2 },
            { type: 'circle', center: [0, 0], r: 5 },
            pt([0, 0], 'O'),
            pt([-2, -1], 'I'),
          ],
        },
        {
          say: r`The centre of the inscribed circle, $I$, is where the angle bisectors meet, because it's the same distance from all the sides. The centre of the circumscribed circle, $O$, is where the perpendicular bisectors meet — it's the same distance from all the vertices. In a right-angled triangle, $O$ lies at the midpoint of the hypotenuse.`,
          board: [
            { type: 'write', text: '$I$ — where the angle bisectors meet', color: GREEN },
            { type: 'write', text: '$O$ — where the perpendicular bisectors meet', color: BLUE },
            { type: 'write', text: r`$R = \frac{c}{2} = \frac{10}{2} = 5$` },
          ],
        },
        {
          say: r`Two important formulas: in any triangle, the area equals the semi-perimeter times the inradius. And in a right-angled triangle we can find $r$ quickly: subtract the hypotenuse from the sum of the legs and divide by two. Here $r = 2$.`,
          board: [
            { type: 'formula', latex: r`A = sr, \quad s = \frac{a + b + c}{2}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$r = \frac{6 + 8 - 10}{2} = 2$`, color: GREEN },
            { type: 'write', text: r`Check: $A = 24 = 12 \cdot 2$ ✓` },
          ],
          check: {
            question: r`In a right-angled triangle with legs $5$ and $12$, what are $R$ and $r$?`,
            choices: [r`$R = 6.5$, $r = 2$`, r`$R = 13$, $r = 2$`, r`$R = 6.5$, $r = 4$`],
            answerIndex: 0,
            explanation: r`$c = \sqrt{25 + 144} = 13$, $R = \frac{13}{2} = 6.5$, $r = \frac{5 + 12 - 13}{2} = 2$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\angle AOB = 110^\circ$, and point $C$ is on the major arc $AB$. Find $\angle ACB$.
\end{example}
\begin{solution}
$\angle ACB = \frac{1}{2}\cdot 110^\circ = 55^\circ$.
\end{solution}
\begin{example}
Quadrilateral $ABCD$ is inscribed in a circle, $\angle A = 75^\circ$, $\angle B = 98^\circ$. Find $\angle C$ and $\angle D$.
\end{example}
\begin{solution}
$\angle C = 180^\circ - 75^\circ = 105^\circ$, $\angle D = 180^\circ - 98^\circ = 82^\circ$.
\end{solution}
\begin{example}
An isosceles triangle has equal sides $10$ and base $12$. Find the radius of the inscribed circle.
\end{example}
\begin{solution}
The height is $h = \sqrt{10^2 - 6^2} = 8$, the area is $\frac{1}{2}\cdot 12 \cdot 8 = 48$, $s = \frac{10 + 10 + 12}{2} = 16$, $r = \frac{A}{s} = \frac{48}{16} = 3$.
\end{solution}
\begin{example}[exam level]
An isosceles trapezium is circumscribed about a circle, and its parallel sides are $2$ and $8$. Find its slanted side and its height.
\end{example}
\begin{solution}
Since the circle is inscribed, $2 + 8 = 2c$, so $c = 5$. In the right-angled triangle formed by the height, one leg is $\frac{8 - 2}{2} = 3$: $h = \sqrt{25 - 9} = 4$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first: the central angle is 110 degrees, and the inscribed angle stands on the same arc. By the theorem, we take half — 55 degrees.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\angle AOB = 110^\circ$`, color: BLUE },
            {
              type: 'write',
              text: r`$\angle ACB = \frac{1}{2}\cdot 110^\circ = 55^\circ$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The second is a quadrilateral inscribed in a circle. Angle $A$ is 75 degrees and $B$ is 98. Opposite angles add up to 180 degrees: angle $C$ is 105, and angle $D$ is 82 degrees.`,
          board: [
            circle4,
            {
              type: 'polygon',
              points: [
                [-0.69, 3.94],
                [-3.76, -1.37],
                [1.37, -3.76],
                [3.76, 1.37],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'write', text: r`2) $\angle C = 180^\circ - 75^\circ = 105^\circ$` },
            { type: 'write', text: r`$\angle D = 180^\circ - 98^\circ = 82^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`The third: an isosceles triangle with equal sides 10 and base 12. First the height: half the base is 6, so by Pythagoras the height is 8. The area is 48, and the semi-perimeter is 16. Now you find $r$!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [0, 4],
              ],
              labels: ['A', 'C', 'B'],
            },
            seg([0, 4], [0, -4], RED),
            { type: 'circle', center: [0, -1], r: 3 },
            { type: 'write', text: r`3) $h = \sqrt{100 - 36} = 8$, area $= 48$` },
            { type: 'write', text: r`$s = \frac{10 + 10 + 12}{2} = 16$` },
          ],
          check: {
            question: r`The area is $48$ and $s = 16$. What is the radius $r$ of the inscribed circle?`,
            choices: ['$3$', '$6$', '$1.5$', '$4$'],
            answerIndex: 0,
            explanation: r`$A = sr \Rightarrow r = \frac{A}{s} = \frac{48}{16} = 3$.`,
          },
        },
        {
          say: r`And an exam problem: an isosceles trapezium is circumscribed about a circle, and its parallel sides are 2 and 8. If a circle is inscribed, the sums of opposite sides are equal: the parallel sides add up to 10, so each slanted side is 5.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -2],
                [4, -2],
                [1, 2],
                [-1, 2],
              ],
              labels: ['A', 'D', 'C', 'B'],
            },
            { type: 'circle', center: [0, 0], r: 2 },
            { type: 'write', text: r`4) $AB + CD = BC + AD$` },
            { type: 'write', text: r`$2c = 2 + 8 \Rightarrow c = 5$`, color: GREEN },
          ],
        },
        {
          say: r`To find the height, we drop a perpendicular from an upper vertex. It cuts off $\frac{8 - 2}{2} = 3$ units from the lower base. Slanted side 5, leg 3 — the height is 4. A hard problem has split into two simple steps.`,
          board: [
            seg([-1, 2], [-1, -2], RED),
            {
              type: 'write',
              text: r`$\frac{8 - 2}{2} = 3$, $h = \sqrt{5^2 - 3^2} = 4$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`A quadrilateral is circumscribed about a circle, $AB = 7$, $BC = 9$, $CD = 12$. Find $AD$.`,
            choices: ['$10$', '$14$', '$16$', '$8$'],
            answerIndex: 0,
            explanation: r`$AB + CD = BC + AD$: $7 + 12 = 9 + AD$, $AD = 10$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Taking an inscribed angle to be equal to the central angle: $\angle AOB = 110^\circ \Rightarrow \angle ACB = 110^\circ$ is \emph{wrong}. Correct: $55^\circ$.
\end{remark}
\begin{remark}[Mistake 2]
Using the full perimeter instead of the semi-perimeter in $A = sr$. In the 6, 8, 10 triangle the perimeter is $24$ and $s = 12$: $r = \frac{24}{12} = 2$, not $\frac{24}{24} = 1$.
\end{remark}
\begin{remark}[Mistake 3]
Mixing up $R$ and $r$: half the hypotenuse is the radius $R$ of the \textbf{circumscribed} circle. The inradius is $r = \frac{a + b - c}{2}$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first: taking an inscribed angle to be equal to the central angle. If the central angle is 110, people say the inscribed angle is also 110. No! If the vertex is on the circle, it's half — 55 degrees.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\angle ACB = 110^\circ$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$\angle ACB = \frac{110^\circ}{2} = 55^\circ$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Second mistake: using the full perimeter in the formula $A = sr$. In the 6, 8, 10 triangle the perimeter is 24, but the semi-perimeter is 12. If we divide by 24 we get $r = 1$ — that's wrong; the correct answer is 2.`,
          board: [
            { type: 'write', text: r`$r = \frac{24}{24} = 1$ ✗`, color: RED },
            { type: 'write', text: r`$r = \frac{A}{s} = \frac{24}{12} = 2$ ✓`, color: GREEN },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Third mistake: mixing up $R$ and $r$. Half the hypotenuse is the radius of the circumscribed circle, because its centre is at the midpoint of the hypotenuse. Let's check: which statement is true?`,
          board: [
            {
              type: 'write',
              text: r`$R = \frac{c}{2}$ — circumscribed, $r$ — inscribed`,
              color: RED,
            },
          ],
          check: {
            question: r`The hypotenuse of a right-angled triangle is $20$. Which statement is true?`,
            choices: [
              'The circumscribed circle has radius $10$',
              'The inscribed circle has radius $10$',
              'The circumscribed circle has radius $20$',
            ],
            answerIndex: 0,
            explanation: r`The centre of the circumscribed circle is the midpoint of the hypotenuse: $R = \frac{20}{2} = 10$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Inscribed angle $= \frac{1}{2}$ the arc it stands on $= \frac{1}{2}$ the central angle.
\item Inscribed angles on the same arc are equal; the angle in a semicircle is $90^\circ$.
\item Cyclic quadrilateral: $\angle A + \angle C = 180^\circ$; quadrilateral circumscribed about a circle: $AB + CD = BC + AD$.
\item The incentre is where the angle bisectors meet; the circumcentre is where the perpendicular bisectors meet.
\item $A = sr$; in a right-angled triangle $R = \frac{c}{2}$, $r = \frac{a + b - c}{2}$.
\end{itemize}
\textbf{Next topics:} the circumference and the area of a circle, the sine rule ($\frac{a}{\sin A} = 2R$) — they also rely on the circumscribed circle.`,
      steps: [
        {
          say: r`Let's sum up. An inscribed angle is half the arc it stands on. From this, the angle in a semicircle is 90 degrees, and in a cyclic quadrilateral opposite angles add up to 180 degrees.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`\angle ACB = \tfrac{1}{2}\angle AOB` },
            { type: 'write', text: r`Angle in a semicircle: $90^\circ$` },
            { type: 'write', text: r`$\angle A + \angle C = 180^\circ$` },
          ],
        },
        {
          say: r`The centre of the inscribed circle is where the angle bisectors meet, and the centre of the circumscribed circle is where the perpendicular bisectors meet. And the area is the semi-perimeter times the inradius. Now do the exercises — good luck!`,
          board: [
            { type: 'formula', latex: r`A = sr, \quad R = \frac{c}{2}` },
            { type: 'write', text: 'Next: circumference, area of a circle' },
          ],
        },
      ],
    },
  ],
};
