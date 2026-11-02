import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const O: P = [0, 0];
const pt = (at: P, label: string) => ({ type: 'point' as const, at, label });
const seg = (from: P, to: P, color?: string) => ({ type: 'line' as const, from, to, color });
const tri = (points: P[], labels: string[]) => ({ type: 'polygon' as const, points, labels });

/** Grade 9. Circumference, area of a circle and sector; isometries (reflection, rotation, translation) — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s6',
  locale: 'en',
  grade: 9,
  plan: {
    title: 'Circle measurements and transformations of the plane',
    objectives: [
      r`Use the formulas for the circumference $C = 2\pi R$ and the area of a circle $A = \pi R^2$`,
      r`Calculate arc length and sector area from the angle at the centre`,
      'Find the area of a ring (annulus) and solve real-life problems (wheels, pizza)',
      'Know the definition of an isometry and carry out reflections, rotations and translations in coordinates',
    ],
    prerequisites: [
      'Circle, radius, diameter',
      'Angle at the centre and arcs',
      'Regular polygons',
      'The coordinate plane',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: circle and disc',
        goal: r`Refresh the difference between a circle and a disc, and the number $\pi$`,
        keyPoints: [
          'A circle is a line; a disc is the region it encloses',
          r`$\pi = \frac{C}{d} \approx 3.14$`,
        ],
        exampleIdeas: [r`$d = 10 \Rightarrow C = 10\pi$`],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why do we need this?',
        goal: 'Real-life questions: the distance a wheel travels, a slice of pizza, patterns',
        keyPoints: [
          'How far does a bicycle wheel go in one turn?',
          'Patterns are built using reflections and rotations',
        ],
        exampleIdeas: ['a wheel with $d = 70$ cm'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Finding the area of a circle',
        goal: 'Get a feel for the formulas with an inscribed hexagon and by cutting the disc into sectors',
        keyPoints: [
          r`Perimeter of the hexagon $6R < C$`,
          'Cut the disc into sectors and rearrange them into a “rectangle”',
          r`$A \approx \pi R \cdot R$`,
        ],
        exampleIdeas: [],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Arc length and sector area',
        goal: 'Derive the formulas using proportion',
        keyPoints: [
          r`$\ell = \frac{\pi R\alpha}{180}$`,
          r`$A_{\text{sector}} = \frac{\pi R^2\alpha}{360} = \frac{\ell R}{2}$`,
          r`Ring: $A = \pi(R^2 - r^2)$`,
        ],
        exampleIdeas: [r`$R = 6$, $\alpha = 120^\circ$`],
      },
      {
        id: 'motions',
        kind: 'define',
        title: 'Isometries',
        goal: 'The definition of an isometry and the rules in coordinates',
        keyPoints: [
          'An isometry preserves distance',
          r`Reflections: $(x, -y)$, $(-x, y)$, $(-x, -y)$, $(y, x)$`,
          r`Rotation $90^\circ$: $(x, y) \to (-y, x)$; translation: $(x + m, y + n)$`,
        ],
        exampleIdeas: [r`$A(2, 5) \to A'(-5, 2)$`],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'Step by step: sector → wheel → ring → reflections → exam',
        keyPoints: [
          'Sector',
          'Distance a wheel travels',
          'Ring',
          'Reflections',
          'Angle from an arc',
        ],
        exampleIdeas: [
          r`$\ell = 4\pi$, $A = 12\pi$`,
          r`$700\pi$ m $\approx 2.2$ km`,
          r`$16\pi$`,
          r`$\ell = 6\pi$, $R = 9$: $\alpha = 120^\circ$`,
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Look at frequent mistakes and understand why they happen',
        keyPoints: [
          'Using the diameter instead of the radius',
          'Mixing up 360 and 180 in the sector formula',
          'Mixing up reflections in the x-axis and the y-axis',
        ],
        exampleIdeas: [r`$d = 10$: $A = 100\pi$ ✗`],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring the key ideas together and link them to the next topics',
        keyPoints: [
          r`A circle of radius $R$ has circumference $C = 2\pi R$ and area $A = \pi R^2$; always substitute the radius into these formulas, not the diameter.`,
          r`An arc and a sector with angle $\alpha^\circ$ at the centre are the fraction $\frac{\alpha}{360}$ of the whole circle: $\ell = \frac{\pi R\alpha}{180}$, $A = \frac{\pi R^2\alpha}{360} = \frac{\ell R}{2}$.`,
          r`An isometry preserves distance: reflections, rotations and translations map a shape onto a congruent shape and are carried out in coordinates with simple rules.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`A \textbf{circle} is the set of points at distance $R$ from the centre (a line); a \textbf{disc} is the circle together with its inside (a region).
\begin{definition}
For every circle, the ratio of its circumference to its diameter is the same number, written $\pi$:
\[ \pi = \frac{C}{d} \approx 3.14. \]
\end{definition}
So $C = \pi d = 2\pi R$. For example, a circle with diameter $10$ cm has circumference $10\pi \approx 31.4$ cm.`,
      steps: [
        {
          say: r`Hello! Today's lesson has two topics: circle measurements and transformations of the plane. First let's remember: a circle is a line, and a disc is the whole region enclosed by the circle. If we measure a circle with a piece of string and divide by the diameter, we always get the same number — $\pi$.`,
          board: [
            { type: 'write', text: 'Circle and disc', color: BLUE },
            { type: 'circle', center: O, r: 4 },
            seg([-4, 0], [4, 0], RED),
            pt(O, 'O'),
            { type: 'formula', latex: r`\pi = \frac{C}{d} \approx 3.14` },
          ],
        },
        {
          say: r`So the circumference is the diameter times $\pi$, or two radii times $\pi$. Come on, quickly work it out: what is the circumference of a circle with diameter 10?`,
          board: [
            { type: 'formula', latex: r`C = \pi d = 2\pi R` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`What is the circumference of a circle with diameter $10$ cm?`,
            choices: [r`$10\pi$ cm`, r`$20\pi$ cm`, r`$5\pi$ cm`, r`$100\pi$ cm`],
            answerIndex: 0,
            explanation: r`$C = \pi d = 10\pi \approx 31.4$ cm.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A bicycle wheel has diameter $70$ cm. If the wheel turns $1000$ times, how far does the bicycle travel?
\end{example}
The circumference answers questions like this. A slice of pizza is a \emph{sector}, and we find its area using the angle at the centre. In architectural patterns (for example, the girih patterns on the portals of the Registan), one piece is repeated using reflections and rotations — these are \emph{isometries}.`,
      steps: [
        {
          say: r`Real-life questions. A bicycle wheel has a diameter of 70 centimetres. If it turns a thousand times, how far does the bicycle go? If we cut a pizza into 6 equal slices, what is the area of one slice?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Wheel: $d = 70$ cm, 1000 turns', color: BLUE },
            { type: 'write', text: 'A slice of pizza is a sector' },
            { type: 'circle', center: O, r: 4 },
            seg(O, [4, 0]),
            seg(O, [2, 3.46]),
          ],
        },
        {
          say: r`One more question: look at the patterns on the portals of the Registan — one piece is rotated, reflected as if in a mirror, and repeated many times. Transformations like these are called isometries. Today we'll learn about both.`,
          board: [
            { type: 'write', text: 'Pattern: one piece + isometries', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`A regular hexagon inscribed in a circle has side $R$ and perimeter $6R$. The circle is longer than the hexagon: $C > 6R$, that is $\pi > 3$. As the number of sides increases, the perimeter of the polygon gets closer and closer to the circumference.

To find the area of a disc, we cut it into many thin sectors and lay them side by side, alternately (one pointing up, one pointing down). We get almost a rectangle: its length is half the circumference $\pi R$ and its height is $R$. So
\[ A = \pi R \cdot R = \pi R^2. \]`,
      steps: [
        {
          say: r`Let's see why $\pi$ is bigger than 3. I'll draw a regular hexagon inside a circle. Each of its sides equals the radius, so its perimeter is $6R$. The circle is longer than the hexagon, so $2\pi R > 6R$ and $\pi > 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: O, r: 4 },
            {
              type: 'polygon',
              points: [
                [4, 0],
                [2, 3.46],
                [-2, 3.46],
                [-4, 0],
                [-2, -3.46],
                [2, -3.46],
              ],
            },
            seg(O, [4, 0], RED),
            seg(O, [2, 3.46], RED),
            { type: 'write', text: r`$P_6 = 6R < C = 2\pi R \Rightarrow \pi > 3$` },
          ],
        },
        {
          say: r`Now the area of a disc. We cut the disc like a pizza into lots of thin slices and lay them side by side, alternately. We get almost a rectangle: its length is half the circumference, that is $\pi R$, and its height is $R$.`,
          board: [
            { type: 'write', text: 'Rearrange the sectors → a rectangle', color: BLUE },
            { type: 'write', text: r`length $\pi R$, height $R$` },
            { type: 'formula', latex: r`A = \pi R \cdot R = \pi R^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`What do you think: if we double the radius, how many times bigger does the area of the circle get? Look at the formula and answer.`,
          board: [{ type: 'write', text: r`$R \to 2R$: $A$ = ?`, color: BLUE }],
          check: {
            question: r`The radius of a circle is multiplied by $2$. How many times bigger is the area?`,
            choices: ['$4$ times', '$2$ times', '$8$ times'],
            answerIndex: 0,
            explanation: r`$\pi(2R)^2 = 4\pi R^2$ — the area is proportional to the square of the radius, so it is $4$ times bigger.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`The whole circle is an arc of $360^\circ$. An arc with angle $\alpha^\circ$ at the centre is the fraction $\frac{\alpha}{360}$ of the whole circle, and the sector is the fraction $\frac{\alpha}{360}$ of the whole disc.
\begin{theorem}
For radius $R$ and angle at the centre $\alpha^\circ$, the arc length and sector area are:
\[ \ell = \frac{2\pi R\cdot\alpha}{360} = \frac{\pi R\alpha}{180}, \qquad A_{\text{sector}} = \frac{\pi R^2\alpha}{360} = \frac{\ell R}{2}. \]
\end{theorem}
\begin{property}
The region between two concentric circles with radii $R$ and $r$ is a \textbf{ring} (annulus); its area is $A = \pi R^2 - \pi r^2 = \pi(R^2 - r^2)$.
\end{property}`,
      steps: [
        {
          say: r`Now arcs and sectors. The whole circle is 360 degrees. An arc with angle $\alpha$ at the centre is the fraction $\frac{\alpha}{360}$ of the whole circle. So we multiply the circumference by that fraction and simplify.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: O, r: 4 },
            seg(O, [4, 0], RED),
            seg(O, [-2, 3.46], RED),
            { type: 'angle', vertex: O, a: [4, 0], b: [-2, 3.46] },
            pt(O, 'O'),
            {
              type: 'formula',
              latex: r`\ell = 2\pi R\cdot\frac{\alpha}{360} = \frac{\pi R\alpha}{180}`,
            },
          ],
        },
        {
          say: r`The sector area works the same way: it's the fraction $\frac{\alpha}{360}$ of the area of the disc. The interesting thing is that we can also write it using the arc length: $\frac{\ell R}{2}$. It looks like the area of a triangle: the base is the arc and the height is the radius.`,
          board: [
            { type: 'formula', latex: r`A = \frac{\pi R^2\alpha}{360} = \frac{\ell R}{2}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`And a ring is the region between two concentric circles. We subtract the area of the small disc from the big one. Now check: what fraction of the whole disc is a $90^\circ$ sector?`,
          board: [{ type: 'formula', latex: r`A_{\text{ring}} = \pi(R^2 - r^2)` }],
          check: {
            question: r`What is the area of a sector with radius $4$ and angle $90^\circ$ at the centre?`,
            choices: [r`$4\pi$`, r`$16\pi$`, r`$8\pi$`, r`$2\pi$`],
            answerIndex: 0,
            explanation: r`$90^\circ$ is a quarter of the disc: $\frac{\pi\cdot 16\cdot 90}{360} = 4\pi$.`,
          },
        },
      ],
    },
    /* 5. motions */
    {
      materialLatex: r`\begin{definition}
A transformation of the plane that preserves the distance between points is called an \textbf{isometry}: if $A \to A'$ and $B \to B'$, then $A'B' = AB$.
\end{definition}
An isometry maps a segment to an equal segment, an angle to an equal angle, and a shape to a congruent shape.
\begin{rule}
\begin{itemize}
\item Reflection in the $x$-axis: $(x, y) \to (x, -y)$; in the $y$-axis: $(x, y) \to (-x, y)$.
\item Reflection in the origin: $(x, y) \to (-x, -y)$; in the line $y = x$: $(x, y) \to (y, x)$.
\item Reflection in the point $C(a, b)$: $(x, y) \to (2a - x, 2b - y)$.
\item Translation by the vector $\vec p(m, n)$: $(x, y) \to (x + m, y + n)$.
\item Rotation about $O$ by $90^\circ$ anticlockwise: $(x, y) \to (-y, x)$; by $180^\circ$ — $(-x, -y)$.
\end{itemize}
\end{rule}`,
      steps: [
        {
          say: r`Now the second topic — isometries. An isometry is a transformation that preserves distance: the shape changes position, but its size and shape stay the same. Let's take triangle $ABC$ and reflect it in the $y$-axis: the sign of $x$ changes.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            tri(
              [
                [1, 1],
                [4, 1],
                [1, 3],
              ],
              ['A', 'B', 'C'],
            ),
            tri(
              [
                [-1, 1],
                [-4, 1],
                [-1, 3],
              ],
              ["A'", "B'", "C'"],
            ),
            { type: 'write', text: r`$y$-axis: $(x, y) \to (-x, y)$`, color: BLUE },
            { type: 'write', text: r`$x$-axis: $(x, y) \to (x, -y)$` },
          ],
        },
        {
          say: r`Now let's rotate about the origin by 90 degrees anticlockwise. The rule: the point $(x, y)$ goes to $(-y, x)$. The point $B(4, 1)$ has moved to $(-1, 4)$. Look, the size of the triangle hasn't changed — it has only turned.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            tri(
              [
                [1, 1],
                [4, 1],
                [1, 3],
              ],
              ['A', 'B', 'C'],
            ),
            tri(
              [
                [-1, 1],
                [-1, 4],
                [-3, 1],
              ],
              ["A'", "B'", "C'"],
            ),
            { type: 'write', text: r`$90^\circ$: $(x, y) \to (-y, x)$`, color: RED },
            { type: 'write', text: r`$B(4, 1) \to B'(-1, 4)$` },
          ],
        },
        {
          say: r`In a translation, the same vector is added to every point: $(x, y) \to (x + m, y + n)$. Now check: if we rotate $A(2, 5)$ about the origin by $90^\circ$, where does it land?`,
          board: [
            { type: 'write', text: r`$\vec p(m, n)$: $(x, y) \to (x + m,\ y + n)$`, color: GREEN },
          ],
          check: {
            question: r`Where does $A(2, 5)$ go under a $90^\circ$ anticlockwise rotation about $O$?`,
            choices: ['$(-5, 2)$', '$(5, -2)$', '$(-2, 5)$', '$(5, 2)$'],
            answerIndex: 0,
            explanation: r`$(x, y) \to (-y, x)$: $(2, 5) \to (-5, 2)$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$R = 6$ cm, $\alpha = 120^\circ$. Find the arc length and the sector area.
\end{example}
\begin{solution}
$\ell = \frac{\pi\cdot 6\cdot 120}{180} = 4\pi$ cm, $A = \frac{\pi\cdot 36\cdot 120}{360} = 12\pi$ cm².
\end{solution}
\begin{example}[the wheel]
A wheel with diameter $70$ cm turned $1000$ times. How far did it travel?
\end{example}
\begin{solution}
In one turn $C = 70\pi$ cm. In total $70\,000\pi$ cm $= 700\pi$ m $\approx 2199$ m $\approx 2.2$ km.
\end{solution}
\begin{example}
A ring: $R = 5$, $r = 3$. Find its area.
\end{example}
\begin{solution}
$A = \pi(25 - 9) = 16\pi$.
\end{solution}
\begin{example}
Find the images of $A(3, -2)$ after reflection in the $x$-axis, the $y$-axis, the origin and the line $y = x$.
\end{example}
\begin{solution}
$(3, 2)$, $(-3, -2)$, $(-3, 2)$, $(-2, 3)$.
\end{solution}
\begin{example}[exam level]
In a circle of radius $9$, an arc has length $6\pi$. Find the angle at the centre and the sector area.
\end{example}
\begin{solution}
$\frac{\pi\cdot 9\cdot\alpha}{180} = 6\pi \Rightarrow \alpha = \frac{6\cdot 180}{9} = 120^\circ$; $A = \frac{\ell R}{2} = \frac{6\pi\cdot 9}{2} = 27\pi$.
\end{solution}`,
      steps: [
        {
          say: r`Now a staircase of examples. The first: radius 6, angle at the centre 120 degrees. Arc length: $\pi$ times 6 times 120, divided by 180 — $4\pi$. Sector area: 36 times 120, divided by 360 — $12\pi$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $R = 6$, $\alpha = 120^\circ$`, color: BLUE },
            { type: 'write', text: r`$\ell = \frac{\pi\cdot 6\cdot 120}{180} = 4\pi$` },
            {
              type: 'write',
              text: r`$A = \frac{\pi\cdot 36\cdot 120}{360} = 12\pi$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Now back to the wheel from the start of the lesson. In one turn, the wheel travels its own circumference: $70\pi$ centimetres. In a thousand turns — $700\pi$ metres, which is about 2.2 kilometres!`,
          board: [
            { type: 'write', text: r`2) $C = 70\pi$ cm`, color: BLUE },
            { type: 'write', text: r`$1000\cdot 70\pi$ cm $= 700\pi$ m` },
            { type: 'write', text: r`$\approx 2199$ m $\approx 2.2$ km`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The third is a ring: outer radius 5, inner radius 3. We subtract the area of the small disc from the big one. You work it out!`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: O, r: 5 },
            { type: 'circle', center: O, r: 3 },
            pt(O, 'O'),
            seg(O, [5, 0], RED),
            seg(O, [0, 3], BLUE),
            { type: 'write', text: r`3) $R = 5$, $r = 3$`, color: BLUE },
          ],
          check: {
            question: r`What is the area of a ring with $R = 5$ and $r = 3$?`,
            choices: [r`$16\pi$`, r`$4\pi$`, r`$2\pi$`, r`$34\pi$`],
            answerIndex: 0,
            explanation: r`$A = \pi(5^2 - 3^2) = \pi(25 - 9) = 16\pi$.`,
          },
        },
        {
          say: r`The fourth is reflections. The point $A(3, -2)$. In the $x$-axis, the sign of $y$ changes: $(3, 2)$. In the $y$-axis, the sign of $x$: $(-3, -2)$. In the origin, both: $(-3, 2)$. In $y = x$, they swap: $(-2, 3)$.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            pt([3, -2], 'A'),
            pt([3, 2], '(3, 2)'),
            pt([-3, -2], '(-3, -2)'),
            pt([-3, 2], '(-3, 2)'),
            pt([-2, 3], '(-2, 3)'),
            { type: 'plot', expr: 'x', color: GREEN },
            { type: 'write', text: r`4) $A(3, -2)$: $(3, 2)$, $(-3, -2)$, $(-3, 2)$, $(-2, 3)$` },
          ],
        },
        {
          say: r`And an exam problem: radius 9, arc length $6\pi$. First the angle at the centre: substitute into the arc formula and find $\alpha$ — 120 degrees. The sector area can be found even without the angle: $\frac{\ell R}{2} = 27\pi$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $R = 9$, $\ell = 6\pi$`, color: BLUE },
            { type: 'write', text: r`$\frac{\pi\cdot 9\cdot\alpha}{180} = 6\pi$` },
            { type: 'write', text: r`$\alpha = \frac{6\cdot 180}{9} = 120^\circ$` },
            {
              type: 'write',
              text: r`$A = \frac{\ell R}{2} = \frac{6\pi\cdot 9}{2} = 27\pi$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The last question is reflection in a point. The centre is $C(1, 2)$, the point is $A(4, -1)$. $C$ is the midpoint of $A$ and its image $A'$. So $A' = (2a - x,\ 2b - y)$. Work it out.`,
          board: [
            {
              type: 'write',
              text: r`6) $C(1, 2)$, $A(4, -1)$, $A' = (2a - x,\ 2b - y)$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`What is the image of $A(4, -1)$ after reflection in the point $C(1, 2)$?`,
            choices: ['$(-2, 5)$', '$(-4, 1)$', '$(2, 5)$', '$(5, 1)$'],
            answerIndex: 0,
            explanation: r`$(2\cdot 1 - 4,\ 2\cdot 2 - (-1)) = (-2, 5)$. Check: the midpoint of $A$ and $A'$ is $(1, 2)$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Using the diameter instead of the radius: if $d = 10$, then $A = \pi\cdot 10^2 = 100\pi$ is \emph{wrong}. $R = 5$, $A = 25\pi$.
\end{remark}
\begin{remark}[Mistake 2]
Using $180$ instead of $360$ in the sector area (or the other way round for the arc). Check: for $\alpha = 360^\circ$ the sector must be the whole disc — $\frac{\pi R^2\cdot 360}{360} = \pi R^2$ ✓.
\end{remark}
\begin{remark}[Mistake 3]
Mixing up reflections in the $x$-axis and the $y$-axis. In a reflection in the $x$-axis the point "jumps" over the $x$-axis, so the sign of $y$ changes: $(x, y) \to (x, -y)$.
\end{remark}`,
      steps: [
        {
          say: r`Now for common mistakes. The first: using the diameter instead of the radius. If the diameter is 10, people write the area as $100\pi$. Wrong! The radius is 5, so the area is $25\pi$ — four times smaller.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$d = 10$: $A = \pi\cdot 10^2 = 100\pi$ ✗`, color: RED },
            { type: 'write', text: r`$R = 5$: $A = 25\pi$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Mistake two: using 180 instead of 360 for a sector. There's an easy check: a 360-degree sector must be the whole disc. Mistake three: mixing up reflections in the $x$-axis and the $y$-axis — when we reflect in the $x$-axis, the sign of $y$ changes.`,
          board: [
            { type: 'write', text: r`$\alpha = 360^\circ \Rightarrow A = \pi R^2$ — check` },
            { type: 'write', text: r`$x$-axis: $(x, y) \to (x, -y)$, $x$ stays`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's check: answer without falling into these traps. What is the area of a $60^\circ$ sector of a circle with diameter 12?`,
          board: [{ type: 'write', text: r`$d = 12$, $\alpha = 60^\circ$`, color: BLUE }],
          check: {
            question: r`What is the area of a $60^\circ$ sector of a circle with diameter $12$?`,
            choices: [r`$6\pi$`, r`$24\pi$`, r`$12\pi$`, r`$2\pi$`],
            answerIndex: 0,
            explanation: r`$R = 6$: $A = \frac{\pi\cdot 36\cdot 60}{360} = 6\pi$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $C = 2\pi R$, $A = \pi R^2$ — substitute the radius into the formulas.
\item Arc: $\ell = \frac{\pi R\alpha}{180}$; sector: $A = \frac{\pi R^2\alpha}{360} = \frac{\ell R}{2}$; ring: $A = \pi(R^2 - r^2)$.
\item An isometry preserves distance. $x$-axis: $(x, -y)$; $y$-axis: $(-x, y)$; $O$: $(-x, -y)$; $y = x$: $(y, x)$.
\item Rotation $90^\circ$: $(x, y) \to (-y, x)$; translation: $(x + m, y + n)$; reflection in $C(a, b)$: $(2a - x, 2b - y)$.
\end{itemize}
\textbf{Coming up next:} enlargements (similarity transformations) and solids — the surface areas and volumes of a cylinder, cone and sphere, where $\pi$ also plays the key role.`,
      steps: [
        {
          say: r`Let's sum up. The circumference is $2\pi R$ and the area of a circle is $\pi R^2$ — we always substitute the radius. An arc and a sector are the fraction $\frac{\alpha}{360}$ of the whole circle and disc.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`C = 2\pi R, \quad A = \pi R^2` },
            {
              type: 'formula',
              latex: r`\ell = \frac{\pi R\alpha}{180}, \quad A_{\text{sector}} = \frac{\ell R}{2}`,
            },
          ],
        },
        {
          say: r`Isometries preserve distance: reflections, rotations and translations map a shape onto a congruent shape. In coordinates, each of them follows a simple rule. Now do the exercises — good luck!`,
          board: [
            {
              type: 'write',
              text: r`$x$-axis: $(x, -y)$ · $y$-axis: $(-x, y)$ · $90^\circ$: $(-y, x)$`,
            },
            { type: 'write', text: 'Next: enlargements, solids of revolution' },
          ],
        },
      ],
    },
  ],
};
