import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const round = (x: number) => Math.round(x * 100) / 100;
/** An ellipse (a circle seen at an angle) as a closed polygon: tops and bottoms of cylinders and cones. */
const ellipse = (cx: number, cy: number, rx: number, ry: number): P[] =>
  Array.from({ length: 24 }, (_, i) => {
    const t = (i / 24) * 2 * Math.PI;
    return [round(cx + rx * Math.cos(t)), round(cy + ry * Math.sin(t))] as P;
  });
/** A rectangular box drawn in oblique view: front face, top face and right face. */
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
  {
    type: 'polygon' as const,
    points: [
      [x, y + h],
      [x + w, y + h],
      [x + w + dx, y + h + dy],
      [x + dx, y + h + dy],
    ] as P[],
  },
  {
    type: 'polygon' as const,
    points: [
      [x + w, y],
      [x + w + dx, y + dy],
      [x + w + dx, y + h + dy],
      [x + w, y + h],
    ] as P[],
  },
];
/** A cylinder of radius rx (drawn) and height h with the bottom centre at (cx, cy). */
const cylinder = (cx: number, cy: number, rx: number, h: number) => [
  { type: 'polygon' as const, points: ellipse(cx, cy, rx, rx / 3) },
  { type: 'polygon' as const, points: ellipse(cx, cy + h, rx, rx / 3) },
  { type: 'line' as const, from: [cx - rx, cy] as P, to: [cx - rx, cy + h] as P },
  { type: 'line' as const, from: [cx + rx, cy] as P, to: [cx + rx, cy + h] as P },
];

/** Digital SAT. Area and volume, the reference sheet and scaling — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-geo-area-volume-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Area and Volume (Digital SAT)',
    objectives: [
      'Tell length, area and volume apart by their units and pick the right formula',
      'Use every area and volume formula on the SAT reference sheet without hesitation',
      'Find areas of composite and shaded regions by adding and subtracting simple shapes',
      'Apply the scaling rule: lengths times $k$ give area times $k^2$ and volume times $k^3$',
      'Avoid SAT traps (radius versus diameter, square-unit conversions) and check with Desmos',
    ],
    prerequisites: [
      'Multiplying and dividing whole numbers and decimals',
      'Exponents: squares and cubes',
      'Basic shapes: rectangle, triangle, circle',
      'Solving a linear equation',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Length, area, volume: one, two, three dimensions',
        goal: 'Recall what each measurement counts and its units',
        keyPoints: [
          'Perimeter is a length (cm)',
          'Area counts unit squares (cm²)',
          'Volume counts unit cubes (cm³)',
        ],
        exampleIdeas: ['A $5 \\times 4$ floor: perimeter $18$ m, area $20$ m²'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'One large pizza or two small ones?',
        goal: 'See that doubling a length does not double the area',
        keyPoints: [
          'A 16-inch pizza versus two 8-inch pizzas',
          'Area grows like the square of the length',
        ],
        exampleIdeas: ['$64\\pi$ versus $2 \\cdot 16\\pi = 32\\pi$'],
      },
      {
        id: 'reference',
        kind: 'define',
        title: 'The SAT reference sheet',
        goal: 'Know what every area and volume formula on the reference sheet means and when to use it',
        keyPoints: [
          'Areas: $A = lw$, $A = \\frac{1}{2}bh$, $A = \\pi r^2$',
          'Prisms and cylinders: base area times height',
          'Pyramids and cones: one third of the prism; sphere $\\frac{4}{3}\\pi r^3$',
        ],
        exampleIdeas: ['Cylinder $r = 2$, $h = 10$: $40\\pi$', 'Box $3 \\times 4 \\times 5 = 60$'],
      },
      {
        id: 'composite',
        kind: 'method',
        title: 'Composite and shaded regions',
        goal: 'Split a figure into simple pieces, or subtract the unshaded part from the whole',
        keyPoints: [
          'Add pieces or subtract a missing corner',
          'Shaded area = whole minus unshaded',
          'Leave $\\pi$ in the answer when the choices contain $\\pi$',
        ],
        exampleIdeas: [
          'L-shape: $80 - 12 = 68$',
          'Square $10$ minus inscribed circle: $100 - 25\\pi$',
        ],
      },
      {
        id: 'scaling',
        kind: 'theorem',
        title: 'The scaling rule: $k$, $k^2$, $k^3$',
        goal: 'Discover and prove how area and volume change when every length is multiplied by $k$',
        keyPoints: ['Lengths times $k$', 'Areas times $k^2$', 'Volumes times $k^3$'],
        exampleIdeas: [
          'Unit square doubled: $4$ squares',
          'Unit cube doubled: $8$ cubes',
          'Triangle area $10$, sides tripled: $90$',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder from direct formulas to water displacement, working backwards and mixed scaling',
        keyPoints: [
          'Direct formula',
          'Cylinder with $\\pi$ and Desmos',
          'Water level rising',
          'Working backwards from a volume',
          'Changing two dimensions differently',
        ],
        exampleIdeas: [
          'Triangle $b = 10$, $h = 7$: $35$',
          'Cylinder $r = 3$, $h = 5$: $45\\pi$',
          'Cube of edge $5$ in a $20 \\times 10$ tank: rise $0.625$',
          'Sphere $36\\pi$: $r = 3$',
          'Radius doubled, height halved: volume doubles',
          'Cone $r = 3$, $h = 4$: $12\\pi$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'Recognise the most common errors and avoid them under time pressure',
        keyPoints: [
          'Using the diameter as the radius',
          'Forgetting $\\frac{1}{2}$ or $\\frac{1}{3}$',
          'Converting square units with a linear factor',
        ],
        exampleIdeas: ['Diameter $10$: area $25\\pi$, not $100\\pi$', '$1$ m² $= 10\\,000$ cm²'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the main ideas and connect them to the next SAT geometry topics',
        keyPoints: [
          'Area counts unit squares and volume counts unit cubes, and every formula you need is on the SAT reference sheet, so the real skill is choosing the right one and reading the radius correctly.',
          'Composite and shaded regions are found by adding simple shapes or subtracting the unshaded part from the whole.',
          'When every length is multiplied by $k$, area is multiplied by $k^2$ and volume by $k^3$, which also explains why square and cubic units convert with squared and cubed factors.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Geometry on the SAT measures three different things.
\begin{itemize}
\item \textbf{Length} (perimeter, circumference) is one-dimensional, measured in units such as cm.
\item \textbf{Area} counts how many unit squares cover a flat region, measured in square units such as cm$^2$.
\item \textbf{Volume} counts how many unit cubes fill a solid, measured in cubic units such as cm$^3$.
\end{itemize}
\begin{example}
A rectangular floor is $5$ m by $4$ m. Its perimeter is $2(5 + 4) = 18$ m, while its area is $5 \cdot 4 = 20$ m$^2$: twenty one-metre squares.
\end{example}
\begin{remark}
The units in the answer choices tell you which quantity is asked: m means a length, m$^2$ an area, m$^3$ a volume.
\end{remark}`,
      steps: [
        {
          say: r`Welcome! Area and volume questions appear on almost every Digital SAT, and the formulas are even given to you. Let us start with the big picture: length is one-dimensional, area counts squares, volume counts cubes.`,
          board: [
            { type: 'write', text: 'Length → cm (1D)', color: BLUE },
            { type: 'write', text: 'Area → unit squares, cm² (2D)', color: BLUE },
            { type: 'write', text: 'Volume → unit cubes, cm³ (3D)', color: BLUE },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Look at this floor: five metres by four metres. Walking around it is the perimeter, eighteen metres. Covering it with one-metre tiles needs twenty tiles — that is the area. Which number would you need to buy carpet?`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [5, -2],
                [5, 6],
                [-5, 6],
              ],
            },
            { type: 'point', at: [-0.5, -2], label: '5 m' },
            { type: 'point', at: [5, 2], label: '4 m' },
            { type: 'write', text: r`$P = 2(5 + 4) = 18$ m` },
            { type: 'write', text: r`$A = 5 \cdot 4 = 20$ m²`, color: GREEN },
          ],
          check: {
            question: r`A floor is $5$ m by $4$ m. How much carpet is needed to cover it?`,
            choices: [r`$20$ m²`, r`$18$ m`, r`$20$ m³`, r`$9$ m²`],
            answerIndex: 0,
            explanation: r`Covering a surface is an area: $5 \cdot 4 = 20$ square metres. $18$ m is the perimeter, and m³ would be a volume.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A pizzeria sells a large pizza with a diameter of $16$ inches and a small one with a diameter of $8$ inches. Is one large pizza the same amount of food as two small ones?
\end{example}
\begin{solution}
The large pizza has radius $8$, so its area is $\pi \cdot 8^2 = 64\pi$ square inches. A small pizza has radius $4$ and area $\pi \cdot 4^2 = 16\pi$. Two small pizzas give only $32\pi$. The large pizza is \emph{twice} as much food as two small ones, because doubling the diameter multiplies the area by $4$.
\end{solution}`,
      steps: [
        {
          say: r`A real-life puzzle. A large pizza is 16 inches across, a small one is 8 inches across. The large one is twice as wide — so is it the same as two small pizzas? What do you think?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Large: 16 in   vs   two small: 8 in', color: BLUE },
            { type: 'circle', center: [-3, 1], r: 4 },
            { type: 'circle', center: [4, 3], r: 2 },
            { type: 'circle', center: [4, -2], r: 2 },
          ],
        },
        {
          say: r`Compute the areas. The large pizza has radius 8, so $64\pi$. Each small one has radius 4, so $16\pi$, and two of them make only $32\pi$. Doubling the width gave four times the area — that is the key idea of today's lesson.`,
          board: [
            { type: 'write', text: r`large: $\pi \cdot 8^2 = 64\pi$` },
            { type: 'write', text: r`two small: $2 \cdot \pi \cdot 4^2 = 32\pi$` },
            { type: 'write', text: 'width × 2 → area × 4 !', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. reference sheet */
    {
      materialLatex: r`The Digital SAT gives you a \textbf{reference sheet} with these area and volume formulas.
\begin{definition}[areas]
\begin{itemize}
\item rectangle: $A = lw$;
\item triangle: $A = \frac{1}{2}bh$, where the height $h$ is perpendicular to the base $b$;
\item circle: $A = \pi r^2$, circumference $C = 2\pi r$.
\end{itemize}
\end{definition}
\begin{definition}[volumes]
\begin{itemize}
\item rectangular box (prism): $V = lwh$;
\item cylinder: $V = \pi r^2 h$;
\item sphere: $V = \frac{4}{3}\pi r^3$;
\item cone: $V = \frac{1}{3}\pi r^2 h$;
\item rectangular pyramid: $V = \frac{1}{3}lwh$.
\end{itemize}
\end{definition}
\begin{remark}
Two ideas organise the list. A prism or cylinder has volume \emph{base area} $\times$ \emph{height}. A pyramid or cone with the same base and height holds exactly one third of that.
\end{remark}
\begin{example}
A cylinder has radius $2$ and height $10$. Then $V = \pi \cdot 2^2 \cdot 10 = 40\pi \approx 125.66$.
\end{example}`,
      steps: [
        {
          say: r`Good news: on the SAT you do not need to memorise these formulas — they are on the reference sheet. Areas first. Rectangle: length times width. Triangle: one half base times height, and look, the height must be perpendicular to the base. Circle: $\pi r^2$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Reference sheet: areas', color: BLUE },
            { type: 'write', text: r`$A = lw$, $A = \frac{1}{2}bh$, $A = \pi r^2$` },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [4, -4],
                [0, 3],
              ],
            },
            { type: 'line', from: [0, 3], to: [0, -4], color: RED },
            { type: 'angle', vertex: [0, -4], a: [4, -4], b: [0, 3] },
            { type: 'point', at: [0.2, -0.5], label: 'h' },
            { type: 'point', at: [-3, -4], label: 'b' },
          ],
        },
        {
          say: r`Volumes. A box and a cylinder work the same way: area of the base times the height. So the cylinder is $\pi r^2$ times $h$. A cone or pyramid with the same base and height holds exactly one third of that. And the sphere: four thirds $\pi r^3$.`,
          board: [
            { type: 'newPage' },
            ...box(-7, -6, 5, 3, 2, 2),
            ...cylinder(4, -6, 2.5, 4),
            { type: 'write', text: r`box $V = lwh$, cylinder $V = \pi r^2 h$` },
            { type: 'write', text: r`cone $\frac{1}{3}\pi r^2 h$, pyramid $\frac{1}{3}lwh$` },
            { type: 'write', text: r`sphere $V = \frac{4}{3}\pi r^3$` },
            { type: 'write', text: 'prism/cylinder = base area × height', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let us use one right away. A cylinder has radius 2 and height 10. Base area times height — what is its volume?`,
          board: [{ type: 'write', text: r`cylinder: $r = 2$, $h = 10$, $V = \ ?$`, color: BLUE }],
          check: {
            question: r`A cylinder has radius $2$ and height $10$. What is its volume?`,
            choices: [r`$40\pi$`, r`$20\pi$`, r`$400\pi$`, r`$80\pi$`],
            answerIndex: 0,
            explanation: r`$V = \pi r^2 h = \pi \cdot 2^2 \cdot 10 = 40\pi$. $20\pi$ forgets to square the radius, $80\pi$ uses the diameter.`,
          },
        },
      ],
    },
    /* 4. composite */
    {
      materialLatex: r`\begin{rule}[composite figures]
Split the figure into rectangles, triangles and circles and \textbf{add} their areas, or complete it to a simple shape and \textbf{subtract} the missing part.
\end{rule}
\begin{example}
An L-shaped room is a $10 \times 8$ rectangle with a $4 \times 3$ corner removed. Its area is $10 \cdot 8 - 4 \cdot 3 = 80 - 12 = 68$.
\end{example}
\begin{example}
A circle is inscribed in a square of side $10$. Find the area of the region inside the square but outside the circle.
\end{example}
\begin{solution}
The circle's diameter equals the side, so $r = 5$. Shaded area $= 10^2 - \pi \cdot 5^2 = 100 - 25\pi \approx 21.46$.
\end{solution}
\begin{remark}
If the answer choices contain $\pi$, leave $\pi$ as a symbol. If they are decimals, use Desmos: typing \texttt{100-25pi} gives $21.46$.
\end{remark}`,
      steps: [
        {
          say: r`Many SAT figures are not one simple shape. Here is an L-shaped room: a ten by eight rectangle with a four by three corner missing. Instead of cutting it into pieces, complete the rectangle and subtract the corner: eighty minus twelve is sixty-eight.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -4],
                [5, -4],
                [5, 0],
                [1, 0],
                [1, 3],
                [-5, 3],
              ],
            },
            { type: 'line', from: [1, 3], to: [5, 3], color: RED },
            { type: 'line', from: [5, 3], to: [5, 0], color: RED },
            { type: 'point', at: [0, -4], label: '10' },
            { type: 'point', at: [-5, -0.5], label: '8' },
            { type: 'point', at: [3, 3], label: '4' },
            { type: 'point', at: [5, 1.5], label: '3' },
            { type: 'write', text: r`$A = 10 \cdot 8 - 4 \cdot 3 = 80 - 12 = 68$`, color: GREEN },
          ],
        },
        {
          say: r`Shaded regions use the same trick: whole minus unshaded. A circle sits inside a square of side 10. Look — the diameter equals the side, so the radius is 5, not 10. The shaded corners are $100 - 25\pi$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -5],
                [5, -5],
                [5, 5],
                [-5, 5],
              ],
            },
            { type: 'circle', center: [0, 0], r: 5 },
            { type: 'line', from: [0, 0], to: [5, 0], color: RED },
            { type: 'point', at: [2.5, 0], label: 'r = 5' },
            { type: 'write', text: 'shaded = whole − unshaded', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$10^2 - \pi \cdot 5^2 = 100 - 25\pi$`, color: GREEN },
          ],
        },
        {
          say: r`Desmos tip: if the choices are decimals, type 100 minus 25 pi and Desmos gives about 21.46. If the choices contain $\pi$, keep it as a symbol. Now you: a circle of radius 2 is cut out of an 8 by 5 rectangle.`,
          board: [
            { type: 'write', text: r`Desmos: 100-25pi → $21.46$` },
            { type: 'write', text: r`rectangle $8 \times 5$, hole $r = 2$`, color: BLUE },
          ],
          check: {
            question: r`A circle of radius $2$ is cut out of an $8 \times 5$ rectangle. What is the area of the remaining region?`,
            choices: [r`$40 - 4\pi$`, r`$40 - 2\pi$`, r`$40 - 16\pi$`, r`$36\pi$`],
            answerIndex: 0,
            explanation: r`Whole minus hole: $8 \cdot 5 - \pi \cdot 2^2 = 40 - 4\pi$. $40 - 2\pi$ forgets to square the radius; $40 - 16\pi$ squares the diameter.`,
          },
        },
      ],
    },
    /* 5. scaling */
    {
      materialLatex: r`\begin{theorem}[scaling]
If every length of a figure is multiplied by $k > 0$, then
\begin{itemize}
\item every length (perimeter, circumference) is multiplied by $k$;
\item the area is multiplied by $k^2$;
\item the volume is multiplied by $k^3$.
\end{itemize}
\end{theorem}
\begin{proof}
Every area formula is a product of two lengths (times a constant), for example $A = lw$: $(kl)(kw) = k^2 lw$. Every volume formula is a product of three lengths, for example $V = lwh$: $(kl)(kw)(kh) = k^3 lwh$. The same works for $\pi r^2$ and $\frac{4}{3}\pi r^3$.
\end{proof}
\begin{example}
A triangle has area $10$. Each side is tripled. The new area is $3^2 \cdot 10 = 90$.
\end{example}
\begin{example}
A box has volume $40$. Each dimension is doubled. The new volume is $2^3 \cdot 40 = 320$.
\end{example}`,
      steps: [
        {
          say: r`Let us discover the rule behind the pizza. Take a one-by-one square and double its side. Count the small squares inside: four. Now take a unit cube and double every edge — two layers of four cubes, that is eight.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, 0],
                [-5, 0],
                [-5, 2],
                [-7, 2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-3, 0],
                [1, 0],
                [1, 4],
                [-3, 4],
              ],
            },
            { type: 'line', from: [-1, 0], to: [-1, 4] },
            { type: 'line', from: [-3, 2], to: [1, 2] },
            { type: 'point', at: [-7, -1], label: '1 square' },
            { type: 'point', at: [-3, -1], label: '4 squares' },
            { type: 'write', text: 'side × 2 → area × 4, cube edge × 2 → volume × 8' },
          ],
        },
        {
          say: r`Why? Area is a product of two lengths, so the factor $k$ appears twice: $(kl)(kw) = k^2 lw$. Volume multiplies three lengths, so $k$ appears three times. This works for every shape, circles and spheres included.`,
          board: [
            { type: 'write', text: r`$(kl)(kw) = k^2 \cdot lw$` },
            { type: 'write', text: r`$(kl)(kw)(kh) = k^3 \cdot lwh$` },
            {
              type: 'formula',
              latex: r`\text{length} \times k,\quad \text{area} \times k^2,\quad \text{volume} \times k^3`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The SAT loves this. A box has volume 40, and each dimension is doubled: the new volume is $2^3 = 8$ times larger, 320. Your turn with an area.`,
          board: [
            { type: 'write', text: r`box $40$, all × 2: $40 \cdot 2^3 = 320$`, color: GREEN },
          ],
          check: {
            question: r`A triangle has area $10$. Each side of the triangle is tripled. What is the area of the new triangle?`,
            choices: [r`$90$`, r`$30$`, r`$270$`, r`$60$`],
            answerIndex: 0,
            explanation: r`Area scales by $k^2 = 3^2 = 9$, so $10 \cdot 9 = 90$. $30$ scales it like a length, $270$ like a volume.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
A triangle has base $10$ and height $7$. Find its area.
\end{example}
\begin{solution}
$A = \frac{1}{2} \cdot 10 \cdot 7 = 35$.
\end{solution}
\begin{example}
A right circular cylinder has radius $3$ and height $5$. Its volume is $k\pi$. Find $k$.
\end{example}
\begin{solution}
$V = \pi \cdot 3^2 \cdot 5 = 45\pi$, so $k = 45$. (Desmos: typing \texttt{pi*9*5} gives $\approx 141.37$.)
\end{solution}
\begin{example}[water level]
A rectangular tank has a base of $20$ cm by $10$ cm and contains water. A solid cube with edge $5$ cm is placed in the tank and is completely under water. By how many centimetres does the water level rise?
\end{example}
\begin{solution}
The cube pushes up a volume of water equal to its own: $5^3 = 125$ cm$^3$. This water forms a thin box with base $20 \cdot 10 = 200$ cm$^2$ and height $x$: $200x = 125$, so $x = 0.625$ cm.
\end{solution}
\begin{example}[working backwards]
A sphere has volume $36\pi$. Find its radius.
\end{example}
\begin{solution}
$\frac{4}{3}\pi r^3 = 36\pi$, so $r^3 = 36 \cdot \frac{3}{4} = 27$ and $r = 3$.
\end{solution}
\begin{example}[SAT hard]
The radius of a cylinder is doubled and its height is halved. How does the volume change?
\end{example}
\begin{solution}
$V' = \pi (2r)^2 \cdot \frac{h}{2} = \pi \cdot 4r^2 \cdot \frac{h}{2} = 2\pi r^2 h = 2V$. The volume doubles.
\end{solution}
\begin{example}
A cone has radius $3$ and height $4$. Find its volume.
\end{example}
\begin{solution}
$V = \frac{1}{3}\pi \cdot 3^2 \cdot 4 = 12\pi$.
\end{solution}`,
      steps: [
        {
          say: r`Time for the example ladder. First, the warm-up: a triangle with base 10 and height 7. One half times 10 times 7 is 35. Do not forget the one half — that is the most common slip.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) triangle $b = 10$, $h = 7$`, color: BLUE },
            { type: 'write', text: r`$A = \frac{1}{2} \cdot 10 \cdot 7 = 35$`, color: GREEN },
          ],
        },
        {
          say: r`Second: a cylinder with radius 3 and height 5, volume $k\pi$. Base area $9\pi$, times height 5, gives $45\pi$, so $k = 45$. If the question wanted a decimal, Desmos turns pi times 3 squared times 5 into 141.37.`,
          board: [
            ...cylinder(4, -5, 2.5, 4),
            { type: 'point', at: [5.3, -5], label: 'r = 3' },
            { type: 'point', at: [6.5, -3], label: 'h = 5' },
            {
              type: 'write',
              text: r`2) $V = \pi \cdot 3^2 \cdot 5 = 45\pi$, $k = 45$`,
              color: GREEN,
            },
            { type: 'write', text: r`Desmos: pi*9*5 → $141.37$` },
          ],
        },
        {
          say: r`Third, a classic: a cube with edge 5 sinks into a tank whose base is 20 by 10. The water it pushes up has the cube's volume, 125. That water spreads over the base of 200 square centimetres, so the level rises by 125 over 200, which is 0.625.`,
          board: [
            { type: 'newPage' },
            ...box(-6, -6, 8, 5, 3, 2),
            {
              type: 'polygon',
              points: [
                [-3, -6],
                [-1, -6],
                [-1, -4],
                [-3, -4],
              ],
            },
            { type: 'line', from: [-6, -2], to: [2, -2], color: BLUE },
            { type: 'write', text: r`3) cube: $5^3 = 125$ cm³`, color: BLUE },
            { type: 'write', text: r`$20 \cdot 10 \cdot x = 125$` },
            { type: 'write', text: r`$x = 0.625$ cm`, color: GREEN },
          ],
        },
        {
          say: r`Fourth, working backwards. A sphere has volume $36\pi$: what is the radius? Set $\frac{4}{3}\pi r^3 = 36\pi$, cancel $\pi$ and multiply by three quarters. You get $r^3 = 27$, so the radius is 3.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [4, 1], r: 3 },
            { type: 'polygon', points: ellipse(4, 1, 3, 0.9) },
            { type: 'write', text: r`4) $\frac{4}{3}\pi r^3 = 36\pi$`, color: BLUE },
            { type: 'write', text: r`$r^3 = 36 \cdot \frac{3}{4} = 27$` },
            { type: 'write', text: r`$r = 3$`, color: GREEN },
          ],
        },
        {
          say: r`Now SAT-hard: the radius is doubled and the height is halved. The radius is squared, so doubling it gives a factor 4, and halving the height gives one half. Four times one half is two — the volume doubles. Never apply a single $k$ when the dimensions change differently.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $r \to 2r$, $h \to \frac{h}{2}$`, color: BLUE },
            { type: 'write', text: r`$V' = \pi (2r)^2 \cdot \frac{h}{2}$` },
            { type: 'write', text: r`$= \pi \cdot 4r^2 \cdot \frac{h}{2} = 2\pi r^2 h$` },
            { type: 'write', text: r`volume doubles: $V' = 2V$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Last rung, on your own. A cone has radius 3 and height 4. Find the formula on the reference sheet and remember the cone's special factor.`,
          board: [
            { type: 'polygon', points: ellipse(4, -5, 2.5, 0.8) },
            { type: 'line', from: [1.5, -5], to: [4, 1] },
            { type: 'line', from: [6.5, -5], to: [4, 1] },
            { type: 'write', text: r`6) cone: $r = 3$, $h = 4$`, color: BLUE },
          ],
          check: {
            question: r`A cone has radius $3$ and height $4$. What is its volume?`,
            choices: [r`$12\pi$`, r`$36\pi$`, r`$4\pi$`, r`$48\pi$`],
            answerIndex: 0,
            explanation: r`$V = \frac{1}{3}\pi r^2 h = \frac{1}{3}\pi \cdot 9 \cdot 4 = 12\pi$. $36\pi$ is the cylinder with the same base and height — the cone is one third of it.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: diameter instead of radius]
If a circle has diameter $10$, then $r = 5$ and $A = 25\pi$. Writing $\pi \cdot 10^2 = 100\pi$ is four times too large, and $100\pi$ is always among the answer choices.
\end{remark}
\begin{remark}[mistake 2: lost factors]
The triangle needs $\frac{1}{2}$, cones and pyramids need $\frac{1}{3}$, the sphere needs $\frac{4}{3}$. Read the formula off the reference sheet instead of writing it from memory.
\end{remark}
\begin{remark}[mistake 3: converting square and cubic units]
Since $1$ m $= 100$ cm, a square of side $1$ m has area $100 \cdot 100 = 10\,000$ cm$^2$. Hence $1$ m$^2 = 10\,000$ cm$^2$, not $100$ cm$^2$; similarly $1$ ft$^2 = 144$ in$^2$ and $1$ m$^3 = 1\,000\,000$ cm$^3$. This is the scaling rule again.
\end{remark}`,
      steps: [
        {
          say: r`Now the traps. Number one: the problem gives a diameter of 10 and a student writes $\pi \cdot 10^2$. The radius is half the diameter — 5 — so the area is $25\pi$. The wrong answer $100\pi$ will certainly be among the choices.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`diameter $10$: $A = \pi \cdot 10^2 = 100\pi$ ✗`, color: RED },
            { type: 'write', text: r`$r = 5$: $A = \pi \cdot 5^2 = 25\pi$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Trap two: lost factors. The one half for triangles, one third for cones and pyramids, four thirds for spheres. Do not trust your memory under time pressure — open the reference sheet, it costs five seconds.`,
          board: [
            {
              type: 'write',
              text: r`triangle $\frac{1}{2}$, cone/pyramid $\frac{1}{3}$, sphere $\frac{4}{3}$`,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Trap three: converting square units. One metre is 100 centimetres, so a one-metre square is 100 by 100 centimetres — ten thousand square centimetres, not one hundred. That is just the scaling rule with $k = 100$. Try it.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1$ m² $= 100 \cdot 100 = 10\,000$ cm²`, color: RED },
            { type: 'write', text: r`$1$ ft² $= 12 \cdot 12 = 144$ in²` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`A rug has an area of $2$ square metres. What is its area in square centimetres?`,
            choices: [r`$20\,000$`, r`$200$`, r`$2\,000$`, r`$2\,000\,000$`],
            answerIndex: 0,
            explanation: r`$1$ m² $= 100^2 = 10\,000$ cm², so $2$ m² $= 20\,000$ cm². $200$ uses the linear factor $100$ instead of $100^2$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Length is measured in units, area in square units, volume in cubic units.
\item The reference sheet gives $A = lw$, $A = \frac{1}{2}bh$, $A = \pi r^2$, $V = lwh$, $V = \pi r^2 h$, $V = \frac{4}{3}\pi r^3$, $V = \frac{1}{3}\pi r^2 h$, $V = \frac{1}{3}lwh$.
\item Composite and shaded regions: add pieces or subtract from the whole.
\item Scaling: lengths $\times k$, area $\times k^2$, volume $\times k^3$.
\item Check the radius (not the diameter), the factors $\frac{1}{2}$ and $\frac{1}{3}$, and unit conversions.
\end{itemize}
\textbf{Next topics:} lines, angles and similar triangles, then right triangles and circles.`,
      steps: [
        {
          say: r`Let us sum up. Area counts squares, volume counts cubes, and all the formulas are on the reference sheet — your job is to choose the right one and read the radius correctly. Composite figures: add pieces or subtract from the whole.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'formulas: reference sheet; r = half of d' },
            { type: 'write', text: 'shaded = whole − unshaded' },
          ],
        },
        {
          say: r`And the rule that solves the hardest questions: lengths times $k$ give area times $k^2$ and volume times $k^3$. Next time we move on to lines, angles and similar triangles, where scale factors appear again. Great work today!`,
          board: [
            {
              type: 'formula',
              latex: r`\text{length} \times k,\quad \text{area} \times k^2,\quad \text{volume} \times k^3`,
            },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
