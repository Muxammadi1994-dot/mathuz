import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grade 10. Concept lesson: sum and difference formulas and double-angle formulas — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s1',
  conceptId: 'g10-trig-identities',
  locale: 'en',
  grade: 10,
  plan: {
    title: 'Sum, Difference and Double-Angle Formulas',
    objectives: [
      'Prove the formula for cos(α − β) using the unit circle and the dot product',
      'Derive from it the formulas for cos(α + β), sin(α ± β), tan(α + β)',
      'Write and use the double-angle formulas',
      'Find values for angles that are not in the table (15°, 75°, 105°)',
      'Read the formulas from right to left and simplify expressions',
    ],
    prerequisites: [
      'The unit circle, the definition of sin and cos',
      'sin²α + cos²α = 1',
      'The dot product of vectors',
      'Values for the special angles',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: the unit circle and the special values',
        goal: 'Review the coordinates of the point (cos α, sin α), the Pythagorean identity and the table of values',
        keyPoints: [
          'P(cos α, sin α)',
          'sin²α + cos²α = 1',
          'sin 30° = 1/2, cos 30° = √3/2, sin 45° = √2/2',
        ],
        exampleIdeas: ['sin²17° + cos²17° = 1'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'What is sin 75°?',
        goal: 'Show that "adding the sines" is wrong',
        keyPoints: ['75° = 45° + 30°', 'sin 45° + sin 30° ≈ 1.21 > 1 — impossible'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Testing a pattern',
        goal: 'Notice cos(α − β) = cos α cos β + sin α sin β on numbers',
        keyPoints: [
          'cos(60° − 30°) = √3/2',
          'cos 60° cos 30° + sin 60° sin 30° = √3/2',
          'cos(90° − 30°) = 1/2',
        ],
        exampleIdeas: ['cos(90° − 60°) = √3/2'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'The formulas and their proof',
        goal: 'Prove cos(α − β) with the dot product and derive the rest from it',
        keyPoints: [
          'OA · OB = cos α cos β + sin α sin β = cos(α − β)',
          'cos(α + β): β → −β',
          'sin(α ± β): sin x = cos(90° − x)',
          'tan(α + β)',
          'Double angle: β = α',
        ],
        exampleIdeas: ['sin 2α = 2 sin α cos α'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Using the formulas',
        goal: 'Splitting an angle, reading a formula from right to left, sin 2α with the quadrant in mind',
        keyPoints: [
          '15° = 45° − 30°',
          '2 sin 15° cos 15° = sin 30°',
          'sin α = 3/5, quadrant I → sin 2α = 24/25',
        ],
        exampleIdeas: ['cos 2α = 7/25'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'sin 75° → cos 105° → reading right to left → sin 2α in quadrant II → tan(α + β)',
        keyPoints: [
          'sin 75°',
          'cos 105°',
          'sin 50° cos 20° − cos 50° sin 20°',
          'cos α = −3/5, quadrant II',
          'tan α = 2, tan β = 3, α, β acute',
        ],
        exampleIdeas: ['(√6 + √2)/4', '(√2 − √6)/4', '1/2', '−24/25', '135°'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: '"Distributing" term by term, mixing up the sign, sin 2α = 2 sin α',
        keyPoints: ['sin(α + β) = sin α + sin β ✗', 'cos(α + β) has a minus', 'sin 2α ≠ 2 sin α'],
        exampleIdeas: ['sin α = 1/3 → cos 2α = 7/9'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the formulas together',
        keyPoints: [
          'sin(α ± β) = sin α cos β ± cos α sin β.',
          'cos(α ± β) = cos α cos β ∓ sin α sin β.',
          'sin 2α = 2 sin α cos α, cos 2α = cos²α − sin²α.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The point of the unit circle obtained by rotating through an angle $\alpha$ from the $x$-axis has coordinates $P(\cos\alpha, \sin\alpha)$. Since the point lies on the circle, $\sin^2\alpha + \cos^2\alpha = 1$. The special values:
\begin{center}
\begin{tabular}{c|ccccc}
$\alpha$ & $0^\circ$ & $30^\circ$ & $45^\circ$ & $60^\circ$ & $90^\circ$ \\ \hline
$\sin\alpha$ & $0$ & $\frac{1}{2}$ & $\frac{\sqrt{2}}{2}$ & $\frac{\sqrt{3}}{2}$ & $1$ \\
$\cos\alpha$ & $1$ & $\frac{\sqrt{3}}{2}$ & $\frac{\sqrt{2}}{2}$ & $\frac{1}{2}$ & $0$
\end{tabular}
\end{center}
Also, $\cos(-\alpha) = \cos\alpha$, $\ \sin(-\alpha) = -\sin\alpha$, $\ \sin(90^\circ - \alpha) = \cos\alpha$, $\ \cos(90^\circ - \alpha) = \sin\alpha$.`,
      steps: [
        {
          say: r`Hello! Today we'll study the most powerful formulas in trigonometry — the sum and difference formulas. First, let's recall the unit circle. The coordinates of the point obtained by rotating through an angle alpha from the x-axis are cosine alpha and sine alpha. Since the point lies on a circle of radius one, sine squared plus cosine squared equals one.`,
          board: [
            { type: 'write', text: 'The unit circle', color: BLUE },
            { type: 'axes' },
            { type: 'circle', center: [0, 0], r: 5 },
            { type: 'line', from: [0, 0], to: [3, 4], color: RED },
            { type: 'point', at: [3, 4], label: 'P(cos α, sin α)' },
            { type: 'angle', vertex: [0, 0], a: [5, 0], b: [3, 4] },
            { type: 'formula', latex: r`\sin^2\alpha + \cos^2\alpha = 1` },
          ],
        },
        {
          say: r`We'll need the table of special values: the sine of thirty degrees is one half, the cosine is root three over two; at forty-five degrees both equal root two over two; at sixty it's the other way round compared with thirty. Also: the cosine of negative alpha is the cosine of alpha, while the sine changes sign. The sine of ninety minus alpha is the cosine of alpha.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin 30^\circ = \cos 60^\circ = \frac{1}{2}$, $\ \sin 60^\circ = \cos 30^\circ = \frac{\sqrt{3}}{2}$`,
            },
            { type: 'write', text: r`$\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$` },
            {
              type: 'write',
              text: r`$\cos(-\alpha) = \cos\alpha$, $\ \sin(-\alpha) = -\sin\alpha$`,
            },
            {
              type: 'write',
              text: r`$\sin(90^\circ - \alpha) = \cos\alpha$, $\ \cos(90^\circ - \alpha) = \sin\alpha$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Let's check. What is the square of the sine of seventeen degrees plus the square of the cosine of seventeen degrees? Don't calculate anything.`,
          board: [{ type: 'formula', latex: r`\sin^2 17^\circ + \cos^2 17^\circ = \ ?` }],
          check: {
            question: r`What is $\sin^2 17^\circ + \cos^2 17^\circ$?`,
            choices: ['$1$', '$0$', r`$\sin 34^\circ$`, '$2$'],
            answerIndex: 0,
            explanation: r`The Pythagorean identity holds for any angle: $\sin^2\alpha + \cos^2\alpha = 1$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Find $\sin 75^\circ$ without a calculator.
\end{example}
$75^\circ = 45^\circ + 30^\circ$ — both angles are in the table. But "$\sin 75^\circ = \sin 45^\circ + \sin 30^\circ = \frac{\sqrt{2}}{2} + \frac{1}{2} \approx 1.21$" is impossible: a sine is never greater than $1$! So the sine of a sum is not the sum of the sines — then how do we compute it?`,
      steps: [
        {
          say: r`Here's a question: find the sine of seventy-five degrees without a calculator. It's not in the table. But seventy-five is forty-five plus thirty, and both of those angles are in the table. First idea: add the sines — root two over two plus one half. If we compute it, we get about one point two one.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin 75^\circ = \ ?$ $\quad 75^\circ = 45^\circ + 30^\circ$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`"$\sin 45^\circ + \sin 30^\circ$" $= \frac{\sqrt{2}}{2} + \frac{1}{2} \approx 1.21$`,
              color: RED,
            },
          ],
        },
        {
          say: r`But wait: a sine can't be greater than one — it's the y-coordinate of a point on the unit circle! So the sine of a sum is not the sum of the sines. Then how do we compute it? Today we'll find and prove this formula.`,
          board: [
            { type: 'write', text: r`$1.21 > 1$ — impossible!`, color: RED },
            { type: 'underline', color: RED },
            {
              type: 'write',
              text: r`$\sin(\alpha + \beta) \ne \sin\alpha + \sin\beta$`,
              color: RED,
            },
            { type: 'write', text: 'We need the correct formula', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Let's test the cosine of a difference on angles from the table:
\begin{itemize}
\item $\cos(60^\circ - 30^\circ) = \cos 30^\circ = \frac{\sqrt{3}}{2}$; $\ \cos 60^\circ\cos 30^\circ + \sin 60^\circ\sin 30^\circ = \frac{1}{2} \cdot \frac{\sqrt{3}}{2} + \frac{\sqrt{3}}{2} \cdot \frac{1}{2} = \frac{\sqrt{3}}{2}$.
\item $\cos(90^\circ - 30^\circ) = \cos 60^\circ = \frac{1}{2}$; $\ \cos 90^\circ\cos 30^\circ + \sin 90^\circ\sin 30^\circ = 0 + \frac{1}{2} = \frac{1}{2}$.
\item $\cos(60^\circ - 60^\circ) = 1$; $\ \cos^2 60^\circ + \sin^2 60^\circ = 1$.
\end{itemize}
Conjecture: $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.`,
      steps: [
        {
          say: r`Let's look for a pattern with numbers. The cosine of sixty minus thirty is the cosine of thirty degrees, root three over two. Now let's compute this expression: the cosine of sixty times the cosine of thirty plus the sine of sixty times the sine of thirty. One half times root three over two — twice, which adds up to root three over two. It matches!`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\cos(60^\circ - 30^\circ) = \cos 30^\circ = \frac{\sqrt{3}}{2}`,
            },
            {
              type: 'formula',
              latex: r`\cos 60^\circ\cos 30^\circ + \sin 60^\circ\sin 30^\circ = \frac{\sqrt{3}}{4} + \frac{\sqrt{3}}{4} = \frac{\sqrt{3}}{2}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Two more checks. The cosine of ninety minus thirty is the cosine of sixty, one half. Our expression: the cosine of ninety is zero, the sine of ninety is one, times the sine of thirty — one half. It matches again! Sixty minus sixty is zero, and its cosine is one; the expression — cosine squared plus sine squared — is also one by the Pythagorean identity. Conjecture: the cosine of a difference equals the product of the cosines plus the product of the sines.`,
          board: [
            {
              type: 'write',
              text: r`$\cos(90^\circ - 30^\circ) = \frac{1}{2}$; $\ 0 \cdot \frac{\sqrt{3}}{2} + 1 \cdot \frac{1}{2} = \frac{1}{2}$ ✓`,
            },
            {
              type: 'write',
              text: r`$\cos 0^\circ = 1$; $\ \cos^2 60^\circ + \sin^2 60^\circ = 1$ ✓`,
            },
            {
              type: 'formula',
              latex: r`\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta \ \ ?`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Now apply the conjecture yourself: use this formula to compute the cosine of ninety minus sixty.`,
          board: [
            {
              type: 'formula',
              latex: r`\cos 90^\circ\cos 60^\circ + \sin 90^\circ\sin 60^\circ = \ ?`,
            },
          ],
          check: {
            question: r`By the formula, what is $\cos(90^\circ - 60^\circ)$?`,
            choices: [
              r`$\frac{1}{2}$`,
              r`$\frac{\sqrt{3}}{2}$`,
              '$0$',
              r`$\frac{1 + \sqrt{3}}{2}$`,
            ],
            answerIndex: 1,
            explanation: r`$0 \cdot \frac{1}{2} + 1 \cdot \frac{\sqrt{3}}{2} = \frac{\sqrt{3}}{2}$ — and indeed, $\cos 30^\circ = \frac{\sqrt{3}}{2}$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}
For any $\alpha$, $\beta$: $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.
\end{theorem}
\begin{proof}
Take the points $A(\cos\alpha, \sin\alpha)$ and $B(\cos\beta, \sin\beta)$ on the unit circle. The vectors $\vec{OA}$ and $\vec{OB}$ have length $1$, and the angle between them is $\alpha - \beta$ (or it adds up with $\alpha - \beta$ to $360^\circ$ — the cosine is the same). Write the dot product in two ways:
\[ \vec{OA} \cdot \vec{OB} = \cos\alpha\cos\beta + \sin\alpha\sin\beta, \qquad \vec{OA} \cdot \vec{OB} = |\vec{OA}| \cdot |\vec{OB}| \cdot \cos(\alpha - \beta) = \cos(\alpha - \beta). \]
\end{proof}
\textbf{The other formulas.} Replacing $\beta$ with $-\beta$: $\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$. From $\sin x = \cos(90^\circ - x)$:
\[ \sin(\alpha + \beta) = \cos\big((90^\circ - \alpha) - \beta\big) = \sin\alpha\cos\beta + \cos\alpha\sin\beta, \qquad \sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta. \]
Dividing the sine of the sum by the cosine of the sum, and then the numerator and the denominator by $\cos\alpha\cos\beta$: $\tan(\alpha + \beta) = \dfrac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}$.

\textbf{Double angle} ($\beta = \alpha$): $\ \sin 2\alpha = 2\sin\alpha\cos\alpha$, $\ \cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha = 2\cos^2\alpha - 1$.`,
      steps: [
        {
          say: r`Let's prove the conjecture — using the dot product from ninth grade. On the unit circle there are two points: A at the angle alpha, and B at the angle beta. The coordinates of the vectors O A and O B are cosines and sines. The dot product in coordinates: cosine alpha cosine beta plus sine alpha sine beta. On the other hand, it's the product of the lengths times the cosine of the angle between the vectors. The lengths are one, and the angle is alpha minus beta. The proof is done!`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'circle', center: [0, 0], r: 5 },
            { type: 'line', from: [0, 0], to: [1.71, 4.7], color: RED },
            { type: 'line', from: [0, 0], to: [4.7, 1.71], color: BLUE },
            { type: 'point', at: [1.71, 4.7], label: 'A(cos α, sin α)' },
            { type: 'point', at: [4.7, 1.71], label: 'B(cos β, sin β)' },
            { type: 'angle', vertex: [0, 0], a: [4.7, 1.71], b: [1.71, 4.7] },
            {
              type: 'formula',
              latex: r`\vec{OA} \cdot \vec{OB} = \cos\alpha\cos\beta + \sin\alpha\sin\beta = 1 \cdot 1 \cdot \cos(\alpha - \beta)`,
            },
          ],
        },
        {
          say: r`The other formulas follow from this one. Replace beta with negative beta: the cosine doesn't change, the sine changes sign — so a minus appears in the cosine of a sum. For the sine: sine x is the cosine of ninety minus x. That gives us the sine of a sum: sine alpha cosine beta plus cosine alpha sine beta.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta`,
            },
            {
              type: 'formula',
              latex: r`\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`For the tangent, we divide the sine of the sum by the cosine of the sum, and then the numerator and the denominator by cosine alpha cosine beta. And the most common case is beta equals alpha. The double angle: the sine of two alpha is two sine alpha cosine alpha; the cosine of two alpha is cosine squared minus sine squared. Using the Pythagorean identity, it can be written in two more forms.`,
          board: [
            {
              type: 'formula',
              latex: r`\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}`,
            },
            { type: 'write', text: r`$\beta = \alpha$:`, color: BLUE },
            {
              type: 'formula',
              latex: r`\sin 2\alpha = 2\sin\alpha\cos\alpha, \quad \cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check. If we put alpha in place of beta in the formula for the sine of a sum, what does the sine of two alpha equal?`,
          board: [{ type: 'formula', latex: r`\sin(\alpha + \alpha) = \ ?` }],
          check: {
            question: r`The expression equal to $\sin 2\alpha$:`,
            choices: [
              r`$2\sin\alpha$`,
              r`$\sin^2\alpha + \cos^2\alpha$`,
              r`$2\sin\alpha\cos\alpha$`,
              r`$\cos^2\alpha - \sin^2\alpha$`,
            ],
            answerIndex: 2,
            explanation: r`$\sin(\alpha + \alpha) = \sin\alpha\cos\alpha + \cos\alpha\sin\alpha = 2\sin\alpha\cos\alpha$. ($\cos^2\alpha - \sin^2\alpha = \cos 2\alpha$, $\ \sin^2\alpha + \cos^2\alpha = 1$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[ways to use the formulas]
\begin{enumerate}
\item Write an angle that is not in the table as a sum or difference of angles from the table: $15^\circ = 45^\circ - 30^\circ$, $75^\circ = 45^\circ + 30^\circ$, $105^\circ = 60^\circ + 45^\circ$.
\item Read a formula from right to left: $2\sin 15^\circ\cos 15^\circ = \sin 30^\circ = \frac{1}{2}$, $\ \cos^2 15^\circ - \sin^2 15^\circ = \cos 30^\circ = \frac{\sqrt{3}}{2}$.
\item For $\sin 2\alpha$ or $\cos 2\alpha$, first find $\sin\alpha$ and $\cos\alpha$; decide the sign from the quadrant.
\end{enumerate}
\end{rule}
For example: $\sin\alpha = \frac{3}{5}$, $\alpha$ in quadrant I. $\cos\alpha = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}$; $\ \sin 2\alpha = 2 \cdot \frac{3}{5} \cdot \frac{4}{5} = \frac{24}{25}$, $\ \cos 2\alpha = \frac{16}{25} - \frac{9}{25} = \frac{7}{25}$.`,
      steps: [
        {
          say: r`Now let's see how to work with the formulas. The first technique is splitting an angle into table angles: fifteen is forty-five minus thirty, seventy-five is forty-five plus thirty, one hundred five is sixty plus forty-five. The second technique is reading a formula from right to left: two times the sine of fifteen times the cosine of fifteen is the sine of thirty degrees, one half. No roots at all!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $15^\circ = 45^\circ - 30^\circ$, $\ 75^\circ = 45^\circ + 30^\circ$, $\ 105^\circ = 60^\circ + 45^\circ$`,
            },
            { type: 'write', text: '2) Reading right to left:', color: BLUE },
            {
              type: 'formula',
              latex: r`2\sin 15^\circ\cos 15^\circ = \sin 30^\circ = \frac{1}{2}`,
            },
            {
              type: 'formula',
              latex: r`\cos^2 15^\circ - \sin^2 15^\circ = \cos 30^\circ = \frac{\sqrt{3}}{2}`,
            },
          ],
        },
        {
          say: r`The third technique is the double angle from a given sine. Sine alpha equals three fifths, and alpha is in the first quadrant. First we find the cosine: the square root of one minus nine twenty-fifths is four fifths, and in the first quadrant it's positive. The sine of two alpha is two times three fifths times four fifths, twenty-four twenty-fifths.`,
          board: [
            { type: 'write', text: r`3) $\sin\alpha = \frac{3}{5}$, quadrant I`, color: BLUE },
            {
              type: 'formula',
              latex: r`\cos\alpha = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}, \qquad \sin 2\alpha = 2 \cdot \frac{3}{5} \cdot \frac{4}{5} = \frac{24}{25}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you: for the same alpha, find the cosine of two alpha. Use the formula cosine squared minus sine squared.`,
          board: [{ type: 'formula', latex: r`\cos 2\alpha = \cos^2\alpha - \sin^2\alpha = \ ?` }],
          check: {
            question: r`If $\sin\alpha = \frac{3}{5}$, $\cos\alpha = \frac{4}{5}$, then $\cos 2\alpha$ is:`,
            choices: [r`$\frac{1}{5}$`, r`$\frac{7}{25}$`, r`$-\frac{7}{25}$`, r`$\frac{8}{5}$`],
            answerIndex: 1,
            explanation: r`$\cos 2\alpha = \frac{16}{25} - \frac{9}{25} = \frac{7}{25}$. ($\frac{1}{5} = \frac{4}{5} - \frac{3}{5}$ forgets the squares, $\frac{8}{5} = 2\cos\alpha$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Find $\sin 75^\circ$.
\end{example}
\begin{solution}
$\sin(45^\circ + 30^\circ) = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6} + \sqrt{2}}{4} \approx 0.966$.
\end{solution}
\begin{example}
Find $\cos 105^\circ$.
\end{example}
\begin{solution}
$\cos(60^\circ + 45^\circ) = \frac{1}{2} \cdot \frac{\sqrt{2}}{2} - \frac{\sqrt{3}}{2} \cdot \frac{\sqrt{2}}{2} = \frac{\sqrt{2} - \sqrt{6}}{4} \approx -0.259$ (quadrant II — negative ✓).
\end{solution}
\begin{example}
Compute $\sin 50^\circ\cos 20^\circ - \cos 50^\circ\sin 20^\circ$.
\end{example}
\begin{solution}
This is $\sin(50^\circ - 20^\circ) = \sin 30^\circ = \frac{1}{2}$.
\end{solution}
\begin{example}
$\cos\alpha = -\frac{3}{5}$, $90^\circ < \alpha < 180^\circ$. Find $\sin 2\alpha$.
\end{example}
\begin{solution}
In quadrant II, $\sin\alpha > 0$: $\sin\alpha = \frac{4}{5}$. $\ \sin 2\alpha = 2 \cdot \frac{4}{5} \cdot \left(-\frac{3}{5}\right) = -\frac{24}{25}$.
\end{solution}
\begin{example}[exam level]
$\alpha$ and $\beta$ are acute angles, $\tan\alpha = 2$, $\tan\beta = 3$. Find $\alpha + \beta$.
\end{example}
\begin{solution}
$\tan(\alpha + \beta) = \frac{2 + 3}{1 - 2 \cdot 3} = \frac{5}{-5} = -1$. $\ 0^\circ < \alpha + \beta < 180^\circ$ and the tangent is $-1$, so $\alpha + \beta = 135^\circ$.
\end{solution}`,
      steps: [
        {
          say: r`A ladder of examples. The first is the question from the start of the lesson: the sine of seventy-five degrees. Forty-five plus thirty: the sine of forty-five times the cosine of thirty plus the cosine of forty-five times the sine of thirty. The result is root six plus root two, all over four. About zero point nine six six — less than one, so everything's fine!`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`1)\ \ \sin 75^\circ = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6} + \sqrt{2}}{4} \approx 0.966`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`The second: the cosine of one hundred five degrees. Sixty plus forty-five — the cosine of a sum, so there's a minus in the middle! Compute it and check the sign: one hundred five degrees is in the second quadrant — what's the sign of the cosine there?`,
          board: [
            {
              type: 'formula',
              latex: r`2)\ \ \cos 105^\circ = \cos 60^\circ\cos 45^\circ - \sin 60^\circ\sin 45^\circ`,
            },
          ],
          check: {
            question: r`What is $\cos 105^\circ$?`,
            choices: [
              r`$\frac{\sqrt{6} + \sqrt{2}}{4}$`,
              r`$\frac{\sqrt{6} - \sqrt{2}}{4}$`,
              r`$\frac{\sqrt{2} - \sqrt{6}}{4}$`,
              r`$-\frac{\sqrt{6} + \sqrt{2}}{4}$`,
            ],
            answerIndex: 2,
            explanation: r`$\frac{1}{2} \cdot \frac{\sqrt{2}}{2} - \frac{\sqrt{3}}{2} \cdot \frac{\sqrt{2}}{2} = \frac{\sqrt{2} - \sqrt{6}}{4} \approx -0.259$; in quadrant II the cosine is negative ✓. ($\frac{\sqrt{6} - \sqrt{2}}{4} = \cos 75^\circ$ is positive — the opposite sign; $\frac{\sqrt{6} + \sqrt{2}}{4}$ uses a plus instead of a minus in the formula.)`,
          },
        },
        {
          say: r`The third: reading a formula from right to left. The sine of fifty times the cosine of twenty minus the cosine of fifty times the sine of twenty is exactly the sine of a difference: fifty minus twenty, the sine of thirty degrees, one half. The fourth: cosine alpha equals negative three fifths, with alpha in the second quadrant. The sine is positive there — four fifths. The sine of two alpha is two times four fifths times negative three fifths, negative twenty-four twenty-fifths.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`3)\ \ \sin 50^\circ\cos 20^\circ - \cos 50^\circ\sin 20^\circ = \sin 30^\circ = \frac{1}{2}`,
            },
            {
              type: 'write',
              text: r`4) $\cos\alpha = -\frac{3}{5}$, quadrant II → $\sin\alpha = \frac{4}{5}$`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\sin 2\alpha = 2 \cdot \frac{4}{5} \cdot \left(-\frac{3}{5}\right) = -\frac{24}{25}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`And an exam-level problem. Alpha and beta are acute angles; the tangent of alpha is two, and the tangent of beta is three. Find alpha plus beta. The formula for the tangent of a sum: the numerator is the sum of the tangents, the denominator is one minus their product. Then choose the angle — in what interval does the sum of two acute angles lie?`,
          board: [
            {
              type: 'write',
              text: r`5) $\tan\alpha = 2$, $\ \tan\beta = 3$, $\ \alpha, \beta$ acute`,
              color: BLUE,
            },
            {
              type: 'formula',
              latex: r`\tan(\alpha + \beta) = \frac{2 + 3}{1 - 2 \cdot 3}`,
            },
          ],
          check: {
            question: r`What is $\alpha + \beta$?`,
            choices: [r`$45^\circ$`, r`$135^\circ$`, r`$-45^\circ$`, r`$75^\circ$`],
            answerIndex: 1,
            explanation: r`$\tan(\alpha + \beta) = \frac{5}{-5} = -1$. The sum of two acute angles lies between $0^\circ$ and $180^\circ$; the angle there with tangent $-1$ is $135^\circ$. ($45^\circ$ has tangent $+1$; $-45^\circ$ — a sum of positive angles can't be negative.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
"Distributing" term by term: "$\sin(\alpha + \beta) = \sin\alpha + \sin\beta$", "$\cos 2\alpha = 2\cos\alpha$" are \emph{wrong}. A check: $\sin(30^\circ + 60^\circ) = 1$, but $\frac{1}{2} + \frac{\sqrt{3}}{2} \approx 1.37$.
\end{remark}
\begin{remark}[mistake 2]
Mixing up the sign in the cosine formula: the cosine of a sum has a \emph{minus}, the cosine of a difference has a \emph{plus}: $\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$. In the sine formula, the sign stays the same.
\end{remark}
\begin{remark}[mistake 3]
"$\sin 2\alpha = 2\sin\alpha$" is \emph{wrong}: $\sin 60^\circ = \frac{\sqrt{3}}{2}$, $\ 2\sin 30^\circ = 1$. Correct: $2\sin\alpha\cos\alpha$. Also, in $\cos 2\alpha = 1 - 2\sin^2\alpha$, the expression $2\sin^2\alpha \ne (2\sin\alpha)^2$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. The first is "distributing" term by term. Sine is not a factor — you can't "multiply it into" the brackets. A check: the sine of thirty plus sixty is the sine of ninety degrees, one. But the sum of the sines is one point three seven. The second mistake is mixing up the sign in the cosine: the cosine of a sum has a minus, the cosine of a difference has a plus — the opposite! And in the sine, the sign stays the same.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin(\alpha + \beta) = \sin\alpha + \sin\beta$ ✗`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\sin 90^\circ = 1$, $\ \sin 30^\circ + \sin 60^\circ \approx 1.37$`,
              color: RED,
            },
            { type: 'underline', color: RED },
            {
              type: 'write',
              text: r`$\cos(\alpha + \beta)$ — minus, $\ \cos(\alpha - \beta)$ — plus`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The third mistake is writing the sine of two alpha as two sine alpha. The sine of sixty degrees is root three over two, but two times the sine of thirty is one. Not equal! Be careful in the formula for the cosine of two alpha too: two sine squared means two times the square of the sine, not the square of twice the sine.`,
          board: [
            {
              type: 'write',
              text: r`$\sin 2\alpha = 2\sin\alpha$ ✗: $\ \sin 60^\circ = \frac{\sqrt{3}}{2} \ne 2\sin 30^\circ = 1$`,
              color: RED,
            },
            { type: 'write', text: r`$2\sin^2\alpha \ne (2\sin\alpha)^2$`, color: RED },
            {
              type: 'formula',
              latex: r`\sin 2\alpha = 2\sin\alpha\cos\alpha, \qquad \cos 2\alpha = 1 - 2\sin^2\alpha`,
            },
          ],
        },
        {
          say: r`Let's check. Sine alpha equals one third. Find the cosine of two alpha — choose the right formula and be careful with the square.`,
          board: [
            {
              type: 'write',
              text: r`$\sin\alpha = \frac{1}{3}$: $\ \cos 2\alpha = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`If $\sin\alpha = \frac{1}{3}$, then $\cos 2\alpha$ is:`,
            choices: [r`$\frac{2}{3}$`, r`$\frac{5}{9}$`, r`$\frac{7}{9}$`, r`$-\frac{7}{9}$`],
            answerIndex: 2,
            explanation: r`$\cos 2\alpha = 1 - 2\sin^2\alpha = 1 - 2 \cdot \frac{1}{9} = \frac{7}{9}$. ($\frac{2}{3} = 1 - \frac{1}{3}$ forgets the square and the factor $2$; $\frac{5}{9} = 1 - \left(\frac{2}{3}\right)^2$ is the $(2\sin\alpha)^2$ mistake.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta$ (proved with the dot product).
\item $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$.
\item $\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}$.
\item $\sin 2\alpha = 2\sin\alpha\cos\alpha$, $\ \cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha = 2\cos^2\alpha - 1$.
\item Read the formulas both ways: expand and condense.
\end{itemize}
\textbf{Next topics:} power-reduction formulas, sum-to-product formulas, trigonometric equations.`,
      steps: [
        {
          say: r`Let's sum up. The main formula is the cosine of a difference; we proved it with the dot product. The others follow from it: the cosine of a sum has a minus, and in the sine formulas the sign stays the same. When beta equals alpha, we get the double-angle formulas. Read them both from left to right and from right to left.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            {
              type: 'formula',
              latex: r`\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta`,
            },
            {
              type: 'formula',
              latex: r`\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta`,
            },
            {
              type: 'formula',
              latex: r`\sin 2\alpha = 2\sin\alpha\cos\alpha, \qquad \cos 2\alpha = \cos^2\alpha - \sin^2\alpha`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`These formulas are the main tool for trigonometric equations and simplifying expressions. Almost every year the National Certificate exam has a problem where a formula has to be read from right to left: when you see "half" of a formula in an expression, condense it. Good luck!`,
          board: [
            { type: 'write', text: 'Next: power reduction, equations' },
            { type: 'write', text: 'Read the formula both ways!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
