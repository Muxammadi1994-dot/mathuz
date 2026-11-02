import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];

/** GRE Quantitative Reasoning. Triangles and circles — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'gre-u3-t1',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Triangles and Circles (GRE Quantitative)',
    objectives: [
      r`Use the angle sum $180^\circ$, the exterior angle rule, isosceles triangles and the triangle inequality`,
      r`Apply the Pythagorean theorem, the common triples and the $45$-$45$-$90$ and $30$-$60$-$90$ triangles`,
      'Use similar triangles: equal angles, proportional sides, areas in the ratio $k^2$',
      r`Find circumference, area, arc length and sector area, and use inscribed angles and tangents`,
      r`Avoid GRE geometry traps: figures not drawn to scale, no formula sheet, no $\pi$ key on the calculator`,
    ],
    prerequisites: [
      'Angles on a line and vertical angles',
      'Square roots and simplifying radicals',
      'Proportions',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Geometry on the GRE',
        goal: 'Know how geometry appears in GRE Quant and how to read GRE figures',
        keyPoints: [
          'No formula sheet: the formulas must be memorized',
          'Figures are not necessarily drawn to scale',
          'All four question types use geometry, Quantitative Comparison most often',
        ],
        exampleIdeas: [r`Isosceles triangle with apex $50^\circ$: base angles $65^\circ$`],
      },
      {
        id: 'triangles',
        kind: 'theorem',
        title: 'Angles and sides of a triangle',
        goal: 'Use the angle sum, the exterior angle, isosceles triangles and the triangle inequality',
        keyPoints: [
          r`Angles add up to $180^\circ$; an exterior angle equals the sum of the two remote interior angles`,
          'Equal sides face equal angles; the longest side faces the largest angle',
          'Any side is less than the sum and more than the difference of the other two',
        ],
        exampleIdeas: ['Sides $5$ and $9$: third side between $4$ and $14$'],
      },
      {
        id: 'right',
        kind: 'theorem',
        title: 'Right triangles',
        goal: 'Use the Pythagorean theorem, triples and the two special right triangles',
        keyPoints: [
          '$a^2 + b^2 = c^2$; triples $3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$ and their multiples',
          r`$45$-$45$-$90$: $x$, $x$, $x\sqrt{2}$`,
          r`$30$-$60$-$90$: $x$, $x\sqrt{3}$, $2x$`,
        ],
        exampleIdeas: [r`Hypotenuse $12$ in a $30$-$60$-$90$: legs $6$ and $6\sqrt{3}$`],
      },
      {
        id: 'similar',
        kind: 'theorem',
        title: 'Similar triangles',
        goal: 'Find lengths and areas with the scale factor of similar triangles',
        keyPoints: [
          'Two equal angles make triangles similar',
          'Sides scale by $k$, areas by $k^2$',
        ],
        exampleIdeas: [r`$DE \parallel BC$, $AD = 4$, $DB = 2$, $BC = 9$: $DE = 6$`],
      },
      {
        id: 'circles',
        kind: 'theorem',
        title: 'Circles',
        goal: 'Use circumference, area, arcs, sectors, inscribed angles and tangents',
        keyPoints: [
          r`$C = 2\pi r$, $A = \pi r^2$; arcs and sectors are the fraction $\frac{\theta}{360}$`,
          'An inscribed angle is half the central angle on the same arc; a triangle on a diameter is right',
          'A tangent is perpendicular to the radius at the point of tangency',
        ],
        exampleIdeas: [r`Inscribed angle $35^\circ$: central angle $70^\circ$`],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked GRE problems: from basic to hard',
        goal: 'Solve a ladder of GRE-style triangle and circle questions in all formats',
        keyPoints: [
          'Exterior angle',
          'Isosceles right triangle area',
          'Arc length (numeric entry)',
          'Similar triangles',
          'Shaded region: circle minus inscribed right triangle',
        ],
        exampleIdeas: [
          r`Remote angles $48^\circ$ and $77^\circ$: exterior $125^\circ$`,
          'Hypotenuse $10$: area $25$',
          r`$r = 9$, $80^\circ$: arc $4\pi$`,
          r`Legs $6$, $8$ on a diameter: shaded $25\pi - 24$`,
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'GRE traps',
        goal: 'Recognize the typical geometry traps of the GRE',
        keyPoints: [
          'Trusting a figure that is not drawn to scale',
          'Forgetting that the triangle inequality is strict',
          r`Mixing up the sides of the $30$-$60$-$90$ triangle; using $k$ instead of $k^2$ for areas`,
        ],
        exampleIdeas: ['Sides $7$ and $10$: third side less than $17$'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the facts to memorize and what to drill next',
        keyPoints: [
          r`In every triangle the angles add up to $180^\circ$, the exterior angle equals the two remote interior angles, and each side is strictly between the difference and the sum of the other two.`,
          r`Right triangles are solved with $a^2 + b^2 = c^2$, the common triples and the special triangles $x$, $x$, $x\sqrt{2}$ and $x$, $x\sqrt{3}$, $2x$, while similar triangles scale sides by $k$ and areas by $k^2$.`,
          r`For circles use $C = 2\pi r$, $A = \pi r^2$, the fraction $\frac{\theta}{360}$ for arcs and sectors, inscribed angle $=$ half the central angle, and never trust a GRE figure that is not drawn to scale.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{remark}[geometry on the GRE]
The GRE Quantitative Reasoning measure has two sections: $12$ questions in $21$ minutes and $15$ questions in $26$ minutes, so you have less than two minutes per question. Geometry questions come in all four formats: Quantitative Comparison, multiple choice with one answer, multiple choice with one or more answers, and numeric entry.
\end{remark}
\begin{remark}[how to read GRE figures]
There is \textbf{no formula sheet}: every formula in this lesson must be memorized. Figures are \textbf{not necessarily drawn to scale}. You may trust the order of points on a line and that lines which look straight are straight, but not lengths or angle sizes that are not given.
\end{remark}
\begin{example}
In triangle $ABC$, $AB = AC$ and $\angle A = 50^\circ$. Then $\angle B = \angle C = \frac{180^\circ - 50^\circ}{2} = 65^\circ$.
\end{example}`,
      steps: [
        {
          say: r`Welcome to GRE geometry! There is no formula sheet on the GRE, so today we build the toolkit you must carry in your head. And one rule before anything else: GRE figures are not necessarily drawn to scale. Trust the numbers and the marks, never your eyes.`,
          board: [
            { type: 'write', text: 'GRE Quant: 2 sections, 27 questions, 47 min', color: BLUE },
            { type: 'write', text: 'no formula sheet: memorize!' },
            { type: 'write', text: 'figures NOT drawn to scale', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Here is a typical Quantitative Comparison. The triangle has two equal sides, and the angle between them is $50^\circ$. The picture looks like the base angles could be $60^\circ$ — but compute instead of looking.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [3, -3],
                [0, 4],
              ],
              labels: ['B', 'C', 'A'],
            },
            { type: 'point', at: [0, 2.6], label: '50°' },
            { type: 'write', text: r`$AB = AC$. A: $\angle B$, B: $60^\circ$`, color: BLUE },
          ],
          check: {
            question: r`In triangle $ABC$, $AB = AC$ and $\angle A = 50^\circ$. Quantity A: $\angle B$. Quantity B: $60^\circ$.`,
            choices: [
              'Quantity A is greater',
              'Quantity B is greater',
              'The two quantities are equal',
              'The relationship cannot be determined',
            ],
            answerIndex: 0,
            explanation: r`The base angles are equal: $\angle B = \frac{180^\circ - 50^\circ}{2} = 65^\circ > 60^\circ$.`,
          },
        },
      ],
    },
    /* 2. triangles */
    {
      materialLatex: r`\begin{theorem}[angles of a triangle]
The angles of a triangle add up to $180^\circ$. An exterior angle equals the sum of the two interior angles not adjacent to it.
\end{theorem}
\begin{property}[sides and angles]
Equal sides lie opposite equal angles (isosceles triangle). The longest side lies opposite the largest angle. An equilateral triangle has three $60^\circ$ angles.
\end{property}
\begin{theorem}[triangle inequality]
Each side of a triangle is less than the sum and greater than the difference of the other two sides:
\[ |a - b| < c < a + b. \]
\end{theorem}
\begin{example}
Two sides are $5$ and $9$. The third side $c$ satisfies $4 < c < 14$.
\end{example}`,
      steps: [
        {
          say: r`The three angles of any triangle add up to $180^\circ$. A useful shortcut: an exterior angle equals the sum of the two remote interior angles. Look: $x = 180^\circ - (180^\circ - a - b) = a + b$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [3, -3],
                [-1, 3],
              ],
              labels: ['', '', ''],
            },
            { type: 'line', from: [3, -3], to: [7, -3] },
            { type: 'angle', vertex: [3, -3], a: [7, -3], b: [-1, 3] },
            { type: 'point', at: [-3.9, -2.4], label: 'a' },
            { type: 'point', at: [-1, 2], label: 'b' },
            { type: 'point', at: [4.3, -2.3], label: 'x' },
            { type: 'formula', latex: r`x = a + b` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Sides and angles go together: equal sides face equal angles, and the longest side faces the largest angle. And the triangle inequality: a side must be shorter than the sum of the other two, and longer than their difference. Both inequalities are strict.`,
          board: [
            { type: 'write', text: r`equal sides $\Leftrightarrow$ equal opposite angles` },
            { type: 'write', text: 'longest side faces the largest angle' },
            { type: 'formula', latex: r`|a - b| < c < a + b` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`This is a favourite "select all" question. Two sides are 5 and 9, so the third side is between $9 - 5 = 4$ and $9 + 5 = 14$, not including the ends. Which length is impossible?`,
          board: [
            { type: 'write', text: r`$9 - 5 < c < 9 + 5$`, color: BLUE },
            { type: 'write', text: r`$4 < c < 14$`, color: GREEN },
          ],
          check: {
            question: r`Two sides of a triangle are $5$ and $9$. Which of the following CANNOT be the length of the third side?`,
            choices: ['$4$', '$6$', '$10$', '$13$'],
            answerIndex: 0,
            explanation: r`The third side must satisfy $4 < c < 14$. A side of exactly $4$ would make a flat "triangle": $4 + 5 = 9$.`,
          },
        },
      ],
    },
    /* 3. right triangles */
    {
      materialLatex: r`\begin{theorem}[Pythagorean theorem]
In a right triangle with legs $a$, $b$ and hypotenuse $c$: $a^2 + b^2 = c^2$.
\end{theorem}
\begin{remark}[triples to memorize]
$3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$, $7$-$24$-$25$ and their multiples, e.g. $6$-$8$-$10$, $9$-$12$-$15$.
\end{remark}
\begin{property}[special right triangles]
\begin{itemize}
\item $45^\circ$-$45^\circ$-$90^\circ$ (half a square): sides $x$, $x$, $x\sqrt{2}$.
\item $30^\circ$-$60^\circ$-$90^\circ$ (half an equilateral triangle): sides $x$, $x\sqrt{3}$, $2x$, the shortest side opposite $30^\circ$.
\end{itemize}
\end{property}
\begin{example}
A $30$-$60$-$90$ triangle has hypotenuse $12$. Its legs are $6$ and $6\sqrt{3}$.
\end{example}`,
      steps: [
        {
          say: r`Right triangles are everywhere on the GRE. The Pythagorean theorem, $a^2 + b^2 = c^2$, and a list of triples save you time: 3-4-5, 5-12-13, 8-15-17, and their multiples like 6-8-10. If you see legs 9 and 12, the hypotenuse is 15 without any calculation.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [-2, -3],
                [-6, 0],
              ],
              labels: ['', '', ''],
            },
            { type: 'point', at: [-4, -3.8], label: '4' },
            { type: 'point', at: [-6.7, -1.5], label: '3' },
            { type: 'point', at: [-3.6, -0.9], label: '5' },
            { type: 'formula', latex: r`a^2 + b^2 = c^2` },
            { type: 'write', text: '3-4-5, 5-12-13, 8-15-17, 7-24-25', color: BLUE },
          ],
        },
        {
          say: r`Two special triangles must be automatic. Half a square is the 45-45-90 triangle: sides $x$, $x$, $x\sqrt{2}$. Half an equilateral triangle is the 30-60-90 triangle: $x$, $x\sqrt{3}$, $2x$ — the shortest side faces $30^\circ$, the hypotenuse is twice it.`,
          board: [
            {
              type: 'polygon',
              points: [
                [1, -3],
                [4, -3],
                [1, 0],
              ],
              labels: ['', '', ''],
            },
            { type: 'point', at: [2.5, -3.8], label: 'x' },
            { type: 'point', at: [0.4, -1.5], label: 'x' },
            { type: 'point', at: [3.4, -1], label: 'x√2' },
            {
              type: 'polygon',
              points: [
                [5, -3],
                [8, -3],
                [5, 2.2],
              ],
              labels: ['', '', ''],
            },
            { type: 'point', at: [6.5, -3.8], label: 'x' },
            { type: 'point', at: [4.2, -0.4], label: 'x√3' },
            { type: 'point', at: [7.3, 0.3], label: '2x' },
            {
              type: 'write',
              text: r`$x$, $x$, $x\sqrt{2}$ and $x$, $x\sqrt{3}$, $2x$`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Try one. A 30-60-90 triangle has hypotenuse 12. The hypotenuse is $2x$, so $x = 6$ is the short leg. What is the longer leg?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2x = 12 \Rightarrow x = 6$`, color: BLUE },
          ],
          check: {
            question: r`A $30^\circ$-$60^\circ$-$90^\circ$ triangle has hypotenuse $12$. What is the length of its longer leg?`,
            choices: [r`$6\sqrt{3}$`, '$6$', r`$12\sqrt{3}$`, r`$6\sqrt{2}$`],
            answerIndex: 0,
            explanation: r`Sides are $x$, $x\sqrt{3}$, $2x$ with $2x = 12$: $x = 6$, longer leg $6\sqrt{3}$. $6$ is the shorter leg.`,
          },
        },
      ],
    },
    /* 4. similar triangles */
    {
      materialLatex: r`\begin{definition}
Two triangles are \textbf{similar} if their angles are equal. Two pairs of equal angles are enough (the third follows from $180^\circ$).
\end{definition}
\begin{property}
If triangles are similar with scale factor $k$, all corresponding lengths are multiplied by $k$ and the areas by $k^2$.
\end{property}
\begin{example}
In triangle $ABC$, $D$ is on $AB$, $E$ is on $AC$ and $DE \parallel BC$. If $AD = 4$, $DB = 2$ and $BC = 9$, then $\triangle ADE \sim \triangle ABC$ with $k = \frac{AD}{AB} = \frac{4}{6} = \frac{2}{3}$, so $DE = 6$ and the area of $ADE$ is $\frac{4}{9}$ of the area of $ABC$.
\end{example}`,
      steps: [
        {
          say: r`A line parallel to one side cuts off a smaller triangle with the same angles — a similar triangle. Here $DE$ is parallel to $BC$, $AD = 4$ and $DB = 2$. The scale factor is $\frac{AD}{AB} = \frac{4}{6} = \frac{2}{3}$, not $\frac{4}{2}$ — compare the whole side $AB$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [0, 5],
              ],
              labels: ['B', 'C', 'A'],
            },
            { type: 'line', from: [-4, -1], to: [4, -1], color: BLUE },
            { type: 'point', at: [-4, -1], label: 'D' },
            { type: 'point', at: [4, -1], label: 'E' },
            {
              type: 'write',
              text: r`$k = \frac{AD}{AB} = \frac{4}{6} = \frac{2}{3}$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$BC = 9 \Rightarrow DE = \frac{2}{3} \cdot 9 = 6$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Areas scale by the square of the factor. The small triangle has $\left(\frac{2}{3}\right)^2 = \frac{4}{9}$ of the area of the big one. On the GRE this is a classic trap: a student answers $\frac{2}{3}$ for the area ratio.`,
          board: [
            { type: 'write', text: r`lengths $\times k$, areas $\times k^2$`, color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`area ratio $= \left(\frac{2}{3}\right)^2 = \frac{4}{9}$` },
          ],
        },
      ],
    },
    /* 5. circles */
    {
      materialLatex: r`\begin{theorem}[circle formulas]
For a circle of radius $r$: $C = 2\pi r$, $A = \pi r^2$. A central angle of $\theta^\circ$ cuts off
\[ \text{arc} = \frac{\theta}{360} \cdot 2\pi r, \qquad \text{sector} = \frac{\theta}{360} \cdot \pi r^2. \]
\end{theorem}
\begin{theorem}[inscribed angles and tangents]
\begin{itemize}
\item An inscribed angle is half the central angle that cuts off the same arc.
\item An angle inscribed in a semicircle is a right angle: a triangle with a diameter as a side and the third vertex on the circle is a right triangle.
\item A tangent is perpendicular to the radius drawn to the point of tangency.
\end{itemize}
\end{theorem}
\begin{remark}[calculator]
The GRE on-screen calculator has no $\pi$ key. Most answers are left in terms of $\pi$; if a decimal is needed, use $\pi \approx 3.14$ or the value the question gives.
\end{remark}`,
      steps: [
        {
          say: r`Circles: circumference $2\pi r$, area $\pi r^2$. An arc or a sector is a fraction of the whole circle, and the fraction is $\frac{\theta}{360}$. Always find the radius first, because the GRE often gives the diameter.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [-3, 0], r: 4 },
            { type: 'point', at: [-3, 0], label: 'O' },
            { type: 'line', from: [-3, 0], to: [1, 0], color: RED },
            { type: 'line', from: [-3, 0], to: [-3, 4], color: RED },
            { type: 'angle', vertex: [-3, 0], a: [1, 0], b: [-3, 4] },
            { type: 'write', text: r`$C = 2\pi r$, $A = \pi r^2$`, color: RED },
            { type: 'write', text: r`arc, sector: fraction $\frac{\theta}{360}$` },
          ],
        },
        {
          say: r`Three angle facts. An inscribed angle is half the central angle on the same arc. If one side of the triangle is a diameter, the angle opposite it is $90^\circ$. And a tangent meets the radius at a right angle — these hidden right angles unlock many hard problems.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [-3, 0], r: 4 },
            { type: 'line', from: [-7, 0], to: [1, 0], color: BLUE },
            { type: 'line', from: [-7, 0], to: [-3.8, 3.92] },
            { type: 'line', from: [1, 0], to: [-3.8, 3.92] },
            { type: 'angle', vertex: [-3.8, 3.92], a: [-7, 0], b: [1, 0] },
            { type: 'point', at: [-3.6, 2.8], label: '90°' },
            { type: 'write', text: 'inscribed angle $=$ half the central angle' },
            { type: 'write', text: r`diameter $\Rightarrow$ right angle`, color: RED },
            { type: 'write', text: r`tangent $\perp$ radius`, color: RED },
          ],
        },
        {
          say: r`Quick check. Points $A$, $B$ and $C$ lie on a circle with centre $O$, and the inscribed angle $ACB$ is $35^\circ$. What is the central angle $AOB$ on the same arc?`,
          board: [
            { type: 'write', text: r`$\angle ACB = 35^\circ$, $\angle AOB = ?$`, color: BLUE },
          ],
          check: {
            question: r`Points $A$, $B$, $C$ lie on a circle with centre $O$, and $\angle ACB = 35^\circ$ (with $C$ not on arc $AB$). What is $\angle AOB$?`,
            choices: [r`$70^\circ$`, r`$35^\circ$`, r`$17.5^\circ$`, r`$145^\circ$`],
            answerIndex: 0,
            explanation: r`The central angle is twice the inscribed angle on the same arc: $2 \cdot 35^\circ = 70^\circ$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Two interior angles of a triangle are $48^\circ$ and $77^\circ$. Find the exterior angle at the third vertex.
\end{example}
\begin{solution}
It equals the sum of the remote interior angles: $48^\circ + 77^\circ = 125^\circ$.
\end{solution}
\begin{example}
An isosceles right triangle has hypotenuse $10$. Find its area.
\end{example}
\begin{solution}
Legs $x$ with $x\sqrt{2} = 10$, so $x^2 = 50$ and the area is $\frac{x^2}{2} = 25$.
\end{solution}
\begin{example}[numeric entry]
A circle has radius $9$. Find the length of an arc with central angle $80^\circ$, as a multiple of $\pi$.
\end{example}
\begin{solution}
$\frac{80}{360} \cdot 18\pi = \frac{2}{9} \cdot 18\pi = 4\pi$. Enter $4$.
\end{solution}
\begin{example}[hard]
A right triangle with legs $6$ and $8$ is inscribed in a circle. Find the area of the region inside the circle but outside the triangle.
\end{example}
\begin{solution}
The hypotenuse $\sqrt{36 + 64} = 10$ faces the right angle, so it is a diameter: $r = 5$. Circle area $25\pi$, triangle area $\frac{6 \cdot 8}{2} = 24$, region $25\pi - 24 \approx 54.5$.
\end{solution}`,
      steps: [
        {
          say: r`Example ladder. One, a basic question: two interior angles are $48^\circ$ and $77^\circ$. The exterior angle at the third vertex is simply their sum — no need to find the third angle.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) exterior $= 48^\circ + 77^\circ = 125^\circ$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Two: an isosceles right triangle with hypotenuse 10. The legs are $x$ and $x$, with $x\sqrt{2} = 10$. You do not even need $x$ itself: $x^2 = 50$, and the area $\frac{x^2}{2}$ is 25.`,
          board: [
            {
              type: 'write',
              text: r`2) $x\sqrt{2} = 10 \Rightarrow x^2 = \frac{100}{2} = 50$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`area $= \frac{x \cdot x}{2} = \frac{50}{2} = 25$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Three, numeric entry: radius 9, central angle $80^\circ$, give the arc length as a multiple of $\pi$. Simplify the fraction first: $\frac{80}{360} = \frac{2}{9}$. What number do you type in the box?`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [0, 0], r: 4 },
            { type: 'line', from: [0, 0], to: [4, 0], color: RED },
            { type: 'line', from: [0, 0], to: [0.69, 3.94], color: RED },
            { type: 'angle', vertex: [0, 0], a: [4, 0], b: [0.69, 3.94] },
            { type: 'point', at: [1.4, 0.8], label: '80°' },
            {
              type: 'write',
              text: r`3) $r = 9$, $\theta = 80^\circ$, arc $= \ ?\ \cdot \pi$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`A circle has radius $9$. The length of an arc with central angle $80^\circ$ is $k\pi$. What is $k$?`,
            choices: ['$4$', '$18$', '$2$', '$8$'],
            answerIndex: 0,
            explanation: r`$\frac{80}{360} \cdot 2\pi \cdot 9 = \frac{2}{9} \cdot 18\pi = 4\pi$, so $k = 4$. $18$ is the sector area coefficient: $\frac{2}{9} \cdot 81\pi = 18\pi$.`,
          },
        },
        {
          say: r`Four, the hardest type: a right triangle with legs 6 and 8 inside a circle. Its hypotenuse is 10, a 6-8-10 triple, and because it faces the right angle it is a diameter. So the radius is 5.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [0, 0], r: 5 },
            {
              type: 'polygon',
              points: [
                [-5, 0],
                [5, 0],
                [-1.4, 4.8],
              ] as P[],
              labels: ['', '', ''],
            },
            { type: 'angle', vertex: [-1.4, 4.8], a: [-5, 0], b: [5, 0] },
            { type: 'point', at: [-3.9, 2.8], label: '6' },
            { type: 'point', at: [2.3, 2.9], label: '8' },
            { type: 'point', at: [0, -0.7], label: '10' },
            { type: 'write', text: r`4) hypotenuse $10$ = diameter, $r = 5$`, color: BLUE },
          ],
        },
        {
          say: r`Now the region inside the circle but outside the triangle: circle minus triangle. The circle has area $25\pi$, the triangle $\frac{6 \cdot 8}{2} = 24$. Which answer is right?`,
          board: [
            { type: 'write', text: r`circle $= \pi \cdot 5^2$, triangle $= \frac{6 \cdot 8}{2}$` },
          ],
          check: {
            question: r`A right triangle with legs $6$ and $8$ is inscribed in a circle. What is the area of the region inside the circle and outside the triangle?`,
            choices: [r`$25\pi - 24$`, r`$100\pi - 24$`, r`$25\pi - 48$`, r`$10\pi - 24$`],
            answerIndex: 0,
            explanation: r`The hypotenuse $10$ is a diameter, $r = 5$: $25\pi - 24$. $100\pi$ uses the diameter as radius, $48$ forgets the $\frac{1}{2}$, $10\pi$ is the circumference.`,
          },
        },
        {
          say: r`If an answer must be a decimal, remember: the GRE calculator has no $\pi$ key. Type $25 \cdot 3.14159$ and subtract 24 to get about 54.5. Usually, though, the choices are in terms of $\pi$, and estimation with $\pi \approx 3$ is enough to eliminate wrong ones.`,
          board: [
            {
              type: 'write',
              text: r`no $\pi$ key: $25 \cdot 3.14159 - 24 \approx 54.5$`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[trap 1: the figure]
A figure that looks like an equilateral or right triangle may not be one. Use only given values and marks; if the figure is not drawn to scale, angles and lengths cannot be measured.
\end{remark}
\begin{remark}[trap 2: the strict inequality]
Sides $7$ and $10$ allow any third side strictly between $3$ and $17$, never $3$ or $17$ themselves.
\end{remark}
\begin{remark}[trap 3: the special triangles]
In a $30$-$60$-$90$ triangle the side opposite $60^\circ$ is $x\sqrt{3}$, not $2x$; the hypotenuse is the longest side, $2x$.
\end{remark}
\begin{remark}[trap 4: areas of similar figures]
With scale factor $k$ the area changes by $k^2$, not $k$.
\end{remark}`,
      steps: [
        {
          say: r`The GRE's favourite trap is the figure itself. A triangle that looks right-angled, or two segments that look equal, prove nothing. In Quantitative Comparison, if a needed angle is not given or forced by the facts, the answer may be "cannot be determined".`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`looks like $90^\circ$ — proves nothing ✗`, color: RED },
            { type: 'write', text: 'use only given numbers and marks ✓', color: GREEN },
          ],
        },
        {
          say: r`More traps. The triangle inequality is strict: the third side can never equal the sum. In the 30-60-90 triangle, a student writes $2x$ opposite $60^\circ$ — wrong, it is $x\sqrt{3}$. And with similar figures, areas use $k^2$.`,
          board: [
            { type: 'write', text: r`$c < a + b$, never $c = a + b$`, color: RED },
            { type: 'write', text: r`opposite $60^\circ$: $x\sqrt{3}$, not $2x$`, color: RED },
            { type: 'write', text: r`areas: $k^2$, not $k$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`A Quantitative Comparison on the first trap. Two sides of a triangle are 7 and 10, and we do not know the third. Compare it with 17.`,
          board: [{ type: 'write', text: r`sides $7$, $10$, $x$. A: $x$, B: $17$`, color: BLUE }],
          check: {
            question: r`Two sides of a triangle have lengths $7$ and $10$; the third side is $x$. Quantity A: $x$. Quantity B: $17$.`,
            choices: [
              'Quantity A is greater',
              'Quantity B is greater',
              'The two quantities are equal',
              'The relationship cannot be determined',
            ],
            answerIndex: 1,
            explanation: r`By the triangle inequality $3 < x < 17$, so $x$ is always less than $17$: Quantity B is greater.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Angles of a triangle: $180^\circ$; exterior angle $=$ sum of the remote interior angles.
\item Triangle inequality: $|a - b| < c < a + b$ (strict).
\item $a^2 + b^2 = c^2$; triples $3$-$4$-$5$, $5$-$12$-$13$, $8$-$15$-$17$, $7$-$24$-$25$.
\item $45$-$45$-$90$: $x$, $x$, $x\sqrt{2}$; $30$-$60$-$90$: $x$, $x\sqrt{3}$, $2x$.
\item Similar triangles: lengths $\times k$, areas $\times k^2$.
\item Circle: $C = 2\pi r$, $A = \pi r^2$, arcs and sectors $\frac{\theta}{360}$; inscribed angle $=$ half the central angle; diameter gives a right angle; tangent $\perp$ radius.
\end{itemize}
\textbf{Drill next:} timed mixed sets of GRE geometry, especially Quantitative Comparison with figures not drawn to scale, then polygons and solids.`,
      steps: [
        {
          say: r`Let us sum up. Triangles: $180^\circ$, the exterior angle shortcut, the strict triangle inequality. Right triangles: Pythagoras, the triples, and the two special triangles. Similar triangles: lengths by $k$, areas by $k^2$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$180^\circ$; $|a - b| < c < a + b$` },
            { type: 'write', text: r`$x, x, x\sqrt{2}$ and $x, x\sqrt{3}, 2x$` },
            { type: 'write', text: r`similar: $k$ and $k^2$` },
          ],
        },
        {
          say: r`Circles: $2\pi r$, $\pi r^2$, the fraction $\frac{\theta}{360}$, and the hidden right angles from diameters and tangents. Next, drill timed mixed sets — and never trust a figure that is not drawn to scale. Great work!`,
          board: [
            {
              type: 'write',
              text: r`arc, sector: $\frac{\theta}{360}$; diameter $\Rightarrow 90^\circ$`,
            },
            { type: 'write', text: 'trust numbers, not pictures', color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
