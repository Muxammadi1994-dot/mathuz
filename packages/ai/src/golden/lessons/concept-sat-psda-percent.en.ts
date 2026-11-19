import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Grades 5–6. Concept lesson: percentages (the three basic problems, percent change) — golden lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s4',
  conceptId: 'sat-psda-percent',
  locale: 'en',
  grade: 5,
  plan: {
    title: 'Percentages: The Three Basic Problems and Percent Change',
    objectives: [
      'Explain a percent as one hundredth and convert it to a decimal and a fraction',
      'Find a percent of a number, a number from its percent, and what percent one number is of another',
      'Compute the percent change of a price and successive changes',
      'Solve real-life problems: discounts, solutions, class composition',
    ],
    prerequisites: ['Operations with decimals', 'Fractions, equivalent fractions', 'Proportions'],
    durationMin: 28,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Review: one hundredth',
        goal: 'Review the link between a decimal, a fraction and a percent',
        keyPoints: ['1% = 1/100 = 0.01', '0.25 = 25/100 = 1/4 = 25%'],
        exampleIdeas: ['0.07 = 7%', '50% = 1/2'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Which discount is better?',
        goal: 'Show that without percentages you cannot make the right choice',
        keyPoints: [
          'A 20% discount or a 25,000 soum discount',
          'A percent is a relative quantity, soums are an absolute one',
        ],
        exampleIdeas: ['Sneakers for 150,000 soums'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Finding a percent of a number',
        goal: 'Discover the pattern "p% of a = a · p/100" with concrete numbers',
        keyPoints: ['10% is one tenth', '1% is one hundredth', '25% is one fourth'],
        exampleIdeas: ['10% of 300 = 30', '25% of 80 = 20', '15% of 200 = 30'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Definition of a percent and the three basic problems',
        goal: 'Give the definition and derive the three basic problems from one proportion',
        keyPoints: [
          'A percent is one hundredth',
          'p% of a: b = a·p/100',
          'The number whose p% is b: a = b·100/p',
          'What percent b is of a: p = b/a · 100%',
        ],
        exampleIdeas: ['18 is 25% of 72'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Percent change',
        goal: 'The growth/decay multiplier and computing the percent change',
        keyPoints: [
          'Increase by p%: a · (1 + p/100)',
          'Decrease by p%: a · (1 − p/100)',
          'Percent change = (new − old) ÷ old · 100%',
        ],
        exampleIdeas: ['80,000 → 92,000: +15%', 'Increase 50,000 by 10%'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from simple to exam level',
        goal: 'The three basic problems, successive changes and a solution problem',
        keyPoints: [
          '35% of 240',
          'The number whose 12% is 54',
          'Girls in the class',
          '+20%, then −20%',
          'Salt water',
        ],
        exampleIdeas: ['84', '450', '40%', '−4%', '10%'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Understand frequent mistakes with percentages',
        keyPoints: [
          'Believing that "+20% and −20% cancel out"',
          'Taking the percent of the wrong quantity',
          'Writing 5% as 0.5',
        ],
        exampleIdeas: ['125 → 100: −20%, 100 → 125: +25%'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Pull together the main formulas',
        keyPoints: [
          'A percent is one hundredth: p% = p/100.',
          'The three basic problems come from one proportion: a is 100%, b is p%.',
          'For successive changes, multiply the multipliers; do not add the percents.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`The word comes from the Latin \emph{per centum} — "per hundred".
\begin{definition}
One hundredth of a number is called one \textbf{percent} and is written $1\%$: $1\% = \frac{1}{100} = 0.01$.
\end{definition}
So $p\% = \frac{p}{100}$. For example:
\[ 25\% = \frac{25}{100} = \frac{1}{4} = 0.25, \qquad 50\% = \frac{1}{2} = 0.5, \qquad 7\% = 0.07. \]
\begin{rule}
To convert a decimal to a percent, multiply it by $100$: $0.35 = 35\%$. To convert a percent to a decimal, divide by $100$: $8\% = 0.08$.
\end{rule}`,
      steps: [
        {
          say: r`Hello! Today we're working with one of the most "everyday" ideas in mathematics — percentages. Store discounts, a bank deposit, an exam score — they're all in percent. First, let's recall: the word "percent" means "per hundred".`,
          board: [
            { type: 'write', text: 'A percent is one hundredth', color: BLUE },
            { type: 'formula', latex: r`1\% = \frac{1}{100} = 0.01` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`So any percent can be written as a fraction. Twenty-five percent is twenty-five hundredths, that is, one fourth. Fifty percent is a half. To go from a decimal to a percent, we multiply by 100; to go back, we divide by 100.`,
          board: [
            { type: 'write', text: r`$25\% = \frac{25}{100} = \frac{1}{4} = 0.25$` },
            {
              type: 'write',
              text: r`$50\% = \frac{1}{2} = 0.5$, $\ 10\% = \frac{1}{10} = 0.1$`,
            },
            {
              type: 'write',
              text: r`$0.35 \cdot 100 = 35\%$; $\ 8\% : 100 = 0.08$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Let's check. What percent is zero point zero seven? Move the decimal point two places to the right.`,
          board: [{ type: 'write', text: r`$0.07 = \ ?\ \%$`, color: RED }],
          check: {
            question: r`What percent is the number $0.07$?`,
            choices: [r`$70\%$`, r`$0.7\%$`, r`$7\%$`, r`$0.07\%$`],
            answerIndex: 2,
            explanation: r`$0.07 \cdot 100 = 7$, so $0.07 = \frac{7}{100} = 7\%$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A pair of sneakers costs $150{,}000$ soums. Store "A" offers a $20\%$ discount on them, and store "B" offers a $25{,}000$ soum discount. Where is it cheaper?
\end{example}
One discount is given \emph{in percent}, the other \emph{in soums}, so we can't compare them directly. The conclusion "$20$ is small, $25{,}000$ is big" may turn out to be wrong. First we need to find out how many soums $20\%$ of $150{,}000$ is.`,
      steps: [
        {
          say: r`Now a real-life question. A pair of sneakers costs one hundred fifty thousand soums. One store gives a twenty percent discount, another gives a discount of twenty-five thousand soums. Which do you think is the better deal?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Sneakers: 150,000 soums', color: BLUE },
            { type: 'write', text: 'Store "A": 20% off' },
            { type: 'write', text: 'Store "B": 25,000 soums off' },
          ],
        },
        {
          say: r`One discount is in percent, the other is in soums — it's like comparing meters with kilograms. To answer, we need to find how many soums twenty percent is. That's exactly what we'll learn in the first part of the lesson, and then we'll come back to this question.`,
          board: [
            { type: 'write', text: '20% of 150,000 = ? soums', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$10\% = \frac{1}{10}$, so to find $10\%$ of a number we divide it by $10$: $10\%$ of $300$ is $30$. $1\%$ is one hundredth: $1\%$ of $300$ is $3$. $25\% = \frac{1}{4}$: $25\%$ of $80$ is $20$.

Each time we did the same thing: multiplied the number by $p$ and divided by $100$:
\[ 300 \cdot \frac{10}{100} = 30, \qquad 80 \cdot \frac{25}{100} = 20, \qquad 200 \cdot \frac{15}{100} = 30. \]
Now we can answer the question from the beginning of the lesson: $150{,}000 \cdot 0.2 = 30{,}000$ soums. In store "A" the price is $120{,}000$, in store "B" it is $125{,}000$ soums: "A" is cheaper.`,
      steps: [
        {
          say: r`Let's find the pattern ourselves. Ten percent is one tenth. So ten percent of 300 — divide 300 by 10, and we get 30. One percent is one hundredth: one percent of 300 is 3. Twenty-five percent is one fourth: a quarter of 80 is 20.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$10\%$ of $300$: $300 : 10 = 30$` },
            { type: 'write', text: r`$1\%$ of $300$: $300 : 100 = 3$` },
            { type: 'write', text: r`$25\%$ of $80$: $80 : 4 = 20$` },
            { type: 'write', text: r`Always: $a \cdot \frac{p}{100}$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Look: each time we multiplied the number by the number of percent and divided by a hundred. Now back to the sneakers. Twenty percent of one hundred fifty thousand — multiply one hundred fifty thousand by zero point two: thirty thousand soums. So in store "A" the price is one hundred twenty thousand, and in "B" it's one hundred twenty-five thousand.`,
          board: [
            { type: 'formula', latex: r`150{,}000 \cdot \frac{20}{100} = 30{,}000` },
            { type: 'write', text: '"A": 120,000 soums, "B": 125,000 soums' },
            { type: 'write', text: 'Store "A" is cheaper!', color: GREEN },
          ],
        },
        {
          say: r`Now work it out yourself: what is fifteen percent of 200? Hint: first find one percent.`,
          board: [{ type: 'write', text: r`$15\%$ of $200$ $= \ ?$`, color: RED }],
          check: {
            question: r`What is $15\%$ of $200$?`,
            choices: ['$15$', '$30$', '$3$', '$185$'],
            answerIndex: 1,
            explanation: r`$1\%$ is $2$, so $15\%$ is $15 \cdot 2 = 30$. Or $200 \cdot 0.15 = 30$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`If we take the whole number $a$ as $100\%$, then its part $b$ corresponds to $p\%$. We get the proportion:
\[ \frac{b}{a} = \frac{p}{100}. \]
The three basic problems follow from it.
\begin{rule}[the three basic problems]
\begin{enumerate}
\item \textbf{Finding a percent of a number:} $p\%$ of $a$ \quad $b = a \cdot \frac{p}{100}$.
\item \textbf{Finding a number from its percent:} the number whose $p\%$ is $b$ \quad $a = b \cdot \frac{100}{p}$.
\item \textbf{Finding what percent one number is of another:} what percent $b$ is of $a$ \quad $p = \frac{b}{a} \cdot 100\%$.
\end{enumerate}
\end{rule}
\begin{example}
What percent of $72$ is $18$? $p = \frac{18}{72} \cdot 100\% = \frac{1}{4} \cdot 100\% = 25\%$.
\end{example}`,
      steps: [
        {
          say: r`Now let's put everything into one idea. We take the whole number as one hundred percent. Which percent corresponds to a part is shown by a proportion: the part is to the whole as the percent is to a hundred.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a$ — $100\%$ (the whole)`, color: BLUE },
            { type: 'write', text: r`$b$ — $p\%$ (the part)`, color: BLUE },
            { type: 'formula', latex: r`\frac{b}{a} = \frac{p}{100}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`This one proportion gives three problems. Whichever quantity is unknown, that's the one we solve for. If we know the whole, we find the part; if we know the part, we find the whole; if we know both, we find the percent.`,
          board: [
            { type: 'write', text: r`1) Part: $b = a \cdot \frac{p}{100}$` },
            { type: 'write', text: r`2) Whole: $a = b \cdot \frac{100}{p}$` },
            { type: 'write', text: r`3) Percent: $p = \frac{b}{a} \cdot 100\%$` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Example: what percent of 72 is 18? Divide the part by the whole: 18 over 72 is one fourth. Multiply by one hundred percent and we get twenty-five percent. Does the answer make sense? A quarter of 72 really is 18.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{18}{72} \cdot 100\% = \frac{1}{4} \cdot 100\% = 25\%$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Now you: thirty percent of some number is 24. What is the number? This is a problem of the second type — the part is known, the whole is unknown.`,
          board: [{ type: 'write', text: r`The number whose $30\%$ is $24$: $\ ?$`, color: RED }],
          check: {
            question: r`Find the number whose $30\%$ is $24$.`,
            choices: ['$7.2$', '$72$', '$80$', '$54$'],
            answerIndex: 2,
            explanation: r`$a = 24 \cdot \frac{100}{30} = 80$. Check: $80 \cdot 0.3 = 24$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[percent change]
If the number $a$ is \textbf{increased} by $p\%$, we get $a \cdot \left(1 + \frac{p}{100}\right)$; \quad if it is \textbf{decreased} by $p\%$, we get $a \cdot \left(1 - \frac{p}{100}\right)$.
\end{rule}
For example, increasing by $10\%$ means multiplying by $1.1$; decreasing by $20\%$ means multiplying by $0.8$.
\begin{rule}[percent of change]
\[ \text{change} = \frac{\text{new} - \text{old}}{\text{old}} \cdot 100\%. \]
The base is always the \textbf{old} (original) value.
\end{rule}
\begin{example}
The price rose from $80{,}000$ to $92{,}000$ soums: $\frac{92{,}000 - 80{,}000}{80{,}000} \cdot 100\% = \frac{12{,}000}{80{,}000} \cdot 100\% = 15\%$.
\end{example}`,
      steps: [
        {
          say: r`Now percent change. If a price went up by ten percent, the new price is one hundred ten percent of the old one, that is, the old price times one point one. If the price went down by twenty percent, eighty percent remains, so we multiply by zero point eight.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$+p\%$: $\ a \cdot \left(1 + \frac{p}{100}\right)$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$-p\%$: $\ a \cdot \left(1 - \frac{p}{100}\right)$`,
              color: BLUE,
            },
            { type: 'write', text: r`$+10\% \to \cdot 1.1$; $\ -20\% \to \cdot 0.8$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`The reverse question: the price rose from 80 thousand to 92 thousand. By what percent? Find the change — 12 thousand — and divide it by the old price. 12 thousand divided by 80 thousand is zero point one five, that is, fifteen percent. Remember: the base is always the old value!`,
          board: [
            { type: 'formula', latex: r`\frac{92{,}000 - 80{,}000}{80{,}000} \cdot 100\% = 15\%` },
            { type: 'write', text: 'The base is the OLD value!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Let's check. A salary was fifty thousand soums, and it was raised by ten percent. What is the salary now? Multiply by one point one.`,
          board: [{ type: 'write', text: r`$50{,}000 \cdot 1.1 = \ ?$`, color: RED }],
          check: {
            question: r`What do you get if you increase $50{,}000$ soums by $10\%$?`,
            choices: [r`$50{,}010$`, r`$60{,}000$`, r`$55{,}000$`, r`$5{,}000$`],
            answerIndex: 2,
            explanation: r`$50{,}000 \cdot 1.1 = 55{,}000$ soums ($10\%$ is $5{,}000$ soums, and we add it).`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Find $35\%$ of $240$.
\end{example}
\begin{solution}
$240 \cdot 0.35 = 84$.
\end{solution}
\begin{example}
$12\%$ of a number is $54$. Find the number.
\end{example}
\begin{solution}
$54 : 0.12 = 450$. Check: $450 \cdot 0.12 = 54$.
\end{solution}
\begin{example}
There are $30$ students in a class, and $12$ of them are girls. What percent of the class are girls?
\end{example}
\begin{solution}
$\frac{12}{30} \cdot 100\% = 0.4 \cdot 100\% = 40\%$.
\end{solution}
\begin{example}
The price of an item was first increased by $20\%$ and then decreased by $20\%$. How did the price change compared with the original?
\end{example}
\begin{solution}
$a \cdot 1.2 \cdot 0.8 = 0.96\,a$. The price \emph{decreased} by $4\%$. For example, $100{,}000 \to 120{,}000 \to 96{,}000$ soums.
\end{solution}
\begin{example}[exam level]
$100$ g of pure water is added to $200$ g of a $15\%$ salt solution. What is the percentage of salt in the new solution?
\end{example}
\begin{solution}
Salt: $200 \cdot 0.15 = 30$ g, and this amount does not change. The new solution is $300$ g: $\frac{30}{300} \cdot 100\% = 10\%$.
\end{solution}`,
      steps: [
        {
          say: r`Now a ladder of examples. The first is a problem of the first type: thirty-five percent of 240. Multiply by zero point three five. Thirty percent of 240 is 72, five percent is 12, so 84 in total.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $35\%$ of $240$`, color: BLUE },
            { type: 'write', text: r`$240 \cdot 0.35 = 72 + 12 = 84$`, color: GREEN },
          ],
        },
        {
          say: r`The second is a problem of the second type: the number whose twelve percent is 54. Divide 54 by zero point one two and we get 450. Let's check: twelve percent of 450 is 54. Correct!`,
          board: [
            {
              type: 'write',
              text: r`2) $12\%$ is $54$: $\ 54 : 0.12 = 450$`,
              color: GREEN,
            },
            { type: 'write', text: r`Check: $450 \cdot 0.12 = 54$ ✓` },
          ],
        },
        {
          say: r`The third is a problem of the third type. There are 30 students in a class, and 12 of them are girls. What percent are girls? Divide the part by the whole and multiply by one hundred percent.`,
          board: [{ type: 'write', text: r`3) $\frac{12}{30} \cdot 100\% = \ ?$`, color: BLUE }],
          check: {
            question: r`Of $30$ students, $12$ are girls. What percent are girls?`,
            choices: [r`$12\%$`, r`$40\%$`, r`$36\%$`, r`$60\%$`],
            answerIndex: 1,
            explanation: r`$\frac{12}{30} = 0.4 = 40\%$.`,
          },
        },
        {
          say: r`The fourth is an interesting question. A price was first raised by twenty percent, then lowered by twenty percent. Many people say: "The price didn't change." Let's compute: one hundred thousand after a twenty percent increase became one hundred twenty thousand. And now the twenty percent is taken of one hundred twenty thousand — that's twenty-four thousand!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) +20%, then −20%', color: BLUE },
            { type: 'write', text: '100,000 → 120,000 → 120,000 − 24,000 = 96,000' },
            { type: 'formula', latex: r`a \cdot 1.2 \cdot 0.8 = 0.96\,a` },
            { type: 'write', text: 'The price went down by 4%!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`And an exam-level problem. 100 grams of pure water is added to 200 grams of a fifteen percent salt solution. The key idea: the amount of salt doesn't change! The salt is fifteen percent of 200, that is, 30 grams. And the new solution weighs 300 grams.`,
          board: [
            { type: 'write', text: '5) 200 g, 15% salt; + 100 g of water', color: BLUE },
            { type: 'write', text: r`Salt: $200 \cdot 0.15 = 30$ g (unchanged)` },
            { type: 'write', text: 'New solution: 300 g' },
          ],
        },
        {
          say: r`Now find on your own what percent of 300 grams the 30 grams of salt is. What do you think — did the solution get weaker or stronger?`,
          board: [{ type: 'write', text: r`$\frac{30}{300} \cdot 100\% = \ ?$`, color: RED }],
          check: {
            question: r`What is the percentage of salt in the new solution?`,
            choices: [r`$15\%$`, r`$7.5\%$`, r`$10\%$`, r`$30\%$`],
            answerIndex: 2,
            explanation: r`$\frac{30}{300} = 0.1 = 10\%$. Because of the added water, the solution got weaker: $15\% \to 10\%$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1]
"First $+20\%$, then $-20\%$ — the price stays the same" is \emph{wrong}. The second percent is taken of the new (larger) price: $1.2 \cdot 0.8 = 0.96$, so the price goes down by $4\%$.
\end{remark}
\begin{remark}[mistake 2]
Choosing the wrong base. The price fell from $125{,}000$ to $100{,}000$ soums: the decrease is $\frac{25{,}000}{125{,}000} = 20\%$, \emph{not $25\%$}. The reverse change $100{,}000 \to 125{,}000$, however, is an increase of $\frac{25{,}000}{100{,}000} = 25\%$.
\end{remark}
\begin{remark}[mistake 3]
Converting a percent to a decimal incorrectly: $5\% = 0.5$ is \emph{wrong}; the correct value is $5\% = 0.05$, while $0.5 = 50\%$.
\end{remark}`,
      steps: [
        {
          say: r`Now the common mistakes. We just saw the first one: if you raise a price by twenty percent and then lower it by twenty percent, it doesn't return to where it was. The second percent is taken of a different, larger number. For successive changes, the multipliers are multiplied, and the percents are not added.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$+20\%$, $-20\% \Rightarrow 0\%$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$1.2 \cdot 0.8 = 0.96 \Rightarrow -4\%$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`The second mistake is choosing the wrong base. The price fell from one hundred twenty-five thousand to one hundred thousand. The difference is twenty-five thousand, but we divide it by the old price — one hundred twenty-five thousand: we get twenty percent. The third mistake: writing five percent as zero point five. Five percent is five hundredths, that is, zero point zero five.`,
          board: [
            {
              type: 'write',
              text: r`$125{,}000 \to 100{,}000$: $\frac{25{,}000}{100{,}000} = 25\%$ ✗`,
              color: RED,
            },
            { type: 'write', text: r`$\frac{25{,}000}{125{,}000} = 20\%$ ✓`, color: GREEN },
            { type: 'write', text: r`$5\% = 0.5$ ✗ $\quad 5\% = 0.05$ ✓`, color: RED },
          ],
        },
        {
          say: r`Let's test ourselves. A price rose from one hundred thousand to one hundred twenty-five thousand soums. By what percent did it rise? Choose the base correctly!`,
          board: [{ type: 'write', text: r`$100{,}000 \to 125{,}000$: $\ ?\ \%$`, color: RED }],
          check: {
            question: r`A price rose from $100{,}000$ to $125{,}000$ soums. By what percent?`,
            choices: [r`$20\%$`, r`$25\%$`, r`$125\%$`, r`$2.5\%$`],
            answerIndex: 1,
            explanation: r`The base is the old price: $\frac{25{,}000}{100{,}000} \cdot 100\% = 25\%$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $p\% = \frac{p}{100}$; $\ 1\% = 0.01$.
\item The three basic problems come from the proportion $\frac{b}{a} = \frac{p}{100}$ ($a$ is the whole, $b$ is the part).
\item To increase by $p\%$, multiply by $1 + \frac{p}{100}$; to decrease, multiply by $1 - \frac{p}{100}$.
\item The percent of change is computed relative to the old value.
\item For successive changes, the multipliers are multiplied.
\end{itemize}
\textbf{Next topics:} ratios and proportions, compound interest (bank deposits and loans), statistics and charts — percentages are the main tool everywhere.`,
      steps: [
        {
          say: r`Let's sum up. A percent is one hundredth. The three basic problems come from one proportion: the whole is one hundred percent, the part is p percent. Increasing and decreasing mean multiplying by a multiplier, and the base is always the old value.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'formula', latex: r`\frac{b}{a} = \frac{p}{100}` },
            {
              type: 'write',
              text: r`$+p\%$: $\cdot\left(1 + \frac{p}{100}\right)$, $\ -p\%$: $\cdot\left(1 - \frac{p}{100}\right)$`,
            },
            { type: 'write', text: 'The base is the old value', color: RED },
          ],
        },
        {
          say: r`You'll meet percentages all the time from now on: bank deposits, loans, statistics, National Certificate exam problems. When you go to a store, work out the discounts yourself — it's the best practice. Good luck!`,
          board: [
            { type: 'write', text: 'Next: compound interest, statistics' },
            { type: 'formula', latex: r`a \cdot \left(1 + \frac{p}{100}\right)^n` },
          ],
        },
      ],
    },
  ],
};
