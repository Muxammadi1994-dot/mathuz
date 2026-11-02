import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
/** Regular n-gon with circumradius R centred at (cx, cy), first vertex at angle `start` (degrees). */
const ngon = (n: number, cx: number, cy: number, R: number, start = 0): P[] =>
  Array.from({ length: n }, (_, i) => {
    const t = ((start + (360 * i) / n) * Math.PI) / 180;
    return [round(cx + R * Math.cos(t)), round(cy + R * Math.sin(t))] as P;
  });
/** An ellipse (a flattened circle, for drawing solids) as a closed polygon. */
const ellipse = (cx: number, cy: number, a: number, b: number) => ({
  type: 'polygon' as const,
  points: Array.from({ length: 24 }, (_, i) => {
    const t = (2 * Math.PI * i) / 24;
    return [round(cx + a * Math.cos(t)), round(cy + b * Math.sin(t))] as P;
  }),
});
/** A rectangular box in oblique projection: front face w × h at (x, y), depth offset (dx, dy). */
const box = (x: number, y: number, w: number, h: number, dx: number, dy: number) => [
  {
    type: 'polygon' as const,
    points: [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
    ] as P[],
  },
  { type: 'line' as const, from: [x, y + h] as P, to: [x + dx, y + h + dy] as P },
  { type: 'line' as const, from: [x + w, y + h] as P, to: [x + w + dx, y + h + dy] as P },
  { type: 'line' as const, from: [x + w, y] as P, to: [x + w + dx, y + dy] as P },
  { type: 'line' as const, from: [x + dx, y + h + dy] as P, to: [x + w + dx, y + h + dy] as P },
  { type: 'line' as const, from: [x + w + dx, y + dy] as P, to: [x + w + dx, y + h + dy] as P },
];

/** GRE Quantitative Reasoning. Polygons and solids — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'gre-u3-t2',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Polygons and Solids (GRE Quantitative)',
    objectives: [
      r`Find the angle sum $(n - 2) \cdot 180^\circ$ and each angle of a regular polygon`,
      'Find areas of parallelograms, rhombuses, trapezoids and composite figures',
      r`Find the area of a regular hexagon as six equilateral triangles`,
      'Find volumes, surface areas and diagonals of boxes, cubes and cylinders',
      'Predict how scaling changes perimeter, area and volume, and avoid GRE traps',
    ],
    prerequisites: [
      'Triangles: angle sum, Pythagorean theorem, special right triangles',
      r`Area of a rectangle and of a circle`,
      'Percent change',
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Polygons and solids on the GRE',
        goal: 'Know which polygon and solid facts the GRE expects you to memorize',
        keyPoints: [
          'No formula sheet: memorize angle sums, areas and volumes',
          'Split polygons into triangles',
        ],
        exampleIdeas: [r`Hexagon: $4$ triangles, $720^\circ$`],
      },
      {
        id: 'polygons',
        kind: 'theorem',
        title: 'Angles of polygons',
        goal: 'Use the interior angle sum and the exterior angle sum',
        keyPoints: [
          r`Interior angles of an $n$-gon add up to $(n - 2) \cdot 180^\circ$`,
          r`Exterior angles of any convex polygon add up to $360^\circ$`,
          r`Each interior angle of a regular $n$-gon: $\frac{(n - 2) \cdot 180^\circ}{n}$`,
        ],
        exampleIdeas: [r`Regular octagon: $135^\circ$ inside, $45^\circ$ outside`],
      },
      {
        id: 'quadrilaterals',
        kind: 'define',
        title: 'Quadrilaterals and their areas',
        goal: 'Know the area formulas of the special quadrilaterals',
        keyPoints: [
          'Parallelogram $bh$ with the perpendicular height',
          r`Rhombus $\frac{d_1 d_2}{2}$; trapezoid $\frac{b_1 + b_2}{2} \cdot h$`,
          r`A square with side $s$ has diagonal $s\sqrt{2}$`,
        ],
        exampleIdeas: ['Trapezoid with bases $6$, $10$ and height $4$: area $32$'],
      },
      {
        id: 'hexagon',
        kind: 'method',
        title: 'Composite figures and the regular hexagon',
        goal: 'Split figures into known pieces; the regular hexagon is six equilateral triangles',
        keyPoints: [
          r`Equilateral triangle: $\frac{\sqrt{3}}{4} s^2$`,
          r`Regular hexagon: $6 \cdot \frac{\sqrt{3}}{4} s^2 = \frac{3\sqrt{3}}{2} s^2$`,
        ],
        exampleIdeas: [r`Side $4$: $24\sqrt{3}$`],
      },
      {
        id: 'solids',
        kind: 'theorem',
        title: 'Boxes, cubes and cylinders',
        goal: 'Find volume, surface area and the space diagonal',
        keyPoints: [
          r`Box: $V = lwh$, $S = 2(lw + lh + wh)$, diagonal $\sqrt{l^2 + w^2 + h^2}$`,
          r`Cube: $V = s^3$, $S = 6s^2$, diagonal $s\sqrt{3}$`,
          r`Cylinder: $V = \pi r^2 h$, $S = 2\pi r^2 + 2\pi r h$`,
        ],
        exampleIdeas: [r`$3 \times 4 \times 12$ box: diagonal $13$`],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked GRE problems: from basic to hard',
        goal: 'Solve a ladder of GRE-style polygon and solid questions in all formats',
        keyPoints: [
          'Parallelogram with a slanted side',
          'Regular hexagon',
          'Cube from its surface area (numeric entry)',
          'Comparing two cylinders (Quantitative Comparison)',
          'Scaling a solid',
        ],
        exampleIdeas: [
          r`Sides $10$, $6$, angle $30^\circ$: area $30$`,
          r`Surface $150$: volume $125$`,
          r`$r = 2, h = 8$ versus $r = 4, h = 2$: both $32\pi$`,
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'GRE traps',
        goal: 'Recognize the typical polygon and solid traps',
        keyPoints: [
          'Using the slanted side instead of the height',
          'Using the diameter as the radius of a cylinder',
          r`Scaling lengths by $k$ scales areas by $k^2$ and volumes by $k^3$`,
        ],
        exampleIdeas: [r`Edges $+50\%$: volume $\times 3.375$, $+237.5\%$`],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the formulas to memorize and what to drill next',
        keyPoints: [
          r`The interior angles of an $n$-gon add up to $(n - 2) \cdot 180^\circ$, the exterior angles of any convex polygon add up to $360^\circ$, and a regular polygon has all angles equal.`,
          r`Areas: parallelogram $bh$ with the perpendicular height, rhombus $\frac{d_1 d_2}{2}$, trapezoid $\frac{b_1 + b_2}{2} h$, and a regular hexagon is six equilateral triangles of area $\frac{\sqrt{3}}{4} s^2$.`,
          r`A box has $V = lwh$ and diagonal $\sqrt{l^2 + w^2 + h^2}$, a cylinder has $V = \pi r^2 h$, and scaling all lengths by $k$ scales areas by $k^2$ and volumes by $k^3$.`,
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{remark}[polygons and solids on the GRE]
The GRE gives no formula sheet, so the angle sum of a polygon, the area formulas and the volume formulas must be memorized. Most polygon questions are solved by splitting the figure into triangles and rectangles.
\end{remark}
\begin{example}
A hexagon is split by diagonals from one vertex into $4$ triangles, so its angles add up to $4 \cdot 180^\circ = 720^\circ$.
\end{example}`,
      steps: [
        {
          say: r`Today: polygons and solids. The GRE does not give you a single formula, so we will build each one from simple pieces, mostly triangles and rectangles. If you understand where a formula comes from, you cannot forget it under time pressure.`,
          board: [
            { type: 'write', text: 'no formula sheet: build formulas from pieces', color: BLUE },
            { type: 'polygon', points: ngon(6, 0, -1.5, 4, 0), labels: ['A', '', '', '', '', ''] },
            { type: 'line', from: [4, -1.5], to: [-2, 1.96], color: RED },
            { type: 'line', from: [4, -1.5], to: [-4, -1.5], color: RED },
            { type: 'line', from: [4, -1.5], to: [-2, -4.96], color: RED },
          ],
        },
        {
          say: r`Draw all the diagonals from one vertex of a hexagon. They cut it into 4 triangles, each with $180^\circ$. So what is the sum of the interior angles of a hexagon?`,
          board: [{ type: 'write', text: r`hexagon $=$ $4$ triangles: sum $= ?$`, color: BLUE }],
          check: {
            question: r`What is the sum of the interior angles of a hexagon?`,
            choices: [r`$720^\circ$`, r`$1080^\circ$`, r`$360^\circ$`, r`$540^\circ$`],
            answerIndex: 0,
            explanation: r`A hexagon splits into $6 - 2 = 4$ triangles: $4 \cdot 180^\circ = 720^\circ$. $540^\circ$ is the pentagon.`,
          },
        },
      ],
    },
    /* 2. polygons */
    {
      materialLatex: r`\begin{theorem}[angles of a polygon]
The interior angles of a convex polygon with $n$ sides add up to
\[ (n - 2) \cdot 180^\circ. \]
The exterior angles (one at each vertex) always add up to $360^\circ$.
\end{theorem}
\begin{property}[regular polygons]
All sides and all angles of a regular $n$-gon are equal: each interior angle is $\frac{(n - 2) \cdot 180^\circ}{n}$ and each exterior angle is $\frac{360^\circ}{n}$.
\end{property}
\begin{example}
A regular octagon: interior sum $6 \cdot 180^\circ = 1080^\circ$, each angle $135^\circ$; each exterior angle $45^\circ$, and $135^\circ + 45^\circ = 180^\circ$.
\end{example}`,
      steps: [
        {
          say: r`In general, from one vertex of an $n$-gon you can draw diagonals that make $n - 2$ triangles. So the interior angles add up to $(n - 2) \cdot 180^\circ$. Triangle: $180^\circ$, quadrilateral: $360^\circ$, pentagon: $540^\circ$, hexagon: $720^\circ$.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\text{sum} = (n - 2) \cdot 180^\circ` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$n = 3, 4, 5, 6$: $180^\circ, 360^\circ, 540^\circ, 720^\circ$`,
            },
          ],
        },
        {
          say: r`Even simpler are the exterior angles: walk around any convex polygon and you turn once, $360^\circ$ in total. In a regular polygon each exterior angle is $\frac{360^\circ}{n}$, and the interior angle is what remains to $180^\circ$. This is often the fastest route.`,
          board: [
            { type: 'polygon', points: ngon(8, -3, -3.2, 3, 22.5) },
            { type: 'write', text: r`exterior sum $= 360^\circ$ always`, color: RED },
            { type: 'write', text: r`regular: exterior $= \frac{360^\circ}{n}$` },
            { type: 'write', text: r`interior $= 180^\circ - \frac{360^\circ}{n}$` },
          ],
        },
        {
          say: r`Use the fast route. What is each interior angle of a regular octagon? Find the exterior angle first, then subtract from $180^\circ$.`,
          board: [
            { type: 'write', text: r`regular octagon: $\frac{360^\circ}{8} = ?$`, color: BLUE },
          ],
          check: {
            question: r`What is the measure of each interior angle of a regular octagon?`,
            choices: [r`$135^\circ$`, r`$45^\circ$`, r`$120^\circ$`, r`$144^\circ$`],
            answerIndex: 0,
            explanation: r`Exterior: $\frac{360^\circ}{8} = 45^\circ$, interior: $180^\circ - 45^\circ = 135^\circ$. Check: $8 \cdot 135^\circ = 1080^\circ = 6 \cdot 180^\circ$.`,
          },
        },
      ],
    },
    /* 3. quadrilaterals */
    {
      materialLatex: r`\begin{definition}
A \textbf{parallelogram} has two pairs of parallel sides; a \textbf{rectangle} is a parallelogram with right angles; a \textbf{rhombus} has four equal sides; a \textbf{square} is both. A \textbf{trapezoid} has exactly one pair of parallel sides (the bases).
\end{definition}
\begin{theorem}[areas]
\begin{itemize}
\item parallelogram: $A = bh$, where $h$ is perpendicular to the base $b$;
\item rhombus (or square): $A = \frac{d_1 d_2}{2}$ with diagonals $d_1$, $d_2$;
\item trapezoid: $A = \frac{b_1 + b_2}{2} \cdot h$.
\end{itemize}
\end{theorem}
\begin{property}
The diagonals of a parallelogram bisect each other; the diagonals of a rhombus are also perpendicular. A square with side $s$ has diagonal $s\sqrt{2}$.
\end{property}`,
      steps: [
        {
          say: r`A parallelogram is a rectangle with a slice moved from one end to the other. So its area is base times height, where the height is the perpendicular distance — not the slanted side.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -2],
                [-1, -2],
                [1, 2],
                [-5, 2],
              ],
              labels: ['', '', '', ''],
            },
            { type: 'line', from: [-5, 2], to: [-5, -2], color: RED },
            { type: 'point', at: [-4.5, 0], label: 'h' },
            { type: 'point', at: [-4, -2.7], label: 'b' },
            { type: 'write', text: r`parallelogram: $A = bh$, $h \perp b$`, color: RED },
          ],
        },
        {
          say: r`A rhombus has perpendicular diagonals, so its area is half their product. A trapezoid's area is the average of the two bases times the height. Both are just rectangles in disguise.`,
          board: [
            {
              type: 'polygon',
              points: [
                [5, -3],
                [8, -1],
                [5, 1],
                [2, -1],
              ],
            },
            { type: 'line', from: [5, -3], to: [5, 1], color: BLUE },
            { type: 'line', from: [2, -1], to: [8, -1], color: BLUE },
            { type: 'write', text: r`rhombus: $A = \frac{d_1 d_2}{2}$` },
            { type: 'write', text: r`trapezoid: $A = \frac{b_1 + b_2}{2} \cdot h$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Your turn. A trapezoid has parallel sides 6 and 10, and the distance between them is 4. Average the bases, then multiply by the height.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [5, -2],
                [3, 2],
                [-3, 2],
              ],
              labels: ['', '', '', ''],
            },
            { type: 'point', at: [0, 2.7], label: '6' },
            { type: 'point', at: [0, -2.7], label: '10' },
            { type: 'line', from: [-3, 2], to: [-3, -2], color: RED },
            { type: 'point', at: [-2.5, 0], label: '4' },
          ],
          check: {
            question: r`A trapezoid has bases $6$ and $10$ and height $4$. What is its area?`,
            choices: ['$32$', '$64$', '$240$', '$16$'],
            answerIndex: 0,
            explanation: r`$\frac{6 + 10}{2} \cdot 4 = 8 \cdot 4 = 32$. $64$ forgets to halve the sum of the bases.`,
          },
        },
      ],
    },
    /* 4. hexagon */
    {
      materialLatex: r`\begin{rule}[composite figures]
Split an unfamiliar figure into rectangles, triangles and circles, or subtract a known piece from a larger known figure.
\end{rule}
\begin{property}
An equilateral triangle with side $s$ has height $\frac{\sqrt{3}}{2} s$ and area $\frac{\sqrt{3}}{4} s^2$. A regular hexagon with side $s$ consists of $6$ such triangles:
\[ A = 6 \cdot \frac{\sqrt{3}}{4} s^2 = \frac{3\sqrt{3}}{2} s^2. \]
\end{property}
\begin{example}
A regular hexagon with side $4$ has area $6 \cdot \frac{\sqrt{3}}{4} \cdot 16 = 24\sqrt{3}$.
\end{example}`,
      steps: [
        {
          say: r`The regular hexagon is a GRE favourite. Join the centre to the six vertices: you get six equilateral triangles, because each central angle is $\frac{360^\circ}{6} = 60^\circ$. And an equilateral triangle is two 30-60-90 triangles, so its height is $\frac{\sqrt{3}}{2} s$ and its area $\frac{\sqrt{3}}{4} s^2$.`,
          board: [
            { type: 'newPage' },
            { type: 'polygon', points: ngon(6, -3, 0, 4, 0) },
            ...ngon(6, -3, 0, 4, 0).map((p) => ({
              type: 'line' as const,
              from: [-3, 0] as P,
              to: p,
              color: BLUE,
            })),
            { type: 'write', text: r`$6$ equilateral triangles`, color: BLUE },
            { type: 'write', text: r`one: $\frac{\sqrt{3}}{4} s^2$`, color: RED },
          ],
        },
        {
          say: r`For side 4: one triangle has area $\frac{\sqrt{3}}{4} \cdot 16 = 4\sqrt{3}$. Six of them give $24\sqrt{3}$. Remember the picture, not just the formula — the same idea also gives the long diagonal of the hexagon, $2s = 8$.`,
          board: [
            { type: 'write', text: r`$s = 4$: one $= \frac{\sqrt{3}}{4} \cdot 16 = 4\sqrt{3}$` },
            { type: 'write', text: r`hexagon $= 6 \cdot 4\sqrt{3} = 24\sqrt{3}$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 5. solids */
    {
      materialLatex: r`\begin{theorem}[rectangular solids]
A box with edges $l$, $w$, $h$ has
\[ V = lwh, \qquad S = 2(lw + lh + wh), \qquad d = \sqrt{l^2 + w^2 + h^2}, \]
where $d$ is the longest (space) diagonal. A cube with edge $s$: $V = s^3$, $S = 6s^2$, $d = s\sqrt{3}$.
\end{theorem}
\begin{theorem}[right circular cylinder]
With radius $r$ and height $h$: $V = \pi r^2 h$, lateral area $2\pi r h$, total surface area $2\pi r^2 + 2\pi r h$.
\end{theorem}
\begin{example}
A $3 \times 4 \times 12$ box has diagonal $\sqrt{9 + 16 + 144} = \sqrt{169} = 13$.
\end{example}`,
      steps: [
        {
          say: r`Solids on the GRE are mostly boxes, cubes and cylinders. The box: volume $lwh$, surface area is the six faces in three equal pairs. The longest diagonal is Pythagoras twice: $\sqrt{l^2 + w^2 + h^2}$.`,
          board: [
            { type: 'newPage' },
            ...box(-7, -4, 5, 3, 2, 1.5),
            { type: 'line', from: [-7, -4], to: [-5 + 5, -1 + 1.5], color: RED },
            { type: 'point', at: [-4.5, -4.7], label: 'l' },
            { type: 'point', at: [-7.6, -2.5], label: 'h' },
            { type: 'point', at: [-1.2, -3.6], label: 'w' },
            { type: 'write', text: r`$V = lwh$, $S = 2(lw + lh + wh)$` },
            { type: 'write', text: r`$d = \sqrt{l^2 + w^2 + h^2}$`, color: RED },
          ],
        },
        {
          say: r`The cylinder is a stack of circles: volume is the base area times the height, $\pi r^2 h$. Its surface is two circles plus a rectangle that wraps around, with width equal to the circumference $2\pi r$.`,
          board: [
            ellipse(4, 2, 2.5, 0.8),
            ellipse(4, -3, 2.5, 0.8),
            { type: 'line', from: [1.5, 2], to: [1.5, -3] },
            { type: 'line', from: [6.5, 2], to: [6.5, -3] },
            { type: 'line', from: [4, 2], to: [6.5, 2], color: RED },
            { type: 'point', at: [5.2, 2.6], label: 'r' },
            { type: 'write', text: r`$V = \pi r^2 h$, $S = 2\pi r^2 + 2\pi r h$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Quick check on the diagonal. A box measures 3 by 4 by 12. Square, add, take the root — and look for a triple hiding inside.`,
          board: [{ type: 'write', text: r`$3 \times 4 \times 12$: $d = ?$`, color: BLUE }],
          check: {
            question: r`A rectangular box has dimensions $3$, $4$ and $12$. What is the length of its longest diagonal?`,
            choices: ['$13$', '$19$', r`$\sqrt{153}$`, '$12.5$'],
            answerIndex: 0,
            explanation: r`$\sqrt{9 + 16 + 144} = \sqrt{169} = 13$. Two triples in a row: $3$-$4$-$5$, then $5$-$12$-$13$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
A parallelogram has sides $10$ and $6$ with an angle of $30^\circ$ between them. Find its area.
\end{example}
\begin{solution}
The height on the base $10$ is the leg opposite $30^\circ$ in a $30$-$60$-$90$ triangle with hypotenuse $6$: $h = 3$. Area $10 \cdot 3 = 30$.
\end{solution}
\begin{example}[numeric entry]
A cube has surface area $150$. Find its volume.
\end{example}
\begin{solution}
$6s^2 = 150$, $s^2 = 25$, $s = 5$, $V = 125$.
\end{solution}
\begin{example}[Quantitative Comparison]
Quantity A: the volume of a cylinder with $r = 2$, $h = 8$. Quantity B: the volume of a cylinder with $r = 4$, $h = 2$.
\end{example}
\begin{solution}
A: $\pi \cdot 4 \cdot 8 = 32\pi$; B: $\pi \cdot 16 \cdot 2 = 32\pi$. The quantities are equal.
\end{solution}
\begin{example}[hard]
Each edge of a cube is increased by $50\%$. By what percent does the volume increase?
\end{example}
\begin{solution}
Scale factor $k = 1.5$, volume factor $k^3 = 3.375$: an increase of $237.5\%$.
\end{solution}`,
      steps: [
        {
          say: r`Example one: a parallelogram with sides 10 and 6 and a $30^\circ$ angle. The slanted side 6 is not the height! Drop a perpendicular: it is the leg opposite $30^\circ$ in a 30-60-90 triangle with hypotenuse 6, so $h = 3$ and the area is 30.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [2, -3],
                [6.16, -0.6],
                [-1.84, -0.6],
              ],
              labels: ['', '', '', ''],
            },
            { type: 'angle', vertex: [-6, -3], a: [2, -3], b: [-1.84, -0.6] },
            { type: 'line', from: [-1.84, -0.6], to: [-1.84, -3], color: RED },
            { type: 'point', at: [-4.6, -2.6], label: '30°' },
            { type: 'point', at: [-2, -3.7], label: '10' },
            { type: 'point', at: [-4.5, -1.2], label: '6' },
            {
              type: 'write',
              text: r`1) $h = \frac{6}{2} = 3$, $A = 10 \cdot 3 = 30$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Two: the regular hexagon with side 4 from before — $24\sqrt{3}$. On the GRE the choices might show $24\sqrt{3}$ next to $48\sqrt{3}$ and $96$, so know where each factor comes from: six triangles, each $\frac{\sqrt{3}}{4} \cdot 16$.`,
          board: [
            {
              type: 'write',
              text: r`2) hexagon, $s = 4$: $6 \cdot \frac{\sqrt{3}}{4} \cdot 16 = 24\sqrt{3}$`,
            },
          ],
        },
        {
          say: r`Three, numeric entry: a cube has surface area 150. Six equal faces, so one face is 25 and the edge is 5. What do you type for the volume?`,
          board: [
            { type: 'newPage' },
            ...box(-3, -3, 4, 4, 1.8, 1.4),
            {
              type: 'write',
              text: r`3) $6s^2 = 150 \Rightarrow s^2 = 25 \Rightarrow s = 5$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`A cube has a surface area of $150$. What is its volume?`,
            choices: ['$125$', '$25$', '$150$', '$625$'],
            answerIndex: 0,
            explanation: r`$6s^2 = 150$, $s = 5$, $V = 5^3 = 125$. $25$ is the area of one face.`,
          },
        },
        {
          say: r`Four, Quantitative Comparison: cylinder A has radius 2 and height 8, cylinder B has radius 4 and height 2. B looks "fatter", but the radius is squared: A is $\pi \cdot 4 \cdot 8 = 32\pi$ and B is $\pi \cdot 16 \cdot 2 = 32\pi$. They are equal — compute, do not guess.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) A: $\pi \cdot 2^2 \cdot 8 = 32\pi$`, color: BLUE },
            { type: 'write', text: r`B: $\pi \cdot 4^2 \cdot 2 = 32\pi$`, color: BLUE },
            { type: 'write', text: 'equal', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Five, the hardest type: each edge of a cube grows by 50 percent. Lengths are multiplied by $1.5$, so the volume is multiplied by $1.5^3$. Use the on-screen calculator: $1.5 \cdot 1.5 \cdot 1.5 = 3.375$. By what percent did the volume increase?`,
          board: [
            { type: 'write', text: r`5) $k = 1.5$, volume $\times k^3 = 3.375$`, color: BLUE },
          ],
          check: {
            question: r`Each edge of a cube is increased by $50\%$. By what percent does the volume of the cube increase?`,
            choices: [r`$237.5\%$`, r`$150\%$`, r`$337.5\%$`, r`$125\%$`],
            answerIndex: 0,
            explanation: r`New volume $= 3.375$ times the old, an increase of $3.375 - 1 = 2.375 = 237.5\%$. $337.5\%$ forgets to subtract the original; $125\%$ is the surface area increase ($1.5^2 = 2.25$).`,
          },
        },
        {
          say: r`Check it with real numbers, the GRE way: an edge of 2 has volume 8; an edge of 3 has volume 27. And 27 is $3.375 \cdot 8$. A quick check with simple numbers protects you from percent traps.`,
          board: [
            {
              type: 'write',
              text: r`check: $2^3 = 8$, $3^3 = 27 = 3.375 \cdot 8$ ✓`,
              color: GREEN,
            },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[trap 1: the slanted side]
The area of a parallelogram or trapezoid uses the perpendicular height, never a slanted side.
\end{remark}
\begin{remark}[trap 2: diameter or radius]
If a cylinder has diameter $6$, then $r = 3$ and $V = 9\pi h$, not $36\pi h$.
\end{remark}
\begin{remark}[trap 3: scaling]
If all lengths are multiplied by $k$: perimeters by $k$, areas by $k^2$, volumes by $k^3$. Doubling the edges of a box multiplies its volume by $8$, not $2$.
\end{remark}
\begin{remark}[trap 4: the angle sum]
$(n - 2) \cdot 180^\circ$ is the sum of all angles; divide by $n$ for one angle of a regular polygon only.
\end{remark}`,
      steps: [
        {
          say: r`The traps. First, the slanted side used as the height: a parallelogram with sides 10 and 6 does not have area 60 unless it is a rectangle. Second, diameter versus radius in a cylinder: a diameter of 6 means $r = 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$10 \cdot 6 = 60$ ✗ (slanted side)`, color: RED },
            { type: 'write', text: r`$10 \cdot 3 = 30$ ✓ (height)`, color: GREEN },
            {
              type: 'write',
              text: r`$d = 6$: $V = \pi \cdot 3^2 h$, not $\pi \cdot 6^2 h$`,
              color: RED,
            },
          ],
        },
        {
          say: r`Third, scaling. Multiply all lengths by $k$, and areas grow by $k^2$, volumes by $k^3$. Students often double the edges of a box and double the volume — but it becomes 8 times larger.`,
          board: [
            {
              type: 'write',
              text: r`lengths $\times k$: area $\times k^2$, volume $\times k^3$`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`A Quantitative Comparison on scaling. A box measures 2 by 3 by 4. Compare the volume of a box with all edges doubled to twice the original volume.`,
          board: [
            { type: 'write', text: r`box $2 \times 3 \times 4$, all edges doubled`, color: BLUE },
          ],
          check: {
            question: r`A box has dimensions $2$, $3$, $4$. Quantity A: the volume of a box with each dimension doubled. Quantity B: $2 \cdot 24$.`,
            choices: [
              'Quantity A is greater',
              'Quantity B is greater',
              'The two quantities are equal',
              'The relationship cannot be determined',
            ],
            answerIndex: 0,
            explanation: r`A: $4 \cdot 6 \cdot 8 = 192 = 8 \cdot 24$. B: $48$. Doubling every edge multiplies the volume by $2^3 = 8$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Interior angle sum: $(n - 2) \cdot 180^\circ$; exterior sum: $360^\circ$; regular polygon: exterior $\frac{360^\circ}{n}$.
\item Parallelogram $bh$; rhombus $\frac{d_1 d_2}{2}$; trapezoid $\frac{b_1 + b_2}{2} h$; square diagonal $s\sqrt{2}$.
\item Equilateral triangle $\frac{\sqrt{3}}{4} s^2$; regular hexagon $6 \cdot \frac{\sqrt{3}}{4} s^2$.
\item Box: $V = lwh$, $S = 2(lw + lh + wh)$, $d = \sqrt{l^2 + w^2 + h^2}$; cube $s^3$, $6s^2$.
\item Cylinder: $V = \pi r^2 h$, $S = 2\pi r^2 + 2\pi r h$.
\item Scaling by $k$: lengths $k$, areas $k^2$, volumes $k^3$.
\end{itemize}
\textbf{Drill next:} mixed GRE geometry sets (triangles, circles, polygons and solids together) under time, then data analysis.`,
      steps: [
        {
          say: r`Let us sum up. Polygons: $(n - 2) \cdot 180^\circ$ for the interior sum, $360^\circ$ for the exterior sum. Areas: base times perpendicular height, half the product of a rhombus's diagonals, the average of a trapezoid's bases times the height, and the hexagon as six triangles.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`$(n - 2) \cdot 180^\circ$; exterior $360^\circ$` },
            {
              type: 'write',
              text: r`$bh$, $\frac{d_1 d_2}{2}$, $\frac{b_1 + b_2}{2} h$, $6 \cdot \frac{\sqrt{3}}{4} s^2$`,
            },
          ],
        },
        {
          say: r`Solids: $lwh$ and the diagonal $\sqrt{l^2 + w^2 + h^2}$, the cylinder $\pi r^2 h$, and scaling by $k$, $k^2$, $k^3$. Next, drill mixed geometry sets under time. Well done!`,
          board: [
            { type: 'write', text: r`$V = lwh$, $V = \pi r^2 h$` },
            { type: 'write', text: r`scaling: $k$, $k^2$, $k^3$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
