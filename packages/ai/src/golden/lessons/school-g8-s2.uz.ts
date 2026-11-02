import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 8-sinf. Kvadrat tenglamalar: diskriminant, ildizlar formulasi, Viet teoremasi, parametrli masalalar (chiziqli tengsizlik) — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s2',
  locale: 'uz',
  grade: 8,
  plan: {
    title: 'Kvadrat tenglamalar: diskriminant va Viet teoremasi',
    objectives: [
      "Kvadrat tenglamani $ax^2 + bx + c = 0$ ko'rinishga keltirib, $a$, $b$, $c$ ni aniqlay oladi",
      "To'liqmas kvadrat tenglamalarni ko'paytuvchilarga ajratib yecha oladi",
      'Diskriminant yordamida ildizlar sonini aniqlay oladi va ildizlar formulasini qo‘llay oladi',
      "Viet teoremasi bilan ildizlarni og'zaki topa oladi va ildizlarning simmetrik ifodalarini hisoblay oladi",
      'Parametrli masalada shartni chiziqli tengsizlikka keltirib yecha oladi',
    ],
    prerequisites: [
      "Ko'phadni ko'paytuvchilarga ajratish",
      "Qisqa ko'paytirish formulalari",
      'Kvadrat ildiz',
      'Chiziqli tenglama va tengsizlik',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: ko'paytma nolga teng bo'lsa",
        goal: "Ko'paytmaning nolga tengligi qoidasi va ko'paytuvchilarga ajratishni yangilash",
        keyPoints: ['AB = 0 ⇔ A = 0 yoki B = 0', '(x − 4)(x + 1) = 0 → 4 va −1'],
        exampleIdeas: ['(x − 4)(x + 1) = 0'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Nega kerak? To'rtburchak maydon",
        goal: 'Hayotiy masala kvadrat tenglamaga keltirilishini ko‘rsatish',
        keyPoints: ["Bo'yi enidan 3 m uzun, yuzi 40 m²", 'x(x + 3) = 40 → x² + 3x − 40 = 0'],
        exampleIdeas: ['en 5 m, bo‘y 8 m'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Kvadrat tenglama va to‘liqmas tenglamalar',
        goal: "Ta'rif, koeffitsiyentlar, to'liqmas tenglamalarni yechish",
        keyPoints: ['ax² + bx + c = 0, a ≠ 0', 'c = 0: x(ax + b) = 0', 'b = 0: x² = −c/a'],
        exampleIdeas: ['x² − 5x = 0 → 0; 5', 'x² − 9 = 0 → ±3', 'x² + 4 = 0 — ildiz yo‘q'],
      },
      {
        id: 'discriminant',
        kind: 'theorem',
        title: 'Diskriminant va ildizlar formulasi',
        goal: "To'la kvadrat ajratib formulani keltirib chiqarish, D ishorasi va grafik ma'nosi",
        keyPoints: [
          'D = b² − 4ac',
          'x = (−b ± √D)/(2a)',
          'D > 0 — ikki ildiz, D = 0 — bitta, D < 0 — ildiz yo‘q',
          'Grafikda: parabola Ox o‘qini necha marta kesadi',
        ],
        exampleIdeas: ['x² − 2x − 3, x² − 2x + 1, x² − 2x + 3'],
      },
      {
        id: 'vieta',
        kind: 'method',
        title: 'Viet teoremasi',
        goal: "Ildizlar yig'indisi va ko'paytmasi, teskari teorema, simmetrik ifodalar",
        keyPoints: [
          'x² + px + q = 0: x₁ + x₂ = −p, x₁x₂ = q',
          'ax² + bx + c = 0: −b/a va c/a',
          'x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂',
        ],
        exampleIdeas: ['x² − 7x + 10 = 0 → 2 va 5', 'x₁² + x₂² = 29'],
      },
      {
        id: 'parameter',
        kind: 'method',
        title: 'Parametrli masala: D shartidan tengsizlik',
        goal: 'Ildizlar soni shartini chiziqli tengsizlikka keltirish va manfiy songa bo‘lishda belgini almashtirish',
        keyPoints: [
          'Ikki ildiz ⇔ D > 0',
          '36 − 4k > 0 ⇒ −4k > −36 ⇒ k < 9',
          "Manfiy songa bo'lsak, tengsizlik belgisi teskarisiga o'zgaradi",
        ],
        exampleIdeas: ['x² − 6x + k = 0', 'x² + 4x + k = 0 → k < 4'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: formula → a ≠ 1 → parabola va to‘g‘ri chiziq → Viet → noma’lum koeffitsiyent',
        keyPoints: [
          'x² − 5x + 6 = 0',
          '2x² + 3x − 2 = 0',
          'y = x² − 3 va y = x − 1 kesishishi',
          '1/x₁ + 1/x₂',
          'Bir ildizi ma’lum: p ni topish',
        ],
        exampleIdeas: ['2; 3', '1/2; −2', '(2; 1), (−1; −2)', '2/3', 'p = 1, x₂ = −4'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          "b manfiy bo'lganda b² ni manfiy deb olish",
          "Viet: yig'indini −p o'rniga p deb olish",
          "Tenglamani x ga bo'lib, x = 0 ildizni yo'qotish",
        ],
        exampleIdeas: ['x² − 4x − 5: D = 36', 'x² = 5x → 0 va 5'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash va keyingi mavzularga bog‘lash',
        keyPoints: [
          r`Kvadrat tenglama $ax^2 + bx + c = 0$ ning ildizlari $x = \frac{-b \pm \sqrt{D}}{2a}$, bunda $D = b^2 - 4ac$ ildizlar sonini aniqlaydi.`,
          r`Viet teoremasi: $x_1 + x_2 = -\frac{b}{a}$, $x_1 x_2 = \frac{c}{a}$ — ildizlarni og'zaki topish va simmetrik ifodalarni hisoblash uchun.`,
          "Parametrli masalalarda D shartidan tengsizlik hosil bo'ladi; keyingi mavzular — kvadrat funksiya, kvadrat tengsizliklar va ratsional tenglamalar.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{property}
Ko'paytma nolga teng bo'ladi, agar ko'paytuvchilardan kamida bittasi nolga teng bo'lsa:
\[ A \cdot B = 0 \iff A = 0 \ \text{yoki}\ B = 0. \]
\end{property}
\begin{example}
$(x - 4)(x + 1) = 0$ tenglamani yeching.
\end{example}
\begin{solution}
$x - 4 = 0$ yoki $x + 1 = 0$, demak $x = 4$ yoki $x = -1$.
\end{solution}`,
      steps: [
        {
          say: r`Salom! Bugun algebraning eng mashhur tenglamasi — kvadrat tenglama bilan tanishamiz. Avval bitta oddiy, lekin kuchli qoidani eslaymiz: ko'paytma nolga teng bo'lsa, ko'paytuvchilardan biri nolga teng.`,
          board: [
            { type: 'write', text: "Ko'paytma nolga teng bo'lsa", color: BLUE },
            { type: 'formula', latex: r`A \cdot B = 0 \iff A = 0 \ \text{yoki}\ B = 0` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Masalan, x minus 4 ko'paytirish x plus 1 nolga teng. Demak yo x minus 4 nol, yo x plus 1 nol. Qaysi sonlar tenglamani qanoatlantiradi? Javobni tanlang.`,
          board: [{ type: 'write', text: '$(x - 4)(x + 1) = 0$' }],
          check: {
            question: r`$(x - 4)(x + 1) = 0$ tenglamaning ildizlari qaysilar?`,
            choices: ['$4$ va $-1$', '$-4$ va $1$', 'faqat $4$'],
            answerIndex: 0,
            explanation: r`$x - 4 = 0 \Rightarrow x = 4$; $x + 1 = 0 \Rightarrow x = -1$. Ikkala ildiz ham kerak.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
To'g'ri to'rtburchak shaklidagi maydonning bo'yi enidan $3$ m uzun, yuzi esa $40$ m$^2$. Maydonning o'lchamlarini toping.
\end{example}
Eni $x$ m bo'lsa, bo'yi $x + 3$ m va $x(x + 3) = 40$, ya'ni
\[ x^2 + 3x - 40 = 0. \]
Bu tenglamada noma'lumning kvadrati qatnashadi — u chiziqli emas. Bunday tenglamalarni yechishni o'rganamiz. (Javob: $x = 5$, maydon $5 \times 8$ m.)`,
      steps: [
        {
          say: r`Endi hayotiy masala. Maydonning bo'yi enidan 3 metr uzun, yuzi 40 kvadrat metr. Eni nechchi? Enini x deb olamiz, bo'yi x plus 3. Yuzi — ko'paytmasi, u 40 ga teng.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [3, -2],
                [3, 3],
                [-5, 3],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'write', text: 'En $= x$, bo‘y $= x + 3$, $S = 40$', color: BLUE },
            { type: 'write', text: '$x(x + 3) = 40$' },
          ],
        },
        {
          say: r`Qavsni ochib, hamma hadlarni chapga o'tkazamiz: x kvadrat plus 3x minus 40 teng nol. Bu chiziqli tenglama emas — unda x kvadrat bor. Bunday tenglamalar kvadrat tenglama deyiladi va bugun ularni yechishni o'rganamiz.`,
          board: [
            { type: 'write', text: '$x^2 + 3x - 40 = 0$', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
$ax^2 + bx + c = 0$ ($a \ne 0$) ko'rinishidagi tenglama \textbf{kvadrat tenglama} deyiladi; $a$ — bosh koeffitsiyent, $b$ — ikkinchi koeffitsiyent, $c$ — ozod had. $a = 1$ bo'lsa, tenglama \textbf{keltirilgan} deyiladi.
\end{definition}
Agar $b = 0$ yoki $c = 0$ bo'lsa, tenglama \textbf{to'liqmas} deyiladi va oson yechiladi:
\begin{itemize}
\item $c = 0$: $ax^2 + bx = 0 \Rightarrow x(ax + b) = 0 \Rightarrow x = 0$ yoki $x = -\frac{b}{a}$;
\item $b = 0$: $ax^2 + c = 0 \Rightarrow x^2 = -\frac{c}{a}$; o'ng tomon musbat bo'lsa, $x = \pm\sqrt{-\frac{c}{a}}$, manfiy bo'lsa — ildiz yo'q.
\end{itemize}
\begin{example}
$x^2 - 5x = 0 \Rightarrow x(x - 5) = 0 \Rightarrow x = 0$ yoki $x = 5$. \quad $x^2 - 9 = 0 \Rightarrow x = \pm 3$. \quad $x^2 + 4 = 0$ — ildiz yo'q.
\end{example}`,
      steps: [
        {
          say: r`Ta'rif: a x kvadrat plus b x plus c teng nol ko'rinishidagi tenglama kvadrat tenglama deyiladi. Bunda a nolga teng emas — aks holda x kvadrat yo'qolib, chiziqli tenglama qoladi. a — bosh koeffitsiyent, b — ikkinchi koeffitsiyent, c — ozod had.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Kvadrat tenglama', color: BLUE },
            { type: 'formula', latex: r`ax^2 + bx + c = 0, \quad a \ne 0` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$-2x^2 + 5 = 3x$ tenglamani $ax^2 + bx + c = 0$ ko'rinishga keltiring. $a$, $b$, $c$ = ?`,
            choices: ['$-2$, $-3$, $5$', '$-2$, $3$, $5$', '$-2$, $5$, $3$'],
            answerIndex: 0,
            explanation: r`$3x$ ni chapga o'tkazamiz: $-2x^2 - 3x + 5 = 0$. Demak $a = -2$, $b = -3$, $c = 5$.`,
          },
        },
        {
          say: r`Ba'zan b yoki c nolga teng — bunday tenglamalar to'liqmas deyiladi va formulasiz yechiladi. x kvadrat minus 5x teng nolda x ni qavsdan chiqaramiz: x ko'paytirish x minus 5. Ildizlar 0 va 5.`,
          board: [
            { type: 'write', text: '$c = 0$: $x^2 - 5x = 0$', color: BLUE },
            { type: 'write', text: '$x(x - 5) = 0$' },
            { type: 'write', text: '$x = 0$ yoki $x = 5$', color: GREEN },
          ],
        },
        {
          say: r`b nol bo'lsa: x kvadrat minus 9 teng nol, ya'ni x kvadrat 9. Ikki ildiz bor: plus 3 va minus 3 — manfiysini unutmang! x kvadrat plus 4 teng nol esa ildizga ega emas, chunki kvadrat manfiy bo'lolmaydi.`,
          board: [
            { type: 'write', text: r`$b = 0$: $x^2 - 9 = 0 \Rightarrow x = \pm 3$`, color: BLUE },
            { type: 'write', text: '$x^2 + 4 = 0$: ildiz yo‘q', color: RED },
          ],
        },
      ],
    },
    /* 4. discriminant */
    {
      materialLatex: r`$ax^2 + bx + c = 0$ ni $a$ ga bo'lib, to'la kvadrat ajratamiz:
\[ x^2 + \frac{b}{a}x = -\frac{c}{a}, \qquad \left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}. \]
\begin{definition}
$D = b^2 - 4ac$ soni kvadrat tenglamaning \textbf{diskriminanti} deyiladi.
\end{definition}
\begin{theorem}
\begin{itemize}
\item $D > 0$ bo'lsa, tenglama ikkita ildizga ega: $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$;
\item $D = 0$ bo'lsa, bitta ildiz: $x = -\frac{b}{2a}$;
\item $D < 0$ bo'lsa, haqiqiy ildizlar yo'q.
\end{itemize}
\end{theorem}
\begin{remark}
Grafik ma'nosi: $y = ax^2 + bx + c$ parabola $Ox$ o'qini $D > 0$ da ikki nuqtada kesadi, $D = 0$ da unga urinadi, $D < 0$ da kesmaydi. Masalan, $x^2 - 2x - 3$ ($D = 16$), $x^2 - 2x + 1$ ($D = 0$), $x^2 - 2x + 3$ ($D = -8$).
\end{remark}`,
      steps: [
        {
          say: r`Endi umumiy formulani keltirib chiqaramiz. Tenglamani a ga bo'lamiz va ozod hadni o'ngga o'tkazamiz. Keyin chap tomonni to'la kvadratga to'ldiramiz: ikkala tomonga b ning 2a ga nisbati kvadratini qo'shamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`x^2 + \frac{b}{a}x = -\frac{c}{a}` },
            {
              type: 'formula',
              latex: r`\left(x + \frac{b}{2a}\right)^2 = \frac{b^2}{4a^2} - \frac{c}{a}`,
            },
            { type: 'formula', latex: r`\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}` },
          ],
        },
        {
          say: r`Qarang, hammasi suratdagi b kvadrat minus 4ac ga bog'liq. Uni diskriminant deymiz va D harfi bilan belgilaymiz. D musbat bo'lsa, ildiz chiqaramiz va mashhur formulaga kelamiz: minus b plus-minus ildiz D, bo'lingan 2a ga.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`D = b^2 - 4ac` },
            { type: 'formula', latex: r`x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`D ning ishorasi ildizlar sonini aytadi. Grafikda ko'ramiz: ko'k parabolada D musbat — o'qni ikki joyda kesadi. Yashil parabolada D nol — o'qqa bitta nuqtada tegadi. Qizil parabolada D manfiy — o'qni umuman kesmaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 2*x - 3', color: BLUE },
            { type: 'plot', expr: 'x^2 - 2*x + 1', color: GREEN },
            { type: 'plot', expr: 'x^2 - 2*x + 3', color: RED },
            { type: 'point', at: [-1, 0], label: '-1' },
            { type: 'point', at: [3, 0], label: '3' },
          ],
        },
        {
          say: r`Xulosa: D musbat — ikki ildiz, D nol — bitta ildiz, D manfiy — ildiz yo'q. Endi o'zingiz tekshiring: x kvadrat plus 2x plus 5 nechta ildizga ega?`,
          board: [
            { type: 'write', text: '$D > 0$ — 2 ildiz, $D = 0$ — 1 ildiz', color: BLUE },
            { type: 'write', text: '$D < 0$ — ildiz yo‘q', color: BLUE },
          ],
          check: {
            question: r`$x^2 + 2x + 5 = 0$ tenglama nechta ildizga ega?`,
            choices: ['Ildizi yo‘q', 'Bitta', 'Ikkita'],
            answerIndex: 0,
            explanation: r`$D = 2^2 - 4 \cdot 1 \cdot 5 = 4 - 20 = -16 < 0$, demak ildiz yo'q.`,
          },
        },
      ],
    },
    /* 5. vieta */
    {
      materialLatex: r`\begin{theorem}[Viet teoremasi]
Agar $x^2 + px + q = 0$ keltirilgan tenglama $x_1$, $x_2$ ildizlarga ega bo'lsa,
\[ x_1 + x_2 = -p, \qquad x_1 x_2 = q. \]
Umumiy holda $ax^2 + bx + c = 0$ uchun: $x_1 + x_2 = -\frac{b}{a}$, $x_1 x_2 = \frac{c}{a}$.
\end{theorem}
\begin{proof}
Formuladan: $x_1 + x_2 = \frac{-b + \sqrt{D}}{2a} + \frac{-b - \sqrt{D}}{2a} = -\frac{b}{a}$, \quad $x_1 x_2 = \frac{b^2 - D}{4a^2} = \frac{4ac}{4a^2} = \frac{c}{a}$.
\end{proof}
\textbf{Teskari teorema:} agar $m + n = -p$, $mn = q$ bo'lsa, $m$ va $n$ — $x^2 + px + q = 0$ ning ildizlari.
\begin{example}
$x^2 - 7x + 10 = 0$: yig'indisi $7$, ko'paytmasi $10$ — ildizlar $2$ va $5$. Bundan $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = 49 - 20 = 29$.
\end{example}`,
      steps: [
        {
          say: r`Endi ajoyib teorema. Ikki ildizni formuladan qo'shsak, ildiz D lar yo'qoladi va minus b ning a ga nisbati qoladi. Ko'paytirsak — c ning a ga nisbati. Bu Viet teoremasi. Keltirilgan tenglamada esa yig'indi minus p, ko'paytma q.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Viet teoremasi', color: BLUE },
            { type: 'formula', latex: r`x_1 + x_2 = -\frac{b}{a}, \qquad x_1 x_2 = \frac{c}{a}` },
            { type: 'box', color: RED },
            { type: 'write', text: '$x^2 + px + q = 0$: $x_1 + x_2 = -p$, $x_1x_2 = q$' },
          ],
        },
        {
          say: r`Teorema tenglamani og'zaki yechishga yordam beradi. x kvadrat minus 7x plus 10: yig'indisi 7, ko'paytmasi 10 bo'lgan ikki son qaysi? To'g'ri, 2 va 5! Teskari teorema bo'yicha ular haqiqatan ildizlar.`,
          board: [
            { type: 'write', text: '$x^2 - 7x + 10 = 0$', color: BLUE },
            { type: 'write', text: '$x_1 + x_2 = 7$, $x_1x_2 = 10$' },
            { type: 'write', text: '$x_1 = 2$, $x_2 = 5$', color: GREEN },
          ],
          check: {
            question: r`$x^2 - 9x + 14 = 0$ ning ildizlari qaysilar?`,
            choices: ['$2$ va $7$', '$-2$ va $-7$', '$1$ va $14$', '$3$ va $6$'],
            answerIndex: 0,
            explanation: r`Yig'indi $9$, ko'paytma $14$: $2 + 7 = 9$, $2 \cdot 7 = 14$.`,
          },
        },
        {
          say: r`Viet teoremasi ildizlarni topmasdan ham ishlaydi. Masalan, ildizlar kvadratlarining yig'indisi: yig'indining kvadratidan ikkilangan ko'paytmani ayiramiz. 49 minus 20 — 29. Tekshiring: 4 qo'shuv 25 ham 29!`,
          board: [
            { type: 'formula', latex: r`x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2` },
            { type: 'write', text: '$= 49 - 20 = 29$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 6. parameter */
    {
      materialLatex: r`Ko'pincha tenglamada harf — \textbf{parametr} qatnashadi va uning qanday qiymatlarida tenglama ildizga ega ekanini topish so'raladi. Shart diskriminant orqali \emph{tengsizlikka} aylanadi.
\begin{rule}
Tengsizlikning ikkala tomonini \textbf{manfiy} songa ko'paytirsak yoki bo'lsak, tengsizlik belgisi \textbf{teskarisiga} o'zgaradi.
\end{rule}
\begin{example}
$k$ ning qanday qiymatlarida $x^2 - 6x + k = 0$ ikkita ildizga ega?
\end{example}
\begin{solution}
$D = 36 - 4k > 0 \Rightarrow -4k > -36 \Rightarrow k < 9$ (manfiy $-4$ ga bo'ldik — belgi o'zgardi). $k = 9$ da bitta ildiz ($x = 3$), $k > 9$ da ildiz yo'q.
\end{solution}`,
      steps: [
        {
          say: r`Endi imtihonlarda juda ko'p uchraydigan masala. k ning qanday qiymatlarida x kvadrat minus 6x plus k tenglama ikkita ildizga ega? Ikki ildiz — demak D musbat. D ni hisoblaymiz: 36 minus 4k.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$x^2 - 6x + k = 0$: ikki ildiz?', color: BLUE },
            { type: 'write', text: '$D = 36 - 4k > 0$' },
            { type: 'write', text: '$-4k > -36$' },
          ],
        },
        {
          say: r`Diqqat — eng muhim joy! Ikkala tomonni minus 4 ga bo'lamiz. Manfiy songa bo'lganda tengsizlik belgisi teskarisiga o'zgaradi: katta belgisi kichik bo'ladi. Javob: k kichik 9.`,
          board: [
            { type: 'write', text: r`$: (-4)$ → belgi o'zgaradi!`, color: RED },
            { type: 'write', text: '$k < 9$', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Tekshiramiz: k teng 9 da tenglama x minus 3 ning kvadrati — bitta ildiz. k teng 10 da D minus 4 — ildiz yo'q. Demak javob mantiqan to'g'ri. Endi o'zingiz yeching.`,
          board: [
            { type: 'write', text: '$k = 9$: $(x - 3)^2 = 0$ — bitta ildiz' },
            { type: 'write', text: "$k = 10$: $D = -4$ — ildiz yo'q" },
          ],
          check: {
            question: r`$k$ ning qanday qiymatlarida $x^2 + 4x + k = 0$ ikkita ildizga ega?`,
            choices: ['$k < 4$', '$k > 4$', '$k < -4$', '$k > -4$'],
            answerIndex: 0,
            explanation: r`$D = 16 - 4k > 0 \Rightarrow -4k > -16 \Rightarrow k < 4$ (manfiy songa bo'lganda belgi o'zgaradi).`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$x^2 - 5x + 6 = 0$ ni yeching.
\end{example}
\begin{solution}
$D = 25 - 24 = 1$, $x = \frac{5 \pm 1}{2}$: $x_1 = 3$, $x_2 = 2$.
\end{solution}
\begin{example}
$2x^2 + 3x - 2 = 0$ ni yeching.
\end{example}
\begin{solution}
$D = 9 + 16 = 25$, $x = \frac{-3 \pm 5}{4}$: $x_1 = \frac{1}{2}$, $x_2 = -2$.
\end{solution}
\begin{example}
$y = x^2 - 3$ parabola va $y = x - 1$ to'g'ri chiziqning kesishish nuqtalarini toping.
\end{example}
\begin{solution}
$x^2 - 3 = x - 1 \Rightarrow x^2 - x - 2 = 0 \Rightarrow (x - 2)(x + 1) = 0$. Nuqtalar: $(2; 1)$ va $(-1; -2)$.
\end{solution}
\begin{example}
$x^2 + 4x - 6 = 0$ ning ildizlari uchun $\frac{1}{x_1} + \frac{1}{x_2}$ ni toping.
\end{example}
\begin{solution}
$D = 16 + 24 = 40 > 0$. $\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1x_2} = \frac{-4}{-6} = \frac{2}{3}$.
\end{solution}
\begin{example}[imtihon darajasi]
$x^2 + px - 12 = 0$ ning bir ildizi $3$. $p$ ni va ikkinchi ildizni toping.
\end{example}
\begin{solution}
Viet: $3 \cdot x_2 = -12 \Rightarrow x_2 = -4$; $3 + (-4) = -p \Rightarrow p = 1$. Tekshirish: $9 + 3 - 12 = 0$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: x kvadrat minus 5x plus 6. a bir, b minus besh, c olti. D teng 25 minus 24, ya'ni 1. Ildizlar: besh plus-minus bir, ikkiga bo'lingan — 3 va 2.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $x^2 - 5x + 6 = 0$', color: BLUE },
            { type: 'write', text: '$D = 25 - 24 = 1$' },
            { type: 'write', text: r`$x = \frac{5 \pm 1}{2}$: $x_1 = 3$, $x_2 = 2$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — a birga teng emas: 2x kvadrat plus 3x minus 2. D teng 9 minus 4 ko'paytirish 2 ko'paytirish minus 2, ya'ni 9 plus 16 — 25. Maxrajda 2a, ya'ni 4 ekanini unutmang!`,
          board: [
            { type: 'write', text: '2) $2x^2 + 3x - 2 = 0$', color: BLUE },
            { type: 'write', text: '$D = 9 + 16 = 25$' },
            {
              type: 'write',
              text: r`$x = \frac{-3 \pm 5}{4}$: $x_1 = \frac{1}{2}$, $x_2 = -2$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`$x^2 - x - 12 = 0$ ning ildizlari?`,
            choices: ['$4$ va $-3$', '$-4$ va $3$', '$6$ va $-2$'],
            answerIndex: 0,
            explanation: r`$D = 1 + 48 = 49$, $x = \frac{1 \pm 7}{2}$: $4$ va $-3$. Viet bilan tekshiramiz: $4 + (-3) = 1$, $4 \cdot (-3) = -12$.`,
          },
        },
        {
          say: r`Uchinchisi — grafiklar bilan. Parabola y teng x kvadrat minus 3 va to'g'ri chiziq y teng x minus 1 qayerda kesishadi? Ifodalarni tenglaymiz: x kvadrat minus x minus 2 teng nol. Ildizlar 2 va minus 1 — doskada ikki kesishish nuqtasini ko'ryapsiz.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 3', color: BLUE },
            { type: 'plot', expr: 'x - 1', color: RED },
            { type: 'point', at: [2, 1], label: '(2; 1)' },
            { type: 'point', at: [-1, -2], label: '(-1; -2)' },
            {
              type: 'write',
              text: r`3) $x^2 - 3 = x - 1 \Rightarrow x^2 - x - 2 = 0$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`To'rtinchisi — Viet teoremasi. x kvadrat plus 4x minus 6 da avval D musbat ekaniga ishonch hosil qilamiz: 16 plus 24 — 40. Keyin teskari sonlar yig'indisini umumiy maxrajga keltiramiz: yig'indi bo'lingan ko'paytmaga. Minus 4 bo'lingan minus 6 — uchdan ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) $x^2 + 4x - 6 = 0$, $D = 40 > 0$', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 x_2} = \frac{-4}{-6} = \frac{2}{3}`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasi: x kvadrat plus px minus 12 ning bir ildizi 3. Viet bo'yicha ko'paytma minus 12, demak ikkinchi ildiz minus 4. Yig'indi minus 1 — u minus p ga teng, demak p teng 1.`,
          board: [
            { type: 'write', text: '5) $x^2 + px - 12 = 0$, $x_1 = 3$', color: BLUE },
            { type: 'write', text: r`$3 \cdot x_2 = -12 \Rightarrow x_2 = -4$` },
            { type: 'write', text: r`$3 + (-4) = -p \Rightarrow p = 1$`, color: GREEN },
          ],
          check: {
            question: r`$x^2 + px + 10 = 0$ ning bir ildizi $2$. $p$ = ?`,
            choices: ['$-7$', '$7$', '$5$', '$-5$'],
            answerIndex: 0,
            explanation: r`$2 \cdot x_2 = 10 \Rightarrow x_2 = 5$; $2 + 5 = -p \Rightarrow p = -7$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$b$ manfiy bo'lganda $b^2$ ni manfiy deb hisoblash. $x^2 - 4x - 5 = 0$ da $b = -4$, $b^2 = 16$ (manfiy emas!): $D = 16 + 20 = 36$, $x = \frac{4 \pm 6}{2}$, ya'ni $5$ va $-1$.
\end{remark}
\begin{remark}[2-xato]
Viet teoremasida yig'indini $p$ deb olish. $x^2 - 7x + 10 = 0$ da $x_1 + x_2 = -(-7) = 7$, $-7$ emas.
\end{remark}
\begin{remark}[3-xato]
Tenglamani noma'lumga bo'lish. $x^2 = 5x$ ni $x$ ga bo'lsak, $x = 0$ ildiz yo'qoladi. To'g'risi: $x^2 - 5x = 0$, $x(x - 5) = 0$, $x = 0$ yoki $x = 5$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi: x kvadrat minus 4x minus 5 da b minus 4, va uning kvadratini minus 16 deb yozishadi. Yo'q! Manfiy sonning kvadrati musbat: 16. D teng 16 plus 20 — 36, ildizlar 5 va minus 1.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$x^2 - 4x - 5 = 0$', color: BLUE },
            { type: 'write', text: '$D = -16 + 20 = 4$ ✗', color: RED },
            { type: 'write', text: r`$D = 16 + 20 = 36$, $x = 5;\ -1$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: Viet teoremasida ishorani adashtirish. x kvadrat minus 7x plus 10 da ildizlar yig'indisi minus 7 emas, balki 7 — p ning teskari ishorasi bilan olinadi. Ko'paytma esa q ning o'zi.`,
          board: [
            { type: 'write', text: '$x_1 + x_2 = -7$ ✗', color: RED },
            { type: 'write', text: '$x_1 + x_2 = -(-7) = 7$ ✓', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato eng xavfli: tenglamani x ga bo'lib yuborish. x kvadrat teng 5x ni x ga bo'lsak, faqat x teng 5 qoladi — nol ildiz yo'qoladi! To'g'risi: hammasini chapga o'tkazib, x ni qavsdan chiqarish. Tekshiramiz.`,
          board: [
            { type: 'write', text: '$x^2 = 5x$ → $: x$ → $x = 5$ ✗', color: RED },
            { type: 'write', text: '$x(x - 5) = 0$ → $x = 0$ yoki $x = 5$ ✓', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`$3x^2 = 12x$ tenglamaning barcha ildizlari?`,
            choices: ['$0$ va $4$', 'faqat $4$', '$0$ va $-4$', r`$\pm 2$`],
            answerIndex: 0,
            explanation: r`$3x^2 - 12x = 0 \Rightarrow 3x(x - 4) = 0 \Rightarrow x = 0$ yoki $x = 4$. $x$ ga bo'lsak, $0$ yo'qolar edi.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Kvadrat tenglama: $ax^2 + bx + c = 0$, $a \ne 0$; to'liqmaslari ko'paytuvchilarga ajratib yechiladi.
\item $D = b^2 - 4ac$; $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$; $D > 0$ — ikki, $D = 0$ — bitta, $D < 0$ — ildiz yo'q.
\item Viet: $x_1 + x_2 = -\frac{b}{a}$, $x_1x_2 = \frac{c}{a}$.
\item Parametrli masalada $D$ shartidan tengsizlik olinadi; manfiy songa bo'lganda belgi o'zgaradi.
\item Tenglamani noma'lumga bo'lmang — ildiz yo'qolishi mumkin.
\end{itemize}
\textbf{Keyingi mavzular:} kvadrat funksiya va uning grafigi, kvadrat tengsizliklar, ratsional tenglamalar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Kvadrat tenglamani yechishning universal yo'li — diskriminant: D ni hisoblaymiz, uning ishorasi ildizlar sonini aytadi, formula esa ildizlarni beradi. To'liqmas tenglamalarni esa ko'paytuvchilarga ajratib tezroq yechamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`D = b^2 - 4ac, \quad x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}`,
            },
            { type: 'formula', latex: r`x_1 + x_2 = -\frac{b}{a}, \quad x_1x_2 = \frac{c}{a}` },
          ],
        },
        {
          say: r`Viet teoremasi og'zaki yechish va ildizlar ifodalari uchun, D sharti esa parametrli masalalar uchun kerak — u yerda manfiy songa bo'lishda belgini almashtirishni unutmang. Keyingi mavzu — kvadrat funksiya va parabola. Omad!`,
          board: [
            { type: 'write', text: "Manfiy songa bo'lsak — belgi o'zgaradi", color: RED },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
