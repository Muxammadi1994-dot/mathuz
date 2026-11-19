import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** A circle on the board: center (0, 0), radius 5 squares; a point on the circle is given by its angle in degrees. */
const R = 5;
const on = (deg: number): P => [
  Math.round(R * Math.cos((deg * Math.PI) / 180) * 100) / 100,
  Math.round(R * Math.sin((deg * Math.PI) / 180) * 100) / 100,
];
const circle = () => [
  { type: 'circle' as const, center: [0, 0] as P, r: R },
  { type: 'point' as const, at: [0, 0] as P, label: 'O' },
];

/** Grade 8. Concept lesson: central and inscribed angles — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s6',
  conceptId: 'g8-circle-angles',
  locale: 'en',
  grade: 8,
  plan: {
    title: 'Central and Inscribed Angles',
    objectives: [
      'Tell a central angle from an inscribed angle and identify the arc each one intercepts',
      'Prove the inscribed angle theorem',
      'Use the facts that inscribed angles intercepting the same arc are equal and that an angle inscribed in a semicircle is a right angle',
      'Find the angles of a triangle when the ratio of arcs is given',
      'Distinguish the two answers (30° and 150°) when a chord equals the radius',
    ],
    prerequisites: [
      'Circle, radius, chord, diameter',
      'Property of an isosceles triangle',
      'Exterior angle of a triangle',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the circle and the exterior angle',
        goal: 'Review the parts of a circle and the exterior angle of a triangle',
        keyPoints: [
          'Radius, chord, arc, 360°',
          'Exterior angle = sum of the two remote interior angles',
        ],
        exampleIdeas: ['30° and 30° → exterior angle 60°'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Seeing the goal at the same angle',
        goal: 'Pose the question: why is a chord seen at the same angle from different points of the circle?',
        keyPoints: ['The goalposts are on a circle, and so are the players'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Let's measure",
        goal: 'Notice that when the central angle is 90°, the inscribed angles are 45°',
        keyPoints: ['∠AOB = 90°', 'Three different points C: 45° every time'],
        exampleIdeas: ['∠AOB = 120° → ?'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'The theorem and its proof',
        goal: 'An inscribed angle is half its arc; the proof in three cases; corollaries',
        keyPoints: [
          'Definitions',
          'Proof: one side is a diameter (isosceles triangle)',
          'Center inside/outside the angle — draw a diameter',
          'Corollaries: angles intercepting the same arc are equal; an angle inscribed in a semicircle is 90°',
        ],
        exampleIdeas: ['An angle intercepting a diameter'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Which arc? — an algorithm',
        goal: 'Choose the intercepted arc correctly and compute the angle',
        keyPoints: [
          'The arc lies inside the angle, and the vertex is not on it',
          'Central = arc, inscribed = arc/2',
          'The other arc: 360° − arc',
        ],
        exampleIdeas: ['Arc 140°'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Direct calculation → diameter → ratio of arcs → chord equal to the radius',
        keyPoints: [
          'Central 80° → inscribed',
          'Inscribed 35° → central',
          'AB is a diameter, ∠CAB = 28°',
          'Arcs 2 : 3 : 4',
          'A chord equal to the radius',
        ],
        exampleIdeas: ['40°', '70°', '62°', '40°, 60°, 80°', '30° or 150°'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Forgetting the half, multiplying "the wrong way", the wrong arc',
        keyPoints: [
          'Taking the inscribed angle to be equal to the central angle',
          'Taking it to be twice as large',
          'Using the arc the vertex lies on',
        ],
        exampleIdeas: ['Central 100°, vertex on the minor arc → 130°'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the concept together',
        keyPoints: [
          'Central angle = arc, inscribed angle = half the arc.',
          'Inscribed angles intercepting the same arc are equal.',
          'An angle inscribed in a semicircle is 90°.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A \textbf{circle} is the set of points at the same distance $R$ from the center $O$. A segment joining two points of a circle is a \textbf{chord}; a chord through the center is a \textbf{diameter}. Two points divide a circle into two \textbf{arcs}; the whole circle is $360^\circ$.

An \textbf{exterior angle} of a triangle equals the sum of the two interior angles not adjacent to it. The triangle $AOB$ formed by two radii and a chord is isosceles: $OA = OB = R$, so $\angle A = \angle B$.`,
      steps: [
        {
          say: r`Hello! Today we'll get to know angles in a circle — home to one of the most beautiful theorems in geometry. First, let's recall the parts of a circle: the center, the radius, a chord and an arc. The whole circle is three hundred sixty degrees.`,
          board: [
            ...circle(),
            { type: 'line', from: [0, 0], to: on(53.13), color: BLUE },
            { type: 'line', from: on(216.87), to: on(323.13), color: RED },
            { type: 'point', at: on(216.87), label: 'A' },
            { type: 'point', at: on(323.13), label: 'B' },
            { type: 'write', text: r`$OA = OB = R$ — radius`, color: BLUE },
            { type: 'write', text: r`$AB$ — chord, the whole circle is $360^\circ$` },
          ],
        },
        {
          say: r`Two radii and a chord form an isosceles triangle, because the radii are equal — so the base angles are equal too. We'll need one more fact: an exterior angle of a triangle equals the sum of the two interior angles not adjacent to it.`,
          board: [
            { type: 'write', text: r`$OA = OB \Rightarrow \angle A = \angle B$` },
            {
              type: 'write',
              text: 'Exterior angle = sum of the two remote interior angles',
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's check. Two angles of a triangle are thirty degrees each. What is the exterior angle at the third vertex?`,
          board: [
            {
              type: 'write',
              text: r`$30^\circ$, $\ 30^\circ$ → exterior angle $= \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`The exterior angle at the third vertex of a triangle with two angles of $30^\circ$ each is:`,
            choices: [r`$120^\circ$`, r`$60^\circ$`, r`$30^\circ$`, r`$150^\circ$`],
            answerIndex: 1,
            explanation: r`Exterior angle $= 30^\circ + 30^\circ = 60^\circ$ (the interior angle is $120^\circ$, $180^\circ - 120^\circ = 60^\circ$).`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`On a soccer field, the goalposts are at the points $A$ and $B$. The coach wants to place the players so that each of them sees the goal at the same angle. Will that work if the players stand on a circle through $A$ and $B$? In other words: does the angle at which the chord $AB$ is seen change from one point of the circle to another?`,
      steps: [
        {
          say: r`Now a problem. The goalposts are at the points A and B. Two players stand at different places on a circle through A and B: one in the middle, the other closer to the side. Who sees the goal at a larger angle? At first glance it seems to be the one in the middle.`,
          board: [
            { type: 'newPage' },
            ...circle(),
            { type: 'line', from: on(233.13), to: on(306.87), color: BLUE },
            { type: 'point', at: on(233.13), label: 'A' },
            { type: 'point', at: on(306.87), label: 'B' },
            { type: 'line', from: on(90), to: on(233.13) },
            { type: 'line', from: on(90), to: on(306.87) },
            { type: 'line', from: on(143.13), to: on(233.13), color: RED },
            { type: 'line', from: on(143.13), to: on(306.87), color: RED },
            { type: 'write', text: 'Who sees the goal at a larger angle?', color: BLUE },
          ],
        },
        {
          say: r`Measure with a protractor — and you'll be surprised: from every point of one arc of the circle the goal is seen at the same angle! Why is that? And how is this angle related to the central angle? Today we'll find out.`,
          board: [
            { type: 'write', text: 'We measure — the angles are equal!', color: RED },
            { type: 'write', text: 'Why? How is it related to the central angle?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Take points $A$ and $B$ on a circle so that $\angle AOB = 90^\circ$. On the major arc mark three different points $C_1$, $C_2$, $C_3$ and measure $\angle AC_1B$, $\angle AC_2B$, $\angle AC_3B$ with a protractor: $45^\circ$ every time. For $\angle AOB = 120^\circ$ the experiment gives $60^\circ$. An angle with its vertex on the circle turns out to be half the central angle.`,
      steps: [
        {
          say: r`Let's do an experiment ourselves. Take points A and B so that the central angle A O B is ninety degrees. Now mark a point C on the major arc and measure the angle A C B: forty-five degrees.`,
          board: [
            { type: 'newPage' },
            ...circle(),
            { type: 'line', from: [0, 0], to: on(0), color: BLUE },
            { type: 'line', from: [0, 0], to: on(90), color: BLUE },
            { type: 'angle', vertex: [0, 0], a: on(0), b: on(90) },
            { type: 'point', at: on(0), label: 'A' },
            { type: 'point', at: on(90), label: 'B' },
            { type: 'line', from: on(233.13), to: on(0), color: RED },
            { type: 'line', from: on(233.13), to: on(90), color: RED },
            { type: 'angle', vertex: on(233.13), a: on(0), b: on(90) },
            { type: 'point', at: on(233.13), label: 'C' },
            { type: 'write', text: r`$\angle AOB = 90^\circ$, $\ \angle ACB = 45^\circ$` },
          ],
        },
        {
          say: r`Move the point C somewhere else — to the left, then down. Forty-five degrees every time! If we make the central angle one hundred twenty degrees, the angle on the circle comes out as sixty. The pattern is clear: an angle with its vertex on the circle is half the central angle.`,
          board: [
            { type: 'write', text: r`$C_1, C_2, C_3$: $\ 45^\circ$, $\ 45^\circ$, $\ 45^\circ$` },
            { type: 'write', text: r`$\angle AOB = 120^\circ$: $\ \angle ACB = 60^\circ$` },
            { type: 'write', text: r`$\angle ACB = \frac{1}{2}\angle AOB$ ?`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Test the pattern. The central angle A O B is one hundred forty degrees. At what angle is the chord A B seen from a point C on the major arc?`,
          board: [
            { type: 'write', text: r`$\angle AOB = 140^\circ$: $\ \angle ACB = \ ?$`, color: RED },
          ],
          check: {
            question: r`If $\angle AOB = 140^\circ$, then for a point $C$ on the major arc, $\angle ACB$ is:`,
            choices: [r`$140^\circ$`, r`$280^\circ$`, r`$70^\circ$`, r`$40^\circ$`],
            answerIndex: 2,
            explanation: r`Half the central angle: $140^\circ \div 2 = 70^\circ$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
An angle with its vertex at the center of a circle is called a \textbf{central angle}. An angle whose vertex lies on the circle and whose sides intersect the circle is called an \textbf{inscribed angle}. The arc lying inside the angle is the arc the angle \textbf{intercepts}. The degree measure of an arc equals the central angle that intercepts it.
\end{definition}
\begin{theorem}[the inscribed angle theorem]
An inscribed angle equals half of the arc it intercepts, that is, half of the central angle intercepting the same arc: $\angle ACB = \frac{1}{2}\angle AOB$.
\end{theorem}
\begin{proof}
\emph{Case 1: the side $CA$ is a diameter.} In $\triangle OCB$, $OC = OB$, so $\angle OCB = \angle OBC$. $\angle AOB$ is an exterior angle of this triangle: $\angle AOB = \angle OCB + \angle OBC = 2\angle ACB$.

\emph{Case 2: the center lies inside the angle.} Draw the diameter $CD$: $\angle ACB = \angle ACD + \angle DCB = \frac{1}{2}\angle AOD + \frac{1}{2}\angle DOB = \frac{1}{2}\angle AOB$.

\emph{Case 3: the center lies outside the angle} — similarly, but with a difference instead of a sum.
\end{proof}
\begin{property}[corollaries]
1) Inscribed angles intercepting the same arc are equal. 2) An inscribed angle intercepting a diameter (an angle inscribed in a semicircle) is a right angle: $\frac{1}{2} \cdot 180^\circ = 90^\circ$.
\end{property}`,
      steps: [
        {
          say: r`First, the exact names. An angle with its vertex at the center is a central angle. An angle with its vertex on the circle is an inscribed angle. The arc that lies inside the angle is the arc it intercepts. The theorem: an inscribed angle equals half of the arc it intercepts.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: 'Central: vertex at $O$; inscribed: vertex on the circle',
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\angle ACB = \frac{1}{2}\angle AOB = \frac{1}{2}\smile AB`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`We'll start the proof with the simplest case: one side of the angle is a diameter. In triangle O C B, the sides O C and O B are radii, so it's isosceles, and the angles at C and B are equal. And angle A O B is an exterior angle of this triangle: it equals the sum of the two interior ones, that is, twice the angle C.`,
          board: [
            ...circle(),
            { type: 'line', from: on(180), to: on(0), color: BLUE },
            { type: 'line', from: on(180), to: on(53.13), color: RED },
            { type: 'line', from: [0, 0], to: on(53.13), color: RED },
            { type: 'point', at: on(180), label: 'C' },
            { type: 'point', at: on(0), label: 'A' },
            { type: 'point', at: on(53.13), label: 'B' },
            { type: 'angle', vertex: on(180), a: on(0), b: on(53.13) },
            { type: 'angle', vertex: [0, 0], a: on(0), b: on(53.13) },
            { type: 'write', text: r`$OC = OB \Rightarrow \angle OCB = \angle OBC$` },
            {
              type: 'write',
              text: r`$\angle AOB = \angle OCB + \angle OBC = 2\angle ACB$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`If the center lies inside the angle, draw a diameter from C. The angle splits into two parts, each of which is the first case — and we add them. If the center is outside the angle, we subtract. Two important corollaries: inscribed angles intercepting the same arc are equal — that's the players' secret! And an angle that intercepts a diameter is ninety degrees.`,
          board: [
            { type: 'newPage' },
            ...circle(),
            { type: 'line', from: on(270), to: on(90), color: BLUE },
            { type: 'line', from: on(270), to: on(143.13), color: RED },
            { type: 'line', from: on(270), to: on(36.87), color: RED },
            { type: 'point', at: on(270), label: 'C' },
            { type: 'point', at: on(90), label: 'D' },
            { type: 'point', at: on(143.13), label: 'A' },
            { type: 'point', at: on(36.87), label: 'B' },
            {
              type: 'write',
              text: r`$\angle ACB = \frac{1}{2}\angle AOD + \frac{1}{2}\angle DOB$`,
            },
            {
              type: 'write',
              text: r`An angle inscribed in a semicircle $= 90^\circ$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Let's check. A B is a diameter of the circle, and C is another point on the circle. What is the angle A C B? Think about which arc the diameter cuts off.`,
          board: [{ type: 'write', text: r`$AB$ is a diameter: $\ \angle ACB = \ ?$`, color: RED }],
          check: {
            question: r`$AB$ is a diameter, and $C$ lies on the circle. What is $\angle ACB$?`,
            choices: [r`$180^\circ$`, r`$90^\circ$`, r`$45^\circ$`, r`it depends on $C$`],
            answerIndex: 1,
            explanation: r`A diameter divides the circle into two arcs of $180^\circ$: $\angle ACB = \frac{1}{2} \cdot 180^\circ = 90^\circ$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[finding an angle in a circle]
\begin{enumerate}
\item Determine which arc the angle intercepts: the arc lies \emph{inside} the angle, and the vertex of the angle does \emph{not} lie on this arc.
\item Central angle $=$ arc; inscribed angle $= \frac{1}{2}$ arc.
\item If needed, find the other arc: $360^\circ -$ arc.
\item Look for other inscribed angles intercepting the same arc — they are equal.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Now the method. The most important step is to find the arc the angle intercepts. The points A and B divide the circle into two arcs. The intercepted arc lies inside the angle, and the vertex of the angle is not on it but on the other arc.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: '1) The intercepted arc is inside the angle',
              color: BLUE,
            },
            { type: 'write', text: 'The vertex is not on this arc!', color: RED },
            { type: 'underline', color: RED },
            {
              type: 'write',
              text: r`2) Central $=$ arc, inscribed $= \frac{1}{2}$ arc`,
              color: BLUE,
            },
            { type: 'write', text: r`3) The other arc: $360^\circ -$ arc`, color: BLUE },
          ],
        },
        {
          say: r`For example, the minor arc A B is one hundred forty degrees. An angle with its vertex on the major arc intercepts the minor arc — seventy degrees. And an angle with its vertex on the minor arc intercepts the major arc: three hundred sixty minus one hundred forty is two hundred twenty, and half of that is one hundred ten degrees.`,
          board: [
            ...circle(),
            { type: 'point', at: on(-20), label: 'A' },
            { type: 'point', at: on(120), label: 'B' },
            { type: 'line', from: on(230), to: on(-20), color: RED },
            { type: 'line', from: on(230), to: on(120), color: RED },
            { type: 'point', at: on(230), label: 'C' },
            { type: 'line', from: on(50), to: on(-20), color: GREEN },
            { type: 'line', from: on(50), to: on(120), color: GREEN },
            { type: 'point', at: on(50), label: 'D' },
            { type: 'write', text: r`$\smile AB = 140^\circ$: $\ \angle ACB = 70^\circ$` },
            {
              type: 'write',
              text: r`$\angle ADB = \frac{1}{2}(360^\circ - 140^\circ) = 110^\circ$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Your turn. What is the sum of the angles C and D in the drawing? It's not a random number — add seventy and one hundred ten and think about why.`,
          board: [{ type: 'write', text: r`$\angle ACB + \angle ADB = \ ?$`, color: RED }],
          check: {
            question: r`The sum of two inscribed angles that subtend the same chord from different arcs of the circle is:`,
            choices: [r`$360^\circ$`, r`$90^\circ$`, r`$180^\circ$`, r`it depends on the arc`],
            answerIndex: 2,
            explanation: r`$\frac{1}{2}x + \frac{1}{2}(360^\circ - x) = 180^\circ$. For example, $70^\circ + 110^\circ = 180^\circ$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\angle AOB = 80^\circ$. Find the inscribed angle intercepting the same arc. If an inscribed angle is $35^\circ$, what is the central angle?
\end{example}
\begin{solution}
$\frac{80^\circ}{2} = 40^\circ$; $\ 2 \cdot 35^\circ = 70^\circ$.
\end{solution}
\begin{example}
$AB$ is a diameter, $C$ lies on the circle, $\angle CAB = 28^\circ$. Find $\angle ABC$.
\end{example}
\begin{solution}
$\angle ACB = 90^\circ$ (it intercepts a diameter). $\ \angle ABC = 90^\circ - 28^\circ = 62^\circ$.
\end{solution}
\begin{example}
The points $A$, $B$, $C$ divide a circle into arcs in the ratio $2 : 3 : 4$. Find the angles of $\triangle ABC$.
\end{example}
\begin{solution}
$2x + 3x + 4x = 360^\circ$, $x = 40^\circ$: the arcs are $80^\circ$, $120^\circ$, $160^\circ$. Each angle is half the opposite arc: $40^\circ$, $60^\circ$, $80^\circ$ (the sum is $180^\circ$ — a check).
\end{solution}
\begin{example}[exam level]
A chord $AB$ of a circle equals the radius. At what angle is the chord $AB$ seen from points of the circle?
\end{example}
\begin{solution}
$OA = OB = AB = R$ — $\triangle AOB$ is equilateral, $\angle AOB = 60^\circ$. The minor arc is $60^\circ$, the major arc is $300^\circ$. Vertex on the major arc: $30^\circ$; vertex on the minor arc: $150^\circ$. Answer: $30^\circ$ or $150^\circ$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is a direct calculation: the central angle is eighty degrees, so the inscribed angle intercepting the same arc is forty. The other way round: if the inscribed angle is thirty-five, the central angle is seventy. Halving and doubling — don't mix them up.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\angle AOB = 80^\circ \Rightarrow \angle ACB = 40^\circ$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\angle ACB = 35^\circ \Rightarrow \angle AOB = 70^\circ$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second: A B is a diameter, and the angle C A B is twenty-eight degrees. The angle C intercepts a diameter — so it's ninety degrees. Find the remaining angle from the angle sum of a triangle.`,
          board: [
            ...circle(),
            { type: 'line', from: on(180), to: on(0), color: BLUE },
            { type: 'line', from: on(180), to: on(53.13), color: RED },
            { type: 'line', from: on(0), to: on(53.13), color: RED },
            { type: 'point', at: on(180), label: 'A' },
            { type: 'point', at: on(0), label: 'B' },
            { type: 'point', at: on(53.13), label: 'C' },
            { type: 'angle', vertex: on(53.13), a: on(180), b: on(0) },
            { type: 'write', text: r`2) $AB$ — diameter, $\ \angle CAB = 28^\circ$`, color: BLUE },
            { type: 'write', text: r`$\angle ACB = 90^\circ$` },
          ],
          check: {
            question: r`What is $\angle ABC$?`,
            choices: [r`$28^\circ$`, r`$62^\circ$`, r`$152^\circ$`, r`$56^\circ$`],
            answerIndex: 1,
            explanation: r`$\angle ABC = 180^\circ - 90^\circ - 28^\circ = 62^\circ$.`,
          },
        },
        {
          say: r`The third: the points A, B, C divide the circle into arcs in the ratio two to three to four. Nine equal parts make three hundred sixty degrees, so one part is forty. The arcs are eighty, one hundred twenty and one hundred sixty. Each angle of the triangle is half the opposite arc: forty, sixty, eighty. The sum is one hundred eighty — the check passes.`,
          board: [
            { type: 'newPage' },
            ...circle(),
            {
              type: 'polygon',
              points: [on(210), on(290), on(50)],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'write',
              text: r`3) $2x + 3x + 4x = 360^\circ$, $\ x = 40^\circ$`,
              color: BLUE,
            },
            { type: 'write', text: r`Arcs: $80^\circ$, $\ 120^\circ$, $\ 160^\circ$` },
            {
              type: 'write',
              text: r`Angles: $40^\circ$, $\ 60^\circ$, $\ 80^\circ$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`And an exam-level problem. A chord equals the radius. At what angle is it seen from points of the circle? In triangle A O B all three sides equal the radius — it's equilateral, so the central angle is sixty degrees. Now careful: the circle has two arcs. Consider both cases.`,
          board: [
            { type: 'newPage' },
            ...circle(),
            { type: 'polygon', points: [[0, 0], on(-30), on(30)] },
            { type: 'point', at: on(-30), label: 'A' },
            { type: 'point', at: on(30), label: 'B' },
            { type: 'line', from: on(180), to: on(-30), color: RED },
            { type: 'line', from: on(180), to: on(30), color: RED },
            { type: 'point', at: on(180), label: 'C' },
            {
              type: 'write',
              text: r`4) $OA = OB = AB = R$, $\ \angle AOB = 60^\circ$`,
              color: BLUE,
            },
            { type: 'write', text: r`Arcs: $60^\circ$ and $300^\circ$` },
          ],
          check: {
            question: r`At what angle is a chord equal to the radius seen from points of the circle?`,
            choices: [
              r`only $30^\circ$`,
              r`only $60^\circ$`,
              r`$30^\circ$ or $150^\circ$`,
              r`$60^\circ$ or $120^\circ$`,
            ],
            answerIndex: 2,
            explanation: r`Vertex on the major arc: $\frac{60^\circ}{2} = 30^\circ$; vertex on the minor arc: $\frac{300^\circ}{2} = 150^\circ$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Taking the inscribed angle to be equal to the central angle: with $\angle AOB = 80^\circ$, writing "$\angle ACB = 80^\circ$" is \emph{wrong}; the correct answer is $40^\circ$.
\end{remark}
\begin{remark}[mistake 2]
Calculating "the wrong way round": if an inscribed angle is $35^\circ$, then "the central angle is $17.5^\circ$" is \emph{wrong}. The central angle is always \emph{larger}: $70^\circ$.
\end{remark}
\begin{remark}[mistake 3]
Choosing the wrong arc. An angle whose vertex lies on the minor arc intercepts the major arc. If $\angle AOB = 100^\circ$, then for a vertex on the minor arc $\angle ADB = \frac{1}{2}(360^\circ - 100^\circ) = 130^\circ$, not $50^\circ$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is forgetting the half: writing the inscribed angle as equal to the central angle. The second is calculating the wrong way round: dividing by two when finding the central angle from the inscribed one. Remember: the central angle is always twice as large.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\angle AOB = 80^\circ$: $\ \angle ACB = 80^\circ$ ✗ $\quad 40^\circ$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\angle ACB = 35^\circ$: $\ \angle AOB = 17.5^\circ$ ✗ $\quad 70^\circ$ ✓`,
              color: RED,
            },
            { type: 'write', text: 'The central angle is always 2 times as large', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third mistake is the subtlest — taking the wrong arc. If the vertex of an angle lies on the minor arc, the angle intercepts the major arc and comes out obtuse. Look at the drawing: the point D is on the minor arc, so its angle is half of the major arc.`,
          board: [
            ...circle(),
            { type: 'point', at: on(-50), label: 'A' },
            { type: 'point', at: on(50), label: 'B' },
            { type: 'line', from: [0, 0], to: on(-50), color: BLUE },
            { type: 'line', from: [0, 0], to: on(50), color: BLUE },
            { type: 'line', from: on(0), to: on(-50), color: RED },
            { type: 'line', from: on(0), to: on(50), color: RED },
            { type: 'point', at: on(0), label: 'D' },
            {
              type: 'write',
              text: r`Vertex on the minor arc → intercepts the major arc`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check. In the drawing, the central angle A O B is one hundred degrees. The point D lies on the minor arc. What is the angle A D B?`,
          board: [
            {
              type: 'write',
              text: r`$\angle AOB = 100^\circ$, $\ D$ is on the minor arc`,
              color: RED,
            },
          ],
          check: {
            question: r`What is $\angle ADB$?`,
            choices: [r`$50^\circ$`, r`$100^\circ$`, r`$130^\circ$`, r`$260^\circ$`],
            answerIndex: 2,
            explanation: r`$\angle ADB$ intercepts the major arc: $\frac{1}{2}(360^\circ - 100^\circ) = 130^\circ$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item A central angle $=$ the arc it intercepts; an inscribed angle $= \frac{1}{2}$ the arc.
\item Inscribed angles intercepting the same arc are equal.
\item An inscribed angle intercepting a diameter is $90^\circ$.
\item The sum of two inscribed angles that subtend the same chord from different arcs is $180^\circ$.
\item First determine which arc the angle intercepts.
\end{itemize}
\textbf{Next:} cyclic quadrilaterals (opposite angles add up to $180^\circ$), the angle between a tangent and a chord, the law of sines $\frac{a}{\sin A} = 2R$.`,
      steps: [
        {
          say: r`Let's sum up. A central angle equals its arc, and an inscribed angle equals half the arc. This gives two important corollaries: inscribed angles intercepting the same arc are equal, and an angle that intercepts a diameter is a right angle. Every time, first determine which arc the angle intercepts.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`\angle ACB = \frac{1}{2}\angle AOB = \frac{1}{2}\smile AB`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'Same intercepted arc — equal angles' },
            { type: 'write', text: r`Inscribed in a semicircle $= 90^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`This theorem is the key to the next topics: it gives us both the fact that opposite angles of a cyclic quadrilateral add up to one hundred eighty degrees, and the law of sines. On the National Certificate exam, almost half of the circle problems rely on this theorem. Good luck!`,
          board: [
            {
              type: 'write',
              text: r`Next: cyclic quadrilaterals, $\frac{a}{\sin A} = 2R$`,
            },
          ],
        },
      ],
    },
  ],
};
