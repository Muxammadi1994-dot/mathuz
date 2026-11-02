import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Digital SAT. Percentages: percent of a number, multipliers, percent change, reverse percent — golden lesson (exam preparation). */
export const lesson: GoldenLesson = {
  topicId: 'sat-psda-percent-t',
  locale: 'en',
  grade: null,
  plan: {
    title: 'Percentages (Digital SAT)',
    objectives: [
      'Convert between percents, decimals and fractions instantly',
      'Solve the three basic percent questions with part $= \\frac{p}{100} \\cdot$ whole',
      'Use multipliers $1 + \\frac{p}{100}$ and $1 - \\frac{p}{100}$ for increases and decreases, and combine successive changes',
      'Compute percent change with the correct base and recover an original value from a final one',
      'Avoid SAT traps: adding successive percents, "adding back" a discount, the wrong base, percentage points',
    ],
    prerequisites: [
      'Fractions and decimals',
      'Ratios and proportions',
      'Linear equations in one variable',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Recall: percent means "per hundred"',
        goal: 'Refresh conversions between percents, decimals and fractions',
        keyPoints: ['$p\\% = \\frac{p}{100}$', 'Move the decimal point two places'],
        exampleIdeas: [
          '$35\\% = 0.35$',
          '$0.08 = 8\\%$',
          '$\\frac{3}{4} = 75\\%$',
          '$0.4\\% = 0.004$',
        ],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Up 20%, down 20%: back to the start?',
        goal: 'A surprising price example shows that percents need careful bases',
        keyPoints: [
          'A percent is always a percent OF something',
          'The base changes after each step',
        ],
        exampleIdeas: ['$100 \\to 120 \\to 96$'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'The percent equation',
        goal: 'Define $p\\%$ of a number and solve the three basic question types',
        keyPoints: [
          'part $= \\frac{p}{100} \\cdot$ whole',
          '"of" means multiply, "is" means equals',
          'Find the part, the percent, or the whole',
        ],
        exampleIdeas: [
          '$30\\%$ of $80$ is $24$',
          '$18$ is $25\\%$ of $72$',
          '$15$ is $20\\%$ of $75$',
        ],
      },
      {
        id: 'multipliers',
        kind: 'method',
        title: 'Multipliers for increase and decrease',
        goal: 'Replace "find the percent, then add or subtract" by one multiplication',
        keyPoints: [
          'Increase by $p\\%$: multiply by $1 + \\frac{p}{100}$',
          'Decrease by $p\\%$: multiply by $1 - \\frac{p}{100}$',
        ],
        exampleIdeas: ['$80 \\cdot 1.25 = 100$', '$250 \\cdot 0.7 = 175$'],
      },
      {
        id: 'change',
        kind: 'theorem',
        title: 'Successive changes and percent change',
        goal: 'Combine changes by multiplying and compute percent change from the original value',
        keyPoints: [
          'Successive changes multiply: $1.2 \\cdot 0.8 = 0.96$',
          'Percent change $= \\frac{\\text{new} - \\text{old}}{\\text{old}} \\cdot 100\\%$',
          'The base is always the original value',
        ],
        exampleIdeas: [
          '$40 \\to 50$: $+25\\%$',
          '$50 \\to 40$: $-20\\%$',
          '$+25\\%$ then $-20\\%$: no change',
        ],
      },
      {
        id: 'reverse',
        kind: 'method',
        title: 'Reverse percent: finding the original',
        goal: 'Recover the original value by dividing by the multiplier',
        keyPoints: [
          'final $=$ original $\\cdot$ multiplier',
          'original $=$ final $\\div$ multiplier',
        ],
        exampleIdeas: [
          'after $25\\%$ off: $63 \\Rightarrow 84$',
          'with $8\\%$ tax: $54 \\Rightarrow 50$',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Worked examples: from easy to SAT-hard',
        goal: 'A ladder: percent of a number → percent change → successive changes → chains of percents → "greater than / less than"',
        keyPoints: [
          'Percent of a number',
          'Percent change',
          'Successive changes',
          'Percent of a percent',
          '"25% greater" versus "what percent less"',
          'Writing an expression',
        ],
        exampleIdeas: [
          '$35\\%$ of $240 = 84$',
          '$80 \\to 92$: $15\\%$',
          '$200 \\cdot 1.3 \\cdot 0.7 = 182$',
          '$x = 1.5y$, $y = 0.4z \\Rightarrow x = 60\\%$ of $z$',
          '$x = 1.25y \\Rightarrow y$ is $20\\%$ less than $x$',
          '$0.8 \\cdot 1.05p = 0.84p$',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'SAT traps and typical mistakes',
        goal: 'See the classic percent errors and how to avoid them',
        keyPoints: [
          'Adding successive percents',
          'Reversing a discount by adding the percent back',
          'Using the new value as the base',
          'Percent versus percentage points',
        ],
        exampleIdeas: [
          '$63 \\cdot 1.25 \\ne 84$',
          '$4\\% \\to 5\\%$: one point, a $25\\%$ increase',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Summary',
        goal: 'Collect the percent toolkit',
        keyPoints: [
          'A percent is a fraction of a base, so $p\\%$ of a number is $\\frac{p}{100}$ times it, where "of" means multiply and "is" means equals.',
          'An increase by $p\\%$ multiplies by $1 + \\frac{p}{100}$ and a decrease by $1 - \\frac{p}{100}$, and successive changes multiply rather than add.',
          'Percent change is measured from the original value, and the original is found by dividing the final value by the multiplier, never by adding the percent back.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
\textbf{Percent} means "per hundred": $p\% = \frac{p}{100}$.
\end{definition}
To convert a percent to a decimal, move the decimal point two places to the left; to convert a decimal to a percent, move it two places to the right.
\begin{example}
$35\% = 0.35$, \quad $0.08 = 8\%$, \quad $\frac{3}{4} = 0.75 = 75\%$, \quad $0.4\% = 0.004$, \quad $150\% = 1.5$.
\end{example}`,
      steps: [
        {
          say: r`Welcome! Percent questions appear on every Digital SAT, often several times. The whole topic rests on one definition: percent means per hundred. So $35\%$ is 35 hundredths, the decimal 0.35.`,
          board: [
            { type: 'write', text: 'Percent = per hundred', color: BLUE },
            { type: 'formula', latex: r`p\% = \frac{p}{100}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Converting is just moving the decimal point two places. Percent to decimal — left; decimal to percent — right. Three quarters is 0.75, which is $75\%$. And percents can exceed 100: $150\%$ is 1.5.`,
          board: [
            { type: 'write', text: r`$35\% = 0.35$, $0.08 = 8\%$` },
            { type: 'write', text: r`$\frac{3}{4} = 0.75 = 75\%$, $150\% = 1.5$` },
          ],
        },
        {
          say: r`A tricky one. Small percents trip people up, because they forget that the percent sign itself means divide by 100. Write $0.4\%$ as a decimal.`,
          board: [{ type: 'write', text: r`$0.4\% = \ ?$`, color: RED }],
          check: {
            question: r`Which decimal is equal to $0.4\%$?`,
            choices: [r`$0.004$`, r`$0.04$`, r`$0.4$`, r`$4$`],
            answerIndex: 0,
            explanation: r`$0.4\% = \frac{0.4}{100} = 0.004$. The choice $0.4$ forgets to divide by $100$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
A jacket costs $100$ dollars. Its price rises by $20\%$, and then the new price falls by $20\%$. What is the final price?
\end{example}
\begin{solution}
After the increase: $100 + 20 = 120$. The decrease is $20\%$ of $120$, that is $24$: $120 - 24 = 96$ dollars. The price did \emph{not} return to $100$, because the second percent was taken of a larger base.
\end{solution}`,
      steps: [
        {
          say: r`A puzzle. A jacket costs 100 dollars. The price goes up $20\%$, then the new price goes down $20\%$. Most people say: back to 100. Let us check carefully.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$100$ dollars: $+20\%$, then $-20\%$`, color: BLUE },
            { type: 'write', text: 'back to 100?' },
          ],
        },
        {
          say: r`Up $20\%$: 120. Now $20\%$ of 120 is 24, not 20, so the price drops to 96. The lesson: a percent is always a percent OF something, and that base changes after each step. The SAT builds traps on exactly this.`,
          board: [
            { type: 'write', text: r`$100 + 20 = 120$` },
            { type: 'write', text: r`$20\%$ of $120 = 24$: $120 - 24 = 96$`, color: RED },
            { type: 'write', text: 'the base changes after each step!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{rule}[percent equation]
\[ \text{part} = \frac{p}{100} \cdot \text{whole}. \]
In word problems, "of" means multiply, "is" means equals, and "what" is the unknown.
\end{rule}
\begin{example}
Find the part: $30\%$ of $80$ is $0.3 \cdot 80 = 24$.
\end{example}
\begin{example}
Find the percent: $18$ is what percent of $72$? $\frac{18}{72} = 0.25 = 25\%$.
\end{example}
\begin{example}
Find the whole: $15$ is $20\%$ of what number? $0.2x = 15 \Rightarrow x = 75$.
\end{example}`,
      steps: [
        {
          say: r`The universal formula: part equals $p$ over 100 times the whole. And a translation trick that turns any sentence into an equation: "of" means times, "is" means equals, "what" is the unknown.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\text{part} = \frac{p}{100} \cdot \text{whole}` },
            { type: 'box', color: RED },
            { type: 'write', text: '"of" → ×, "is" → =, "what" → x', color: BLUE },
          ],
        },
        {
          say: r`Three question types, one formula. Find the part: $30\%$ of 80 is $0.3 \cdot 80 = 24$. Find the percent: 18 is what percent of 72 — divide, 18 over 72 is a quarter, $25\%$. Find the whole: 15 is $20\%$ of what — $0.2x = 15$, so $x = 75$.`,
          board: [
            { type: 'write', text: r`part: $0.3 \cdot 80 = 24$` },
            { type: 'write', text: r`percent: $\frac{18}{72} = 0.25 = 25\%$` },
            { type: 'write', text: r`whole: $0.2x = 15 \Rightarrow x = 75$`, color: GREEN },
          ],
        },
        {
          say: r`Your turn. Translate the sentence word by word: 45 is what percent of 180?`,
          board: [{ type: 'write', text: r`$45 = \frac{p}{100} \cdot 180$`, color: BLUE }],
          check: {
            question: r`$45$ is what percent of $180$?`,
            choices: [r`$25\%$`, r`$40\%$`, r`$4\%$`, r`$81\%$`],
            answerIndex: 0,
            explanation: r`$\frac{45}{180} = \frac{1}{4} = 0.25 = 25\%$. The choice $4\%$ inverts the division ($180 \div 45 = 4$).`,
          },
        },
      ],
    },
    /* 4. multipliers */
    {
      materialLatex: r`\begin{rule}[multipliers]
\begin{itemize}
\item Increasing a quantity by $p\%$ multiplies it by $1 + \frac{p}{100}$.
\item Decreasing a quantity by $p\%$ multiplies it by $1 - \frac{p}{100}$.
\end{itemize}
\end{rule}
\begin{proof}
$x + \frac{p}{100}x = \left(1 + \frac{p}{100}\right)x$ and $x - \frac{p}{100}x = \left(1 - \frac{p}{100}\right)x$.
\end{proof}
\begin{example}
$80$ increased by $25\%$: $80 \cdot 1.25 = 100$. \quad $250$ decreased by $30\%$: $250 \cdot 0.7 = 175$.
\end{example}`,
      steps: [
        {
          say: r`The most important time-saver of this lesson: multipliers. Increasing by $p\%$ is $x + \frac{p}{100}x$, which factors to $(1 + \frac{p}{100})x$. So instead of two steps, one multiplication. A decrease works the same way with a minus.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$+p\%$: $\times \left(1 + \frac{p}{100}\right)$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$-p\%$: $\times \left(1 - \frac{p}{100}\right)$`,
              color: BLUE,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Examples. 80 increased by $25\%$: $80 \cdot 1.25 = 100$. 250 decreased by $30\%$: we keep $70\%$, so $250 \cdot 0.7 = 175$. Think "what fraction remains", not "what is removed".`,
          board: [
            { type: 'write', text: r`$80 \xrightarrow{+25\%} 80 \cdot 1.25 = 100$` },
            { type: 'write', text: r`$250 \xrightarrow{-30\%} 250 \cdot 0.7 = 175$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Quick check — this exact question type appears in exponential models too. What multiplier represents a decrease of $6\%$?`,
          board: [{ type: 'write', text: r`$-6\%$: $\times\ ?$`, color: RED }],
          check: {
            question: r`Decreasing a quantity by $6\%$ is the same as multiplying it by which number?`,
            choices: [r`$0.94$`, r`$0.06$`, r`$1.06$`, r`$0.6$`],
            answerIndex: 0,
            explanation: r`$1 - \frac{6}{100} = 0.94$: $94\%$ of the quantity remains. Multiplying by $0.06$ would give only the amount removed.`,
          },
        },
      ],
    },
    /* 5. successive changes and percent change */
    {
      materialLatex: r`\begin{theorem}[successive changes]
Successive percent changes \textbf{multiply}: changing by $p\%$ and then by $q\%$ multiplies the original by $\left(1 + \frac{p}{100}\right)\left(1 + \frac{q}{100}\right)$ (use negative $p$, $q$ for decreases).
\end{theorem}
\begin{example}
$+20\%$ then $-20\%$: $1.2 \cdot 0.8 = 0.96$, a $4\%$ decrease overall.
\end{example}
\begin{definition}
\[ \text{percent change} = \frac{\text{new} - \text{old}}{\text{old}} \cdot 100\%. \]
The base is always the \textbf{original} (old) value.
\end{definition}
\begin{example}
From $40$ to $50$: $\frac{10}{40} = 25\%$ increase. From $50$ to $40$: $\frac{-10}{50} = -20\%$, a $20\%$ decrease. The same difference of $10$ gives different percents because the bases differ.
\end{example}`,
      steps: [
        {
          say: r`Back to the jacket, now with multipliers: up $20\%$ is times 1.2, down $20\%$ is times 0.8. Together: $1.2 \cdot 0.8 = 0.96$. So the final price is $96\%$ of the original — a $4\%$ loss. Successive changes multiply, they never add.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Successive changes MULTIPLY', color: BLUE },
            { type: 'write', text: r`$+20\%$, $-20\%$: $1.2 \cdot 0.8 = 0.96$` },
            { type: 'write', text: r`$96\%$ of the original: $4\%$ decrease`, color: GREEN },
          ],
        },
        {
          say: r`Now percent change. Divide the change by the ORIGINAL value. That one word "original" decides many SAT questions, so box it.`,
          board: [
            {
              type: 'formula',
              latex: r`\text{percent change} = \frac{\text{new} - \text{old}}{\text{old}} \cdot 100\%`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Watch the asymmetry. From 40 to 50 is a change of 10 on a base of 40: plus $25\%$. From 50 down to 40 is the same 10, but on a base of 50: minus $20\%$. Same difference, different percents.`,
          board: [
            { type: 'write', text: r`$40 \to 50$: $\frac{10}{40} = +25\%$` },
            { type: 'write', text: r`$50 \to 40$: $\frac{-10}{50} = -20\%$`, color: RED },
          ],
        },
        {
          say: r`Put both ideas together. Use multipliers, and then decide what the overall change is.`,
          board: [{ type: 'write', text: r`$+25\%$, then $-20\%$: overall?`, color: BLUE }],
          check: {
            question: r`A price is increased by $25\%$ and then the new price is decreased by $20\%$. What is the overall change?`,
            choices: ['No change', r`$5\%$ increase`, r`$5\%$ decrease`, r`$45\%$ increase`],
            answerIndex: 0,
            explanation: r`$1.25 \cdot 0.8 = 1$, so the final price equals the original. This matches the asymmetry above: $+25\%$ and $-20\%$ undo each other.`,
          },
        },
      ],
    },
    /* 6. reverse */
    {
      materialLatex: r`\begin{rule}[reverse percent]
If a quantity changed by a known percent, then final $=$ original $\cdot$ multiplier, so
\[ \text{original} = \frac{\text{final}}{\text{multiplier}}. \]
\end{rule}
\begin{example}
After a $25\%$ discount a shirt costs $63$ dollars. Then $0.75x = 63$ and $x = 84$ dollars. (Adding $25\%$ of $63$ gives $78.75$, which is wrong: the $25\%$ was taken of the original price.)
\end{example}
\begin{example}
A bill including $8\%$ tax is $54$ dollars. The price before tax is $54 \div 1.08 = 50$ dollars.
\end{example}`,
      steps: [
        {
          say: r`Reverse percent questions: we know the final value and want the original. After a $25\%$ discount a shirt costs 63 dollars. The sale price is $75\%$ of the original, so $0.75x = 63$ and $x = 84$ dollars.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`after $25\%$ off: $63$ dollars. Original?`, color: BLUE },
            { type: 'write', text: r`$0.75x = 63$` },
            { type: 'write', text: r`$x = 63 \div 0.75 = 84$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`The classic wrong move: add $25\%$ of 63 back and get 78.75. Check it: $25\%$ off 78.75 is not 63. The discount was $25\%$ of the ORIGINAL, so divide by the multiplier. Same with tax: a bill of 54 dollars including $8\%$ tax means a price of $54 \div 1.08 = 50$.`,
          board: [
            { type: 'write', text: r`$63 \cdot 1.25 = 78.75$ ✗`, color: RED },
            { type: 'write', text: r`original $=$ final $\div$ multiplier`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`tax $8\%$: $54 \div 1.08 = 50$` },
          ],
        },
        {
          say: r`Your turn. An increase this time — what is the multiplier, and what do you divide?`,
          board: [{ type: 'write', text: r`after $+20\%$: $1560$. Before?`, color: BLUE }],
          check: {
            question: r`After a $20\%$ increase, a town's population is $1560$. What was the population before the increase?`,
            choices: [r`$1300$`, r`$1248$`, r`$1872$`, r`$1540$`],
            answerIndex: 0,
            explanation: r`$1.2x = 1560$, so $x = 1300$. Check: $1300 \cdot 1.2 = 1560$ ✓. The choice $1248 = 1560 \cdot 0.8$ subtracts $20\%$ of the wrong base.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$35\%$ of $240$ is $0.35 \cdot 240 = 84$.
\end{example}
\begin{example}
A price rises from $80$ to $92$ dollars. The percent increase is $\frac{12}{80} = 0.15 = 15\%$.
\end{example}
\begin{example}
A $200$-dollar item is marked up $30\%$ and then discounted $30\%$: $200 \cdot 1.3 \cdot 0.7 = 182$ dollars.
\end{example}
\begin{example}[percent of a percent]
If $x$ is $150\%$ of $y$ and $y$ is $40\%$ of $z$, then $x = 1.5 \cdot 0.4\,z = 0.6z$: $x$ is $60\%$ of $z$.
\end{example}
\begin{example}[SAT hard]
$x$ is $25\%$ greater than $y$. Then $x = 1.25y$, so $y = \frac{x}{1.25} = 0.8x$: $y$ is $20\%$ less than $x$ (not $25\%$).
\end{example}
\begin{example}[expression]
An item with price $p$ is discounted $20\%$, and then $5\%$ sales tax is added. The final cost is $1.05 \cdot 0.8p = 0.84p$.
\end{example}`,
      steps: [
        {
          say: r`The example ladder. First: $35\%$ of 240. As a decimal, $0.35 \cdot 240$. A mental shortcut: $10\%$ is 24, so $30\%$ is 72, and $5\%$ is 12. Together 84.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $35\%$ of $240$`, color: BLUE },
            { type: 'write', text: r`$10\% = 24$, $30\% = 72$, $5\% = 12$` },
            { type: 'write', text: r`$72 + 12 = 84$`, color: GREEN },
          ],
        },
        {
          say: r`Second: a price goes from 80 to 92 dollars. Percent change: the change 12 over the original 80. That is 0.15, a $15\%$ increase.`,
          board: [
            { type: 'write', text: r`2) $80 \to 92$`, color: BLUE },
            {
              type: 'write',
              text: r`$\frac{92 - 80}{80} = \frac{12}{80} = 0.15 = 15\%$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Third: a 200-dollar item is marked up $30\%$ and later discounted $30\%$. Multipliers: $200 \cdot 1.3 \cdot 0.7$. And $1.3 \cdot 0.7 = 0.91$, so the price is 182 dollars — lower than the start.`,
          board: [
            { type: 'write', text: r`3) $200$: $+30\%$, then $-30\%$`, color: BLUE },
            {
              type: 'write',
              text: r`$200 \cdot 1.3 \cdot 0.7 = 200 \cdot 0.91 = 182$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Fourth: chains of percents. If $x$ is $150\%$ of $y$ and $y$ is $40\%$ of $z$, then translate: $x = 1.5y$ and $y = 0.4z$. Substitute: $x = 0.6z$, so $x$ is $60\%$ of $z$. Try the next one yourself.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $x = 1.5y$, $y = 0.4z$`, color: BLUE },
            { type: 'write', text: r`$x = 1.5 \cdot 0.4z = 0.6z$` },
            { type: 'write', text: r`$x$ is $60\%$ of $z$`, color: GREEN },
          ],
          check: {
            question: r`If $a$ is $80\%$ of $b$ and $b$ is $125\%$ of $c$, then $a$ is what percent of $c$?`,
            choices: [r`$100\%$`, r`$105\%$`, r`$45\%$`, r`$205\%$`],
            answerIndex: 0,
            explanation: r`$a = 0.8b$ and $b = 1.25c$, so $a = 0.8 \cdot 1.25c = 1 \cdot c$. Thus $a$ is $100\%$ of $c$. Adding or subtracting the percents gives the trap answers.`,
          },
        },
        {
          say: r`SAT-hard: $x$ is $25\%$ greater than $y$. By what percent is $y$ less than $x$? Not $25\%$! Write $x = 1.25y$, then $y = \frac{x}{1.25} = 0.8x$. So $y$ is $20\%$ less than $x$ — the base is now $x$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $x$ is $25\%$ greater than $y$`, color: BLUE },
            { type: 'write', text: r`$x = 1.25y \Rightarrow y = \frac{x}{1.25} = 0.8x$` },
            { type: 'write', text: r`$y$ is $20\%$ less than $x$ (not $25\%$)`, color: RED },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`The number $m$ is $60\%$ greater than $n$. The number $n$ is what percent less than $m$?`,
            choices: [r`$37.5\%$`, r`$60\%$`, r`$40\%$`, r`$62.5\%$`],
            answerIndex: 0,
            explanation: r`$m = 1.6n$, so $n = \frac{m}{1.6} = 0.625m$. Hence $n$ is $1 - 0.625 = 0.375 = 37.5\%$ less than $m$. The choice $62.5\%$ is what $n$ IS of $m$, not how much less.`,
          },
        },
        {
          say: r`Last rung: the SAT also asks for expressions. An item with price $p$ gets a $20\%$ discount, then $5\%$ tax. Multiply the multipliers: $0.8 \cdot 1.05 = 0.84$, so the final cost is $0.84p$. If an answer choice says $0.85p$ — that is the adding trap.`,
          board: [
            { type: 'write', text: r`6) price $p$: $-20\%$, then $+5\%$ tax`, color: BLUE },
            { type: 'write', text: r`$p \cdot 0.8 \cdot 1.05 = 0.84p$`, color: GREEN },
            { type: 'write', text: r`not $(1 - 0.2 + 0.05)p = 0.85p$`, color: RED },
          ],
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[mistake 1: adding successive percents]
$+30\%$ then $-30\%$ is not "no change": $1.3 \cdot 0.7 = 0.91$, a $9\%$ decrease.
\end{remark}
\begin{remark}[mistake 2: adding the percent back]
To undo a $25\%$ discount, divide by $0.75$; do not multiply by $1.25$.
\end{remark}
\begin{remark}[mistake 3: the wrong base]
Percent change is measured from the \emph{original} value: $50 \to 40$ is a $20\%$ decrease, not $25\%$.
\end{remark}
\begin{remark}[mistake 4: percent versus percentage points]
An interest rate rising from $4\%$ to $5\%$ rises by $1$ \textbf{percentage point}, which is a $\frac{1}{4} = 25\%$ increase of the rate.
\end{remark}`,
      steps: [
        {
          say: r`The traps, all in one place. Trap one: adding percents — plus 30 then minus 30 is a $9\%$ loss. Trap two: undoing a discount by adding the percent back — divide by the multiplier instead. Trap three: the wrong base — always divide by the original value.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$+30\%, -30\%$: "no change" ✗ → $0.91$ ✓`, color: RED },
            { type: 'write', text: r`undo $-25\%$: $\times 1.25$ ✗ → $\div 0.75$ ✓`, color: RED },
            { type: 'write', text: r`$50 \to 40$: base $50$, $-20\%$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Trap four, a subtle one: percent versus percentage points. If an interest rate goes from $4\%$ to $5\%$, it went up by one percentage POINT — but as a percent change, that is 1 over 4, a $25\%$ increase. Read which one the question asks for.`,
          board: [
            { type: 'write', text: r`$4\% \to 5\%$: $+1$ percentage point` },
            { type: 'write', text: r`percent change: $\frac{5 - 4}{4} = 25\%$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Final check on the most expensive trap. A store's sale price is given; resist the urge to add the percent back.`,
          board: [{ type: 'write', text: r`$40\%$ off: $48$ dollars. Original?`, color: BLUE }],
          check: {
            question: r`After a $40\%$ discount, a pair of shoes costs $48$ dollars. What was the original price, in dollars?`,
            choices: [r`$80$`, r`$67.20$`, r`$120$`, r`$88$`],
            answerIndex: 0,
            explanation: r`The sale price is $60\%$ of the original: $0.6x = 48$, so $x = 80$. The choice $67.20 = 48 \cdot 1.4$ adds $40\%$ of the wrong base.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $p\% = \frac{p}{100}$; part $= \frac{p}{100} \cdot$ whole ("of" $\to \times$, "is" $\to =$).
\item Increase by $p\%$: $\times\left(1 + \frac{p}{100}\right)$; decrease: $\times\left(1 - \frac{p}{100}\right)$.
\item Successive changes multiply.
\item Percent change $= \frac{\text{new} - \text{old}}{\text{old}} \cdot 100\%$; the base is the original.
\item Original $=$ final $\div$ multiplier.
\end{itemize}
\textbf{Next topics:} percents reappear in exponential growth and decay models $P\left(1 \pm \frac{p}{100}\right)^t$ and in data analysis questions.`,
      steps: [
        {
          say: r`Let us sum up. Percent means per hundred: part equals $p$ over 100 times the whole. For changes, use multipliers: one plus or one minus the percent. Successive changes multiply — never add.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Summary', color: BLUE },
            { type: 'write', text: r`part $= \frac{p}{100} \cdot$ whole` },
            {
              type: 'write',
              text: r`$\pm p\%$: $\times \left(1 \pm \frac{p}{100}\right)$; changes multiply`,
            },
          ],
        },
        {
          say: r`Percent change is always measured from the original value, and to find the original, divide the final value by the multiplier. These multipliers come back in exponential models. Great job — now go crush the practice set!`,
          board: [
            { type: 'formula', latex: r`\frac{\text{new} - \text{old}}{\text{old}} \cdot 100\%` },
            { type: 'write', text: r`original $=$ final $\div$ multiplier`, color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
