import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 8-sinf. Tushuncha darsi: kvadrat tenglama va diskriminant — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s2',
  conceptId: 'sat-adv-nonlinear-eq',
  locale: 'uz',
  grade: 8,
  plan: {
    title: 'Kvadrat tenglama va diskriminant',
    objectives: [
      "Kvadrat tenglamani standart ko'rinishga keltirib, a, b, c koeffitsiyentlarini aniqlay oladi",
      "To'la kvadrat ajratish orqali ildizlar formulasini keltirib chiqara oladi",
      'Diskriminant ishorasiga qarab ildizlar sonini aniqlay oladi',
      "To'liq va chala kvadrat tenglamalarni yecha oladi",
      'Parametrli va matnli masalalarni kvadrat tenglamaga keltira oladi',
    ],
    prerequisites: [
      "Qisqa ko'paytirish formulalari",
      "Ko'paytuvchilarga ajratish",
      'Kvadrat ildiz',
      'Chiziqli tenglamalar',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: ko'paytma nolga teng",
        goal: "Ko'paytmaning nolga tengligi va x² = k tenglamani yangilash",
        keyPoints: ["Ko'paytma nolga teng ⇔ ko'paytuvchilardan biri nol", 'x² = 9 ⇒ x = ±3'],
        exampleIdeas: ['(x − 2)(x + 5) = 0', 'x² = 16'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Yuza masalasi',
        goal: "Hayotiy masala kvadrat tenglamaga olib kelishini va tanlash yetarli emasligini ko'rsatish",
        keyPoints: [
          "To'g'ri to'rtburchak: bo'yi enidan 3 m uzun, yuzi 70 m²",
          'x² + 3x − 5 = 0 ni tanlab bo‘lmaydi',
        ],
        exampleIdeas: ['x(x + 3) = 70'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "To'la kvadrat ajratamiz",
        goal: "Uch misolda to'la kvadrat ajratib, o'ng tomondagi son ildizlar sonini belgilashini payqash",
        keyPoints: ['(x + 3)² = 4 — ikki ildiz', '(x − 3)² = 0 — bitta', '(x − 2)² = −3 — yo‘q'],
        exampleIdeas: ['x² + 6x + 5 = 0', 'x² − 6x + 9 = 0', 'x² − 4x + 7 = 0', 'x² + 2x − 3 = 0'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Ildizlar formulasi va diskriminant',
        goal: 'Umumiy formulani keltirib chiqarish va D ning rolini isbotlash',
        keyPoints: [
          "ax² + bx + c = 0, a ≠ 0 — ta'rif",
          "a ga bo'lib, to'la kvadrat ajratish",
          'D = b² − 4ac',
          'D > 0, D = 0, D < 0 hollar',
        ],
        exampleIdeas: ['2x² − 3x − 5: D = 49'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Yechish algoritmi va chala tenglamalar',
        goal: "Standart ko'rinish → a, b, c → D → ildizlar → tekshiruv; chala tenglamalarni tez yechish",
        keyPoints: [
          'Standart ko‘rinishga keltirish',
          'ax² + bx = 0 → x(ax + b) = 0',
          'ax² + c = 0 → x² = −c/a',
        ],
        exampleIdeas: ['2x² − 3x − 5 = 0: 2,5 va −1', 'x² − 5x + 6 = 0'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'D > 0, chala, D = 0, D < 0, parametr va matnli masala',
        keyPoints: [
          'x² − 8x + 15 = 0',
          '3x² − 12x = 0; 4x² − 9 = 0',
          '9x² − 6x + 1 = 0',
          'x² + x + 3 = 0',
          'x² − 6x + m = 0 bitta ildiz',
          'Yuza masalasi',
        ],
        exampleIdeas: ['3; 5', '0; 4 va ±3/2', '1/3', 'ildiz yo‘q', 'm = 9', '7 m va 10 m'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Ishora, bo‘lish va standart ko‘rinish bilan bog‘liq xatolar',
        keyPoints: [
          'b manfiy bo‘lganda b² ni manfiy yozish',
          "x ga bo'lib, x = 0 ildizni yo'qotish",
          'Standart ko‘rinishga keltirmasdan a, b, c ni olish',
        ],
        exampleIdeas: ['x² − 5x + 6: D = 1', '3x² = 12x', 'x² = 3x + 4'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy formulalarni jamlash',
        keyPoints: [
          'ax² + bx + c = 0 uchun D = b² − 4ac.',
          'D > 0 — ikki ildiz x = (−b ± √D)/(2a), D = 0 — bitta, D < 0 — haqiqiy ildiz yo‘q.',
          'Chala tenglamalarni ko‘paytuvchilarga ajratib yoki x² = k ko‘rinishda yechamiz.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{property}
Ko'paytma nolga teng bo'lishi uchun ko'paytuvchilardan kamida bittasi nolga teng bo'lishi zarur va yetarli:
\[ A \cdot B = 0 \iff A = 0 \ \text{yoki}\ B = 0. \]
\end{property}
\begin{example}
$(x - 2)(x + 5) = 0 \Rightarrow x = 2$ yoki $x = -5$.
\end{example}
\begin{property}
$k > 0$ bo'lsa, $x^2 = k$ tenglama ikki ildizga ega: $x = \pm\sqrt{k}$; $\ k = 0$ bo'lsa, bitta: $x = 0$; $\ k < 0$ bo'lsa, ildizi yo'q.
\end{property}`,
      steps: [
        {
          say: r`Salom! Bugun 8-sinf algebrasining eng muhim mavzusi — kvadrat tenglama va diskriminantni o'rganamiz. Avval ikkita eski g'oyani eslaylik. Birinchisi: ko'paytma nolga teng bo'lsa, ko'paytuvchilardan biri albatta nol.`,
          board: [
            { type: 'write', text: "Ko'paytma nolga teng", color: BLUE },
            { type: 'formula', latex: r`A \cdot B = 0 \iff A = 0\ \text{yoki}\ B = 0` },
            {
              type: 'write',
              text: r`$(x - 2)(x + 5) = 0 \Rightarrow x = 2$ yoki $x = -5$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchisi: iks kvadrat teng to'qqiz bo'lsa, iks — uch yoki minus uch. Ikkala son ham kvadratda to'qqiz beradi. Agar o'ng tomonda manfiy son bo'lsa, masalan, iks kvadrat teng minus to'rt — ildiz yo'q, chunki kvadrat manfiy bo'lmaydi.`,
          board: [
            { type: 'write', text: r`$x^2 = 9 \Rightarrow x = \pm 3$` },
            { type: 'write', text: r`$x^2 = 0 \Rightarrow x = 0$` },
            { type: 'write', text: r`$x^2 = -4$ — ildiz yo'q`, color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks kvadrat teng o'n olti tenglamaning barcha ildizlari qaysi?`,
          board: [{ type: 'write', text: r`$x^2 = 16$`, color: RED }],
          check: {
            question: r`$x^2 = 16$ tenglamaning barcha ildizlari:`,
            choices: [r`$4$`, r`$\pm 4$`, r`$8$`, r`$\pm 8$`],
            answerIndex: 1,
            explanation: r`$4^2 = 16$ va $(-4)^2 = 16$, demak $x = \pm 4$. Faqat $4$ deb yozish — bitta ildizni yo'qotish.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
To'g'ri to'rtburchak shaklidagi bog'ning bo'yi enidan $3$ m uzun, yuzi esa $70$ m$^2$. Bog'ning o'lchamlarini toping.
\end{example}
Enini $x$ m desak, bo'yi $x + 3$ m va $x(x + 3) = 70$, ya'ni
\[ x^2 + 3x - 70 = 0. \]
Bu chiziqli tenglama emas: unda $x^2$ bor. Bu tenglamaning ildizini tanlab topish mumkin, lekin $x^2 + 3x - 5 = 0$ kabi tenglamaning ildizi butun son emas va uni tanlab bo'lmaydi. Bizga umumiy formula kerak.`,
      steps: [
        {
          say: r`Endi hayotiy masala. Bog'ning bo'yi enidan uch metr uzun, yuzi yetmish kvadrat metr. O'lchamlari qanday? Enini iks desak, bo'yi iks qo'shuv uch, yuzi esa ularning ko'paytmasi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [5, -2],
                [5, 3],
                [-5, 3],
              ],
            },
            { type: 'write', text: r`En $x$, bo'y $x + 3$, $\ S = 70$`, color: BLUE },
            { type: 'formula', latex: r`x(x + 3) = 70 \ \Rightarrow\ x^2 + 3x - 70 = 0` },
          ],
        },
        {
          say: r`Bu tenglamada iks kvadrat bor — u chiziqli emas. Bu yerda ildizni tanlab topish mumkin, lekin iks kvadrat qo'shuv uch iks ayiruv besh teng nol tenglamada ildiz kasr va ildiz ostidagi son bo'ladi. Uni tanlab bo'lmaydi. Har doim ishlaydigan formula kerak!`,
          board: [
            { type: 'write', text: r`$x^2 + 3x - 5 = 0$ — tanlab bo'lmaydi`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Qisqa ko'paytirish formulasidan foydalanib, chap tomonda to'la kvadrat ajratamiz.

$x^2 + 6x + 5 = 0$: $\ x^2 + 6x + 9 - 9 + 5 = 0$, $\ (x + 3)^2 = 4$, $\ x + 3 = \pm 2$, $\ x_1 = -1$, $x_2 = -5$.

$x^2 - 6x + 9 = 0$: $\ (x - 3)^2 = 0$, $\ x = 3$ — bitta ildiz.

$x^2 - 4x + 7 = 0$: $\ (x - 2)^2 - 4 + 7 = 0$, $\ (x - 2)^2 = -3$ — ildiz yo'q.

Ko'rinib turibdiki, to'la kvadrat ajratilgandan keyin \textbf{o'ng tomondagi sonning ishorasi} ildizlar sonini belgilaydi.`,
      steps: [
        {
          say: r`Keling, yo'lni o'zimiz topamiz. Iks kvadrat qo'shuv olti iks qo'shuv besh teng nol. Olti iks — bu ikki karra iks karra uch. Agar to'qqiz bo'lganda, iks qo'shuv uchning kvadrati chiqardi. To'qqizni qo'shamiz va ayiramiz — tenglama o'zgarmaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 + 6x + 5 = 0$`, color: BLUE },
            { type: 'write', text: r`$x^2 + 6x + 9 - 9 + 5 = 0$` },
            { type: 'write', text: r`$(x + 3)^2 = 4$` },
            {
              type: 'write',
              text: r`$x + 3 = \pm 2 \Rightarrow x_1 = -1,\ x_2 = -5$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Yana ikkita misol. Iks kvadrat ayiruv olti iks qo'shuv to'qqiz — bu tayyor to'la kvadrat, ildiz bitta: uch. Iks kvadrat ayiruv to'rt iks qo'shuv yetti — to'la kvadrat ajratsak, o'ng tomonda minus uch qoladi. Kvadrat manfiy bo'lmaydi — ildiz yo'q. Qarang: hammasini o'ng tomondagi son hal qildi!`,
          board: [
            {
              type: 'write',
              text: r`$x^2 - 6x + 9 = 0 \Rightarrow (x - 3)^2 = 0 \Rightarrow x = 3$`,
            },
            {
              type: 'write',
              text: r`$x^2 - 4x + 7 = 0 \Rightarrow (x - 2)^2 = -3$ — yo'q`,
              color: RED,
            },
            {
              type: 'write',
              text: "O'ngdagi son: $> 0$ — 2 ta, $= 0$ — 1 ta, $< 0$ — yo'q",
              color: BLUE,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi siz to'la kvadrat ajratib yeching: iks kvadrat qo'shuv ikki iks ayiruv uch teng nol. Ikki iks — ikki karra iks karra bir, demak bir qo'shamiz va ayiramiz.`,
          board: [{ type: 'write', text: r`$x^2 + 2x - 3 = 0$`, color: RED }],
          check: {
            question: r`$x^2 + 2x - 3 = 0$ tenglamaning ildizlari:`,
            choices: [r`$1$ va $-3$`, r`$-1$ va $3$`, r`$1$ va $3$`, "Ildiz yo'q"],
            answerIndex: 0,
            explanation: r`$(x + 1)^2 - 1 - 3 = 0$, $(x + 1)^2 = 4$, $x + 1 = \pm 2$: $x = 1$ yoki $x = -3$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
$ax^2 + bx + c = 0$ ko'rinishidagi tenglama, bunda $a$, $b$, $c$ — berilgan sonlar va $a \ne 0$, \textbf{kvadrat tenglama} deyiladi. $a$ — birinchi (bosh) koeffitsiyent, $b$ — ikkinchi koeffitsiyent, $c$ — ozod had.
\end{definition}
\begin{theorem}
$D = b^2 - 4ac$ son (\textbf{diskriminant}) bo'lsin. U holda:
\begin{itemize}
\item $D > 0$ bo'lsa, tenglama ikki ildizga ega: $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$;
\item $D = 0$ bo'lsa, bitta ildizga ega: $x = -\frac{b}{2a}$;
\item $D < 0$ bo'lsa, haqiqiy ildizga ega emas.
\end{itemize}
\end{theorem}
\begin{proof}
Tenglamani $a \ne 0$ ga bo'lamiz va to'la kvadrat ajratamiz:
\begin{align*}
x^2 + \frac{b}{a}x + \frac{c}{a} &= 0, \\
\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2} + \frac{c}{a} &= 0, \\
\left(x + \frac{b}{2a}\right)^2 &= \frac{b^2 - 4ac}{4a^2} = \frac{D}{4a^2}.
\end{align*}
$4a^2 > 0$, shuning uchun o'ng tomonning ishorasi $D$ ning ishorasi bilan bir xil. $D > 0$ bo'lsa, $x + \frac{b}{2a} = \pm\frac{\sqrt{D}}{2a}$; $D = 0$ bo'lsa, $x = -\frac{b}{2a}$; $D < 0$ bo'lsa, kvadrat manfiy songa teng bo'la olmaydi.
\end{proof}`,
      steps: [
        {
          say: r`Endi aniq ta'rif. a iks kvadrat qo'shuv b iks qo'shuv c teng nol, bunda a nolga teng emas — bu kvadrat tenglama. Nega a nol bo'lmasligi kerak? Chunki a nol bo'lsa, iks kvadrat yo'qoladi va tenglama chiziqli bo'lib qoladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Kvadrat tenglama', color: BLUE },
            { type: 'formula', latex: r`ax^2 + bx + c = 0, \quad a \ne 0` },
            { type: 'write', text: r`$a$ — bosh koeffitsiyent, $b$ — ikkinchi, $c$ — ozod had` },
          ],
        },
        {
          say: r`Endi umumiy tenglamada xuddi o'sha ishni qilamiz. a ga bo'lamiz, keyin to'la kvadrat ajratamiz. b bo'lingan a — bu ikki karra b bo'lingan ikki a. Natijada o'ng tomonda b kvadrat ayiruv to'rt ac bo'lingan to'rt a kvadrat qoladi. Suratdagi son shunchalik muhimki, unga alohida nom berilgan — diskriminant, ya'ni «ajratuvchi».`,
          board: [
            { type: 'formula', latex: r`x^2 + \frac{b}{a}x + \frac{c}{a} = 0` },
            { type: 'formula', latex: r`\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}` },
            { type: 'formula', latex: r`D = b^2 - 4ac` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Maxraj to'rt a kvadrat doim musbat, shuning uchun hammasini D hal qiladi. D musbat bo'lsa — ikki ildiz, nol bo'lsa — bitta, manfiy bo'lsa — ildiz yo'q. Grafikda ham ko'rinadi: parabola o'qni ikki nuqtada kesadi, unga urinadi yoki umuman tegmaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}` },
            { type: 'box', color: RED },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 4*x + 3', color: GREEN },
            { type: 'plot', expr: 'x^2 - 4*x + 4', color: BLUE },
            { type: 'plot', expr: 'x^2 - 4*x + 6', color: GRAY },
            { type: 'write', text: r`$D > 0$: 2 ta, $\ D = 0$: 1 ta, $\ D < 0$: yo'q` },
          ],
        },
        {
          say: r`Tekshiramiz. Ikki iks kvadrat ayiruv uch iks ayiruv besh teng nol tenglamaning diskriminantini toping. Diqqat: b — minus uch, c — minus besh.`,
          board: [{ type: 'write', text: r`$2x^2 - 3x - 5 = 0$: $\ D = \ ?$`, color: RED }],
          check: {
            question: r`$2x^2 - 3x - 5 = 0$ tenglamaning diskriminanti:`,
            choices: ['$-31$', '$49$', '$31$', '$-49$'],
            answerIndex: 1,
            explanation: r`$D = (-3)^2 - 4 \cdot 2 \cdot (-5) = 9 + 40 = 49$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[yechish algoritmi]
\begin{enumerate}
\item Tenglamani standart ko'rinishga keltiring: $ax^2 + bx + c = 0$.
\item $a$, $b$, $c$ ni \textbf{ishorasi bilan} yozing.
\item $D = b^2 - 4ac$ ni hisoblang va ildizlar sonini aniqlang.
\item $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$ formula bo'yicha ildizlarni toping.
\item Tekshiring (o'rniga qo'yib yoki Viet teoremasi bilan).
\end{enumerate}
\end{rule}
\begin{example}
$2x^2 - 3x - 5 = 0$: $D = 49$, $x_{1,2} = \frac{3 \pm 7}{4}$, $x_1 = 2{,}5$, $x_2 = -1$.
\end{example}
\textbf{Chala kvadrat tenglamalar} ($b = 0$ yoki $c = 0$) tezroq yechiladi:
\[ ax^2 + bx = 0 \Rightarrow x(ax + b) = 0 \Rightarrow x = 0,\ x = -\frac{b}{a}; \qquad ax^2 + c = 0 \Rightarrow x^2 = -\frac{c}{a}. \]`,
      steps: [
        {
          say: r`Endi ish tartibi. Avval tenglamani standart ko'rinishga keltiramiz — hamma had chap tomonda, o'ngda nol. Keyin a, b, c ni ishorasi bilan yozamiz, D ni hisoblaymiz, ildizlarni topamiz va tekshiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Algoritm', color: BLUE },
            { type: 'write', text: r`1) Standart ko'rinish: $ax^2 + bx + c = 0$` },
            { type: 'write', text: r`2) $a, b, c$ — ishorasi bilan` },
            { type: 'write', text: r`3) $D = b^2 - 4ac$` },
            {
              type: 'write',
              text: r`4) $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$ $\quad$ 5) Tekshiruv`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misolimizni oxiriga yetkazamiz: D — qirq to'qqiz, ildizi — yetti. Minus b — plyus uch. Iks birinchi — uch qo'shuv yetti bo'lingan to'rt, ya'ni ikki butun o'ndan besh. Iks ikkinchi — uch ayiruv yetti bo'lingan to'rt, ya'ni minus bir. Chala tenglamalarda esa D shart emas: ko'paytuvchilarga ajratamiz yoki iks kvadratni ajratib olamiz.`,
          board: [
            {
              type: 'formula',
              latex: r`x_{1,2} = \frac{3 \pm 7}{4}:\quad x_1 = 2{,}5,\ \ x_2 = -1`,
            },
            { type: 'underline', color: GREEN },
            {
              type: 'write',
              text: r`Chala: $ax^2 + bx = 0 \Rightarrow x(ax + b) = 0$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`Chala: $ax^2 + c = 0 \Rightarrow x^2 = -\frac{c}{a}$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Endi siz algoritm bo'yicha yeching: iks kvadrat ayiruv besh iks qo'shuv olti teng nol. D ni hisoblang va ildizlarni toping.`,
          board: [{ type: 'write', text: r`$x^2 - 5x + 6 = 0$`, color: RED }],
          check: {
            question: r`$x^2 - 5x + 6 = 0$ tenglamaning ildizlari:`,
            choices: [r`$-2$ va $-3$`, r`$1$ va $6$`, r`$2$ va $3$`, r`$-1$ va $6$`],
            answerIndex: 2,
            explanation: r`$D = 25 - 24 = 1$, $x = \frac{5 \pm 1}{2}$: $x_1 = 3$, $x_2 = 2$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$x^2 - 8x + 15 = 0$.
\end{example}
\begin{solution}
$D = 64 - 60 = 4$, $\ x = \frac{8 \pm 2}{2}$: $x_1 = 5$, $x_2 = 3$.
\end{solution}
\begin{example}
$3x^2 - 12x = 0$ va $4x^2 - 9 = 0$.
\end{example}
\begin{solution}
$3x(x - 4) = 0$: $x = 0$ yoki $x = 4$. $\quad x^2 = \frac{9}{4}$: $x = \pm\frac{3}{2}$.
\end{solution}
\begin{example}
$9x^2 - 6x + 1 = 0$ va $x^2 + x + 3 = 0$.
\end{example}
\begin{solution}
Birinchisida $D = 36 - 36 = 0$, $x = \frac{6}{18} = \frac{1}{3}$ (aslida $(3x - 1)^2 = 0$). Ikkinchisida $D = 1 - 12 = -11 < 0$ — ildiz yo'q.
\end{solution}
\begin{example}[imtihon darajasi]
$m$ ning qanday qiymatida $x^2 - 6x + m = 0$ tenglama bitta ildizga ega?
\end{example}
\begin{solution}
Bitta ildiz $\iff D = 0$: $36 - 4m = 0$, $m = 9$. Bunda $(x - 3)^2 = 0$, $x = 3$.
\end{solution}
\begin{example}[bog' masalasi]
$x^2 + 3x - 70 = 0$.
\end{example}
\begin{solution}
$D = 9 + 280 = 289 = 17^2$, $x = \frac{-3 \pm 17}{2}$: $x_1 = 7$, $x_2 = -10$. Uzunlik manfiy bo'lmaydi, shuning uchun eni $7$ m, bo'yi $10$ m. Tekshiruv: $7 \cdot 10 = 70$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: iks kvadrat ayiruv sakkiz iks qo'shuv o'n besh. D — oltmish to'rt ayiruv oltmish, ya'ni to'rt. Ildizlar — sakkiz qo'shuv-ayiruv ikki bo'lingan ikki: besh va uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $x^2 - 8x + 15 = 0$`, color: BLUE },
            { type: 'write', text: r`$D = 64 - 60 = 4$, $\ x = \frac{8 \pm 2}{2}$` },
            { type: 'write', text: r`$x_1 = 5$, $\ x_2 = 3$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — chala tenglamalar. Uch iks kvadrat ayiruv o'n ikki iks: uch iksni qavsdan tashqariga chiqaramiz — nol va to'rt. To'rt iks kvadrat ayiruv to'qqiz: iks kvadrat — to'rtdan to'qqiz, iks — plyus-minus ikkidan uch.`,
          board: [
            { type: 'write', text: r`2) $3x^2 - 12x = 0 \Rightarrow 3x(x - 4) = 0$`, color: BLUE },
            { type: 'write', text: r`$x = 0$ yoki $x = 4$`, color: GREEN },
            {
              type: 'write',
              text: r`$4x^2 - 9 = 0 \Rightarrow x^2 = \frac{9}{4} \Rightarrow x = \pm\frac{3}{2}$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Uchinchisi — D nol va D manfiy bo'lgan hollar. To'qqiz iks kvadrat ayiruv olti iks qo'shuv bir: D nolga teng, ildiz bitta — uchdan bir. Iks kvadrat qo'shuv iks qo'shuv uch: D minus o'n bir, ildiz yo'q. Endi siz: iks kvadrat ayiruv to'rt iks qo'shuv beshning nechta ildizi bor?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $9x^2 - 6x + 1 = 0$: $\ D = 0$, $\ x = \frac{1}{3}$`,
              color: GREEN,
            },
            { type: 'write', text: r`$x^2 + x + 3 = 0$: $\ D = -11 < 0$ — yo'q`, color: RED },
            { type: 'write', text: r`$x^2 - 4x + 5 = 0$: $\ ?$` },
          ],
          check: {
            question: r`$x^2 - 4x + 5 = 0$ tenglama nechta haqiqiy ildizga ega?`,
            choices: ['Ikkita', 'Bitta', 'Birorta ham yo‘q', 'Cheksiz ko‘p'],
            answerIndex: 2,
            explanation: r`$D = 16 - 20 = -4 < 0$ — haqiqiy ildiz yo'q.`,
          },
        },
        {
          say: r`To'rtinchisi — parametrli masala, Milliy sertifikatda ko'p uchraydi. m ning qanday qiymatida iks kvadrat ayiruv olti iks qo'shuv m tenglama bitta ildizga ega? Bitta ildiz — bu D nolga teng degani. Tenglama tuzing va m ni toping.`,
          board: [
            { type: 'write', text: r`4) $x^2 - 6x + m = 0$ — bitta ildiz`, color: BLUE },
            { type: 'write', text: r`$D = 36 - 4m = 0$` },
          ],
          check: {
            question: r`$m$ ning qanday qiymatida $x^2 - 6x + m = 0$ bitta ildizga ega?`,
            choices: ['$m = 6$', '$m = 9$', '$m = 36$', '$m = -9$'],
            answerIndex: 1,
            explanation: r`$36 - 4m = 0 \Rightarrow m = 9$; bunda $(x - 3)^2 = 0$, $x = 3$.`,
          },
        },
        {
          say: r`Va nihoyat, bog' masalasiga qaytamiz. D — to'qqiz qo'shuv ikki yuz sakson, ya'ni ikki yuz sakson to'qqiz, bu o'n yettining kvadrati. Ildizlar — yetti va minus o'n. Uzunlik manfiy bo'lmaydi, shuning uchun eni yetti metr, bo'yi o'n metr. Tekshiruv: yetti karra o'n — yetmish!`,
          board: [
            { type: 'write', text: r`5) $x^2 + 3x - 70 = 0$`, color: BLUE },
            { type: 'write', text: r`$D = 9 + 280 = 289 = 17^2$` },
            { type: 'write', text: r`$x = \frac{-3 \pm 17}{2}$: $\ 7$ yoki $-10$ (yaramaydi)` },
            { type: 'write', text: 'Javob: 7 m va 10 m', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$b$ manfiy bo'lganda $b^2$ ni manfiy yozish: $x^2 - 5x + 6 = 0$ da $D = -25 - 24$ \emph{noto'g'ri}. $b = -5$, $b^2 = (-5)^2 = 25$, $D = 25 - 24 = 1$.
\end{remark}
\begin{remark}[2-xato]
Tenglamani $x$ ga bo'lish: $3x^2 = 12x \Rightarrow 3x = 12 \Rightarrow x = 4$ \emph{noto'g'ri} — $x = 0$ ildiz yo'qoldi. To'g'risi: $3x(x - 4) = 0$, $x = 0$ yoki $x = 4$.
\end{remark}
\begin{remark}[3-xato]
Standart ko'rinishga keltirmasdan koeffitsiyentlarni olish: $x^2 = 3x + 4$ da «$a = 1$, $b = 3$, $c = 4$» \emph{noto'g'ri}. Avval $x^2 - 3x - 4 = 0$: $b = -3$, $c = -4$, $D = 25$, $x = 4$ yoki $x = -1$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — b manfiy bo'lganda. Iks kvadrat ayiruv besh iks qo'shuv olti: b — minus besh, uning kvadrati esa plyus yigirma besh! Ko'pchilik minus yigirma besh deb yozadi va D manfiy chiqib, «ildiz yo'q» deb xato qiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 - 5x + 6$: $\ D = -25 - 24$ ✗`, color: RED },
            { type: 'write', text: r`$D = (-5)^2 - 24 = 25 - 24 = 1$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — tenglamani iksga bo'lib yuborish. Uch iks kvadrat teng o'n ikki iks. Ikki tomonni iksga bo'lsak, iks teng to'rt qoladi, lekin iks teng nol ham ildiz edi! Noma'lumli ifodaga bo'lmaymiz — ko'paytuvchilarga ajratamiz. Uchinchi xato — standart ko'rinishga keltirmasdan a, b, c ni olish.`,
          board: [
            {
              type: 'write',
              text: r`$3x^2 = 12x \ |:x \Rightarrow x = 4$ ✗ (0 yo'qoldi)`,
              color: RED,
            },
            { type: 'write', text: r`$3x(x - 4) = 0 \Rightarrow x = 0,\ x = 4$ ✓`, color: GREEN },
            { type: 'write', text: 'Avval hammasini chapga o‘tkazamiz!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks kvadrat teng uch iks qo'shuv to'rt. Avval standart ko'rinishga keltiring, keyin yeching. Ildizlar qaysi?`,
          board: [{ type: 'write', text: r`$x^2 = 3x + 4$`, color: RED }],
          check: {
            question: r`$x^2 = 3x + 4$ tenglamaning ildizlari:`,
            choices: [r`$-4$ va $1$`, r`$4$ va $-1$`, "Ildiz yo'q", r`$3$ va $4$`],
            answerIndex: 1,
            explanation: r`$x^2 - 3x - 4 = 0$, $D = 9 + 16 = 25$, $x = \frac{3 \pm 5}{2}$: $x = 4$ yoki $x = -1$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Kvadrat tenglama: $ax^2 + bx + c = 0$, $a \ne 0$.
\item Diskriminant: $D = b^2 - 4ac$.
\item $D > 0$: $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$; $\ D = 0$: $x = -\frac{b}{2a}$; $\ D < 0$: haqiqiy ildiz yo'q.
\item Formula to'la kvadrat ajratishdan kelib chiqadi.
\item Chala tenglamalar: ko'paytuvchilarga ajratish yoki $x^2 = k$.
\end{itemize}
\textbf{Keyingi mavzular:} Viet teoremasi, kasr-ratsional va bikvadrat tenglamalar, 9-sinfda kvadrat funksiya va kvadrat tengsizliklar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Kvadrat tenglamani standart ko'rinishga keltiramiz, diskriminantni hisoblaymiz va uning ishorasiga qarab ildizlarni topamiz. Formula sehr emas — u to'la kvadrat ajratishdan kelib chiqadi. Chala tenglamalarni esa tezroq yo'l bilan yechamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`D = b^2 - 4ac` },
            { type: 'formula', latex: r`x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}` },
            { type: 'write', text: r`$D > 0$: 2 ta, $\ D = 0$: 1 ta, $\ D < 0$: yo'q` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keyingi darsda Viet teoremasini o'rganamiz — u ildizlarni ko'pincha og'zaki topishga yordam beradi. 9-sinfda esa kvadrat funksiya grafigi bu tenglamani chizmada ko'rsatadi. Endi mashqlarni bajaring va har gal a, b, c ni ishorasi bilan yozing. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: Viet teoremasi, kvadrat funksiya' },
            { type: 'formula', latex: r`x_1 + x_2 = -\frac{b}{a},\quad x_1 x_2 = \frac{c}{a}` },
          ],
        },
      ],
    },
  ],
};
