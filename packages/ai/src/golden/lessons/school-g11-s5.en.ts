import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Grade 11. Financial mathematics: compound interest, savings deposits, annuity and differentiated loans — golden model lesson. */
export const lesson: GoldenLesson = {
  topicId: 'school-g11-s5',
  locale: 'en',
  grade: 11,
  plan: {
    title: 'Financial mathematics: compound interest, deposits and loans',
    objectives: [
      'Distinguish simple and compound interest and calculate the amount in a deposit',
      'Calculate successive percentage changes as a chain of multipliers and solve reverse problems',
      'Find the annual payment for an annuity (equal-payment) loan using a geometric series',
      'Calculate the total payment and overpayment for a differentiated loan using an arithmetic series',
      'Solve national certificate–level “economic” problems',
    ],
    prerequisites: [
      'Percentages and finding a percentage of a number',
      'Geometric sequences and their sums',
      'Sum of an arithmetic sequence',
      'Linear equations',
    ],
    durationMin: 45,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'A percentage is a multiplier',
        goal: 'Recall how to see a percentage as a multiplier',
        keyPoints: [
          'p% = p/100',
          'Increasing by p% — multiplying by 1 + p/100',
          'Decreasing by p% — multiplying by 1 − p/100',
        ],
        exampleIdeas: ['20% of 250 000 = 50 000', '+15% → ×1.15'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Two banks: which is better?',
        goal: 'Let students feel the difference between simple and compound interest',
        keyPoints: [
          'Both banks offer “10% per year”',
          'After 2 years the difference is 10 000 sum, after 10 years — 593 742 sum',
          'Linear growth versus exponential growth',
        ],
        exampleIdeas: ['1 000 000 sum, 10%: 1 200 000 and 1 210 000'],
      },
      {
        id: 'compound',
        kind: 'define',
        title: 'Simple and compound interest',
        goal: 'Derive the formulas and link them to geometric sequences',
        keyPoints: [
          'Simple interest: S(1 + pn/100) — an arithmetic sequence',
          'Compound interest: S(1 + p/100)ⁿ — a geometric sequence',
          'b = 1 + p/100 — the growth multiplier',
        ],
        exampleIdeas: ['2 000 000 sum, 10%, 2 years → 2 420 000'],
      },
      {
        id: 'chain',
        kind: 'method',
        title: 'Chains of multipliers and reverse problems',
        goal: 'Successive changes; finding the initial amount and the rate',
        keyPoints: [
          '+p%, then −q%: ×(1 + p/100)(1 − q/100)',
          'Initial amount: divide the final amount by bⁿ',
          'Rate: take a root of bⁿ = F/S',
        ],
        exampleIdeas: ['+20%, −20% → −4%', '1 331 000, 10%, 3 years → 1 000 000'],
      },
      {
        id: 'annuity',
        kind: 'theorem',
        title: 'Annuity loan: equal payments',
        goal: 'Derive the formula for the equal annual payment',
        keyPoints: [
          'Each year: the debt is multiplied by b, then X is paid',
          '2 years: (Sb − X)b − X = 0 ⇒ X = Sb²/(b + 1)',
          'n years: X = Sbⁿ(b − 1)/(bⁿ − 1)',
        ],
        exampleIdeas: ['2 100 000 sum, 10%, 2 years → X = 1 210 000'],
      },
      {
        id: 'differentiated',
        kind: 'theorem',
        title: 'Differentiated payments',
        goal: 'Find the total payment when the principal decreases in equal parts',
        keyPoints: [
          'Remaining debts S, (n−1)S/n, …, S/n — an arithmetic sequence',
          'Each payment: S/n + interest on the current debt',
          'Total payment: S(1 + r(n + 1)/200)',
        ],
        exampleIdeas: ['3 000 000 sum, 10%, 3 years → 1 300 000, 1 200 000, 1 100 000'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Examples: from easy to exam level',
        goal: 'Deposit → finding the rate → annuity → differentiated (National Certificate)',
        keyPoints: [
          'A compound-interest deposit',
          'Finding the rate',
          'Annuity payment and overpayment',
          'Finding the rate of a differentiated loan from the overpayment',
        ],
        exampleIdeas: [
          '5 000 000, 20%, 2 years → 7 200 000',
          '500 000 → 720 000, 2 years → 20%',
          '2 200 000, 20%, 2 years → X = 1 440 000, overpayment 680 000',
          '15 months, total payment 24% more → r = 3',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Common mistakes',
        goal: 'Analyse the most frequent mistakes in percentage problems',
        keyPoints: [
          'Using p·n instead of compound interest',
          'Thinking that +p% and −p% cancel out',
          'Subtracting the percentage when finding the initial amount',
          'Calculating loan interest on the original debt',
        ],
        exampleIdeas: ['Taking 20% off 1 200 000 → 960 000 ✗, 1 000 000 ✓'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Bring together the key formulas and the solution plan',
        keyPoints: [
          'A percentage change is a multiplication: with compound interest the amount is multiplied by b = 1 + p/100 each year and becomes S·bⁿ after n years, so the amounts form a geometric sequence.',
          'In an annuity loan the payments are equal, and the formula X = Sbⁿ(b − 1)/(bⁿ − 1) comes from writing the debt year by year and setting the final balance to zero.',
          'In a differentiated loan the principal decreases in equal parts, the interest payments form an arithmetic sequence, and the total payment is S(1 + r(n + 1)/200).',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`$p\%$ of a number is $\frac{p}{100}$ of it. In financial mathematics it is convenient to see a percentage as a \textbf{multiplier}:
\begin{rule}
\begin{itemize}
\item increasing $A$ by $p\%$: $A\cdot\left(1+\frac{p}{100}\right)$;
\item decreasing $A$ by $p\%$: $A\cdot\left(1-\frac{p}{100}\right)$.
\end{itemize}
\end{rule}
\begin{example}
$20\%$ of $250\,000$: $250\,000\cdot0.2=50\,000$. Increasing by $15\%$ means multiplying by $1.15$; decreasing by $15\%$ means multiplying by $0.85$.
\end{example}`,
      steps: [
        {
          say: r`Hello everyone! Today's lesson is one of the most practical topics there is — money: deposits, loans, interest. These "economic" problems always appear in the National Certificate exam too. First let's build one important habit: seeing a percentage as a multiplier.`,
          board: [
            { type: 'write', text: 'A percentage is a multiplier', color: BLUE },
            { type: 'write', text: r`$+p\%$: $\ A\cdot\left(1+\frac{p}{100}\right)$` },
            { type: 'write', text: r`$-p\%$: $\ A\cdot\left(1-\frac{p}{100}\right)$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`For example, if a price goes up by $15\%$, we multiply it by $1.15$; if it goes down by $15\%$, we multiply by $0.85$. One multiplication is much faster than adding and subtracting. Here's a warm-up question.`,
          board: [
            {
              type: 'write',
              text: r`$+15\% \to \times1.15$, $\quad -15\% \to \times0.85$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`A price was $40\,000$ sum and went up by $20\%$. What is the new price?`,
            choices: [r`$48\,000$`, r`$40\,800$`, r`$32\,000$`, r`$60\,000$`],
            answerIndex: 0,
            explanation: r`$40\,000\cdot1.2=48\,000$ sum.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Two banks both promise $10\%$ per year. The first calculates interest each year only on the initial amount, the second on the accumulated amount. We deposit $1\,000\,000$ sum:
\begin{center}
\begin{tabular}{ccc}
Year & Bank 1 & Bank 2 \\
1 & $1\,100\,000$ & $1\,100\,000$ \\
2 & $1\,200\,000$ & $1\,210\,000$ \\
10 & $2\,000\,000$ & $\approx 2\,593\,742$ \\
\end{tabular}
\end{center}
\begin{remark}
In the first bank the amount grows linearly (an arithmetic sequence), in the second exponentially (a geometric sequence). As time passes the difference grows quickly.
\end{remark}`,
      steps: [
        {
          say: r`Two banks, and both say "$10\%$ per year". The first calculates interest each year only on the one million you deposited. The second calculates it on the whole balance — interest is earned on interest too. Which bank would you choose?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1\,000\,000$ sum, $10\%$ per year`, color: BLUE },
            { type: 'write', text: r`Bank 1: $+100\,000$ each year` },
            { type: 'write', text: r`Bank 2: $\times1.1$ each year` },
            { type: 'write', text: r`2 years: $1\,200\,000$ and $1\,210\,000$` },
            {
              type: 'write',
              text: r`10 years: $2\,000\,000$ and $\approx2\,593\,742$`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`After two years the difference is only ten thousand sum, but after ten years it is almost six hundred thousand! Look at the graph: the grey straight line is simple interest, the blue curve is compound interest. The scale is only illustrative, but you can clearly see exponential growth always overtaking linear growth.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '1 + 0.25*x', color: GRAY },
            { type: 'plot', expr: '1.25^x', color: BLUE },
          ],
        },
      ],
    },
    /* 3. compound (define) */
    {
      materialLatex: r`\begin{definition}
With \textbf{simple interest}, interest is calculated each year only on the initial amount $S$:
\[S_n=S\left(1+\frac{pn}{100}\right).\]
With \textbf{compound interest} (capitalisation), each year's interest is added to the current amount and the next year's interest is calculated on the new amount:
\[S_n=S\left(1+\frac{p}{100}\right)^n=S\cdot b^n,\qquad b=1+\frac{p}{100}.\]
\end{definition}
\begin{proof}[Derivation]
$S_1=S\cdot b$, $S_2=S_1\cdot b=Sb^2$, \dots, $S_n=Sb^n$. So $S, S_1, S_2, \dots$ is a geometric sequence with common ratio $b$. With simple interest the same $\frac{Sp}{100}$ is added each year — an arithmetic sequence.
\end{proof}
\begin{example}
$2\,000\,000$ sum at $10\%$ compound interest per year: $S_2=2\,000\,000\cdot1.1^2=2\,000\,000\cdot1.21=2\,420\,000$ sum.
\end{example}`,
      steps: [
        {
          say: r`Now the formulas. With simple interest the same amount is added each year — that's an arithmetic sequence. Over $n$ years, $\frac{Sp}{100}$ is added $n$ times.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Simple interest', color: BLUE },
            { type: 'formula', latex: r`S_n=S\left(1+\frac{pn}{100}\right)` },
          ],
        },
        {
          say: r`With compound interest the amount is multiplied by $b$ each year. After one year it's $Sb$, after two years $Sb\cdot b=Sb^2$, and so on. This is a geometric sequence with common ratio $b$! That's why this topic is so closely linked to sequences.`,
          board: [
            { type: 'write', text: 'Compound interest', color: BLUE },
            { type: 'write', text: r`$S_1=Sb$, $\ S_2=Sb\cdot b=Sb^2$, $\ \dots$` },
            { type: 'formula', latex: r`S_n=S\left(1+\frac{p}{100}\right)^n=S\cdot b^n` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's try an example: two million sum at $10\%$ per year for two years. The multiplier is $1.1$, and its square is $1.21$. Now work it out yourself.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$S=2\,000\,000$, $p=10$, $n=2$`, color: BLUE },
            { type: 'write', text: r`$S_2=2\,000\,000\cdot1.1^2=2\,000\,000\cdot1.21$` },
          ],
          check: {
            question: r`$2\,000\,000$ sum is deposited for $2$ years at $10\%$ compound interest per year. How much will there be at the end?`,
            choices: [r`$2\,420\,000$`, r`$2\,400\,000$`, r`$2\,200\,000$`, r`$2\,441\,000$`],
            answerIndex: 0,
            explanation: r`$2\,000\,000\cdot1.21=2\,420\,000$. $2\,400\,000$ is the simple-interest answer.`,
          },
        },
      ],
    },
    /* 4. chain (method) */
    {
      materialLatex: r`\begin{rule}[chain of multipliers]
If a quantity first increases by $p\%$ and then decreases by $q\%$, the result is $A\cdot\left(1+\frac{p}{100}\right)\left(1-\frac{q}{100}\right)$. The second percentage is taken of the \emph{new} quantity.
\end{rule}
\begin{example}
$+20\%$, then $-20\%$: $1.2\cdot0.8=0.96$, so the quantity has \emph{decreased} by $4\%$.
\end{example}
\begin{rule}[reverse problems]
\begin{itemize}
\item Initial amount: $S=\dfrac{S_n}{b^n}$ (divide — do not subtract the percentage!).
\item Rate: $b^n=\dfrac{S_n}{S}$, $b=\sqrt[n]{S_n/S}$, $p=100(b-1)$.
\end{itemize}
\end{rule}
\begin{example}
After $3$ years at $10\%$ compound interest per year, a deposit grew to $1\,331\,000$ sum. At the start: $1\,331\,000:1.331=1\,000\,000$ sum.
\end{example}`,
      steps: [
        {
          say: r`For successive changes we simply multiply the multipliers. A famous trap: a price goes up $20\%$, then down $20\%$. Most people say "it's back where it started". In fact $1.2\cdot0.8=0.96$ — the price is $4\%$ cheaper! Because the second percentage is taken of a bigger amount.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$+p\%$, then $-q\%$:`, color: BLUE },
            {
              type: 'formula',
              latex: r`A\cdot\left(1+\frac{p}{100}\right)\left(1-\frac{q}{100}\right)`,
            },
            { type: 'write', text: r`$+20\%,\ -20\%$: $\ 1.2\cdot0.8=0.96$`, color: RED },
            { type: 'write', text: r`Result: $-4\%$`, color: GREEN },
          ],
        },
        {
          say: r`Reverse problems. To find the initial amount, divide the final amount by $b^n$. For example, if a deposit grew to one million three hundred and thirty-one thousand in three years at $10\%$, we divide by $1.1^3=1.331$ — exactly one million. To find the rate, we take a root.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`S=\frac{S_n}{b^n},\qquad b=\sqrt[n]{\frac{S_n}{S}}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$1.1^3=1.21\cdot1.1=1.331$` },
            { type: 'write', text: r`$S=1\,331\,000:1.331=1\,000\,000$`, color: GREEN },
          ],
          check: {
            question: r`A price fell by $25\%$. By what percentage must the new price increase to return to the original price?`,
            choices: [r`$33\frac13\%$`, r`$25\%$`, r`$20\%$`, r`$30\%$`],
            answerIndex: 0,
            explanation: r`$0.75\cdot x=1$, $x=\frac43=1+\frac13$, so it must increase by $33\frac13\%$.`,
          },
        },
      ],
    },
    /* 5. annuity (theorem) */
    {
      materialLatex: r`\begin{definition}
In an \textbf{annuity} loan the debt is multiplied by $b=1+\frac{p}{100}$ at the start of each year (month), and then the borrower pays the \emph{same} amount $X$; after the last payment the debt is zero.
\end{definition}
\begin{theorem}
If a loan $S$ is taken for $n$ years, then
\[X=\frac{S\,b^n\,(b-1)}{b^n-1};\qquad \text{for } n=2,\ X=\frac{S\,b^2}{b+1}.\]
\end{theorem}
\begin{proof}
At the end of year 1 the debt is $Sb-X$, at the end of year 2 it is $(Sb-X)b-X=Sb^2-X(b+1)$, \dots, at the end of year $n$
\[Sb^n-X\left(b^{n-1}+\dots+b+1\right)=Sb^n-X\cdot\frac{b^n-1}{b-1}.\]
Setting this equal to zero gives the formula. For $n=2$, $b^2-1=(b-1)(b+1)$ cancels.
\end{proof}
\begin{example}
$2\,100\,000$ sum, $10\%$ per year, $2$ years: $X=\frac{2\,100\,000\cdot1.21}{2.1}=1\,210\,000$ sum.
\begin{center}
\begin{tabular}{cccc}
Year & After interest & Payment & Balance \\
1 & $2\,310\,000$ & $1\,210\,000$ & $1\,100\,000$ \\
2 & $1\,210\,000$ & $1\,210\,000$ & $0$ \\
\end{tabular}
\end{center}
\end{example}`,
      steps: [
        {
          say: r`Now loans. The annuity scheme: each year the debt is multiplied by $b$, then the borrower pays the same $X$ every time. The key method is to write the debt year by year. At the end of the first year it's $Sb-X$, at the end of the second $(Sb-X)b-X$, and this must equal zero.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Annuity: each year $\times b$, then $-X$`, color: BLUE },
            { type: 'write', text: r`End of year 1: $Sb-X$` },
            { type: 'write', text: r`End of year 2: $(Sb-X)b-X=0$` },
            { type: 'write', text: r`$Sb^2=X(b+1)$` },
            { type: 'formula', latex: r`X=\frac{S\,b^2}{b+1}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`It's the same for $n$ years. Inside the bracket we have $1+b+\dots+b^{n-1}$ — the sum of a geometric series! Summing it with the formula gives the general annuity formula. But exams usually have 2–3 years, so writing the debt step by step is more reliable.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$Sb^n-X(b^{n-1}+\dots+b+1)=0$` },
            {
              type: 'write',
              text: r`$b^{n-1}+\dots+1=\frac{b^n-1}{b-1}$ (geometric series)`,
              color: BLUE,
            },
            { type: 'formula', latex: r`X=\frac{S\,b^n\,(b-1)}{b^n-1}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check with an example: $2\,100\,000$ sum, $10\%$, two years. $X=\frac{2\,100\,000\cdot1.21}{2.1}=1\,210\,000$. The table: in the first year the debt reached $2\,310\,000$, and after the payment $1\,100\,000$ was left; in the second year it became $1\,210\,000$ and was fully repaid. How much was overpaid?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$X=\frac{2\,100\,000\cdot1.21}{2.1}=1\,210\,000$`,
              color: BLUE,
            },
            { type: 'write', text: r`1: $2\,310\,000-1\,210\,000=1\,100\,000$` },
            { type: 'write', text: r`2: $1\,210\,000-1\,210\,000=0$ ✓`, color: GREEN },
          ],
          check: {
            question: r`What is the overpayment on this loan (total paid minus the loan)?`,
            choices: [r`$320\,000$`, r`$210\,000$`, r`$420\,000$`, r`$110\,000$`],
            answerIndex: 0,
            explanation: r`$2\cdot1\,210\,000-2\,100\,000=2\,420\,000-2\,100\,000=320\,000$ sum.`,
          },
        },
      ],
    },
    /* 6. differentiated (theorem) */
    {
      materialLatex: r`\begin{definition}
In a loan with \textbf{differentiated} payments, a debt $S$ is taken for $n$ periods; at the start of each period the debt increases by $r\%$, a payment is made at the end of the period, and each time the debt decreases by the \emph{same} amount $\frac{S}{n}$.
\end{definition}
\begin{theorem}
The total payment is
\[P=S\left(1+\frac{r(n+1)}{200}\right),\qquad \text{overpayment } \frac{S\,r(n+1)}{200}.\]
\end{theorem}
\begin{proof}
The remaining debts $S,\ \frac{n-1}{n}S,\ \dots,\ \frac1nS$ form an arithmetic sequence. Each period's payment $=\frac{S}{n}+\frac{r}{100}\cdot(\text{current debt})$. The sum of the interest payments:
\[\frac{r}{100}\cdot\frac{S}{n}\,(n+(n-1)+\dots+1)=\frac{r}{100}\cdot\frac{S}{n}\cdot\frac{n(n+1)}{2}=\frac{S\,r(n+1)}{200}.\]
\end{proof}
\begin{example}
$3\,000\,000$ sum, $10\%$ per year, $3$ years. Payments: $1\,000\,000+300\,000$, $1\,000\,000+200\,000$, $1\,000\,000+100\,000$; total $3\,600\,000=3\,000\,000\left(1+\frac{10\cdot4}{200}\right)$.
\end{example}`,
      steps: [
        {
          say: r`The second scheme is differentiated payments. Here the principal is repaid in equal parts: $\frac{S}{n}$ each time, plus the interest on the current debt. Example: three million, $10\%$, three years. Each year one million of principal, and interest on the remaining debt: three hundred thousand, two hundred thousand, one hundred thousand.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$S=3\,000\,000$, $r=10\%$, $n=3$`, color: BLUE },
            { type: 'write', text: r`1: $1\,000\,000+300\,000=1\,300\,000$` },
            { type: 'write', text: r`2: $1\,000\,000+200\,000=1\,200\,000$` },
            { type: 'write', text: r`3: $1\,000\,000+100\,000=1\,100\,000$` },
            { type: 'write', text: r`Total: $3\,600\,000$`, color: GREEN },
          ],
        },
        {
          say: r`In general the remaining debts $S$, $\frac{n-1}{n}S$, ..., $\frac{1}{n}S$ form an arithmetic sequence. We add up the interest: the sum of the numbers from $1$ to $n$ is $\frac{n(n+1)}{2}$. The result is a really neat formula.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Balances: $S,\ \frac{n-1}{n}S,\ \dots,\ \frac1nS$` },
            {
              type: 'formula',
              latex: r`\frac{r}{100}\cdot\frac{S}{n}\cdot\frac{n(n+1)}{2}=\frac{S\,r(n+1)}{200}`,
            },
            { type: 'formula', latex: r`P=S\left(1+\frac{r(n+1)}{200}\right)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Let's check the formula: $3\,000\,000\cdot\left(1+\frac{10\cdot4}{200}\right)=3\,000\,000\cdot1.2=3\,600\,000$ — the same as the table. Notice that differentiated payments get smaller, and the first one is the largest. Question: $6\,000\,000$ sum, $6$ months, $2\%$ per month — how much is paid in total?`,
          board: [{ type: 'write', text: r`$3\,000\,000\cdot1.2=3\,600\,000$ ✓`, color: GREEN }],
          check: {
            question: r`A loan of $6\,000\,000$ sum is taken for $6$ months; each month the debt increases by $2\%$, and the payments are differentiated. How much is paid in total?`,
            choices: [r`$6\,420\,000$`, r`$6\,720\,000$`, r`$6\,360\,000$`, r`$6\,120\,000$`],
            answerIndex: 0,
            explanation: r`$\frac{6\,000\,000\cdot2\cdot7}{200}=420\,000$, total $6\,420\,000$ sum.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$5\,000\,000$ sum is deposited for $2$ years at $20\%$ compound interest per year. How much will there be at the end?
\end{example}
\begin{solution}
$5\,000\,000\cdot1.2^2=5\,000\,000\cdot1.44=7\,200\,000$ sum (with simple interest it would be $7\,000\,000$).
\end{solution}
\begin{example}
A deposit of $500\,000$ sum grew to $720\,000$ sum in $2$ years with compound interest. Find the annual rate.
\end{example}
\begin{solution}
$b^2=\frac{720\,000}{500\,000}=1.44$, $b=1.2$, $p=20\%$.
\end{solution}
\begin{example}
A loan of $2\,200\,000$ sum is taken for $2$ years at $20\%$ per year, repaid in two equal payments. Find the annual payment and the overpayment.
\end{example}
\begin{solution}
$X=\frac{2\,200\,000\cdot1.44}{2.2}=1\,440\,000$. Overpayment: $2\cdot1\,440\,000-2\,200\,000=680\,000$ sum.
\end{solution}
\begin{example}[exam level]
A loan is taken for $15$ months. At the start of each month the debt increases by $r\%$, a payment is made at the end of the month, and the debt decreases by the same amount every month. The total paid is $24\%$ more than the loan. Find $r$.
\end{example}
\begin{solution}
Overpayment $\frac{S\,r(n+1)}{200}=\frac{S\cdot r\cdot16}{200}=0.08\,rS$. By the condition $0.08\,rS=0.24\,S$, $r=3$.
\end{solution}`,
      steps: [
        {
          say: r`On to examples. The first is easy: five million, $20\%$, two years. The multiplier is $1.2$, and its square is $1.44$. The result is seven million two hundred thousand. With simple interest it would be seven million — the difference comes from interest on interest.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $S=5\,000\,000$, $p=20$, $n=2$`, color: BLUE },
            { type: 'write', text: r`$S_2=5\,000\,000\cdot1.2^2=5\,000\,000\cdot1.44$` },
            { type: 'write', text: r`$S_2=7\,200\,000$`, color: GREEN },
          ],
        },
        {
          say: r`The second is a reverse problem: five hundred thousand became seven hundred and twenty thousand in two years. Divide the final amount by the initial one: $1.44$. That's $b^2$, so $b=1.2$ and the rate is $20\%$. Don't forget the square root — it's not $44\%$!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $500\,000\cdot b^2=720\,000$`, color: BLUE },
            { type: 'write', text: r`$b^2=1.44$` },
            { type: 'write', text: r`$b=1.2 \Rightarrow p=20\%$`, color: GREEN },
          ],
          check: {
            question: r`A deposit of $400\,000$ sum grew to $484\,000$ sum in $2$ years with compound interest. What is the annual rate?`,
            choices: [r`$10\%$`, r`$21\%$`, r`$11\%$`, r`$12\%$`],
            answerIndex: 0,
            explanation: r`$b^2=\frac{484\,000}{400\,000}=1.21$, $b=1.1$, $p=10\%$.`,
          },
        },
        {
          say: r`The third is an annuity: two million two hundred thousand, $20\%$, two equal payments. Formula: $X=\frac{Sb^2}{b+1}$. We calculate and, of course, check with a table: in the first year the debt grows to two million six hundred and forty thousand.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $S=2\,200\,000$, $b=1.2$`, color: BLUE },
            { type: 'write', text: r`$X=\frac{2\,200\,000\cdot1.44}{2.2}=1\,440\,000$` },
            { type: 'write', text: r`1: $2\,640\,000-1\,440\,000=1\,200\,000$` },
            { type: 'write', text: r`2: $1\,440\,000-1\,440\,000=0$ ✓` },
            { type: 'write', text: r`Overpaid: $2\,880\,000-2\,200\,000=680\,000$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Now exam level — similar to the "economic" problem in the National Certificate. A loan for $15$ months, differentiated payments, and the total paid is $24\%$ more than the loan. Find the rate. The amount is unknown — but we don't even need it, because $S$ cancels.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $n=15$, overpayment $=0.24\,S$`, color: BLUE },
            {
              type: 'write',
              text: r`$\frac{S\,r(n+1)}{200}=\frac{S\cdot r\cdot16}{200}=0.08\,rS$`,
            },
          ],
        },
        {
          say: r`The equation: $0.08\,rS=0.24\,S$. Divide both sides by $S$ — $r=3$. So the monthly rate is $3\%$. In problems like this, don't panic if you forget the formula: writing out the balances and adding the interest as an arithmetic series always works.`,
          board: [
            { type: 'write', text: r`$0.08\,rS=0.24\,S$` },
            { type: 'write', text: r`$r=3$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Under the same scheme a loan is taken for $9$ months at $2\%$ per month. By what percentage does the total paid exceed the loan?`,
            choices: [r`$10\%$`, r`$18\%$`, r`$9\%$`, r`$20\%$`],
            answerIndex: 0,
            explanation: r`$\frac{r(n+1)}{200}=\frac{2\cdot10}{200}=0.1$, that is $10\%$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[Mistake 1]
Using $p\cdot n$ instead of compound interest: $20\%$ for $2$ years is not $\times1.4$ but $\times1.44$.
\end{remark}
\begin{remark}[Mistake 2]
Thinking that $+p\%$ and $-p\%$ cancel out: $1.2\cdot0.8=0.96\ne1$.
\end{remark}
\begin{remark}[Mistake 3]
Subtracting the percentage when finding the initial amount. If an amount became $1\,200\,000$ after one year at $20\%$, it was not $1\,200\,000\cdot0.8=960\,000$ at the start but $1\,200\,000:1.2=1\,000\,000$.
\end{remark}
\begin{remark}[Mistake 4]
Calculating loan interest each year on the original debt. Interest is always charged on the \emph{current} debt.
\end{remark}`,
      steps: [
        {
          say: r`Common mistakes. First: simply adding the percentages with compound interest — $20\%$ for two years is not $40\%$ but $44\%$. Second: plus twenty and minus twenty percent do not cancel out. The third is the most common: subtracting the percentage when finding the initial amount.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$S\cdot1.4$ ✗ $\quad S\cdot1.2^2=S\cdot1.44$ ✓`, color: RED },
            { type: 'write', text: r`$1.2\cdot0.8=1$ ✗ $\quad =0.96$ ✓`, color: RED },
            { type: 'write', text: r`$1\,200\,000\cdot0.8=960\,000$ ✗`, color: RED },
            { type: 'write', text: r`$1\,200\,000:1.2=1\,000\,000$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`The fourth mistake is about loans: calculating the interest each year on the original debt. The bank always charges interest on the present, current debt — that's why you must write the debt year by year. Now a final check.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Interest is on the current debt!', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$S \to Sb-X \to (Sb-X)b-X \to \dots$`, color: GREEN },
          ],
          check: {
            question: r`A deposit at $10\%$ compound interest per year grew to $1\,650\,000$ sum in one year. How much was deposited at the start?`,
            choices: [r`$1\,500\,000$`, r`$1\,485\,000$`, r`$1\,600\,000$`, r`$1\,515\,000$`],
            answerIndex: 0,
            explanation: r`$1\,650\,000:1.1=1\,500\,000$. $1\,485\,000$ is the wrong answer obtained by subtracting the percentage.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item A percentage change is a multiplication: $+p\% \to \times\left(1+\frac{p}{100}\right)$, $-p\% \to \times\left(1-\frac{p}{100}\right)$.
\item Simple interest: $S\left(1+\frac{pn}{100}\right)$; compound interest: $S\,b^n$, $b=1+\frac{p}{100}$.
\item Annuity: $X=\frac{S\,b^n(b-1)}{b^n-1}$; for $n=2$, $X=\frac{Sb^2}{b+1}$.
\item Differentiated: total payment $S\left(1+\frac{r(n+1)}{200}\right)$.
\item Plan: write the debt (amount) period by period, then form an equation.
\end{itemize}`,
      steps: [
        {
          say: r`Let's sum up. A percentage is a multiplier. With compound interest the amounts form a geometric sequence. In an annuity loan the payments are equal and the formula comes from the sum of a geometric series, while in a differentiated loan the interest payments form an arithmetic sequence.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`Compound interest: $S_n=S\,b^n$, $\ b=1+\frac{p}{100}$` },
            { type: 'write', text: r`Annuity: $X=\frac{S\,b^2}{b+1}$ ($n=2$)` },
            { type: 'write', text: r`Differentiated: $P=S\left(1+\frac{r(n+1)}{200}\right)$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`And the most important plan is even stronger than the formulas: write the debt or deposit period by period, then form an equation from the condition. Do that, and any financial problem in the National Certificate will be under your control. This knowledge will also help with your own personal finances. Good luck!`,
          board: [
            { type: 'write', text: 'period by period → equation → answer', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
  ],
};
