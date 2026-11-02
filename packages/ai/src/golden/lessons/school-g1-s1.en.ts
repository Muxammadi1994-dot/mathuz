import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** A row of n small circles ("apples", "balls") starting at x0, step dx. */
const row = (n: number, y: number, x0 = -6, dx = 1.8, rad = 0.7) =>
  Array.from({ length: n }, (_, i) => ({
    type: 'circle' as const,
    center: [x0 + i * dx, y] as P,
    r: rad,
  }));
/** Number line 0..10 at height y. */
const numberLine = (y: number) => [
  { type: 'line' as const, from: [-8, y] as P, to: [8, y] as P },
  ...Array.from({ length: 11 }, (_, k) => ({
    type: 'point' as const,
    at: [-7.5 + 1.5 * k, y] as P,
    label: String(k),
  })),
];

/** Grade 1. Numbers to 10: counting and comparing — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g1-s1',
  locale: 'en',
  grade: 1,
  plan: {
    title: 'Numbers to 10: Counting and Comparing',
    objectives: [
      'Counts up to 10 correctly, pointing to each object once',
      'Names the number after and the number before (one more, one less)',
      'Understands that 0 means "nothing at all"',
      'Compares two numbers and writes the correct sign: >, < or =',
      'Matches two groups of objects in pairs to find which has more',
    ],
    prerequisites: ['Counting to 5 on fingers', 'The words "more", "fewer" and "the same"'],
    durationMin: 22,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: Counting on Our Fingers',
        goal: 'Refresh what the child already knows about counting and lead into the lesson',
        keyPoints: [
          'One hand has 5 fingers, two hands have 10',
          'We count objects by pointing to each one once',
        ],
        exampleIdeas: ['3 apples', '4 balls'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Why Do We Need to Count?',
        goal: 'A real-life question: are there enough cups for the guests?',
        keyPoints: [
          "6 guests are coming to Malika's birthday party",
          'There are 5 cups on the table. Are there enough?',
        ],
        exampleIdeas: ['6 guests, 5 cups'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Let's Count",
        goal: 'The student notices that the last number said is the total, and the next number is one more',
        keyPoints: [
          'We point to each object only once',
          'The last number we say is the total number of objects',
          'Add one and we get the next number; take one away and we get the number before',
          '0 means nothing at all',
        ],
        exampleIdeas: ['7 balls', '7 and one more is 8', 'an empty plate is 0'],
      },
      {
        id: 'numberline',
        kind: 'define',
        title: 'The Number Line and Comparison Signs',
        goal: 'Introduce the number line and the signs >, < and = clearly',
        keyPoints: [
          'Number line: 0, 1, 2, …, 10',
          'A number further along is greater',
          '> greater than, < less than, = equal to',
          'The open mouth of the sign faces the bigger number',
        ],
        exampleIdeas: ['7 > 4', '2 < 5', '6 = 6'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'How Do We Compare?',
        goal: 'Two ways to compare: by counting and by matching',
        keyPoints: [
          'Count each group',
          'Look at which number comes later on the number line',
          'Write the sign: its mouth faces the bigger number',
          'Matching: give each object a partner; the side with objects left over has more',
        ],
        exampleIdeas: ['5 apples and 3 pears', '4 birds and 4 nests'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: From Easy to Harder',
        goal: 'Step by step: counting → next/previous number → comparing → matching → riddle',
        keyPoints: [
          'Counting stars',
          'The numbers after 6 and before 6',
          'Comparing from a picture',
          'Birds and nests',
          'A number greater than 4 and less than 6: a riddle',
        ],
        exampleIdeas: ['5 stars', '7 and 5', '7 > 4', '5 birds, 3 nests', '4 < ? < 6'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Be Careful: Common Mistakes',
        goal: 'Look at frequent mistakes and fix them',
        keyPoints: [
          'Counting the same object twice',
          'Writing the sign the wrong way round: 3 > 8',
          'Bigger objects do not mean more objects',
        ],
        exampleIdeas: ['Counting 5 apples as 6', '3 > 8', '2 watermelons and 5 cherries'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring together what we learned in the lesson',
        keyPoints: [
          'We count objects by pointing to each one once, and the last number we say tells us how many there are altogether.',
          'On the number line each next number is one more and each number before is one less, and 0 means nothing at all.',
          'When we compare two numbers we write >, < or =, and the open mouth of the sign always faces the bigger number.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`We have $5$ fingers on one hand and $10$ fingers on two hands. Fingers are the handiest way to count!
\begin{rule}[counting]
When we count objects, we point to each one \textbf{once} and say the numbers in order: one, two, three, \dots
\end{rule}
\begin{example}
There are apples in a basket. Let's count: one, two, three. There are $3$ apples in the basket.
\end{example}`,
      steps: [
        {
          say: r`Hello, my dear friend! Today we are going to make friends with numbers. Put your hand up and count your fingers: one, two, three, four, five. Five fingers on one hand, and ten fingers on two hands!`,
          board: [
            { type: 'write', text: "Hello! Let's count!", color: BLUE },
            { type: 'write', text: 'One hand: 5 fingers' },
            { type: 'write', text: 'Two hands: 10 fingers', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Now look at the board. I have drawn some apples. Point to each apple with your finger and count: one, two, three. Three apples! Now it's your turn: how many balls are there at the bottom?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Apples:', color: BLUE },
            ...row(3, 2),
            { type: 'write', text: '1, 2, 3: 3 apples', color: GREEN },
            ...row(4, -4),
          ],
          check: {
            question: 'How many balls are in the bottom row?',
            choices: ['4', '3', '5'],
            answerIndex: 0,
            explanation: 'Point to each one and count: one, two, three, four. There are $4$ balls.',
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[birthday party]
$6$ guests are coming to Malika's birthday party. There are $5$ cups on the table. Is there a cup for every guest?
\end{example}
To answer this question we need to \textbf{count} and \textbf{compare}: which is more, the guests or the cups?`,
      steps: [
        {
          say: r`Here's a fun story. It's Malika's birthday! Six guests are coming to her party. But there are only five cups on the table. Look: the guests are at the top and the cups are at the bottom.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Malika's birthday party", color: BLUE },
            ...row(6, 1),
            { type: 'write', text: 'Guests at the top, cups at the bottom' },
            ...row(5, -3, -6, 1.8, 0.5),
          ],
        },
        {
          say: r`Is there a cup for every guest? What do you think? To find out, we will learn how to count and compare. That's what today's lesson is all about!`,
          board: [
            { type: 'write', text: 'Are there enough cups?', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: "Let's learn to count and compare!" },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{Counting.} We point to each object once and say the numbers in order. \emph{The last number we say} is the total number of objects.

\textbf{One more, one less.} If we add one more ball to $7$ balls, we get $8$: $8$ is the number after $7$. If we take one away, $6$ are left: $6$ is the number before $7$.
\begin{definition}
The number $0$ (zero) means \textbf{nothing at all}. An empty plate has $0$ apples on it.
\end{definition}`,
      steps: [
        {
          say: r`Let's count together. There are balls on the board. We point to each one with our finger: one, two, three, four, five, six, seven. The last number we said was seven. So there are seven balls altogether!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Let's count the balls", color: BLUE },
            ...row(7, 1, -6, 2),
            { type: 'write', text: '1, 2, 3, 4, 5, 6, 7' },
            { type: 'write', text: 'The last number is the total: 7', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now I'll add one more ball and draw a red line under it. How many are there now? Eight! Eight is the number after seven, it is one more. And if we take one away? Six are left: six is the number before seven.`,
          board: [
            { type: 'newPage' },
            ...row(8, 3, -7, 2),
            { type: 'line', from: [6, 1.9], to: [8, 1.9], color: RED },
            { type: 'write', text: '7 and 1 more = 8 (one more)' },
            { type: 'write', text: '7, take one away: 6 (one less)' },
            { type: 'write', text: '6, 7, 8 are neighbours', color: GREEN },
          ],
        },
        {
          say: r`Now look at this empty plate. How many apples are on it? None at all! We write "nothing at all" with the number zero. Now, try to answer this question.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [0, 0], r: 3 },
            { type: 'write', text: 'Empty plate: 0 apples', color: BLUE },
            { type: 'write', text: '0 means nothing at all', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: 'Which number comes after 4?',
            choices: ['5', '3', '6'],
            answerIndex: 0,
            explanation: 'The next number is one more: $4+1=5$.',
          },
        },
      ],
    },
    /* 4. number line (define) */
    {
      materialLatex: r`\begin{definition}
If we write the numbers in order in a row, we get a \textbf{number line}:
\[ 0,\ 1,\ 2,\ 3,\ 4,\ 5,\ 6,\ 7,\ 8,\ 9,\ 10. \]
\end{definition}
\begin{rule}[comparing]
On the number line, the number that comes \textbf{later} is greater. The signs:
\begin{itemize}
\item $>$ means "greater than": $7>4$ (seven is greater than four);
\item $<$ means "less than": $2<5$ (two is less than five);
\item $=$ means "equal to": $6=6$.
\end{itemize}
The "mouth" of the sign always opens towards the \textbf{bigger number}.
\end{rule}`,
      steps: [
        {
          say: r`Look, I've put the numbers in a row. This is the number line. It starts at zero, and the numbers get bigger as we go to the right. Each step is one more.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The number line', color: BLUE },
            ...numberLine(0),
            { type: 'write', text: 'Numbers get bigger to the right', color: GREEN },
          ],
        },
        {
          say: r`Let's compare seven and four. On the number line, seven comes after four, so seven is greater. We write it like this: seven, the greater than sign, four. Two is less than five. And six and six are equal.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Comparison signs', color: BLUE },
            { type: 'formula', latex: r`7 > 4 \qquad 2 < 5 \qquad 6 = 6` },
            { type: 'write', text: '> greater than,  < less than,  = equal' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Here's a secret: the sign is the beak of a hungry little bird! It always wants to eat more seeds, so it opens its mouth towards the bigger number. Now you choose the sign.`,
          board: [
            { type: 'line', from: [-1, 1], to: [1, 0], color: RED },
            { type: 'line', from: [1, 0], to: [-1, -1], color: RED },
            { type: 'point', at: [-3, 0], label: '7' },
            { type: 'point', at: [3, 0], label: '4' },
            { type: 'write', text: 'Mouth faces the bigger number: $7 > 4$', color: GREEN },
          ],
          check: {
            question: r`$3 \ \square\ 8$: which sign is correct?`,
            choices: ['$<$', '$>$', '$=$'],
            answerIndex: 0,
            explanation: r`On the number line $8$ comes after $3$, so $8$ is greater: $3<8$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[comparing two groups]
\begin{enumerate}
\item Count each group.
\item Look at which number comes later on the number line.
\item Write the sign: its mouth faces the bigger number.
\end{enumerate}
\end{rule}
\begin{remark}[matching]
We can find out even without counting: give each apple one pear as a partner. The side that has objects left over without a partner has \textbf{more}. If everything has a partner, the groups are \textbf{equal}.
\end{remark}
\begin{example}
$5$ apples and $3$ pears: $2$ apples have no partner, so $5>3$.
\end{example}`,
      steps: [
        {
          say: r`How do we compare two groups? There are three steps. First: count each group. Second: look at which number comes later on the number line. Third: write the sign.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'How to compare', color: BLUE },
            { type: 'write', text: '1) Count each group' },
            { type: 'write', text: '2) Which comes later on the number line?' },
            { type: 'write', text: '3) Sign: mouth faces the bigger number' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Here's another great way: matching. At the top there are five apples, at the bottom three pears. I join each pear to one apple with a line. Look: two apples have no partner. So there are more apples: five is greater than three!`,
          board: [
            { type: 'newPage' },
            ...row(5, 3, -6, 2.5),
            ...row(3, -2, -6, 2.5),
            { type: 'line', from: [-6, 2.2], to: [-6, -1.2], color: GREEN },
            { type: 'line', from: [-3.5, 2.2], to: [-3.5, -1.2], color: GREEN },
            { type: 'line', from: [-1, 2.2], to: [-1, -1.2], color: GREEN },
            { type: 'write', text: '2 apples have no partner: $5 > 3$', color: GREEN },
          ],
          check: {
            question:
              '4 birds and 4 nests were matched, and nothing was left without a partner. Which is correct?',
            choices: ['$4=4$', '$4>4$', '$4<4$'],
            answerIndex: 0,
            explanation: 'Everything has a partner, so the groups are equal: $4=4$.',
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
How many stars are there: $\star\ \star\ \star\ \star\ \star$?
\end{example}
\begin{solution}
Point to each one and count: $1, 2, 3, 4, 5$. There are $5$ altogether.
\end{solution}
\begin{example}
Which numbers come after $6$ and before $6$?
\end{example}
\begin{solution}
The number after is one more: $6+1=7$. The number before is one less: $6-1=5$. So we get $5,\ 6,\ 7$.
\end{solution}
\begin{example}
One basket has $7$ apples and another has $4$. Which basket has more?
\end{example}
\begin{solution}
On the number line $7$ comes after $4$: $7>4$. The first basket has more.
\end{solution}
\begin{example}[birds and nests]
There are $5$ birds and $3$ nests. Is there a nest for every bird?
\end{example}
\begin{solution}
Let's match them: $3$ birds go into nests and $2$ have no partner. $5>3$, so there are not enough nests.
\end{solution}
\begin{example}[riddle]
I am greater than $4$ but less than $6$. What number am I?
\end{example}
\begin{solution}
On the number line there is only one number between $4$ and $6$: $5$. Answer: $5$.
\end{solution}`,
      steps: [
        {
          say: r`Now for some examples, from easy to harder. Example one: there are stars on the board. Let's count together: one, two, three, four, five. Five stars altogether!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) How many stars?', color: BLUE },
            { type: 'formula', latex: r`\star\ \star\ \star\ \star\ \star` },
            { type: 'write', text: '1, 2, 3, 4, 5: 5 altogether', color: GREEN },
          ],
        },
        {
          say: r`Example two: the neighbours of six. The number after six, one more, is seven. The number before six, one less, is five. We can see them on the number line: five, six, seven.`,
          board: [
            { type: 'write', text: '2) The neighbours of 6', color: BLUE },
            { type: 'write', text: 'After 6: 7,  before 6: 5' },
            ...numberLine(-4),
            { type: 'write', text: '5, 6, 7', color: GREEN },
          ],
        },
        {
          say: r`Example three. One basket has seven apples and the other has four. Which basket has more? Seven comes after four on the number line, so seven is greater. The little bird opens its mouth towards seven.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) Which basket has more?', color: BLUE },
            ...row(7, 2, -6, 1.8, 0.6),
            ...row(4, -1, -6, 1.8, 0.6),
            { type: 'write', text: '$7 > 4$: the first basket has more', color: GREEN },
          ],
          check: {
            question: r`Which is correct?`,
            choices: ['$9>6$', '$9<6$', '$9=6$'],
            answerIndex: 0,
            explanation: r`On the number line $9$ comes after $6$, so $9$ is greater: $9>6$.`,
          },
        },
        {
          say: r`Example four: five birds and three nests. Is there a nest for every bird? Let's match them: three birds go into nests and two have no partner. So there are not enough nests, because five is greater than three.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) 5 birds, 3 nests', color: BLUE },
            ...row(5, 2, -6, 2.5, 0.6),
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-5, -3],
                [-5, -2],
                [-7, -2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-4.5, -3],
                [-2.5, -3],
                [-2.5, -2],
                [-4.5, -2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-2, -3],
                [0, -3],
                [0, -2],
                [-2, -2],
              ],
            },
            { type: 'write', text: '2 birds have no partner: $5 > 3$', color: RED },
          ],
        },
        {
          say: r`And now a riddle! I am greater than four but less than six. Who am I? Look at the number line: there is only one number between four and six, and that's five!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5) Riddle', color: BLUE },
            { type: 'formula', latex: r`4 < \ ? \ < 6` },
            ...numberLine(-3),
            { type: 'write', text: 'Between 4 and 6: 5', color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: 'Which number is greater than 7 but less than 9?',
            choices: ['8', '6', '10'],
            answerIndex: 0,
            explanation: r`On the number line only $8$ is between $7$ and $9$: $7<8<9$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Counting the same object twice. If we count five apples and point to one of them twice, we get "$6$", which is \emph{wrong}. Keep track of each object you have counted with your finger.
\end{remark}
\begin{remark}[Mistake 2]
Writing the sign the wrong way round: $3>8$ is \emph{wrong}. First decide which number is bigger, then write the sign: $3<8$.
\end{remark}
\begin{remark}[Mistake 3]
Thinking "bigger objects means more". $2$ big watermelons and $5$ small cherries: there are \textbf{more} cherries, because $5>2$. We compare \textbf{how many} objects there are, not how big they are.
\end{remark}`,
      steps: [
        {
          say: r`Now let's look at places where we need to be careful. Mistake one: counting the same apple twice. Then five apples turn into six! Keep track of each object you count with your finger.`,
          board: [
            { type: 'newPage' },
            ...row(5, 3, -6, 2),
            { type: 'write', text: '1, 2, 3, 3, 4, 5... "6" ✗', color: RED },
            { type: 'write', text: '1, 2, 3, 4, 5: 5 apples ✓', color: GREEN },
          ],
        },
        {
          say: r`Mistake two: writing the sign the wrong way round. Writing that three is greater than eight is wrong! First we think: which number is bigger? Eight. The bird opens its mouth towards eight: three is less than eight.`,
          board: [
            { type: 'write', text: '$3 > 8$ ✗', color: RED },
            { type: 'write', text: '$3 < 8$ ✓', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Mistake three is a very interesting one. Two big watermelons and five small cherries. The watermelons are big, but are there more of them? No! We compare how many there are, not their size: five is greater than two, so there are more cherries.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [-5, 3], r: 2 },
            { type: 'circle', center: [-0.5, 3], r: 2 },
            ...row(5, -2, -6, 1.6, 0.4),
            { type: 'write', text: '2 watermelons, 5 cherries: $5 > 2$', color: GREEN },
            { type: 'write', text: 'Compare how many, not how big!', color: RED },
          ],
          check: {
            question: '3 big elephants and 6 small mice. Which are there more of?',
            choices: ['Mice', 'Elephants', 'They are equal'],
            answerIndex: 0,
            explanation: r`We compare how many: $6>3$, so there are more mice.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item We count objects by pointing to each one once; the last number we say is the total.
\item The number line: $0, 1, 2, \dots, 10$. The next number is one more, the number before is one less.
\item $0$ means nothing at all.
\item Comparing: $>$ greater than, $<$ less than, $=$ equal to; the mouth of the sign faces the bigger number.
\end{itemize}
\textbf{Next lesson:} adding and subtracting within $10$: "more came" and "some were taken away".`,
      steps: [
        {
          say: r`We learned a lot today! We count objects by pointing to each one once, and the last number tells us how many there are altogether. On the number line the next number is one more and the one before is one less. And zero means nothing at all.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'The last number we say is the total' },
            { type: 'write', text: '0, 1, 2, ..., 10: each is one more' },
            { type: 'formula', latex: r`7 > 4 \qquad 2 < 5 \qquad 6 = 6` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's go back to Malika's question: six guests and five cups. Six is greater than five, so one cup is missing! You worked really well today. In the next lesson we will learn to add and subtract.`,
          board: [
            { type: 'write', text: '6 guests, 5 cups: $6 > 5$', color: GREEN },
            { type: 'write', text: 'One cup is missing!', color: RED },
            { type: 'write', text: 'Next lesson: adding and subtracting' },
          ],
        },
      ],
    },
  ],
};
