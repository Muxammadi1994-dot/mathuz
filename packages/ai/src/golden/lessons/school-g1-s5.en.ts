import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** A row of n small circles ("apples", "pencils") starting at x0, step dx. */
const row = (n: number, y: number, x0 = -7, dx = 1.2, rad = 0.45) =>
  Array.from({ length: n }, (_, i) => ({
    type: 'circle' as const,
    center: [x0 + i * dx, y] as P,
    r: rad,
  }));
/** A cross over the k-th circle of a row (the thing that was given away / eaten). */
const cross = (k: number, y: number, x0 = -7, dx = 1.2) => ({
  type: 'line' as const,
  from: [x0 + k * dx - 0.5, y - 0.5] as P,
  to: [x0 + k * dx + 0.5, y + 0.5] as P,
  color: RED,
});
/** Small shapes for the patterns: circle, triangle, square centred at (x, y). */
const shape = (kind: 'c' | 't' | 's', x: number, y: number) =>
  kind === 'c'
    ? { type: 'circle' as const, center: [x, y] as P, r: 0.6 }
    : kind === 't'
      ? {
          type: 'polygon' as const,
          points: [
            [x - 0.7, y - 0.6],
            [x + 0.7, y - 0.6],
            [x, y + 0.7],
          ] as P[],
        }
      : {
          type: 'polygon' as const,
          points: [
            [x - 0.6, y - 0.6],
            [x + 0.6, y - 0.6],
            [x + 0.6, y + 0.6],
            [x - 0.6, y + 0.6],
          ] as P[],
        };
/** A row of shapes by a code string such as "ctct", step 1.8 from x = -7. */
const shapes = (code: string, y: number) =>
  [...code].map((ch, i) => shape(ch as 'c' | 't' | 's', -7 + i * 1.8, y));

/** Grade 1. One-step word problems, patterns and sequences — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g1-s5',
  locale: 'en',
  grade: 1,
  plan: {
    title: 'Word Problems',
    objectives: [
      'Tells apart the facts and the question in a word problem',
      'Chooses addition for words like "more" and "altogether", and subtraction for "gave" and "left"',
      'Answers "How many more?" questions by subtracting',
      'Writes the answer in words: "5 pencils are left"',
      'Finds the rule in a row of numbers or shapes and says what comes next',
    ],
    prerequisites: [
      'Addition and subtraction within 20',
      'Counting to 20',
      'Shapes: circle, triangle, square',
    ],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Remember: Addition and Subtraction',
        goal: 'Refresh addition and subtraction within 20',
        keyPoints: [
          'Addition is putting together: 8 + 5 = 13',
          'Subtraction is taking away: 14 − 6 = 8',
          'We check subtraction with addition',
        ],
        exampleIdeas: ['8 + 5 = 13', '14 − 6 = 8'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'A Story and a Question',
        goal: 'Show that a word problem is a little story with a question',
        keyPoints: [
          'Story: Nodira had 6 apples, and her grandma gave her 3 more',
          'Question: how many apples does Nodira have now?',
          'A story without a question is not a word problem',
        ],
        exampleIdeas: ['6 + 3 = 9'],
      },
      {
        id: 'parts',
        kind: 'define',
        title: 'The Parts of a Word Problem',
        goal: 'Introduce the facts, the question, the working and the answer',
        keyPoints: [
          'The facts: what we know',
          'The question: what we need to find',
          'The working is the calculation; the answer is written in words',
        ],
        exampleIdeas: ['9 pencils, gave away 4: 9 − 4 = 5'],
      },
      {
        id: 'choose',
        kind: 'method',
        title: 'Which Operation Do We Need?',
        goal: 'Choose the operation using key words and the question "how many more?"',
        keyPoints: [
          '"More", "joined", "altogether", "in all" mean addition',
          '"Gave", "ate", "went away", "left" mean subtraction',
          '"How many more?", "how many fewer?" mean the difference: subtraction',
          'We think: did the number of things go up or go down?',
        ],
        exampleIdeas: ['13 and 8: 13 − 8 = 5 more'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Word Problems: From Easy to Harder',
        goal: 'Step by step: addition → subtraction → comparing → "how many were there at first?"',
        keyPoints: [
          'They gave more, so we add',
          'They ate some, so we subtract',
          'How many more, so we subtract',
          'How many at first: add the part given away and the part left',
        ],
        exampleIdeas: ['7 + 5 = 12', '15 − 6 = 9', '13 − 8 = 5', '4 + 9 = 13'],
      },
      {
        id: 'patterns',
        kind: 'discover',
        title: 'Patterns and Sequences',
        goal: 'Find the rule in a row of shapes or numbers',
        keyPoints: [
          'Shapes take turns: circle, triangle, circle, triangle...',
          '2, 4, 6, 8: add 2 each time, so the next one is 10',
          '15, 12, 9: subtract 3 each time, so the next one is 6',
          'We check the rule along the whole row',
        ],
        exampleIdeas: ['2, 4, 6, 8, 10', '15, 12, 9, 6', '5, 10, □, 20'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Be Careful: Common Mistakes',
        goal: 'Look at mistakes in choosing the operation and finding a rule, and fix them',
        keyPoints: [
          'Adding when the question asks "How many more?"',
          'Writing the answer without words',
          'Finding the rule from only two numbers',
        ],
        exampleIdeas: ['12 and 7: 19 ✗, 5 ✓', '1, 2, 4, 7: the next one is 11'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring together what we learned in the lesson',
        keyPoints: [
          'A word problem has facts and a question: first we read the question, then we decide whether things went up or down and choose the operation.',
          '"More" and "altogether" mean addition; "gave", "left" and "how many more?" mean subtraction; we write the answer in words.',
          'In a sequence we compare neighbouring terms to find the rule, and then check it along the whole row.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`We know how to add and subtract within $20$.
\begin{rule}
\textbf{Addition} means putting two groups together: $8+5=13$.

\textbf{Subtraction} means taking some away: $14-6=8$.

We check subtraction with addition: $8+6=14$.
\end{rule}
Today we will use these operations to solve \textbf{word problems}.`,
      steps: [
        {
          say: r`Hello, my friend! Today we are going to be little detectives. First, let's get our tools ready by remembering addition and subtraction. Eight plus five: five steps on from eight takes us to thirteen.`,
          board: [
            { type: 'write', text: 'Remember: adding and subtracting', color: BLUE },
            { type: 'write', text: r`$8 + 5 = 13$` },
            { type: 'write', text: r`$14 - 6 = 8$` },
            { type: 'write', text: r`Check: $8 + 6 = 14$ ✓`, color: GREEN },
            ...row(8, 2, -7),
            ...row(5, 2, 2.6),
          ],
        },
        {
          say: r`Now you work it out. What does eleven minus four equal? Count back: ten, nine, eight, seven. And don't forget to check your answer with addition.`,
          board: [{ type: 'write', text: r`$11 - 4 = \ ?$`, color: RED }],
          check: {
            question: r`What does $11 - 4$ equal?`,
            choices: ['$7$', '$15$', '$6$'],
            answerIndex: 0,
            explanation: r`Count back: "$10, 9, 8, 7$". Check: $7+4=11$ ✓.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[Nodira's apples]
Nodira had $6$ apples. Her grandma gave her $3$ more apples. How many apples does Nodira have now?
\end{example}
This is a \textbf{word problem}: it has a little story and a \textbf{question}. To answer the question we calculate: $6+3=9$. Answer: $9$ apples.

If the story has no question (for example, "Nodira has $6$ apples"), it is not a word problem: there is nothing to find.`,
      steps: [
        {
          say: r`Now listen to a story. Nodira had six apples. Her grandma gave her three more apples. How many apples does Nodira have now? Look, the story ended with a question.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Nodira's apples", color: BLUE },
            { type: 'write', text: 'She had 6 apples, and got 3 more' },
            { type: 'write', text: 'How many apples does she have now?', color: RED },
            ...row(6, 1, -7, 1.6, 0.6),
            ...row(3, 1, 3, 1.6, 0.6),
          ],
        },
        {
          say: r`In maths, a story with a question is called a word problem. We meet problems like this every day: in the shop, at school and at home. Today we will learn to read a word problem carefully and work out which operation we need!`,
          board: [
            { type: 'write', text: 'Story + question = word problem', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$6 + 3 = 9$ apples`, color: GREEN },
          ],
        },
      ],
    },
    /* 3. parts (define) */
    {
      materialLatex: r`\begin{definition}[the parts of a word problem]
Every word problem has:
\begin{itemize}
\item \textbf{the facts}: what we know (the numbers and what happened);
\item \textbf{the question}: what we need to find.
\end{itemize}
When we solve a word problem we write the \textbf{working} (the calculation) and the \textbf{answer} (in words).
\end{definition}
\begin{example}
Facts: Akmal had $9$ pencils. He gave $4$ of them to his friend.

Question: How many pencils does Akmal have left?

Working: $9-4=5$. \quad Answer: $5$ pencils are left.
\end{example}`,
      steps: [
        {
          say: r`Every word problem has parts. The facts are what we know. The question is what we need to find. For example: Akmal had nine pencils, and he gave four of them to his friend. Those are the facts. How many pencils are left? That's the question.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'The parts of a word problem', color: BLUE },
            { type: 'write', text: 'Facts: he had 9 pencils, gave away 4' },
            { type: 'underline', color: GREEN },
            { type: 'write', text: 'Question: how many pencils are left?', color: RED },
            { type: 'underline', color: RED },
            ...row(9, -2, -7, 1.6, 0.5),
            cross(5, -2, -7, 1.6),
            cross(6, -2, -7, 1.6),
            cross(7, -2, -7, 1.6),
            cross(8, -2, -7, 1.6),
          ],
        },
        {
          say: r`Then we write the working: nine minus four equals five. And at the end, the answer, always in words: five pencils are left. Just saying "five" is not enough: five what? Apples or pencils?`,
          board: [
            { type: 'write', text: r`Working: $9 - 4 = 5$` },
            { type: 'write', text: 'Answer: 5 pencils are left.', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Let's check: can you tell the facts from the question? Here's a problem: "There are twelve pears in a basket. Three were eaten. How many pears are left?" Which sentence is the question?`,
          board: [
            { type: 'write', text: 'There are 12 pears. 3 were eaten.', color: BLUE },
            { type: 'write', text: 'How many pears are left?', color: BLUE },
          ],
          check: {
            question:
              '"There are 12 pears in a basket. 3 were eaten. How many pears are left?" Which sentence is the question?',
            choices: [
              'How many pears are left?',
              'There are 12 pears in a basket.',
              '3 were eaten.',
            ],
            answerIndex: 0,
            explanation: r`The question tells us what to find: "How many pears are left?". The other two sentences are the facts. Answer: $12-3=9$ pears.`,
          },
        },
      ],
    },
    /* 4. choose (method) */
    {
      materialLatex: r`\begin{rule}[choosing the operation]
We ask ourselves: did the number of things go \textbf{up} or go \textbf{down}?
\begin{itemize}
\item "gave more", "joined", "came", "altogether", "in all" mean \textbf{addition};
\item "gave away", "ate", "went away", "broke", "left" mean \textbf{subtraction}.
\end{itemize}
\end{rule}
\begin{rule}["how many more?"]
When we compare two numbers and the question asks "how many more?" or "how many fewer?", we find the \textbf{difference}: we \textbf{subtract} the smaller number from the bigger one.
\end{rule}
\begin{example}
Sardor has $13$ stamps and Lola has $8$ stamps. How many more stamps does Sardor have than Lola?
\end{example}
\begin{solution}
Match them in pairs: $8$ stamps have a partner, and the extra ones are the difference. $13-8=5$. Answer: $5$ more.
\end{solution}`,
      steps: [
        {
          say: r`Now for the most important question: which operation do we need? We ask ourselves: did the number of things go up or go down? Words like "more", "came" and "altogether" usually mean addition. "Gave away", "ate" and "left" mean subtraction.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Did it go up or go down?', color: BLUE },
            { type: 'write', text: '"more", "came", "altogether" → add', color: GREEN },
            { type: 'write', text: '"gave away", "ate", "left" → subtract', color: RED },
          ],
        },
        {
          say: r`There's one more important kind of question: "how many more?". Sardor has thirteen stamps, and Lola has eight. I'll match them in pairs: eight have a partner, and five are left over. So thirteen minus eight equals five. Here we don't add, we subtract!`,
          board: [
            { type: 'write', text: 'How many more? Find the difference', color: BLUE },
            ...row(13, 2, -7.2, 1.2),
            ...row(8, 0, -7.2, 1.2),
            { type: 'line', from: [2.4, 3], to: [7.6, 3], color: RED },
            { type: 'write', text: r`$13 - 8 = 5$ more`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now you choose. "There were seven hens in the yard. Five more hens came. How many hens are in the yard now?" Did the number of hens go up or down? Which operation do we need?`,
          board: [{ type: 'write', text: '7 hens, 5 more came. How many?', color: RED }],
          check: {
            question:
              '"There were 7 hens, and 5 more hens came. How many are there now?" Which working is correct?',
            choices: ['$7 + 5 = 12$', '$7 - 5 = 2$'],
            answerIndex: 0,
            explanation: r`"More came" means the hens went up, so we add: $7+5=12$ hens.`,
          },
        },
      ],
    },
    /* 5. examples */
    {
      materialLatex: r`\begin{example}
Bekzod had $7$ toy cars. For his birthday he was given $5$ more toy cars. How many toy cars does Bekzod have now?
\end{example}
\begin{solution}
"More" means it went up, so we add: $7+5=12$. Answer: $12$ toy cars.
\end{solution}
\begin{example}
There were $15$ biscuits on a plate. The children ate $6$ of them. How many biscuits are left?
\end{example}
\begin{solution}
"Ate" and "left" mean it went down, so we subtract: $15-6=9$. Answer: $9$ biscuits are left.
\end{solution}
\begin{example}
The first shelf has $13$ books and the second shelf has $8$ books. How many more books are on the first shelf?
\end{example}
\begin{solution}
"How many more" means the difference, so we subtract: $13-8=5$. Answer: $5$ more.
\end{solution}
\begin{example}["how many were there at first?"]
Zarina gave $4$ balloons to her little sister. After that she had $9$ balloons left. How many balloons did Zarina have at first?
\end{example}
\begin{solution}
The balloons she had at first were split into two parts: the ones she gave away and the ones left. We add both parts: $4+9=13$. Answer: at first she had $13$ balloons. Check: $13-4=9$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Now let's solve some word problems, from easy to harder. Number one: Bekzod had seven toy cars, and he was given five more. "More" means it went up, so we add. Seven plus five equals twelve. Answer: twelve toy cars.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) 7 toy cars, 5 more', color: BLUE },
            { type: 'write', text: '"more" → went up → we add' },
            { type: 'write', text: r`$7 + 5 = 12$` },
            { type: 'write', text: 'Answer: 12 toy cars.', color: GREEN },
            ...row(7, 0, -7, 1.2),
            ...row(5, 0, 2, 1.2),
          ],
        },
        {
          say: r`Number two: there were fifteen biscuits on a plate, and the children ate six of them. "Ate" means it went down, so we subtract. Fifteen minus six equals nine. Let's check: nine plus six equals fifteen. Correct!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '2) 15 biscuits, 6 were eaten', color: BLUE },
            { type: 'write', text: '"ate" → went down → we subtract' },
            { type: 'write', text: r`$15 - 6 = 9$` },
            { type: 'write', text: r`Check: $9 + 6 = 15$ ✓` },
            { type: 'write', text: 'Answer: 9 biscuits are left.', color: GREEN },
          ],
          check: {
            question: '"There were 12 birds in a tree. 5 flew away." How many birds are left?',
            choices: ['$7$', '$17$', '$6$'],
            answerIndex: 0,
            explanation: r`"Flew away" means the birds went down, so we subtract: $12-5=7$. Check: $7+5=12$ ✓.`,
          },
        },
        {
          say: r`Number three is about comparing. The first shelf has thirteen books, and the second has eight. How many more are on the first shelf? Be careful: the word "more" is there, but we don't add! We find the difference: thirteen minus eight equals five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) 13 and 8 books. How many more?', color: BLUE },
            { type: 'write', text: '"how many more" → difference → subtract' },
            { type: 'write', text: r`$13 - 8 = 5$` },
            { type: 'write', text: 'Answer: 5 more books.', color: GREEN },
          ],
          check: {
            question: 'Ali has 14 nuts and Vali has 9. How many more nuts does Ali have?',
            choices: ['$5$', '$23$', '$4$'],
            answerIndex: 0,
            explanation: r`"How many more" means we find the difference: $14-9=5$. If we match them in pairs, $5$ of Ali's nuts are left over.`,
          },
        },
        {
          say: r`Number four is a tricky one! Zarina gave four balloons to her sister, and she had nine left. How many did she have at first? The problem says "gave", but at first she had more balloons! We add the ones she gave away and the ones left: four plus nine equals thirteen.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) She gave away 4, and 9 are left', color: BLUE },
            { type: 'write', text: 'How many were there at first?', color: RED },
            ...row(9, 1, -7, 1.2),
            ...row(4, 1, 4, 1.2),
            { type: 'line', from: [3.3, 0], to: [3.3, 2], color: RED },
            { type: 'write', text: 'given away + left = at first' },
            { type: 'write', text: r`$4 + 9 = 13$` },
            { type: 'write', text: r`Check: $13 - 4 = 9$ ✓` },
            { type: 'write', text: 'Answer: at first she had 13 balloons.', color: GREEN },
          ],
        },
      ],
    },
    /* 6. patterns (discover) */
    {
      materialLatex: r`\begin{definition}
A row of numbers or shapes made by following a \textbf{rule} is called a \textbf{sequence}.
\end{definition}
\begin{example}[shapes]
Circle, triangle, circle, triangle, \dots: two shapes take turns. The next one is a circle.
\end{example}
\begin{example}[numbers]
\[ 2,\ 4,\ 6,\ 8,\ \dots \]
We add $2$ each time: $4-2=2$, $6-4=2$, $8-6=2$. The next number: $8+2=10$.
\[ 15,\ 12,\ 9,\ \dots \]
We subtract $3$ each time. The next number: $9-3=6$.
\end{example}
\begin{rule}
To find the rule we compare \textbf{neighbouring} numbers and check that the rule works along the whole row.
\end{rule}`,
      steps: [
        {
          say: r`Detectives don't only solve problems, they find patterns too! Look at the board: circle, triangle, circle, triangle... What's the next shape? Yes, a circle! The two shapes are taking turns.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Find the pattern!', color: BLUE },
            ...shapes('ctctct', 3),
            { type: 'point', at: [3.8, 3], label: '?' },
            { type: 'write', text: 'Circle, triangle... next is a circle', color: GREEN },
          ],
        },
        {
          say: r`Numbers can make patterns too. Two, four, six, eight. Let's compare neighbouring numbers: four is two more than two, and six is two more than four. We add two each time! So the next one is eight plus two, which is ten.`,
          board: [
            { type: 'write', text: r`$2,\ 4,\ 6,\ 8,\ \ ?$`, color: BLUE },
            { type: 'write', text: r`Each time $+2$` },
            { type: 'write', text: r`$8 + 2 = 10$`, color: GREEN },
          ],
        },
        {
          say: r`A row can also go down. Fifteen, twelve, nine. This time it goes down by three at each step. The next one is nine minus three, which is six. Let's check the rule along the whole row: fifteen minus three is twelve. Yes, that's right.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$15,\ 12,\ 9,\ \ ?$`, color: BLUE },
            { type: 'write', text: r`Each time $-3$` },
            { type: 'write', text: r`$9 - 3 = 6$`, color: GREEN },
            { type: 'write', text: r`Check: $15 - 3 = 12$, $12 - 3 = 9$ ✓` },
          ],
        },
        {
          say: r`Now fill in the gap: five, ten, an empty box, twenty. First find the rule: how did we get from five to ten? Then use the same rule after ten.`,
          board: [{ type: 'write', text: r`$5,\ 10,\ \square,\ 20$`, color: RED }],
          check: {
            question: r`Which number goes in the gap: $5,\ 10,\ \square,\ 20$?`,
            choices: ['$15$', '$11$', '$12$'],
            answerIndex: 0,
            explanation: r`We add $5$ each time: $10+5=15$. Check: $15+5=20$ ✓.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Adding the numbers when the question asks "How many more?". "Olim has $12$ pencils and Botir has $7$. How many more does Olim have?" $12+7=19$ is \emph{wrong}. We find the difference: $12-7=5$.
\end{remark}
\begin{remark}[Mistake 2]
Writing the answer as just a number: "$5$". The right way: "Olim has $5$ more pencils".
\end{remark}
\begin{remark}[Mistake 3]
Finding the rule from only the first two numbers. In $1,\ 2,\ 4,\ 7,\ \dots$ the first step is $+1$, but then come $+2$ and $+3$. The steps grow by one each time, so the next step is $+4$: $7+4=11$, not $8$.
\end{remark}`,
      steps: [
        {
          say: r`Now let's look at where we need to be careful. Mistake one: Olim has twelve pencils and Botir has seven. How many more does Olim have? Some children see the word "more" and add: nineteen. No! We find the difference: twelve minus seven equals five.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '12 and 7. How many more?', color: BLUE },
            { type: 'write', text: r`$12 + 7 = 19$ ✗`, color: RED },
            { type: 'write', text: r`$12 - 7 = 5$ ✓`, color: GREEN },
            { type: 'write', text: 'Answer: 5 more pencils.', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Mistake two is writing the answer without words. If we just write "five", nobody knows five of what. We always write it in full: five more pencils. Mistake three is with patterns: one, two, four, seven. If we look at the first step and say "add one each time", that's wrong!`,
          board: [
            { type: 'write', text: r`$1,\ 2,\ 4,\ 7,\ \ ?$`, color: BLUE },
            { type: 'write', text: r`"Each time $+1$" → $8$ ✗`, color: RED },
            { type: 'write', text: r`Steps: $+1,\ +2,\ +3,\ +4$` },
            { type: 'write', text: r`$7 + 4 = 11$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`In this row the steps get one bigger each time: first one, then two, then three. So the next step is four. Always check the rule along the whole row! Now a question: can you avoid the trap?`,
          board: [
            { type: 'write', text: '"Mohi has 15 flowers, Dil has 9."', color: BLUE },
            { type: 'write', text: '"How many more does Mohi have?"', color: BLUE },
          ],
          check: {
            question: 'Mohi has 15 flowers and Dil has 9. How many more flowers does Mohi have?',
            choices: ['$6$', '$24$', '$9$'],
            answerIndex: 0,
            explanation: r`"How many more" means we don't add, we find the difference: $15-9=6$. Answer: $6$ more flowers.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item A word problem has \textbf{facts} (what we know) and a \textbf{question} (what we need to find).
\item "More", "altogether" mean addition; "gave", "ate", "left" mean subtraction.
\item "How many more?", "how many fewer?" mean the difference, so we subtract: $13-8=5$.
\item We write the answer in words: "$5$ more".
\item In a sequence we compare neighbouring terms to find the rule: $2,\ 4,\ 6,\ 8,\ 10$.
\end{itemize}`,
      steps: [
        {
          say: r`Let's sum up. A word problem has facts and a question. First we read the question, then we think: did the number of things go up or down? For "how many more" questions we always subtract. And we write the answer in words.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: 'Facts + question → working → answer' },
            { type: 'write', text: 'Went up → add', color: GREEN },
            { type: 'write', text: 'Went down, how many more → subtract', color: RED },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`To find a pattern, we compare neighbouring numbers and check the rule along the whole row. Today you were a real detective! In the next lessons we will start solving two-step word problems too.`,
          board: [
            { type: 'write', text: r`$2,\ 4,\ 6,\ 8,\ 10$: each time $+2$` },
            { type: 'write', text: 'Check the rule along the whole row!', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
  ],
};
