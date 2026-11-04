import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 8-sinf. Tushuncha darsi: Viet teoremasi va unga teskari teorema — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s2',
  conceptId: 'g8-vieta',
  locale: 'uz',
  grade: 8,
  plan: {
    title: 'Viet teoremasi',
    objectives: [
      "Kvadrat tenglama ildizlarining yig'indisi va ko'paytmasini koeffitsiyentlar orqali ifodalay oladi",
      'Viet teoremasini ildizlar formulasidan isbotlay oladi',
      'Teskari teorema yordamida ildizlarni og‘zaki topa oladi va berilgan ildizlar bo‘yicha tenglama tuza oladi',
      'Ildizlarning simmetrik ifodalarini (x₁² + x₂², 1/x₁ + 1/x₂) tenglamani yechmasdan hisoblay oladi',
      "Viet teoremasini qo'llashdan oldin D ≥ 0 ekanini tekshiradi",
    ],
    prerequisites: [
      'Kvadrat tenglama, diskriminant, ildizlar formulasi',
      "Qisqa ko'paytirish formulalari",
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: ildizlar formulasi',
        goal: 'Diskriminant va ildizlar formulasini yangilash',
        keyPoints: ['D = b² − 4ac', 'x = (−b ± √D)/(2a)'],
        exampleIdeas: ['x² − 5x + 6 = 0 → 2; 3', 'x² − 7x + 10 = 0'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Yechmasdan bilish mumkinmi?',
        goal: "Ildizlar «xunuk» bo'lsa ham ularning yig'indisi va ko'paytmasi chiroyli bo'lishini ko'rsatish",
        keyPoints: ['3x² − 11x + 2 = 0: ildizlar (11 ± √97)/6', 'Yig‘indisi esa 11/3'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Qonuniyatni topamiz',
        goal: 'Jadval yordamida yig‘indi = −p, ko‘paytma = q ekanini payqash',
        keyPoints: ['x² − 5x + 6: 2 va 3', 'x² + x − 12: 3 va −4', 'x² − 9x + 20: 4 va 5'],
        exampleIdeas: ['x² − 10x + 21 = 0'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Viet teoremasi va uning isboti',
        goal: 'Keltirilgan va umumiy kvadrat tenglama uchun teoremani isbotlash; teskari teorema',
        keyPoints: [
          'x² + px + q = 0: x₁ + x₂ = −p, x₁x₂ = q',
          'ax² + bx + c = 0: x₁ + x₂ = −b/a, x₁x₂ = c/a',
          'Isbot: formulalarni qo‘shish va ko‘paytirish',
          'Teskari teorema',
        ],
        exampleIdeas: ['2x² − 7x + 3: 7/2 va 3/2'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Uch asosiy qo‘llanish',
        goal: 'Ildizlarni tanlash, tenglama tuzish va ishoralar tahlili',
        keyPoints: [
          'q ning bo‘luvchilaridan tanlash',
          'q > 0 — ishoralar bir xil, q < 0 — har xil',
          'Ildizlar bo‘yicha tenglama: x² − (x₁ + x₂)x + x₁x₂ = 0',
        ],
        exampleIdeas: ['2 va −5 → x² + 3x − 10 = 0', '4 va −1 → x² − 3x − 4 = 0'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Og‘zaki yechish → simmetrik ifodalar → noma‘lum koeffitsiyent → parametr',
        keyPoints: [
          'x² − 9x + 14 = 0',
          'x² + 2x − 15 = 0',
          'x² − 6x + 4 = 0: x₁² + x₂², 1/x₁ + 1/x₂',
          'x² + px − 12 = 0, x₁ = 3',
          'x² + px + 6 = 0, x₁² + x₂² = 13',
        ],
        exampleIdeas: ['2; 7', '3; −5', '28 va 3/2', 'x₂ = −4, p = 1', 'p = ±5'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Ishora, a ga bo‘lish va D < 0 bilan bog‘liq xatolar',
        keyPoints: [
          'x₁ + x₂ = p deb yozish',
          'a ≠ 1 bo‘lganda a ga bo‘lishni unutish',
          'D < 0 bo‘lganda teoremani qo‘llash',
        ],
        exampleIdeas: ['x² + 2x + 5: x₁² + x₂² = −6 ?!', '3x² + 6x − 9 = 0'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Teoremani jamlash',
        keyPoints: [
          'x² + px + q = 0 da x₁ + x₂ = −p, x₁x₂ = q; umumiy holda −b/a va c/a.',
          "Teskari teorema ildizlarni og'zaki topishga va tenglama tuzishga imkon beradi.",
          'Teoremani faqat D ≥ 0 bo‘lganda qo‘llaymiz.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`$ax^2 + bx + c = 0$ ($a \ne 0$) tenglama uchun $D = b^2 - 4ac$. $D \ge 0$ bo'lsa,
\[ x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}. \]
$a = 1$ bo'lgan tenglama \textbf{keltirilgan kvadrat tenglama} deyiladi va odatda $x^2 + px + q = 0$ ko'rinishida yoziladi.
\begin{example}
$x^2 - 5x + 6 = 0$: $D = 25 - 24 = 1$, $x = \frac{5 \pm 1}{2}$, $x_1 = 3$, $x_2 = 2$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun kvadrat tenglama ildizlari haqidagi go'zal teoremani o'rganamiz — uni fransuz matematigi Fransua Viet kashf qilgan. Avval o'tgan darsni eslaylik: diskriminant va ildizlar formulasi.`,
          board: [
            { type: 'write', text: 'Kvadrat tenglama', color: BLUE },
            { type: 'formula', latex: r`ax^2 + bx + c = 0,\quad D = b^2 - 4ac` },
            { type: 'formula', latex: r`x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}` },
          ],
        },
        {
          say: r`Bosh koeffitsiyenti bir bo'lgan tenglama keltirilgan tenglama deyiladi va iks kvadrat qo'shuv p iks qo'shuv q deb yoziladi. Masalan, iks kvadrat ayiruv besh iks qo'shuv olti: D — bir, ildizlar uch va ikki.`,
          board: [
            { type: 'write', text: r`Keltirilgan: $x^2 + px + q = 0$`, color: BLUE },
            { type: 'write', text: r`$x^2 - 5x + 6 = 0$: $\ D = 1$, $\ x = \frac{5 \pm 1}{2}$` },
            { type: 'write', text: r`$x_1 = 3$, $\ x_2 = 2$`, color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks kvadrat ayiruv yetti iks qo'shuv o'n teng nol tenglamaning ildizlarini formula bilan toping.`,
          board: [{ type: 'write', text: r`$x^2 - 7x + 10 = 0$`, color: RED }],
          check: {
            question: r`$x^2 - 7x + 10 = 0$ tenglamaning ildizlari:`,
            choices: [r`$2$ va $5$`, r`$-2$ va $-5$`, r`$1$ va $10$`, r`$3$ va $4$`],
            answerIndex: 0,
            explanation: r`$D = 49 - 40 = 9$, $x = \frac{7 \pm 3}{2}$: $5$ va $2$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
$3x^2 - 11x + 2 = 0$ tenglama ildizlarining yig'indisi va ko'paytmasini toping.
\end{example}
Formula bo'yicha: $D = 121 - 24 = 97$, $\ x_{1,2} = \frac{11 \pm \sqrt{97}}{6}$. Ildizlarning o'zi «xunuk», lekin ularni qo'shsak, ildizlar yo'qoladi:
\[ x_1 + x_2 = \frac{11 + \sqrt{97}}{6} + \frac{11 - \sqrt{97}}{6} = \frac{22}{6} = \frac{11}{3}. \]
Javob tenglama koeffitsiyentlari $11$ va $3$ dan iborat! Tasodifmi? Balki yig'indi va ko'paytmani tenglamani yechmasdan ham topish mumkindir?`,
      steps: [
        {
          say: r`Endi qiziq savol. Uch iks kvadrat ayiruv o'n bir iks qo'shuv ikki teng nol. Ildizlarning yig'indisi nechaga teng? Formula bilan yechsak, ildiz ostida to'qson yetti chiqadi — ildizlar juda noqulay.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3x^2 - 11x + 2 = 0$`, color: BLUE },
            { type: 'write', text: r`$D = 121 - 24 = 97$` },
            { type: 'formula', latex: r`x_{1,2} = \frac{11 \pm \sqrt{97}}{6}` },
          ],
        },
        {
          say: r`Lekin ularni qo'shsak, ildiz ostidagi qismlar bir-birini yo'qotadi va o'n bir bo'lingan uch qoladi. Qarang: bu tenglamaning o'z koeffitsiyentlari — o'n bir va uch! Tasodifmi? Nima deb o'ylaysiz, yig'indini tenglamani yechmasdan ham bilsa bo'ladimi?`,
          board: [
            { type: 'formula', latex: r`x_1 + x_2 = \frac{22}{6} = \frac{11}{3}` },
            { type: 'write', text: 'Koeffitsiyentlar 11 va 3 — tasodifmi?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Bir nechta keltirilgan tenglamani yechib, ildizlarning yig'indisi va ko'paytmasini koeffitsiyentlar bilan solishtiramiz:
\begin{center}
\begin{tabular}{ccc}
tenglama & ildizlar & yig'indi; ko'paytma \\
$x^2 - 5x + 6 = 0$ & $2;\ 3$ & $5;\ 6$ \\
$x^2 + x - 12 = 0$ & $3;\ -4$ & $-1;\ -12$ \\
$x^2 - 9x + 20 = 0$ & $4;\ 5$ & $9;\ 20$
\end{tabular}
\end{center}
Har safar ildizlar yig'indisi $x$ oldidagi koeffitsiyentga \emph{qarama-qarshi} son, ko'paytmasi esa ozod hadga teng chiqdi.`,
      steps: [
        {
          say: r`Keling, qonuniyatni o'zimiz topamiz. Uchta tenglamani olamiz va har birida ildizlarning yig'indisi va ko'paytmasini hisoblaymiz. Birinchisi: ildizlar ikki va uch, yig'indi besh, ko'paytma olti. Tenglamada esa minus besh va olti turibdi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 - 5x + 6$: $\ 2;\ 3$ $\to$ yig'. $5$, ko'p. $6$` },
            { type: 'write', text: r`$x^2 + x - 12$: $\ 3;\ -4$ $\to$ yig'. $-1$, ko'p. $-12$` },
            { type: 'write', text: r`$x^2 - 9x + 20$: $\ 4;\ 5$ $\to$ yig'. $9$, ko'p. $20$` },
          ],
        },
        {
          say: r`Jadvalga qarang. Ikkinchi tenglamada iks oldida plyus bir, yig'indi esa minus bir. Uchinchida minus to'qqiz, yig'indi plyus to'qqiz. Ko'paytma esa har doim ozod hadning o'zi. Demak: yig'indi — p ga qarama-qarshi son, ko'paytma — q.`,
          board: [
            { type: 'write', text: r`Yig'indi $= -p$`, color: RED },
            { type: 'write', text: r`Ko'paytma $= q$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi qonuniyatni sinab ko'ring. Iks kvadrat ayiruv o'n iks qo'shuv yigirma bir teng nol. Ildizlari uch va yetti. Yig'indi va ko'paytma qanday?`,
          board: [{ type: 'write', text: r`$x^2 - 10x + 21 = 0$: $\ 3;\ 7$`, color: RED }],
          check: {
            question: r`$x^2 - 10x + 21 = 0$ ildizlarining yig'indisi va ko'paytmasi:`,
            choices: [r`$-10$ va $21$`, r`$10$ va $21$`, r`$10$ va $-21$`, r`$21$ va $10$`],
            answerIndex: 1,
            explanation: r`$3 + 7 = 10 = -(-10)$, $\ 3 \cdot 7 = 21$ — qonuniyat bajarildi.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[Viet teoremasi]
Agar $x_1$ va $x_2$ — $x^2 + px + q = 0$ keltirilgan kvadrat tenglamaning ildizlari bo'lsa, u holda
\[ x_1 + x_2 = -p, \qquad x_1 x_2 = q. \]
Umumiy holda $ax^2 + bx + c = 0$ ($a \ne 0$, $D \ge 0$) uchun:
\[ x_1 + x_2 = -\frac{b}{a}, \qquad x_1 x_2 = \frac{c}{a}. \]
\end{theorem}
\begin{proof}
$x_1 = \frac{-b + \sqrt{D}}{2a}$, $x_2 = \frac{-b - \sqrt{D}}{2a}$. Qo'shamiz:
\[ x_1 + x_2 = \frac{-2b}{2a} = -\frac{b}{a}. \]
Ko'paytiramiz (kvadratlar ayirmasi):
\[ x_1 x_2 = \frac{(-b)^2 - (\sqrt{D})^2}{4a^2} = \frac{b^2 - (b^2 - 4ac)}{4a^2} = \frac{4ac}{4a^2} = \frac{c}{a}. \]
$a = 1$ da $-\frac{b}{a} = -p$, $\frac{c}{a} = q$. ($D = 0$ bo'lsa, $x_1 = x_2$ deb hisoblanadi.)
\end{proof}
\begin{theorem}[teskari teorema]
Agar $m + n = -p$ va $mn = q$ bo'lsa, $m$ va $n$ sonlari $x^2 + px + q = 0$ tenglamaning ildizlari bo'ladi.
\end{theorem}
Haqiqatan, $(x - m)(x - n) = x^2 - (m + n)x + mn = x^2 + px + q$.`,
      steps: [
        {
          say: r`Endi topganimizni teorema qilib yozamiz. Keltirilgan kvadrat tenglama ildizlarining yig'indisi qarama-qarshi ishora bilan olingan ikkinchi koeffitsiyentga, ko'paytmasi esa ozod hadga teng. Umumiy holda esa a ga bo'linadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Viet teoremasi', color: BLUE },
            { type: 'formula', latex: r`x^2 + px + q = 0:\quad x_1 + x_2 = -p,\ \ x_1 x_2 = q` },
            {
              type: 'formula',
              latex: r`ax^2 + bx + c = 0:\quad x_1 + x_2 = -\frac{b}{a},\ \ x_1 x_2 = \frac{c}{a}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Isbotlaymiz — bu juda oson. Ikki ildizni formula bo'yicha yozamiz va qo'shamiz. Ildiz D lar bir-birini yo'qotadi, minus ikki b bo'lingan ikki a qoladi, ya'ni minus b bo'lingan a.`,
          board: [
            {
              type: 'formula',
              latex: r`x_1 + x_2 = \frac{-b + \sqrt{D}}{2a} + \frac{-b - \sqrt{D}}{2a}`,
            },
            { type: 'formula', latex: r`= \frac{-2b}{2a} = -\frac{b}{a}` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi ko'paytiramiz. Suratda kvadratlar ayirmasi chiqadi: b kvadrat ayiruv D. D o'rniga b kvadrat ayiruv to'rt ac ni qo'ysak, to'rt ac qoladi. To'rt ac bo'lingan to'rt a kvadrat — c bo'lingan a. Teorema isbotlandi! Teskari teorema ham to'g'ri: yig'indisi minus p, ko'paytmasi q bo'lgan ikki son albatta ildizlar bo'ladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`x_1 x_2 = \frac{b^2 - D}{4a^2} = \frac{b^2 - b^2 + 4ac}{4a^2} = \frac{c}{a}`,
            },
            { type: 'underline', color: GREEN },
            { type: 'write', text: 'Teskari teorema:', color: BLUE },
            { type: 'write', text: r`$m + n = -p,\ mn = q \Rightarrow m, n$ — ildizlar` },
            { type: 'formula', latex: r`(x - m)(x - n) = x^2 - (m + n)x + mn` },
          ],
        },
        {
          say: r`Tekshiramiz. Ikki iks kvadrat ayiruv yetti iks qo'shuv uch teng nol. Bu yerda a — ikki, uni unutmang! Ildizlar yig'indisi va ko'paytmasi qanday?`,
          board: [{ type: 'write', text: r`$2x^2 - 7x + 3 = 0$`, color: RED }],
          check: {
            question: r`$2x^2 - 7x + 3 = 0$ uchun $x_1 + x_2$ va $x_1 x_2$:`,
            choices: [
              r`$7$ va $3$`,
              r`$-\frac{7}{2}$ va $\frac{3}{2}$`,
              r`$\frac{7}{2}$ va $\frac{3}{2}$`,
              r`$\frac{7}{2}$ va $3$`,
            ],
            answerIndex: 2,
            explanation: r`$x_1 + x_2 = -\frac{-7}{2} = \frac{7}{2}$, $x_1 x_2 = \frac{3}{2}$ (ildizlar $3$ va $\frac{1}{2}$).`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[ildizlarni tanlash]
$x^2 + px + q = 0$ da ko'paytmasi $q$, yig'indisi $-p$ bo'lgan ikki sonni izlaymiz:
\begin{enumerate}
\item $q$ ning bo'luvchilari juftlarini yozamiz.
\item $q > 0$ bo'lsa, ildizlar bir xil ishorali (ishorasi $-p$ niki bilan bir xil); $q < 0$ bo'lsa — har xil ishorali.
\item Yig'indisi $-p$ ga teng juftni tanlaymiz.
\end{enumerate}
\end{rule}
\begin{rule}[ildizlar bo'yicha tenglama tuzish]
Ildizlari $x_1$ va $x_2$ bo'lgan keltirilgan kvadrat tenglama:
\[ x^2 - (x_1 + x_2)\,x + x_1 x_2 = 0. \]
\end{rule}
\begin{example}
Ildizlari $2$ va $-5$: $x_1 + x_2 = -3$, $x_1 x_2 = -10$, tenglama $x^2 + 3x - 10 = 0$.
\end{example}`,
      steps: [
        {
          say: r`Teoremaning birinchi qo'llanishi — ildizlarni og'zaki topish. Ko'paytmasi q ga, yig'indisi minus p ga teng ikki sonni qidiramiz. Ishoralar haqida maslahat: q musbat bo'lsa, ikkala ildiz bir xil ishorali; q manfiy bo'lsa — har xil ishorali.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Ildizlarni tanlash', color: BLUE },
            { type: 'write', text: r`$x_1 x_2 = q$, $\ x_1 + x_2 = -p$` },
            { type: 'write', text: r`$q > 0$: ishoralar bir xil` },
            { type: 'write', text: r`$q < 0$: ishoralar har xil` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Ikkinchi qo'llanish — ildizlar bo'yicha tenglama tuzish. Ildizlar ikki va minus besh bo'lsin. Yig'indi — minus uch, ko'paytma — minus o'n. Tenglama: iks kvadrat minus yig'indi karra iks plyus ko'paytma, ya'ni iks kvadrat qo'shuv uch iks ayiruv o'n.`,
          board: [
            { type: 'formula', latex: r`x^2 - (x_1 + x_2)x + x_1 x_2 = 0` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$2$ va $-5$: yig'. $-3$, ko'p. $-10$` },
            { type: 'write', text: r`$x^2 + 3x - 10 = 0$`, color: GREEN },
          ],
        },
        {
          say: r`Endi siz: ildizlari to'rt va minus bir bo'lgan keltirilgan kvadrat tenglamani tuzing. Yig'indi oldidagi minusni unutmang!`,
          board: [{ type: 'write', text: r`Ildizlar: $4$ va $-1$`, color: RED }],
          check: {
            question: r`Ildizlari $4$ va $-1$ bo'lgan keltirilgan kvadrat tenglama:`,
            choices: [
              r`$x^2 + 3x - 4 = 0$`,
              r`$x^2 - 3x - 4 = 0$`,
              r`$x^2 - 3x + 4 = 0$`,
              r`$x^2 + 5x + 4 = 0$`,
            ],
            answerIndex: 1,
            explanation: r`$x_1 + x_2 = 3$, $x_1 x_2 = -4$: $x^2 - 3x - 4 = 0$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$x^2 - 9x + 14 = 0$ va $x^2 + 2x - 15 = 0$ ni og'zaki yeching.
\end{example}
\begin{solution}
Birinchisida $x_1 x_2 = 14$, $x_1 + x_2 = 9$: $2$ va $7$. Ikkinchisida $x_1 x_2 = -15$ (ishoralar har xil), $x_1 + x_2 = -2$: $3$ va $-5$.
\end{solution}
\begin{example}
$x^2 - 6x + 4 = 0$ tenglamani yechmasdan $x_1^2 + x_2^2$ va $\frac{1}{x_1} + \frac{1}{x_2}$ ni toping.
\end{example}
\begin{solution}
$D = 36 - 16 = 20 > 0$, ildizlar bor. $x_1 + x_2 = 6$, $x_1 x_2 = 4$.
\[ x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = 36 - 8 = 28, \qquad \frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 x_2} = \frac{6}{4} = \frac{3}{2}. \]
\end{solution}
\begin{example}
$x^2 + px - 12 = 0$ tenglamaning bir ildizi $3$ ga teng. Ikkinchi ildizni va $p$ ni toping.
\end{example}
\begin{solution}
$3 \cdot x_2 = -12$, $x_2 = -4$. $\ -p = 3 + (-4) = -1$, $p = 1$.
\end{solution}
\begin{example}[imtihon darajasi]
$x^2 + px + 6 = 0$ tenglamaning ildizlari uchun $x_1^2 + x_2^2 = 13$. $p$ ni toping.
\end{example}
\begin{solution}
$x_1^2 + x_2^2 = p^2 - 2 \cdot 6 = 13$, $p^2 = 25$, $p = \pm 5$. Tekshiruv: $D = 25 - 24 = 1 > 0$ — ikkala qiymat ham mos. Masalan, $p = -5$ da ildizlar $2$ va $3$: $4 + 9 = 13$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi og'zaki: iks kvadrat ayiruv to'qqiz iks qo'shuv o'n to'rt. Ko'paytmasi o'n to'rt, yig'indisi to'qqiz bo'lgan ikki son — ikki va yetti. Ikkinchisi: ko'paytmasi minus o'n besh, yig'indisi minus ikki. Ishoralar har xil — uch va minus besh.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $x^2 - 9x + 14 = 0$: $\ 2 \cdot 7 = 14$, $\ 2 + 7 = 9$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x_1 = 2$, $\ x_2 = 7$`, color: GREEN },
            {
              type: 'write',
              text: r`$x^2 + 2x - 15 = 0$: $\ 3 \cdot (-5) = -15$, $\ 3 - 5 = -2$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x_1 = 3$, $\ x_2 = -5$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — teoremaning eng kuchli qo'llanishi. Iks kvadrat ayiruv olti iks qo'shuv to'rt. Avval D ni tekshiramiz — yigirma, musbat, ildizlar bor. Iks birinchi kvadrat qo'shuv iks ikkinchi kvadrat — bu yig'indi kvadrati ayiruv ikki karra ko'paytma: o'ttiz olti ayiruv sakkiz, yigirma sakkiz.`,
          board: [
            { type: 'write', text: r`2) $x^2 - 6x + 4 = 0$, $\ D = 20 > 0$`, color: BLUE },
            { type: 'write', text: r`$x_1 + x_2 = 6$, $\ x_1 x_2 = 4$` },
            { type: 'formula', latex: r`x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = 36 - 8 = 28` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz: shu tenglama uchun bir bo'lingan iks birinchi qo'shuv bir bo'lingan iks ikkinchini toping. Kasrlarni umumiy maxrajga keltiring — surat va maxrajda nima chiqadi?`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 x_2} = \ ?`,
            },
          ],
          check: {
            question: r`$x^2 - 6x + 4 = 0$ uchun $\frac{1}{x_1} + \frac{1}{x_2}$ nechaga teng?`,
            choices: [r`$\frac{2}{3}$`, r`$\frac{3}{2}$`, r`$24$`, r`$-\frac{3}{2}$`],
            answerIndex: 1,
            explanation: r`$\frac{x_1 + x_2}{x_1 x_2} = \frac{6}{4} = \frac{3}{2}$.`,
          },
        },
        {
          say: r`Uchinchisi: iks kvadrat qo'shuv p iks ayiruv o'n ikki tenglamaning bir ildizi uch. Ikkinchi ildiz va p qanday? Ko'paytmadan boshlaymiz: uch karra iks ikkinchi teng minus o'n ikki, demak iks ikkinchi — minus to'rt. Yig'indi minus bir, demak p — bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $x^2 + px - 12 = 0$, $\ x_1 = 3$`, color: BLUE },
            { type: 'write', text: r`$3 \cdot x_2 = -12 \Rightarrow x_2 = -4$` },
            { type: 'write', text: r`$-p = 3 + (-4) = -1 \Rightarrow p = 1$`, color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Iks kvadrat qo'shuv p iks qo'shuv olti teng nol, ildizlar kvadratlarining yig'indisi o'n uch. Yig'indi minus p, ko'paytma olti. Kvadratlar yig'indisi — p kvadrat ayiruv o'n ikki. Tenglama tuzing va p ni toping. Oxirida D ni tekshirishni unutmang!`,
          board: [
            { type: 'write', text: r`4) $x^2 + px + 6 = 0$, $\ x_1^2 + x_2^2 = 13$`, color: BLUE },
            { type: 'write', text: r`$x_1^2 + x_2^2 = p^2 - 12 = 13$` },
          ],
          check: {
            question: r`$p$ ning qiymatlari qaysi?`,
            choices: [r`$p = 5$`, r`$p = \pm 5$`, r`$p = \pm 1$`, r`$p = 25$`],
            answerIndex: 1,
            explanation: r`$p^2 = 25$, $p = \pm 5$. $D = p^2 - 24 = 1 > 0$ — ikkala qiymat ham mos (masalan, ildizlar $2$ va $3$ yoki $-2$ va $-3$).`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Yig'indining ishorasini adashtirish: $x^2 - 9x + 14 = 0$ da «$x_1 + x_2 = -9$» \emph{noto'g'ri}. $x_1 + x_2 = -p = 9$.
\end{remark}
\begin{remark}[2-xato]
$a \ne 1$ bo'lganda $a$ ga bo'lishni unutish: $3x^2 + 6x - 9 = 0$ da «$x_1 + x_2 = -6$, $x_1x_2 = -9$» \emph{noto'g'ri}. To'g'risi: $-\frac{6}{3} = -2$ va $\frac{-9}{3} = -3$.
\end{remark}
\begin{remark}[3-xato]
$D < 0$ bo'lganda teoremani qo'llash. $x^2 + 2x + 5 = 0$ da $D = 4 - 20 < 0$ — haqiqiy ildiz yo'q. Lekin «$x_1^2 + x_2^2 = (-2)^2 - 2 \cdot 5 = -6$» deb hisoblash mumkin — kvadratlar yig'indisi manfiy chiqdi! Bu bema'nilik ildizlar mavjud emasligini ko'rsatadi.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — yig'indining ishorasi. Yig'indi p ning o'zi emas, unga qarama-qarshi son. Iks kvadrat ayiruv to'qqiz iks qo'shuv o'n to'rtda yig'indi plyus to'qqiz. Ikkinchi xato — a birga teng bo'lmaganda a ga bo'lishni unutish.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$x^2 - 9x + 14$: $\ x_1 + x_2 = -9$ ✗ $\quad 9$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$ax^2 + bx + c$: $\ -\frac{b}{a}$ va $\frac{c}{a}$ — $a$ ga bo'lamiz!`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato eng nozik: D manfiy bo'lganda teoremani qo'llash. Iks kvadrat qo'shuv ikki iks qo'shuv besh. Formal hisoblasak, kvadratlar yig'indisi minus olti chiqadi. Kvadratlar yig'indisi manfiy bo'lishi mumkinmi? Yo'q! Demak, haqiqiy ildizlar yo'q. Shuning uchun avval D ni tekshiramiz.`,
          board: [
            { type: 'write', text: r`$x^2 + 2x + 5$: $\ D = 4 - 20 < 0$`, color: BLUE },
            { type: 'write', text: r`«$x_1^2 + x_2^2 = 4 - 10 = -6$» ?!`, color: RED },
            { type: 'write', text: r`Avval $D \ge 0$ ni tekshiramiz!`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Uch iks kvadrat qo'shuv olti iks ayiruv to'qqiz teng nol. Ildizlar yig'indisi va ko'paytmasi qanday? a ga bo'lishni unutmang!`,
          board: [{ type: 'write', text: r`$3x^2 + 6x - 9 = 0$`, color: RED }],
          check: {
            question: r`$3x^2 + 6x - 9 = 0$ uchun $x_1 + x_2$ va $x_1 x_2$:`,
            choices: [r`$-6$ va $-9$`, r`$2$ va $-3$`, r`$-2$ va $-3$`, r`$-2$ va $3$`],
            answerIndex: 2,
            explanation: r`$x_1 + x_2 = -\frac{6}{3} = -2$, $x_1 x_2 = \frac{-9}{3} = -3$. Ildizlar: $1$ va $-3$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $x^2 + px + q = 0$: $\ x_1 + x_2 = -p$, $\ x_1 x_2 = q$.
\item $ax^2 + bx + c = 0$: $\ x_1 + x_2 = -\frac{b}{a}$, $\ x_1 x_2 = \frac{c}{a}$.
\item Teskari teorema: ildizlarni og'zaki tanlash, $x^2 - (x_1 + x_2)x + x_1x_2 = 0$ tenglamani tuzish.
\item Simmetrik ifodalar: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$, $\ \frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1x_2}$.
\item Avval $D \ge 0$ ni tekshiring.
\end{itemize}
\textbf{Keyingi mavzular:} kvadrat uchhadni ko'paytuvchilarga ajratish $ax^2 + bx + c = a(x - x_1)(x - x_2)$, parametrli kvadrat tenglamalar, kvadrat funksiya.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Keltirilgan kvadrat tenglama ildizlarining yig'indisi minus p, ko'paytmasi q. Umumiy holda — minus b bo'lingan a va c bo'lingan a. Teskari teorema ildizlarni og'zaki topishga yordam beradi, simmetrik ifodalarni esa tenglamani yechmasdan hisoblaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`x_1 + x_2 = -\frac{b}{a},\qquad x_1 x_2 = \frac{c}{a}` },
            { type: 'formula', latex: r`x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2` },
            { type: 'write', text: r`Shart: $D \ge 0$`, color: RED },
          ],
        },
        {
          say: r`Viet teoremasi Milliy sertifikatda juda ko'p uchraydi — ayniqsa parametrli masalalarda. Keyingi mavzuda u kvadrat uchhadni ko'paytuvchilarga ajratishga yordam beradi. Mashqlarda avval og'zaki tanlab ko'ring, keyin tekshiring. Omad!`,
          board: [
            { type: 'write', text: "Keyin: kvadrat uchhadni ko'paytuvchilarga ajratish" },
            { type: 'formula', latex: r`ax^2 + bx + c = a(x - x_1)(x - x_2)` },
          ],
        },
      ],
    },
  ],
};
