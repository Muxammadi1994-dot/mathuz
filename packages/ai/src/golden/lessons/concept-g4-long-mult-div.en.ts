import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
const rect = (x1: number, y1: number, x2: number, y2: number): A => ({
  type: 'polygon',
  points: [
    [x1, y1],
    [x2, y1],
    [x2, y2],
    [x1, y2],
  ],
});
/** a column calculation (written multiplication) as a right-aligned LaTeX array */
const column = (top: string, by: string, partial: string[], result: string): A => ({
  type: 'formula',
  latex: [
    r`\begin{array}{r}`,
    `${top} \\\\`,
    r`\times \;\; ` + `${by} \\\\ \\hline`,
    ...partial.map((p) => `${p} \\\\`),
    ...(partial.length ? [r`\hline`] : []),
    result,
    r`\end{array}`,
  ].join(' '),
});
/** area model: a rectangle split by a horizontal line into two parts, with the products written inside */
const areaModel = (top: string, bottom: string, left: string, right: string): A[] => [
  rect(-5, -3.5, 5, 2.5),
  { type: 'line', from: [-5, -1.5], to: [5, -1.5], color: RED },
  { type: 'point', at: [-0.5, 3], label: left },
  { type: 'point', at: [-7.5, 0.4], label: right.split('|')[0]! },
  { type: 'point', at: [-7.5, -2.8], label: right.split('|')[1]! },
  { type: 'point', at: [-2, 0.4], label: top },
  { type: 'point', at: [-2, -2.8], label: bottom },
];

/** Grade 4. Concept lesson: written (column) multiplication and long division — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s1',
  conceptId: 'g4-long-mult-div',
  locale: 'en',
  grade: 4,
  plan: {
    title: 'Long Multiplication and Long Division',
    objectives: [
      'Multiply a big number by a one-digit number in a column',
      'When multiplying by a two-digit number, write the partial products correctly and add them',
      'Divide a big number by a one-digit number with long division, without losing the zeros in the answer',
      'Check the answer with the opposite operation: quotient × divisor = dividend',
    ],
    prerequisites: ['The times tables', 'Multiplying by 10', 'Division with remainders'],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: the times tables and round numbers',
        goal: 'Review the times tables and multiplying by 10 and by whole tens',
        keyPoints: ['7 × 8 = 56', '40 × 6 = 240'],
        exampleIdeas: ['23 × 10 = 230'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'When mental maths gets hard',
        goal: 'Show that we need a written method to multiply and divide big numbers',
        keyPoints: ['48 seats on a bus, 6 buses', '324 × 7 — hard in your head'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Multiplying place by place',
        goal: 'Discover that column multiplication is a short way of multiplying place by place',
        keyPoints: ['324 × 7 = 2,100 + 140 + 28 = 2,268', 'In a column: write 8, carry 2…'],
        exampleIdeas: ['213 × 3 = 639'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Multiplying by a two-digit number',
        goal: 'Partial products and the rule of moving the second one one place to the left',
        keyPoints: [
          '46 × 23 = 46 × 3 + 46 × 20',
          '138 + 920 = 1,058',
          'The second partial product starts one place to the left',
        ],
        exampleIdeas: ['35 × 12 = 420'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Long division',
        goal: 'Find the quotient starting from the biggest place, keep the zeros, check',
        keyPoints: [
          '864 ÷ 4 = 216',
          '756 ÷ 6 = 126',
          '624 ÷ 3 = 208 — a zero!',
          'Check: 208 × 3 = 624',
        ],
        exampleIdeas: ['945 ÷ 5 = 189'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to harder',
        goal: 'Multiplying by a one-digit number → a number with a zero → by a two-digit number → a zero in the quotient → a two-step problem',
        keyPoints: ['1,205 × 4', '508 × 6', '72 × 34', '4,872 ÷ 8', '144 × 6 ÷ 8'],
        exampleIdeas: ['4,820', '3,048', '2,448', '609', '108'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Forgetting to add the carried number, not moving the partial product, losing the zero in the quotient',
        keyPoints: ['324 × 7 = 2,148 ✗', '46 × 23 = 230 ✗', '624 ÷ 3 = 28 ✗'],
        exampleIdeas: ['Choose the correct statement'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull the main ideas together',
        keyPoints: [
          'We multiply from right to left',
          'We divide from left to right',
          'We check with the opposite operation',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The times tables: $7 \times 8 = 56$, $\ 6 \times 9 = 54$.

When we multiply a number by $10$, we write one zero on its right: $23 \times 10 = 230$. Multiplying by whole tens: $40 \times 6 = 4 \times 6 \times 10 = 240$.`,
      steps: [
        {
          say: r`Hello, my friend! Today we're going to learn to multiply and divide big numbers. We need two old friends for this. The first is the times tables: seven times eight is fifty-six. The second is multiplying by ten: twenty-three times ten is two hundred and thirty — one zero was added on the right.`,
          board: [
            { type: 'write', text: r`$7 \times 8 = 56$`, color: BLUE },
            { type: 'write', text: r`$23 \times 10 = 230$`, color: BLUE },
            { type: 'write', text: r`$40 \times 6 = 4 \times 6 \times 10 = 240$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`How do we work out forty times six? Forty is four tens. Four times six is twenty-four, so that's twenty-four tens, which is two hundred and forty. First we multiply using the times tables, then we write the zero.`,
          board: [
            { type: 'write', text: r`$40 = 4$ tens` },
            { type: 'write', text: r`$4$ tens $\times \ 6 = 24$ tens $= 240$`, color: GREEN },
          ],
        },
        {
          say: r`So, we remember how to do forty times six. Now work this one out yourself: what is sixty times seven?`,
          board: [{ type: 'write', text: r`$60 \times 7 = \ ?$`, color: RED }],
          check: {
            question: r`$60 \times 7 = \ ?$`,
            choices: ['$420$', '$67$', r`$4{,}200$`, '$42$'],
            answerIndex: 0,
            explanation: r`$6 \times 7 = 42$ tens $= 420$. ($67$ — the digits were put side by side; $4{,}200$ — one zero too many; $42$ — the zero was forgotten.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
One bus has $48$ seats. How many seats are there on $6$ buses? And if one box has $324$ pencils, how many are there in $7$ boxes?
\end{example}
Calculations like these are hard to do in your head. For big numbers there is a \textbf{written} method — in a column.`,
      steps: [
        {
          say: r`The school is going on a trip. One bus has forty-eight seats, and six buses have come. How many seats are there altogether? Or: one box has three hundred and twenty-four pencils, and there are seven boxes. How many pencils are there altogether? These are hard to work out in your head, and it's easy to get mixed up.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$48 \times 6 = \ ?$`, color: BLUE },
            { type: 'write', text: r`$324 \times 7 = \ ?$`, color: BLUE },
            rect(-6, -3, -1, -1),
            rect(1, -3, 6, -1),
            { type: 'circle', center: [-4.8, -3.3], r: 0.4 },
            { type: 'circle', center: [-2.2, -3.3], r: 0.4 },
            { type: 'circle', center: [2.2, -3.3], r: 0.4 },
            { type: 'circle', center: [4.8, -3.3], r: 0.4 },
          ],
        },
        {
          say: r`Long ago, people came up with a brilliant way to work out even big numbers easily on paper — writing them in a column. Its secret is simple: we split the big number into places and multiply each place on its own, using the times tables.`,
          board: [
            { type: 'write', text: 'The secret: split the number into places', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$324 = 300 + 20 + 4$, so
\[324 \times 7 = 300 \times 7 + 20 \times 7 + 4 \times 7 = 2{,}100 + 140 + 28 = 2{,}268.\]
In a column, the same calculation is written in a short way: we start with the ones. $4 \times 7 = 28$: we write $8$ and carry $2$ tens. $2 \times 7 = 14$, $\ 14 + 2 = 16$: we write $6$ and carry $1$ hundred. $3 \times 7 = 21$, $\ 21 + 1 = 22$. Answer: $2{,}268$.`,
      steps: [
        {
          say: r`Let's split three hundred and twenty-four into places: three hundred, twenty and four. We multiply each one by seven: three hundred times seven is two thousand one hundred, twenty times seven is one hundred and forty, four times seven is twenty-eight. We add them: two thousand, two hundred and sixty-eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$324 = 300 + 20 + 4$` },
            {
              type: 'write',
              text: r`$300 \times 7 = 2{,}100$, $\ 20 \times 7 = 140$, $\ 4 \times 7 = 28$`,
            },
            { type: 'write', text: r`$2{,}100 + 140 + 28 = 2{,}268$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now let's write the same calculation in a column. We start with the ones: four times seven is twenty-eight. We write the eight and carry the two. Two times seven is fourteen, plus two makes sixteen. We write the six and carry the one. Three times seven is twenty-one, plus one makes twenty-two.`,
          board: [
            column('324', '7', [], '2268'),
            { type: 'write', text: r`$4 \times 7 = 28$: write $8$, carry $2$`, color: BLUE },
            { type: 'write', text: r`$2 \times 7 + 2 = 16$: write $6$, carry $1$`, color: BLUE },
            { type: 'write', text: r`$3 \times 7 + 1 = 22$`, color: BLUE },
          ],
        },
        {
          say: r`Now you. Multiply two hundred and thirteen by three. You don't even need to carry here — each place works on its own.`,
          board: [{ type: 'write', text: r`$213 \times 3 = \ ?$`, color: RED }],
          check: {
            question: r`$213 \times 3 = \ ?$`,
            choices: ['$639$', '$216$', '$539$', r`$6{,}309$`],
            answerIndex: 0,
            explanation: r`$3 \times 3 = 9$, $\ 1 \times 3 = 3$, $\ 2 \times 3 = 6$: $639$. ($216 = 213 + 3$ — the numbers were added; $539$ — the hundreds are wrong; $6{,}309$ — a zero slipped in between the digits.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}
Multiplying by a two-digit number: $46 \times 23 = 46 \times 3 + 46 \times 20$.
\begin{enumerate}
\item Multiply by the ones — the \textbf{first partial product}: $46 \times 3 = 138$.
\item Multiply by the tens — the \textbf{second partial product}: $46 \times 2 = 92$ tens, that is $920$. We write it one place to the left.
\item Add the partial products: $138 + 920 = 1{,}058$.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Now let's multiply by a two-digit number: forty-six times twenty-three. We split twenty-three into twenty and three. Forty-six times three is one hundred and thirty-eight. Forty-six times twenty is nine hundred and twenty. Adding them gives one thousand and fifty-eight.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$46 \times 23 = 46 \times 3 + 46 \times 20$` },
            { type: 'write', text: r`$= 138 + 920 = 1{,}058$`, color: GREEN },
            ...areaModel('46 × 20 = 920', '46 × 3 = 138', '46', '20|3'),
          ],
        },
        {
          say: r`In a column, we write it like this. On the first row: forty-six times three is one hundred and thirty-eight. On the second row: forty-six times two is ninety-two — but these are ninety-two tens! So we write it one place to the left. Then we add the two rows.`,
          board: [
            column('46', '23', ['138', r`92\phantom{0}`], '1058'),
            { type: 'write', text: 'Row 2 starts one place to the left!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Here's the rule: first we multiply by the ones, then by the tens. We write the second partial product one place to the left, and then we add the partial products. It's also useful to estimate the answer: forty-six is about fifty, and fifty times twenty is a thousand. One thousand and fifty-eight is close, so we can trust it.`,
          board: [
            {
              type: 'write',
              text: '1) by the ones, 2) by the tens (moved left), 3) add',
              color: BLUE,
            },
            { type: 'write', text: r`Estimate: $50 \times 20 = 1{,}000$ — close ✓`, color: GREEN },
          ],
        },
        {
          say: r`Let's check. Multiply thirty-five by twelve. Find the partial products and add them.`,
          board: [{ type: 'write', text: r`$35 \times 12 = \ ?$`, color: RED }],
          check: {
            question: r`$35 \times 12 = \ ?$`,
            choices: ['$420$', '$105$', '$385$', r`$4{,}200$`],
            answerIndex: 0,
            explanation: r`$35 \times 2 = 70$, $\ 35 \times 10 = 350$, $\ 70 + 350 = 420$. ($105 = 70 + 35$ — the second partial product wasn't moved left; $385 = 35 \times 11$; $4{,}200$ — one zero too many.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Long division} starts from the biggest place:
\begin{itemize}
\item $864 \div 4$: $\ 8 \div 4 = 2$; $\ 6 \div 4 = 1$ (remainder $2$); $\ 24 \div 4 = 6$. Answer: $216$.
\item $756 \div 6$: $\ 7 \div 6 = 1$ (remainder $1$); $\ 15 \div 6 = 2$ (remainder $3$); $\ 36 \div 6 = 6$. Answer: $126$.
\item $624 \div 3$: $\ 6 \div 3 = 2$; $\ 2 < 3$ — we write $0$ in the quotient; $\ 24 \div 3 = 8$. Answer: $208$.
\end{itemize}
\textbf{Check:} quotient $\times$ divisor $=$ dividend (the number we divided): $\ 208 \times 3 = 624$ ✓.`,
      steps: [
        {
          say: r`Now division. Multiplication starts on the right, but division starts on the left — with the biggest place. Let's divide eight hundred and sixty-four by four. Eight hundreds divided by four is two each. Six tens divided by four is one each, with two left over. The two tens left over and the four ones make twenty-four. Twenty-four divided by four is six. The answer is two hundred and sixteen.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$864 \div 4$`, color: BLUE },
            { type: 'write', text: r`$8 \div 4 = 2$` },
            { type: 'write', text: r`$6 \div 4 = 1$ (remainder $2$)` },
            { type: 'write', text: r`$24 \div 4 = 6$` },
            {
              type: 'write',
              text: r`$864 \div 4 = 216$; $\ 216 \times 4 = 864$ ✓`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Careful, here's a tricky bit. Let's divide six hundred and twenty-four by three. Six divided by three is two. The next digit is two — it's smaller than three, so it can't be divided. Then we must write a zero in the quotient! Next, twenty-four divided by three is eight. The answer is two hundred and eight. Let's check: two hundred and eight times three is six hundred and twenty-four.`,
          board: [
            { type: 'write', text: r`$624 \div 3$`, color: BLUE },
            {
              type: 'write',
              text: r`$6 \div 3 = 2$; $\ 2 < 3$ → $0$ in the quotient`,
              color: RED,
            },
            { type: 'write', text: r`$24 \div 3 = 8$` },
            {
              type: 'write',
              text: r`$624 \div 3 = 208$; $\ 208 \times 3 = 624$ ✓`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now you. Divide nine hundred and forty-five by five. At each step, put the remainder together with the next digit. At the end, check by multiplying.`,
          board: [{ type: 'write', text: r`$945 \div 5 = \ ?$`, color: RED }],
          check: {
            question: r`$945 \div 5 = \ ?$`,
            choices: ['$189$', '$179$', r`$1{,}809$`, '$199$'],
            answerIndex: 0,
            explanation: r`$9 \div 5 = 1$ (remainder $4$); $\ 44 \div 5 = 8$ (remainder $4$); $\ 45 \div 5 = 9$. Check: $189 \times 5 = 945$ ✓. ($179 \times 5 = 895$; $\ 199 \times 5 = 995$; $1{,}809$ — one zero too many.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Work out $1{,}205 \times 4$.
\end{example}
\begin{solution}
$5 \times 4 = 20$: write $0$, carry $2$; $\ 0 \times 4 + 2 = 2$; $\ 2 \times 4 = 8$; $\ 1 \times 4 = 4$. Answer: $4{,}820$.
\end{solution}
\begin{example}
Work out $508 \times 6$.
\end{example}
\begin{solution}
$8 \times 6 = 48$: write $8$, carry $4$; $\ 0 \times 6 + 4 = 4$; $\ 5 \times 6 = 30$. Answer: $3{,}048$.
\end{solution}
\begin{example}
Work out $72 \times 34$.
\end{example}
\begin{solution}
$72 \times 4 = 288$, $\ 72 \times 30 = 2{,}160$, $\ 288 + 2{,}160 = 2{,}448$.
\end{solution}
\begin{example}
Work out $4{,}872 \div 8$.
\end{example}
\begin{solution}
$48 \div 8 = 6$; $\ 7 < 8$ — $0$ in the quotient; $\ 72 \div 8 = 9$. Answer: $609$; check: $609 \times 8 = 4{,}872$.
\end{solution}
\begin{example}
Each of $6$ boxes has $144$ pencils. The pencils were shared equally between $8$ classes. How many pencils did each class get?
\end{example}
\begin{solution}
$144 \times 6 = 864$ pencils; $\ 864 \div 8 = 108$ pencils.
\end{solution}`,
      steps: [
        {
          say: r`Let's do some examples. The first one: we multiply one thousand, two hundred and five by four. Five times four is twenty: we write the zero and carry the two. Zero times four is zero, plus two makes two. Two times four is eight, one times four is four. The answer is four thousand, eight hundred and twenty.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $1{,}205 \times 4 = 4{,}820$`, color: GREEN },
            column('1205', '4', [], '4820'),
          ],
        },
        {
          say: r`The second one: multiply five hundred and eight by six. Be careful with the zero in the middle — don't forget the number you carried!`,
          board: [{ type: 'write', text: r`2) $508 \times 6 = \ ?$`, color: BLUE }],
          check: {
            question: r`$508 \times 6 = \ ?$`,
            choices: [r`$3{,}048$`, '$348$', r`$3{,}480$`, r`$3{,}008$`],
            answerIndex: 0,
            explanation: r`$8 \times 6 = 48$: write $8$, carry $4$; $\ 0 \times 6 + 4 = 4$; $\ 5 \times 6 = 30$. Answer: $3{,}048$. ($348$ — the hundreds got lost; $3{,}480$ — the digits swapped places; $3{,}008$ — the carried $4$ was forgotten.)`,
          },
        },
        {
          say: r`The third one: multiply seventy-two by thirty-four. There will be two partial products. Don't forget where to write the second one.`,
          board: [{ type: 'write', text: r`3) $72 \times 34 = \ ?$`, color: BLUE }],
          check: {
            question: r`$72 \times 34 = \ ?$`,
            choices: [r`$2{,}448$`, '$504$', '$288$', r`$2{,}548$`],
            answerIndex: 0,
            explanation: r`$72 \times 4 = 288$, $\ 72 \times 30 = 2{,}160$, $\ 288 + 2{,}160 = 2{,}448$. ($504 = 288 + 216$ — the second partial product wasn't moved left; $288$ — only the first one; $2{,}548$ — a mistake in the adding.)`,
          },
        },
        {
          say: r`The fourth one: divide four thousand, eight hundred and seventy-two by eight. Think about which digit to start dividing from, and don't lose the zero in the quotient.`,
          board: [{ type: 'write', text: r`4) $4{,}872 \div 8 = \ ?$`, color: BLUE }],
          check: {
            question: r`$4{,}872 \div 8 = \ ?$`,
            choices: ['$609$', '$69$', '$619$', r`$6{,}009$`],
            answerIndex: 0,
            explanation: r`$48 \div 8 = 6$; $\ 7 < 8$ — $0$ in the quotient; $\ 72 \div 8 = 9$. Answer: $609$, check: $609 \times 8 = 4{,}872$ ✓. ($69$ — the zero got lost: $69 \times 8 = 552$; $619 \times 8 = 4{,}952$; $6{,}009$ — one zero too many.)`,
          },
        },
        {
          say: r`The fifth one is a word problem. Each of six boxes has one hundred and forty-four pencils. All the pencils were shared equally between eight classes. How many pencils did each class get? Two steps: first all the pencils, then dividing.`,
          board: [
            {
              type: 'write',
              text: r`5) $6$ boxes, $144$ in each; $8$ classes`,
              color: BLUE,
            },
            { type: 'write', text: r`$144 \times 6 = \ ?$, $\quad ? \div 8 = \ ?$` },
          ],
          check: {
            question: 'How many pencils did each class get?',
            choices: ['$108$', '$18$', '$864$', '$180$'],
            answerIndex: 0,
            explanation: r`$144 \times 6 = 864$, $\ 864 \div 8 = 108$; check: $108 \times 8 = 864$ ✓. ($18$ — the zero in the quotient got lost; $864$ — that's all the pencils; $180$ — $180 \times 8 = 1{,}440$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Not adding the carried number: $324 \times 7 = 2{,}148$ is \emph{wrong}; the correct answer is $2{,}268$.
\end{remark}
\begin{remark}[Mistake 2]
Not moving the second partial product: in $46 \times 23$, $\ 138 + 92 = 230$ is \emph{wrong}. $92$ means $92$ tens: $138 + 920 = 1{,}058$.
\end{remark}
\begin{remark}[Mistake 3]
Losing the zero in the quotient: $624 \div 3 = 28$ is \emph{wrong}. Checking helps: $28 \times 3 = 84 \ne 624$. The correct answer is $208$.
\end{remark}`,
      steps: [
        {
          say: r`Now some mistakes that happen a lot. The first is forgetting to add the number you carried. People say three hundred and twenty-four times seven is two thousand, one hundred and forty-eight. But the two and the one that were carried should have been added to the next places. The second mistake is not moving the second partial product: then the answer comes out far too small.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$324 \times 7 = 2{,}148$ ✗ $\quad 2{,}268$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`$46 \times 23$: $\ 138 + 92 = 230$ ✗`, color: RED },
            { type: 'write', text: r`$138 + 920 = 1{,}058$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The third mistake is losing the zero in the quotient. People say six hundred and twenty-four divided by three is twenty-eight. Let's check: twenty-eight times three is eighty-four, not six hundred and twenty-four! So always check with the opposite operation. It's your best helper.`,
          board: [
            { type: 'write', text: r`$624 \div 3 = 28$ ✗ $\quad 28 \times 3 = 84$`, color: RED },
            {
              type: 'write',
              text: r`$624 \div 3 = 208$ ✓ $\quad 208 \times 3 = 624$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`You be the judge. Four pupils did four different calculations. Only one is correct. Which one? Check each of them.`,
          board: [{ type: 'write', text: 'Which statement is correct?', color: RED }],
          check: {
            question: 'Which statement is correct?',
            choices: [
              r`$624 \div 3 = 28$`,
              r`$46 \times 23 = 230$`,
              r`$508 \times 6 = 3{,}048$`,
              r`$324 \times 7 = 2{,}148$`,
            ],
            answerIndex: 2,
            explanation: r`$508 \times 6 = 3{,}048$ ✓. The others: $624 \div 3 = 208$ (the zero got lost); $\ 46 \times 23 = 1{,}058$ (the partial product wasn't moved left); $\ 324 \times 7 = 2{,}268$ (the carried number was forgotten).`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Multiplication goes from right to left (starting with the ones); we add the carried number to the next place.
\item By a two-digit number: two partial products, and the second one moves one place to the left.
\item Division goes from left to right; when a digit can't be divided, we write $0$ in the quotient.
\item Check: quotient $\times$ divisor $=$ dividend.
\end{itemize}
\textbf{Coming next:} the order of operations, movement problems, equations.`,
      steps: [
        {
          say: r`Let's sum up. We start multiplying with the ones and add the carried number to the next place. When we multiply by a two-digit number, we move the second partial product one place to the left. We start dividing with the biggest place and don't lose the zeros in the quotient. And at the end — we always check.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'Multiplying: from the right, add the carry' },
            { type: 'write', text: 'Partial product 2 — one place to the left' },
            { type: 'write', text: 'Dividing: from the left, keep the zero', color: RED },
            { type: 'write', text: r`Check: $208 \times 3 = 624$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`At home, play a fun game: make up a multiplication yourself, then check the answer by dividing — you should get back the number you started with. In the next lessons you'll need this skill for movement problems and equations. Well done, you worked brilliantly!`,
          board: [{ type: 'write', text: 'Multiply → check by dividing', color: GRAY }],
        },
      ],
    },
  ],
};
