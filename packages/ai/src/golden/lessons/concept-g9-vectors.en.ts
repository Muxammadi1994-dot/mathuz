import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 9. Concept lesson: vector coordinates and the dot product — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s4',
  conceptId: 'g9-vectors',
  locale: 'en',
  grade: 9,
  plan: {
    title: 'Vectors: Coordinates and the Dot Product',
    objectives: [
      'Find the components of a vector from the coordinates of its endpoints and compute its magnitude',
      'Add and subtract vectors and multiply a vector by a scalar in components',
      'Justify the definition of the dot product and its formula in components',
      'Find the angle between vectors and test for perpendicularity',
      'Compute |a + b| using the dot product of a vector with itself',
    ],
    prerequisites: [
      'The coordinate plane, the distance between points',
      'The Pythagorean theorem',
      'The law of cosines',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: coordinates and distance',
        goal: 'Review the distance formula',
        keyPoints: ['d = √((x₂ − x₁)² + (y₂ − y₁)²)'],
        exampleIdeas: ['(1, 2) and (4, 6) → 5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Direction matters too',
        goal: 'Show that we need not only a size but also a direction',
        keyPoints: ['A robot: 4 east, 3 north', 'The resulting displacement and the angle'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Equal vectors have equal components',
        goal: 'Notice that the components of a vector = terminal point minus initial point',
        keyPoints: ['A(1, 1), B(4, 3) → (3, 2)', 'C(−3, −2), D(0, 0) → (3, 2)'],
        exampleIdeas: ['A(2, −1), B(5, 3)'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Components, operations and the dot product',
        goal: 'Definitions; proof of the component formula for the dot product',
        keyPoints: [
          'AB = (x₂ − x₁, y₂ − y₁), |a| = √(x² + y²)',
          'a + b, ka in components',
          'a · b = |a||b|cos φ = x₁x₂ + y₁y₂',
          'a ⟂ b ⇔ a · b = 0',
        ],
        exampleIdeas: ['(2, 3) and (3, −2)'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Angle and perpendicularity',
        goal: 'An algorithm for the angle; conditions for perpendicular and parallel vectors',
        keyPoints: [
          'cos φ = (a · b)/(|a||b|)',
          'a · b = 0 ⇔ perpendicular',
          'x₁/x₂ = y₁/y₂ ⇔ parallel (collinear)',
        ],
        exampleIdeas: ['(1, 2) and (3, 1) → 45°'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'Magnitude → operations → parameter → angle of a triangle → |a + b|',
        keyPoints: [
          'A(−2, 1), B(2, 4)',
          'a = (1, −2), b = (3, 4): 2a + b, a · b',
          'a = (m, 3) ⟂ b = (2, −4)',
          'A(1, 1), B(5, 1), C(3, 3): ∠A',
          '|a| = 3, |b| = 4, φ = 60°: |a + b|',
        ],
        exampleIdeas: ['5', '(5, 0), −5', 'm = 6', '45°', '√37'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Initial minus terminal point, adding magnitudes, writing the dot product as a vector',
        keyPoints: ['Taking AB = A − B', '|a + b| = |a| + |b|', 'a · b = (x₁x₂, y₁y₂)'],
        exampleIdeas: ['A(5, 2), B(1, −1) → (−4, −3)'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the formulas together',
        keyPoints: [
          'AB = (x₂ − x₁, y₂ − y₁), |a| = √(x² + y²).',
          'a · b = x₁x₂ + y₁y₂ = |a||b|cos φ.',
          'a · b = 0 ⇔ a ⟂ b.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The distance between the points $A(x_1, y_1)$ and $B(x_2, y_2)$ follows from the Pythagorean theorem:
\[ AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}. \]
\begin{example}
$(1, 2)$ and $(4, 6)$: $\sqrt{3^2 + 4^2} = \sqrt{25} = 5$.
\end{example}`,
      steps: [
        {
          say: r`Hello! Today we'll work with vectors: we'll learn to write them in components and meet the dot product — with it, computing angles becomes very easy. First, let's recall the distance between points. It follows from the Pythagorean theorem: the legs are the differences of the coordinates.`,
          board: [
            { type: 'write', text: 'Distance', color: BLUE },
            { type: 'formula', latex: r`AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}` },
            { type: 'box', color: RED },
            { type: 'axes' },
            {
              type: 'polygon',
              points: [
                [1, 2],
                [4, 2],
                [4, 6],
              ],
            },
            { type: 'point', at: [1, 2], label: '(1, 2)' },
            { type: 'point', at: [4, 6], label: '(4, 6)' },
          ],
        },
        {
          say: r`For example, the points one, two and four, six. The difference in x is three, in y it's four. Three squared plus four squared is twenty-five, and the square root is five. Today this formula will turn into the formula for the magnitude of a vector.`,
          board: [
            {
              type: 'write',
              text: r`$\sqrt{(4 - 1)^2 + (6 - 2)^2} = \sqrt{9 + 16} = 5$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Let's check. What is the distance between the points minus two, minus one and four, seven?`,
          board: [{ type: 'write', text: r`$(-2, -1)$ and $(4, 7)$`, color: RED }],
          check: {
            question: r`The distance between the points $(-2, -1)$ and $(4, 7)$:`,
            choices: ['$10$', '$14$', r`$\sqrt{52}$`, '$8$'],
            answerIndex: 0,
            explanation: r`$\sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`A robot first moved $4$ m east, then $3$ m north. What is its displacement from the starting point? "$7$ m" is the distance traveled, but the displacement is $5$ m and has a definite \emph{direction}. Force, velocity and displacement are described not only by a number but also by a direction — they are represented by \textbf{vectors}. How can we find the angle between two displacements from their coordinates?`,
      steps: [
        {
          say: r`Now a problem. A robot first moved four meters east, then three meters north. How far is it from the starting point? The distance traveled is seven meters, but the displacement is five meters, and it has a definite direction. A quantity like this, with a direction, is called a vector.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'line', from: [0, 0], to: [4, 0], color: BLUE },
            { type: 'line', from: [4, 0], to: [4, 3], color: BLUE },
            { type: 'line', from: [0, 0], to: [4, 3], color: RED },
            { type: 'point', at: [4, 3], label: 'end' },
            { type: 'write', text: r`Distance: $4 + 3 = 7$, displacement: $5$`, color: RED },
          ],
        },
        {
          say: r`Force, velocity, displacement — these are all vectors: they have both a magnitude and a direction. Questions arise: how do we add vectors? How do we find the angle between two directions without a ruler or a protractor, using only coordinates? Today we'll answer that.`,
          board: [
            { type: 'write', text: 'Vector = magnitude + direction' },
            { type: 'write', text: 'How do we find an angle from coordinates?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`To get from $A(1, 1)$ to $B(4, 3)$, we move $4 - 1 = 3$ units to the right in $x$ and $3 - 1 = 2$ units up in $y$. From $C(-3, -2)$ to $D(0, 0)$ — also $3$ to the right and $2$ up. The vectors $\overrightarrow{AB}$ and $\overrightarrow{CD}$ have the same magnitude and the same direction — they are \textbf{equal vectors}, and their components are the same: $(3, 2)$. The components of a vector are the coordinates of its terminal point minus the coordinates of its initial point.`,
      steps: [
        {
          say: r`Let's observe. From the point A, one, one, we go to the point B, four, three: three to the right in x and two up in y. Now from C, minus three, minus two, to D, zero, zero: again three to the right and two up. These two arrows have the same length and the same direction.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'line', from: [1, 1], to: [4, 3], color: BLUE },
            { type: 'point', at: [1, 1], label: 'A' },
            { type: 'point', at: [4, 3], label: 'B' },
            { type: 'line', from: [-3, -2], to: [0, 0], color: RED },
            { type: 'point', at: [-3, -2], label: 'C' },
            { type: 'point', at: [0, 0], label: 'D' },
            { type: 'write', text: r`$A \to B$: $\ 4 - 1 = 3$, $\ 3 - 1 = 2$` },
            { type: 'write', text: r`$C \to D$: $\ 0 - (-3) = 3$, $\ 0 - (-2) = 2$` },
          ],
        },
        {
          say: r`So a vector is completely described by two numbers — the shifts. These are the components of the vector: we subtract the coordinates of the initial point from the coordinates of the terminal point. The vectors A B and C D are equal, and their components are the same — three, two. Wherever the vector is located, its components don't change.`,
          board: [
            {
              type: 'write',
              text: r`$\overrightarrow{AB} = \overrightarrow{CD} = (3, 2)$`,
              color: GREEN,
            },
            { type: 'write', text: 'Components = end − start', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now on your own: A is two, minus one, and B is five, three. What are the components and the magnitude of the vector A B?`,
          board: [
            {
              type: 'write',
              text: r`$A(2, -1)$, $\ B(5, 3)$: $\ \overrightarrow{AB} = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`$A(2, -1)$, $B(5, 3)$. Find $\overrightarrow{AB}$ and $|\overrightarrow{AB}|$:`,
            choices: [
              r`$(3, 4)$, $\ 5$`,
              r`$(3, 2)$, $\ \sqrt{13}$`,
              r`$(-3, -4)$, $\ 5$`,
              r`$(7, 2)$, $\ \sqrt{53}$`,
            ],
            answerIndex: 0,
            explanation: r`$(5 - 2,\ 3 - (-1)) = (3, 4)$, $\ |\overrightarrow{AB}| = \sqrt{9 + 16} = 5$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
If $A(x_1, y_1)$, $B(x_2, y_2)$, then $\overrightarrow{AB} = (x_2 - x_1,\ y_2 - y_1)$. The \textbf{magnitude} (length) of the vector $\vec{a} = (x, y)$ is $|\vec{a}| = \sqrt{x^2 + y^2}$.
\end{definition}
\begin{property}[operations]
$\vec{a} = (x_1, y_1)$, $\vec{b} = (x_2, y_2)$: $\ \vec{a} + \vec{b} = (x_1 + x_2,\ y_1 + y_2)$, $\ \vec{a} - \vec{b} = (x_1 - x_2,\ y_1 - y_2)$, $\ k\vec{a} = (kx_1,\ ky_1)$.
\end{property}
\begin{definition}
The \textbf{dot product} (scalar product) of two vectors is the product of their magnitudes and the cosine of the angle between them: $\vec{a} \cdot \vec{b} = |\vec{a}|\,|\vec{b}|\cos\varphi$. It is a \emph{number}.
\end{definition}
\begin{theorem}
$\vec{a} \cdot \vec{b} = x_1x_2 + y_1y_2$.
\end{theorem}
\begin{proof}
Place the vectors at a common initial point; $\vec{a}$, $\vec{b}$ and $\vec{a} - \vec{b}$ form a triangle. By the law of cosines: $|\vec{a} - \vec{b}|^2 = |\vec{a}|^2 + |\vec{b}|^2 - 2|\vec{a}||\vec{b}|\cos\varphi$. In components:
\[ (x_1 - x_2)^2 + (y_1 - y_2)^2 = x_1^2 + y_1^2 + x_2^2 + y_2^2 - 2\,\vec{a} \cdot \vec{b}. \]
Expanding the brackets, we get $-2x_1x_2 - 2y_1y_2 = -2\,\vec{a} \cdot \vec{b}$, that is, $\vec{a} \cdot \vec{b} = x_1x_2 + y_1y_2$.
\end{proof}
Corollary: $\vec{a} \perp \vec{b} \iff \vec{a} \cdot \vec{b} = 0$ (because $\cos 90^\circ = 0$).`,
      steps: [
        {
          say: r`Now the exact definitions. The components of the vector A B are end minus start. The magnitude is the square root of the sum of the squares of the components. And operations are done component by component: when adding, we add the corresponding components; when multiplying by a number, we multiply each one.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\overrightarrow{AB} = (x_2 - x_1,\ y_2 - y_1),\qquad |\vec{a}| = \sqrt{x^2 + y^2}`,
            },
            {
              type: 'formula',
              latex: r`\vec{a} + \vec{b} = (x_1 + x_2,\ y_1 + y_2),\qquad k\vec{a} = (kx_1,\ ky_1)`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now the most important concept — the dot product. It's the product of the magnitudes of two vectors and the cosine of the angle between them. The result is not a vector but a number! And the wonderful thing is that it's very easy to compute from the components: x one times x two plus y one times y two.`,
          board: [
            {
              type: 'formula',
              latex: r`\vec{a} \cdot \vec{b} = |\vec{a}|\,|\vec{b}|\cos\varphi = x_1x_2 + y_1y_2`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The proof uses the law of cosines. The vectors a, b and their difference form a triangle. Write the squared magnitude of the difference in two ways: by the law of cosines and in components. Expand the brackets — the squares cancel, and what's left is minus two x one x two minus two y one y two. The formula is proved! Corollary: the dot product of perpendicular vectors is zero.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'line', from: [0, 0], to: [5, 1], color: BLUE },
            { type: 'line', from: [0, 0], to: [2, 4], color: BLUE },
            { type: 'line', from: [5, 1], to: [2, 4], color: RED },
            { type: 'angle', vertex: [0, 0], a: [5, 1], b: [2, 4] },
            { type: 'point', at: [5, 1], label: 'a' },
            { type: 'point', at: [2, 4], label: 'b' },
            {
              type: 'formula',
              latex: r`|\vec{a} - \vec{b}|^2 = |\vec{a}|^2 + |\vec{b}|^2 - 2\,\vec{a} \cdot \vec{b}`,
            },
            {
              type: 'write',
              text: r`$\vec{a} \perp \vec{b} \iff \vec{a} \cdot \vec{b} = 0$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Let's check. The vector a is two, three, and the vector b is three, minus two. What is their dot product, and what does it mean?`,
          board: [
            { type: 'write', text: r`$\vec{a} = (2, 3)$, $\ \vec{b} = (3, -2)$`, color: RED },
          ],
          check: {
            question: r`For $\vec{a} = (2, 3)$ and $\vec{b} = (3, -2)$, the dot product $\vec{a} \cdot \vec{b}$ is:`,
            choices: [
              r`$0$ — the vectors are perpendicular`,
              r`$(6, -6)$`,
              r`$12$ — the angle is acute`,
              r`$-12$ — the angle is obtuse`,
            ],
            answerIndex: 0,
            explanation: r`$2 \cdot 3 + 3 \cdot (-2) = 6 - 6 = 0$, so $\vec{a} \perp \vec{b}$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[the angle between vectors]
\begin{enumerate}
\item Compute $\vec{a} \cdot \vec{b} = x_1x_2 + y_1y_2$.
\item Find the magnitudes $|\vec{a}|$, $|\vec{b}|$.
\item $\cos\varphi = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}|\,|\vec{b}|}$; find $\varphi$ from the table.
\end{enumerate}
\end{rule}
The sign of the dot product: $> 0$ — the angle is acute, $= 0$ — right, $< 0$ — obtuse. The condition for parallel (collinear) vectors: $\frac{x_1}{x_2} = \frac{y_1}{y_2}$. The dot product of a vector with itself: $\vec{a} \cdot \vec{a} = |\vec{a}|^2$.`,
      steps: [
        {
          say: r`Now the algorithm for finding an angle. Set the two expressions for the dot product equal: cosine phi equals the dot product divided by the product of the magnitudes. Three steps: the dot product, the magnitudes, the cosine. The sign tells us something too: positive — the angle is acute, zero — right, negative — obtuse.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\cos\varphi = \frac{x_1x_2 + y_1y_2}{\sqrt{x_1^2 + y_1^2}\,\sqrt{x_2^2 + y_2^2}}`,
            },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$\vec{a} \cdot \vec{b} > 0$ — acute, $= 0$ — $90^\circ$, $< 0$ — obtuse`,
            },
          ],
        },
        {
          say: r`Two more useful facts. The components of parallel vectors are proportional. And the dot product of a vector with itself is the square of its magnitude. This fact helps us find the magnitude of a sum in exam problems.`,
          board: [
            { type: 'write', text: r`Parallel: $\ \frac{x_1}{x_2} = \frac{y_1}{y_2}$` },
            { type: 'write', text: r`$\vec{a} \cdot \vec{a} = |\vec{a}|^2$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Your turn: the vector a is one, two, and the vector b is three, one. Find the angle between them. Do all three steps.`,
          board: [
            {
              type: 'write',
              text: r`$\vec{a} = (1, 2)$, $\ \vec{b} = (3, 1)$: $\ \varphi = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`The angle between the vectors $\vec{a} = (1, 2)$ and $\vec{b} = (3, 1)$:`,
            choices: [r`$30^\circ$`, r`$45^\circ$`, r`$60^\circ$`, r`$90^\circ$`],
            answerIndex: 1,
            explanation: r`$\vec{a} \cdot \vec{b} = 3 + 2 = 5$, $|\vec{a}| = \sqrt{5}$, $|\vec{b}| = \sqrt{10}$: $\cos\varphi = \frac{5}{\sqrt{50}} = \frac{\sqrt{2}}{2}$, $\varphi = 45^\circ$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$A(-2, 1)$, $B(2, 4)$. Find $\overrightarrow{AB}$ and its magnitude.
\end{example}
\begin{solution}
$\overrightarrow{AB} = (4, 3)$, $|\overrightarrow{AB}| = \sqrt{16 + 9} = 5$.
\end{solution}
\begin{example}
$\vec{a} = (1, -2)$, $\vec{b} = (3, 4)$. Find $2\vec{a} + \vec{b}$ and $\vec{a} \cdot \vec{b}$.
\end{example}
\begin{solution}
$2\vec{a} = (2, -4)$, $2\vec{a} + \vec{b} = (5, 0)$. $\ \vec{a} \cdot \vec{b} = 3 - 8 = -5$ (the angle is obtuse).
\end{solution}
\begin{example}
For what value of $m$ are the vectors $\vec{a} = (m, 3)$ and $\vec{b} = (2, -4)$ perpendicular?
\end{example}
\begin{solution}
$2m - 12 = 0$, $m = 6$.
\end{solution}
\begin{example}
$A(1, 1)$, $B(5, 1)$, $C(3, 3)$. Find $\angle BAC$.
\end{example}
\begin{solution}
$\overrightarrow{AB} = (4, 0)$, $\overrightarrow{AC} = (2, 2)$. $\cos A = \frac{8}{4 \cdot 2\sqrt{2}} = \frac{\sqrt{2}}{2}$, $\angle A = 45^\circ$.
\end{solution}
\begin{example}[exam level]
$|\vec{a}| = 3$, $|\vec{b}| = 4$, and the angle between them is $60^\circ$. Find $|\vec{a} + \vec{b}|$.
\end{example}
\begin{solution}
$|\vec{a} + \vec{b}|^2 = |\vec{a}|^2 + 2\,\vec{a} \cdot \vec{b} + |\vec{b}|^2 = 9 + 2 \cdot 3 \cdot 4 \cdot \frac{1}{2} + 16 = 37$, $\ |\vec{a} + \vec{b}| = \sqrt{37}$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first: A is minus two, one, and B is two, four. The components: two minus negative two is four, four minus one is three. The magnitude is the square root of sixteen plus nine, five. The second: two a plus b. Two a is two, minus four; add b — five, zero. The dot product: three minus eight, minus five — the angle is obtuse.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $\overrightarrow{AB} = (2 - (-2),\ 4 - 1) = (4, 3)$`,
              color: BLUE,
            },
            { type: 'write', text: r`$|\overrightarrow{AB}| = \sqrt{16 + 9} = 5$`, color: GREEN },
            {
              type: 'write',
              text: r`2) $2\vec{a} + \vec{b} = (2, -4) + (3, 4) = (5, 0)$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\vec{a} \cdot \vec{b} = 1 \cdot 3 + (-2) \cdot 4 = -5$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The third has a parameter. For the vector a with components m, three and the vector b, two, minus four, to be perpendicular, the dot product must equal zero. Set up the equation and find m.`,
          board: [
            { type: 'write', text: r`3) $\vec{a} = (m, 3) \perp \vec{b} = (2, -4)$`, color: BLUE },
            { type: 'write', text: r`$\vec{a} \cdot \vec{b} = 2m - 12 = 0$` },
          ],
          check: {
            question: r`What is $m$?`,
            choices: ['$m = -6$', '$m = 6$', r`$m = -1.5$`, '$m = 12$'],
            answerIndex: 1,
            explanation: r`$2m + 3 \cdot (-4) = 0$, $\ 2m = 12$, $\ m = 6$.`,
          },
        },
        {
          say: r`The fourth is an angle of a triangle. A is one, one; B is five, one; C is three, three. The angle A is the angle between the vectors A B and A C. A B is four, zero, and A C is two, two. The dot product is eight, and the magnitudes are four and two root two. The cosine is root two over two, so the angle is forty-five degrees.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            {
              type: 'polygon',
              points: [
                [1, 1],
                [5, 1],
                [3, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'angle', vertex: [1, 1], a: [5, 1], b: [3, 3] },
            {
              type: 'write',
              text: r`4) $\overrightarrow{AB} = (4, 0)$, $\ \overrightarrow{AC} = (2, 2)$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\cos A = \frac{8}{4 \cdot 2\sqrt{2}} = \frac{\sqrt{2}}{2}$, $\ \angle A = 45^\circ$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`And an exam-level problem. No components are given: the magnitude of a is three, the magnitude of b is four, and the angle between them is sixty degrees. What is the magnitude of the sum? Not seven! Take the dot product of the sum with itself: a squared plus two a dot b plus b squared. Compute it.`,
          board: [
            {
              type: 'write',
              text: r`5) $|\vec{a}| = 3$, $\ |\vec{b}| = 4$, $\ \varphi = 60^\circ$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`|\vec{a} + \vec{b}|^2 = |\vec{a}|^2 + 2\,\vec{a} \cdot \vec{b} + |\vec{b}|^2`,
            },
            { type: 'write', text: r`$\vec{a} \cdot \vec{b} = 3 \cdot 4 \cdot \cos 60^\circ = 6$` },
          ],
          check: {
            question: r`What is $|\vec{a} + \vec{b}|$?`,
            choices: ['$7$', '$5$', r`$\sqrt{37}$`, r`$\sqrt{13}$`],
            answerIndex: 2,
            explanation: r`$9 + 2 \cdot 6 + 16 = 37$, $\ |\vec{a} + \vec{b}| = \sqrt{37}$. ($\sqrt{13}$ is $|\vec{a} - \vec{b}|$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
Subtracting the terminal point from the initial point: for $A(5, 2)$, $B(1, -1)$, writing "$\overrightarrow{AB} = (4, 3)$" is \emph{wrong} — that's $\overrightarrow{BA}$. Correct: $\overrightarrow{AB} = (1 - 5,\ -1 - 2) = (-4, -3)$.
\end{remark}
\begin{remark}[mistake 2]
"$|\vec{a} + \vec{b}| = |\vec{a}| + |\vec{b}|$" is true only for vectors pointing in the same direction. In general, the magnitude is found through the dot product of the vector with itself.
\end{remark}
\begin{remark}[mistake 3]
Writing the dot product as a vector: "$\vec{a} \cdot \vec{b} = (x_1x_2,\ y_1y_2)$" is \emph{wrong}. The dot product is a number: $x_1x_2 + y_1y_2$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is computing the components of a vector as start minus end. Then you get the opposite vector, with all the signs reversed. The rule: subtract the start from the end. The second is taking the magnitude of a sum to be the sum of the magnitudes. That's true only if the vectors point in the same direction.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\overrightarrow{AB} = A - B$ ✗ $\qquad B - A$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$|\vec{a} + \vec{b}| = |\vec{a}| + |\vec{b}|$ ✗ (in general)`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`The third mistake is writing the dot product as a vector. Its other name says it all — the scalar product, and a scalar is just a number. We add the products; we don't write them as a pair. And that makes sense: the dot product is a single number that tells us about the angle.`,
          board: [
            { type: 'write', text: r`$\vec{a} \cdot \vec{b} = (x_1x_2,\ y_1y_2)$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$\vec{a} \cdot \vec{b} = x_1x_2 + y_1y_2$ — a number ✓`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. A is five, two, and B is one, minus one. What are the components of the vector A B?`,
          board: [
            {
              type: 'write',
              text: r`$A(5, 2)$, $\ B(1, -1)$: $\ \overrightarrow{AB} = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`The components of the vector $\overrightarrow{AB}$:`,
            choices: [r`$(4, 3)$`, r`$(-4, -3)$`, r`$(6, 1)$`, r`$(-4, 3)$`],
            answerIndex: 1,
            explanation: r`End minus start: $(1 - 5,\ -1 - 2) = (-4, -3)$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\overrightarrow{AB} = (x_2 - x_1,\ y_2 - y_1)$ — end minus start; $|\vec{a}| = \sqrt{x^2 + y^2}$.
\item Operations are done component by component: $\vec{a} + \vec{b}$, $k\vec{a}$.
\item $\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\varphi = x_1x_2 + y_1y_2$ — a number.
\item $\cos\varphi = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|}$; $\ \vec{a} \perp \vec{b} \iff \vec{a} \cdot \vec{b} = 0$.
\item $|\vec{a} + \vec{b}|^2 = |\vec{a}|^2 + 2\,\vec{a} \cdot \vec{b} + |\vec{b}|^2$.
\end{itemize}
\textbf{Next:} the equation of a line, the coordinate method, vectors in space $(x, y, z)$.`,
      steps: [
        {
          say: r`Let's sum up. The components of a vector are end minus start, and the magnitude comes from Pythagoras. The dot product is a number: in components it's x one times x two plus y one times y two. It helps us find angles and test for perpendicularity.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`\overrightarrow{AB} = (x_2 - x_1,\ y_2 - y_1),\quad |\vec{a}| = \sqrt{x^2 + y^2}`,
            },
            {
              type: 'formula',
              latex: r`\vec{a} \cdot \vec{b} = x_1x_2 + y_1y_2 = |\vec{a}||\vec{b}|\cos\varphi`,
            },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$\vec{a} \perp \vec{b} \iff \vec{a} \cdot \vec{b} = 0$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Vectors turn geometry problems into algebra problems: we compute angles, perpendicularity and lengths without even making a drawing. In eleventh grade the same formulas work in space, with a third coordinate. Good luck!`,
          board: [
            {
              type: 'write',
              text: r`Next: in space $\vec{a} = (x, y, z)$, $\ x_1x_2 + y_1y_2 + z_1z_2$`,
            },
          ],
        },
      ],
    },
  ],
};
