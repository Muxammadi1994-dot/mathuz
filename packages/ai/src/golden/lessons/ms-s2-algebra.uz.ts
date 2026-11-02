import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** Milliy sertifikat, 2-bosqich. Algebra (7–9-sinf): ifodalar, kvadrat tenglama va Viyet, tengsizliklar, sistemalar, progressiyalar, funksiyalar — oltin dars (imtihonga tayyorlov). */
export const lesson: GoldenLesson = {
  topicId: 'ms-s2-algebra',
  locale: 'uz',
  grade: null,
  plan: {
    title: 'Algebra 7–9 (Milliy sertifikat)',
    objectives: [
      "Qisqa ko'paytirish formulalari yordamida sonli va harfli ifodalarni tez soddalashtira oladi",
      'Kvadrat tenglamani yechib, Viyet teoremasi bilan ildizlarga oid ifodalarni hisoblay oladi',
      'Chiziqli va kvadrat tengsizliklarni, ikki noma’lumli sistemalarni yecha oladi',
      'Arifmetik va geometrik progressiya formulalarini imtihon masalalarida qo‘llay oladi',
      'Ochiq topshiriqlarda aniqlanish sohasi va tekshirish orqali begona ildizlardan qochadi',
    ],
    prerequisites: [
      'Kasrlar va daraja xossalari',
      'Chiziqli tenglamalar',
      "Ko'phadlar ustida amallar",
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Algebra imtihonda',
        goal: '7–9-sinf algebrasining imtihondagi o‘rni va ochiq topshiriqlar xususiyatini ko‘rsatish',
        keyPoints: [
          '13–26-yopiq topshiriqlar (1 ball) va 36–40-ochiq topshiriqlar (2 ball)',
          'Ochiq topshiriqda variant yo‘q — tekshirish majburiy',
          'Eng ko‘p uchraydigan turlar: soddalashtirish, kvadrat tenglama, tengsizlik, sistema, progressiya',
        ],
        exampleIdeas: ['(x + 3)² = x² + 6x + 9'],
      },
      {
        id: 'simplify',
        kind: 'method',
        title: "Qisqa ko'paytirish formulalari va soddalashtirish",
        goal: 'Sonli va ratsional ifodalarni formulalar orqali soddalashtirish',
        keyPoints: [
          '(a ± b)² = a² ± 2ab + b², a² − b² = (a − b)(a + b), a³ ± b³',
          'Sonli ifodada formulani ko‘rish: 51² − 49²',
          '√(a²) = |a|',
          'Kasrni qisqartirishdan oldin ko‘paytuvchilarga ajratish',
        ],
        exampleIdeas: [
          '(51² − 49²)/25 = 8',
          '√((2 − √5)²) = √5 − 2',
          '(a² − 4)/(a² + 4a + 4) : (a − 2)/(3a + 6) = 3',
        ],
      },
      {
        id: 'quadratic',
        kind: 'method',
        title: 'Kvadrat tenglama va Viyet teoremasi',
        goal: 'Diskriminant va Viyet teoremasi bilan tez ishlash',
        keyPoints: [
          'D = b² − 4ac, x = (−b ± √D)/(2a)',
          'Viyet: x₁ + x₂ = −b/a, x₁x₂ = c/a',
          'Simmetrik ifodalar: x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂',
        ],
        exampleIdeas: [
          'x² − 7x + 10 = 0 → 2; 5',
          'x² − 5x + 3 = 0: x₁² + x₂² = 19, 1/x₁ + 1/x₂ = 5/3',
        ],
      },
      {
        id: 'inequalities',
        kind: 'method',
        title: 'Tengsizliklar',
        goal: 'Chiziqli va kvadrat tengsizliklarni yechish',
        keyPoints: [
          'Manfiy songa bo‘lganda tengsizlik belgisi almashadi',
          'Kvadrat tengsizlik: ildizlar + parabola shoxlari',
          'Butun yechimlar sonini sanash',
        ],
        exampleIdeas: ['−2x + 3 > 7 → x < −2', 'x² − x − 6 ≤ 0 → [−2; 3], 6 ta butun yechim'],
      },
      {
        id: 'systems',
        kind: 'method',
        title: 'Tenglamalar sistemalari',
        goal: "Qo'shish usuli va Viyet orqali sistemalarni yechish",
        keyPoints: [
          "Qo'shish va o'rniga qo'yish usullari",
          'x + y = s, xy = p — Viyet bo‘yicha t² − st + p = 0',
        ],
        exampleIdeas: ['2x + y = 7, x − y = 2 → (3; 1)', 'x + y = 5, xy = 6 → x² + y² = 13'],
      },
      {
        id: 'progressions',
        kind: 'method',
        title: 'Progressiyalar',
        goal: 'Arifmetik va geometrik progressiya formulalarini qo‘llash',
        keyPoints: [
          'aₙ = a₁ + (n − 1)d, Sₙ = (a₁ + aₙ)n/2',
          'bₙ = b₁qⁿ⁻¹, Sₙ = b₁(qⁿ − 1)/(q − 1)',
          'Ikki had berilsa — d ni ayirmadan topish',
        ],
        exampleIdeas: [
          'a₁ = 3, d = 4: a₁₀ = 39, S₁₀ = 210',
          'b₁ = 2, q = 3: b₅ = 162, S₄ = 80',
          'a₃ = 7, a₇ = 19 → a₂₀ = 58',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Imtihon misollari: oddiydan ochiq topshiriqqacha',
        goal: 'Blokning asosiy turlarini imtihon darajasida yechish',
        keyPoints: [
          'Formula bilan soddalashtirish',
          'Kvadrat funksiya: uch, nollar, eng kichik qiymat',
          'Ikki nuqtadan o‘tuvchi to‘g‘ri chiziq',
          'Parametrli kvadrat tenglama',
          'Ochiq topshiriq: kasr-ratsional tenglama',
        ],
        exampleIdeas: [
          '(a + 3)² − (a − 3)² = 12a',
          'y = x² − 4x + 3: uchi (2; −1)',
          'A(1; 3), B(3; 7) → y = 2x + 1',
          'x² − 6x + m = 0, x₁ − x₂ = 2 → m = 8',
          '6/(x² − 9) + 1/(x + 3) = x/(x − 3) → x = 1',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik tuzoqlar',
        goal: "Algebradagi eng ko'p uchraydigan xatolarni tahlil qilish",
        keyPoints: [
          '(a + b)² = a² + b² va √(x²) = x deb yozish',
          'Tenglamani x ga bo‘lib ildiz yo‘qotish',
          'D < 0 bo‘lganda Viyetni qo‘llash',
        ],
        exampleIdeas: ['x² = 3x → x = 0 yoki 3', 'x² + 2x + 5 = 0: D < 0'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa va keyingi qadamlar',
        goal: 'Asosiy usullarni jamlash va mashq rejasini berish',
        keyPoints: [
          "Ifodalarni soddalashtirishda avval qisqa ko'paytirish formulasini ko'ramiz va kasrni faqat ko'paytuvchilarga ajratgandan keyin qisqartiramiz.",
          "Kvadrat tenglamada Viyet teoremasi ildizlarni tez topish va simmetrik ifodalarni hisoblash imkonini beradi, lekin faqat D ≥ 0 bo'lganda.",
          "Ochiq topshiriqlarda variant yo'q, shuning uchun aniqlanish sohasini yozamiz, tengsizlikni manfiy songa bo'lganda belgini almashtiramiz va javobni o'rniga qo'yib tekshiramiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Milliy sertifikatda 7–9-sinf materiali ikki joyda keladi:
\begin{itemize}
\item \textbf{13–26-topshiriqlar} — yopiq (to'rtta variant), har biri 1 ball;
\item \textbf{36–40-topshiriqlar} — ochiq, javobni o'zingiz yozasiz, har biri 2 ball.
\end{itemize}
Algebra bu topshiriqlarning katta qismini tashkil qiladi: ifodalarni soddalashtirish, kvadrat tenglama va Viyet teoremasi, tengsizliklar, sistemalar, progressiyalar, funksiya grafiklari.
\begin{remark}
Ochiq topshiriqda variant yo'q: javobni tekshirishning yagona yo'li — uni shartga qo'yish. Shuning uchun aniqlanish sohasi va tekshirish bu yerda majburiy.
\end{remark}`,
      steps: [
        {
          say: r`Assalomu alaykum! Bugun Milliy sertifikatning eng katta bloki — 7–9-sinf algebrasini takrorlaymiz. U o'n uchinchidan yigirma oltinchigacha bo'lgan test topshiriqlarida va 36–40-ochiq topshiriqlarda keladi. Ochiq topshiriqlar ikki balldan — ular ayniqsa qimmat.`,
          board: [
            { type: 'write', text: '13–26: yopiq, 1 ball (7–9-sinf)', color: BLUE },
            { type: 'write', text: '36–40: ochiq, 2 ball — javobni o‘zingiz yozasiz', color: BLUE },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Ochiq topshiriqning xavfi shundaki, variantlar yo'q — xato javobni hech narsa "ushlab qolmaydi". Shuning uchun bugun har bir turda tekshirish usulini ham ko'rsataman. Asosiy turlar beshta: soddalashtirish, kvadrat tenglama, tengsizlik, sistema va progressiya.`,
          board: [
            { type: 'write', text: '1) Soddalashtirish 2) Kvadrat tenglama' },
            { type: 'write', text: '3) Tengsizlik 4) Sistema 5) Progressiya' },
            { type: 'write', text: 'Ochiq topshiriq: AS + tekshirish!', color: RED },
          ],
        },
        {
          say: r`Qizib olamiz. Iks qo'shuv uchning kvadratini oching. Bu formula bugun ko'p ishlatiladi, shuning uchun uni avtomatik bilish kerak.`,
          board: [{ type: 'write', text: r`$(x + 3)^2 = \ ?$`, color: BLUE }],
          check: {
            question: r`$(x + 3)^2$ nimaga teng?`,
            choices: [r`$x^2 + 6x + 9$`, r`$x^2 + 9$`, r`$x^2 + 3x + 9$`, r`$x^2 + 6x + 6$`],
            answerIndex: 0,
            explanation: r`$(a + b)^2 = a^2 + 2ab + b^2$: $x^2 + 2 \cdot 3x + 9$.`,
          },
        },
      ],
    },
    /* 2. simplify */
    {
      materialLatex: r`\begin{rule}[qisqa ko'paytirish formulalari]
\[ (a \pm b)^2 = a^2 \pm 2ab + b^2, \qquad a^2 - b^2 = (a - b)(a + b), \]
\[ a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2). \]
Shuningdek $\sqrt{a^2} = |a|$.
\end{rule}
\begin{example}
$\frac{51^2 - 49^2}{25} = \frac{(51 - 49)(51 + 49)}{25} = \frac{2 \cdot 100}{25} = 8$.
\end{example}
\begin{example}
$\sqrt{(2 - \sqrt{5})^2} = |2 - \sqrt{5}| = \sqrt{5} - 2$, chunki $\sqrt{5} > 2$.
\end{example}
\begin{example}
Soddalashtiring: $\frac{a^2 - 4}{a^2 + 4a + 4} : \frac{a - 2}{3a + 6}$.
\end{example}
\begin{solution}
\[ \frac{(a - 2)(a + 2)}{(a + 2)^2} \cdot \frac{3(a + 2)}{a - 2} = 3 \qquad (a \ne \pm 2). \]
\end{solution}`,
      steps: [
        {
          say: r`Birinchi tur — soddalashtirish. Asosiy qurol — qisqa ko'paytirish formulalari. Ularni ikki yo'nalishda ko'rish kerak: chapdan o'ngga — ochish, o'ngdan chapga — ko'paytuvchilarga ajratish. Imtihonda ko'pincha ikkinchisi kerak bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`(a \pm b)^2 = a^2 \pm 2ab + b^2` },
            { type: 'formula', latex: r`a^2 - b^2 = (a - b)(a + b)` },
            { type: 'formula', latex: r`a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Sonli ifodada formulani ko'rish — vaqtni tejash. 51 ning kvadratidan 49 ning kvadratini ayirish uchun kvadratga oshirmaymiz: bu kvadratlar ayirmasi! Ayirma ikki, yig'indi yuz. Ildiz ostidagi kvadratda esa modul paydo bo'ladi — ildiz beshi ikkidan katta, shuning uchun ishorani almashtiramiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{51^2 - 49^2}{25} = \frac{2 \cdot 100}{25} = 8$`,
              color: GREEN,
            },
            { type: 'write', text: r`$\sqrt{(2 - \sqrt{5})^2} = |2 - \sqrt{5}|$` },
            { type: 'write', text: r`$= \sqrt{5} - 2$`, color: GREEN },
          ],
        },
        {
          say: r`Ratsional kasrlarda qoida bitta: avval hamma surat va maxrajni ko'paytuvchilarga ajratamiz, keyin qisqartiramiz. Qarang, bu uzun ifoda uchga teng bo'lib qoladi. Endi o'zingiz: iks kvadrat minus to'qqizni iks kvadrat minus uch iksga bo'ling.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{a^2 - 4}{a^2 + 4a + 4} : \frac{a - 2}{3a + 6}$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$= \frac{(a - 2)(a + 2)}{(a + 2)^2} \cdot \frac{3(a + 2)}{a - 2}$`,
            },
            { type: 'write', text: r`$= 3$`, color: GREEN },
          ],
          check: {
            question: r`$\frac{x^2 - 9}{x^2 - 3x}$ ni soddalashtiring.`,
            choices: [r`$\frac{x + 3}{x}$`, r`$\frac{x - 3}{x}$`, r`$x + 3$`, r`$\frac{3}{x}$`],
            answerIndex: 0,
            explanation: r`$\frac{(x - 3)(x + 3)}{x(x - 3)} = \frac{x + 3}{x}$.`,
          },
        },
      ],
    },
    /* 3. quadratic */
    {
      materialLatex: r`\begin{rule}
$ax^2 + bx + c = 0$ ($a \ne 0$), $D = b^2 - 4ac$. $D > 0$ da ikki ildiz, $D = 0$ da bitta, $D < 0$ da haqiqiy ildiz yo'q:
\[ x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}. \]
\end{rule}
\begin{theorem}[Viyet]
Agar $x_1$, $x_2$ — $ax^2 + bx + c = 0$ ning ildizlari bo'lsa, $x_1 + x_2 = -\frac{b}{a}$, $x_1 x_2 = \frac{c}{a}$.
\end{theorem}
\begin{example}
$x^2 - 7x + 10 = 0$: $D = 49 - 40 = 9$, $x = \frac{7 \pm 3}{2}$, ya'ni $5$ va $2$. Viyet bilan: yig'indisi $7$, ko'paytmasi $10$ — darhol $2$ va $5$.
\end{example}
\begin{example}
$x^2 - 5x + 3 = 0$ ($D = 13 > 0$): $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = 25 - 6 = 19$, $\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 x_2} = \frac{5}{3}$.
\end{example}`,
      steps: [
        {
          say: r`Ikkinchi tur — kvadrat tenglama. Diskriminant formulasi ishonchli, lekin sekin. Butun ildizli tenglamalarda Viyet teoremasi bilan og'zaki topish tezroq: yig'indisi yetti, ko'paytmasi o'n bo'lgan ikki son — ikki va besh.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`D = b^2 - 4ac, \quad x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}`,
            },
            { type: 'write', text: r`$x^2 - 7x + 10 = 0$: $D = 49 - 40 = 9$` },
            {
              type: 'write',
              text: r`$x = \frac{7 \pm 3}{2}$: $\ x_1 = 5$, $x_2 = 2$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Imtihon esa ko'pincha ildizlarni topishni emas, ularga oid ifodani hisoblashni so'raydi. Ildizlar irratsional bo'lsa ham, Viyet ishlaydi. Kvadratlar yig'indisini yig'indining kvadrati orqali ifodalaymiz: yigirma besh ayiruv olti — o'n to'qqiz.`,
          board: [
            { type: 'formula', latex: r`x_1 + x_2 = -\frac{b}{a}, \qquad x_1 x_2 = \frac{c}{a}` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$x^2 - 5x + 3 = 0$: $\ x_1 + x_2 = 5$, $x_1x_2 = 3$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x_1^2 + x_2^2 = 5^2 - 2 \cdot 3 = 19$`, color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz. Xuddi shu tenglama uchun ildizlarga teskari sonlar yig'indisini toping. Maslahat: kasrlarni umumiy maxrajga keltiring — suratda yig'indi, maxrajda ko'paytma paydo bo'ladi.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 x_2} = \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`$x^2 - 5x + 3 = 0$ uchun $\frac{1}{x_1} + \frac{1}{x_2}$ nimaga teng?`,
            choices: [r`$\frac{5}{3}$`, r`$\frac{3}{5}$`, r`$-\frac{5}{3}$`, '$15$'],
            answerIndex: 0,
            explanation: r`$\frac{x_1 + x_2}{x_1 x_2} = \frac{5}{3}$.`,
          },
        },
      ],
    },
    /* 4. inequalities */
    {
      materialLatex: r`\begin{rule}
Tengsizlikning ikkala tomonini \textbf{manfiy} songa ko'paytirganda yoki bo'lganda tengsizlik belgisi \textbf{qarama-qarshisiga} almashadi.
\end{rule}
\begin{example}
$-2x + 3 > 7$: $-2x > 4$, $x < -2$.
\end{example}
\begin{rule}[kvadrat tengsizlik]
$ax^2 + bx + c$ ning ildizlarini topamiz va $y = ax^2 + bx + c$ parabolani tasavvur qilamiz: $a > 0$ da shoxlari yuqoriga, ildizlar orasida funksiya manfiy, tashqarisida musbat.
\end{rule}
\begin{example}
$x^2 - x - 6 \le 0$: $(x - 3)(x + 2) \le 0$, ildizlar $-2$ va $3$, javob $[-2; 3]$. Butun yechimlar: $-2, -1, 0, 1, 2, 3$ — $6$ ta.
\end{example}`,
      steps: [
        {
          say: r`Uchinchi tur — tengsizliklar. Chiziqli tengsizlik tenglama kabi yechiladi, faqat bitta farq bor: manfiy songa bo'lganda belgi almashadi. Bu yerda minus ikkiga bo'lamiz — "katta" belgisi "kichik"ka aylanadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$-2x + 3 > 7$`, color: BLUE },
            { type: 'write', text: r`$-2x > 4 \quad | : (-2)$` },
            { type: 'write', text: r`$x < -2$ — belgi almashdi!`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Kvadrat tengsizlikda ildizlarni topamiz va parabolani chizamiz. Ildizlar minus ikki va uch, shoxlar yuqoriga. Grafikka qarang: parabola o'qdan pastda — aynan ildizlar orasida. Tengsizlik noqat'iy, shuning uchun uchlari ham kiradi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 - x - 6 \le 0 \iff (x - 3)(x + 2) \le 0$`, color: BLUE },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - x - 6', color: BLUE },
            { type: 'point', at: [-2, 0], label: '-2' },
            { type: 'point', at: [3, 0], label: '3' },
            { type: 'write', text: r`$x \in [-2; 3]$`, color: GREEN },
          ],
        },
        {
          say: r`Imtihonda ko'pincha javob oraliq emas, balki butun yechimlar soni so'raladi. Bu yerda ikkita tuzoq bor: uchlarni unutish va nolni unutish. Oraliqdagi butun sonlarni sanab ko'ring.`,
          board: [{ type: 'write', text: r`$[-2; 3]$ dagi butun sonlar: ?`, color: BLUE }],
          check: {
            question: r`$x^2 - x - 6 \le 0$ tengsizlik nechta butun yechimga ega?`,
            choices: ['$6$', '$5$', '$4$', '$7$'],
            answerIndex: 0,
            explanation: r`$-2, -1, 0, 1, 2, 3$ — oltita (uchlari ham kiradi).`,
          },
        },
      ],
    },
    /* 5. systems */
    {
      materialLatex: r`\begin{example}
$\begin{cases} 2x + y = 7 \\ x - y = 2 \end{cases}$ — tenglamalarni qo'shamiz: $3x = 9$, $x = 3$, $y = 1$.
\end{example}
\begin{rule}
$x + y = s$, $xy = p$ ko'rinishidagi sistemada $x$ va $y$ — Viyet teoremasiga ko'ra $t^2 - st + p = 0$ ning ildizlari. Ko'pincha $x$, $y$ ni topish shart emas: $x^2 + y^2 = s^2 - 2p$.
\end{rule}
\begin{example}
$x + y = 5$, $xy = 6$: $t^2 - 5t + 6 = 0$, $t = 2$ yoki $3$; yechimlar $(2; 3)$ va $(3; 2)$; $x^2 + y^2 = 25 - 12 = 13$.
\end{example}`,
      steps: [
        {
          say: r`To'rtinchi tur — sistemalar. Chiziqli sistemada qo'shish usuli eng tez: bu yerda igreklar qarama-qarshi ishorali, tenglamalarni qo'shsak ular yo'qoladi. Uch iks to'qqiz, iks uch, igrek bir.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\begin{cases} 2x + y = 7 \\ x - y = 2 \end{cases}` },
            { type: 'write', text: r`$+$: $\ 3x = 9$, $\ x = 3$` },
            { type: 'write', text: r`$y = x - 2 = 1$; $\ (3; 1)$`, color: GREEN },
          ],
        },
        {
          say: r`Nochiziqli sistemada yig'indi va ko'paytma berilsa — bu Viyet! Iks va igrek kvadrat tenglamaning ildizlari: ikki va uch. Lekin imtihon ko'pincha ifodani so'raydi, masalan kvadratlar yig'indisini. Uni ildizlarni topmasdan ham hisoblash mumkin.`,
          board: [
            { type: 'write', text: r`$x + y = 5$, $\ xy = 6$`, color: BLUE },
            { type: 'write', text: r`$t^2 - 5t + 6 = 0 \Rightarrow (2; 3), (3; 2)$` },
            { type: 'write', text: r`$x^2 + y^2 = (x + y)^2 - 2xy$`, color: RED },
          ],
          check: {
            question: r`$x + y = 5$, $xy = 6$ bo'lsa, $x^2 + y^2$ nimaga teng?`,
            choices: ['$13$', '$25$', '$19$', '$37$'],
            answerIndex: 0,
            explanation: r`$25 - 2 \cdot 6 = 13$ (tekshirish: $4 + 9 = 13$).`,
          },
        },
      ],
    },
    /* 6. progressions */
    {
      materialLatex: r`\begin{rule}[arifmetik progressiya]
\[ a_n = a_1 + (n - 1)d, \qquad S_n = \frac{a_1 + a_n}{2} \cdot n. \]
\end{rule}
\begin{rule}[geometrik progressiya]
\[ b_n = b_1 q^{n-1}, \qquad S_n = \frac{b_1 (q^n - 1)}{q - 1} \quad (q \ne 1). \]
\end{rule}
\begin{example}
$a_1 = 3$, $d = 4$: $a_{10} = 3 + 9 \cdot 4 = 39$, $S_{10} = \frac{3 + 39}{2} \cdot 10 = 210$.
\end{example}
\begin{example}
$b_1 = 2$, $q = 3$: $b_5 = 2 \cdot 3^4 = 162$, $S_4 = \frac{2(3^4 - 1)}{2} = 80$ (tekshirish: $2 + 6 + 18 + 54 = 80$).
\end{example}
\begin{remark}
Ikki had berilsa: $a_m - a_k = (m - k)d$. Masalan, $a_3 = 7$, $a_7 = 19$: $4d = 12$, $d = 3$.
\end{remark}`,
      steps: [
        {
          say: r`Beshinchi tur — progressiyalar. Arifmetikda har safar bir xil son qo'shiladi, geometrikda bir xil songa ko'paytiriladi. n-had formulasida d ning oldida n emas, n minus bir turishiga e'tibor bering: birinchi haddan o'ninchigacha to'qqizta qadam bor.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`a_n = a_1 + (n - 1)d, \quad S_n = \frac{a_1 + a_n}{2} \cdot n`,
            },
            { type: 'write', text: r`$a_1 = 3$, $d = 4$: $\ a_{10} = 3 + 9 \cdot 4 = 39$` },
            { type: 'write', text: r`$S_{10} = \frac{3 + 39}{2} \cdot 10 = 210$`, color: GREEN },
          ],
        },
        {
          say: r`Geometrik progressiyada ham xuddi shunday: n-hadda q ning darajasi n minus bir. Birinchi had ikki, maxraj uch bo'lsa, beshinchi had ikki karra uchning to'rtinchi darajasi — 162. Yig'indi formulasini kichik sonlarda qo'lda tekshirish oson.`,
          board: [
            {
              type: 'formula',
              latex: r`b_n = b_1 q^{n-1}, \quad S_n = \frac{b_1(q^n - 1)}{q - 1}`,
            },
            { type: 'write', text: r`$b_5 = 2 \cdot 3^4 = 162$` },
            {
              type: 'write',
              text: r`$S_4 = \frac{2 \cdot 80}{2} = 80 = 2 + 6 + 18 + 54$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Imtihonda ko'pincha birinchi had va ayirma berilmaydi, balki ikkita ixtiyoriy had beriladi. Uchinchi va yettinchi had orasida to'rtta qadam bor. Ayirmani toping, keyin birinchi hadni va yigirmanchi hadni hisoblang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a_3 = 7$, $\ a_7 = 19$, $\ a_{20} = \ ?$`, color: BLUE },
            { type: 'write', text: r`$a_7 - a_3 = 4d = 12$` },
          ],
          check: {
            question: r`$a_3 = 7$, $a_7 = 19$ bo'lsa, $a_{20}$ nimaga teng?`,
            choices: ['$58$', '$61$', '$60$', '$55$'],
            answerIndex: 0,
            explanation: r`$d = 3$, $a_1 = 7 - 2 \cdot 3 = 1$, $a_{20} = 1 + 19 \cdot 3 = 58$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}[oddiy]
Soddalashtiring: $(a + 3)^2 - (a - 3)^2$.
\end{example}
\begin{solution}
Kvadratlar ayirmasi: $\big((a + 3) - (a - 3)\big)\big((a + 3) + (a - 3)\big) = 6 \cdot 2a = 12a$.
\end{solution}
\begin{example}[tipik]
$y = x^2 - 4x + 3$ funksiyaning eng kichik qiymatini va nollarini toping.
\end{example}
\begin{solution}
Uchi: $x_0 = -\frac{b}{2a} = 2$, $y_0 = 4 - 8 + 3 = -1$. Eng kichik qiymat $-1$. Nollari (Viyet): $1$ va $3$.
\end{solution}
\begin{example}[tipik]
$A(1; 3)$ va $B(3; 7)$ nuqtalardan o'tuvchi to'g'ri chiziq tenglamasini toping.
\end{example}
\begin{solution}
$k = \frac{7 - 3}{3 - 1} = 2$; $3 = 2 \cdot 1 + b$, $b = 1$. Javob: $y = 2x + 1$.
\end{solution}
\begin{example}[qiyin]
$x^2 - 6x + m = 0$ tenglamaning ildizlaridan biri ikkinchisidan $2$ ga katta. $m$ ni toping.
\end{example}
\begin{solution}
$x_1 + x_2 = 6$, $x_1 - x_2 = 2$, demak $x_1 = 4$, $x_2 = 2$, $m = x_1 x_2 = 8$.
\end{solution}
\begin{example}[ochiq topshiriq]
Tenglamani yeching: $\frac{6}{x^2 - 9} + \frac{1}{x + 3} = \frac{x}{x - 3}$.
\end{example}
\begin{solution}
AS: $x \ne \pm 3$. Umumiy maxraj $(x - 3)(x + 3)$:
\[ 6 + (x - 3) = x(x + 3), \quad x^2 + 2x - 3 = 0, \quad x = 1 \text{ yoki } x = -3. \]
$x = -3$ AS ga kirmaydi. Javob: $x = 1$. Tekshirish: $-\frac{3}{4} + \frac{1}{4} = -\frac{1}{2} = \frac{1}{-2}$.
\end{solution}`,
      steps: [
        {
          say: r`Endi imtihon misollari. Birinchisi oddiy: qavslarni ochib ham bo'ladi, lekin kvadratlar ayirmasini ko'rsak tezroq. Ayirma olti, yig'indi ikki a — javob o'n ikki a.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $(a + 3)^2 - (a - 3)^2$`, color: BLUE },
            { type: 'write', text: r`$= \big((a + 3) - (a - 3)\big)\big((a + 3) + (a - 3)\big)$` },
            { type: 'write', text: r`$= 6 \cdot 2a = 12a$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — kvadrat funksiya. Uchning abssissasi minus b bo'lingan ikki a, ya'ni ikki. Uni funksiyaga qo'yamiz — minus bir. Grafikka qarang: shoxlar yuqoriga, demak uch — eng past nuqta. Funksiyaning eng kichik qiymati nechaga teng?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $y = x^2 - 4x + 3$`, color: BLUE },
            { type: 'write', text: r`$x_0 = -\frac{b}{2a} = 2$, $\ y_0 = 4 - 8 + 3 = -1$` },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 4*x + 3', color: BLUE },
            { type: 'point', at: [2, -1], label: '(2;-1)' },
            { type: 'point', at: [1, 0], label: '1' },
            { type: 'point', at: [3, 0], label: '3' },
          ],
          check: {
            question: r`$y = x^2 - 4x + 3$ funksiyaning eng kichik qiymati qancha?`,
            choices: ['$-1$', '$2$', '$3$', '$1$'],
            answerIndex: 0,
            explanation: r`Uchi $(2; -1)$, shoxlar yuqoriga — eng kichik qiymat $y_0 = -1$. ($2$ — bu uchning abssissasi.)`,
          },
        },
        {
          say: r`Uchinchisi — ikki nuqtadan o'tuvchi to'g'ri chiziq. Burchak koeffitsienti — igreklar ayirmasini ikslar ayirmasiga bo'lamiz: to'rtni ikkiga, ya'ni ikki. Keyin bitta nuqtani qo'yib b ni topamiz. Ikkinchi nuqta bilan tekshiramiz: ikki karra uch qo'shuv bir — yetti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $A(1; 3)$, $B(3; 7)$, $\ y = kx + b$`, color: BLUE },
            {
              type: 'write',
              text: r`$k = \frac{7 - 3}{3 - 1} = 2$, $\ 3 = 2 + b \Rightarrow b = 1$`,
            },
            { type: 'write', text: r`$y = 2x + 1$; $\ B$: $2 \cdot 3 + 1 = 7$ ✓`, color: GREEN },
            { type: 'axes' },
            { type: 'plot', expr: '2*x + 1', color: GREEN },
            { type: 'point', at: [1, 3], label: 'A' },
            { type: 'point', at: [3, 7], label: 'B' },
          ],
        },
        {
          say: r`To'rtinchisi — parametrli tenglama, yopiq qismning eng qiyin turlaridan. Viyet bo'yicha ildizlar yig'indisi olti. Shartda ularning ayirmasi ikki. Ikki tenglamadan ildizlarni topamiz — to'rt va ikki, m esa ularning ko'paytmasi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $x^2 - 6x + m = 0$, $\ x_1 - x_2 = 2$`, color: BLUE },
            { type: 'write', text: r`Viyet: $x_1 + x_2 = 6$` },
            { type: 'write', text: r`$x_1 = 4$, $\ x_2 = 2$` },
            { type: 'write', text: r`$m = x_1 x_2 = 8$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Va ochiq topshiriq. Kasr-ratsional tenglamada birinchi ish — aniqlanish sohasi: maxrajlar nolga teng bo'lmasin, ya'ni iks plyus-minus uchga teng emas. Iks kvadrat minus to'qqiz — bu umumiy maxraj. Ikkala tomonni unga ko'paytiramiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) $\frac{6}{x^2 - 9} + \frac{1}{x + 3} = \frac{x}{x - 3}$`,
              color: BLUE,
            },
            { type: 'write', text: r`AS: $x \ne 3$, $x \ne -3$`, color: RED },
            { type: 'write', text: r`$6 + (x - 3) = x(x + 3)$` },
            { type: 'write', text: r`$x + 3 = x^2 + 3x$` },
            { type: 'write', text: r`$x^2 + 2x - 3 = 0$` },
          ],
        },
        {
          say: r`Ildizlar bir va minus uch. Endi eng muhim qadam: minus uch aniqlanish sohasiga kirmaydi — u begona ildiz. Uni javobga yozgan o'quvchi ikki ballni yo'qotadi. Bir esa tekshirishdan o'tadi. Xo'sh, tenglama nechta ildizga ega?`,
          board: [
            { type: 'write', text: r`$x_1 = 1$, $\ x_2 = -3$ — AS ga kirmaydi`, color: RED },
            { type: 'write', text: r`Tekshirish: $-\frac{3}{4} + \frac{1}{4} = -\frac{1}{2}$ ✓` },
            { type: 'write', text: r`Javob: $x = 1$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`$\frac{6}{x^2 - 9} + \frac{1}{x + 3} = \frac{x}{x - 3}$ tenglama nechta ildizga ega?`,
            choices: ['$1$', '$2$', '$0$'],
            answerIndex: 0,
            explanation: r`Kvadrat tenglamadan $1$ va $-3$ chiqadi, lekin $x = -3$ da maxraj nolga aylanadi. Faqat $x = 1$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$(a + b)^2 = a^2 + b^2$ — noto'g'ri, $2ab$ hadi tushib qolgan. $\sqrt{x^2} = x$ — faqat $x \ge 0$ da; umuman $\sqrt{x^2} = |x|$.
\end{remark}
\begin{remark}[2-xato]
Tenglamani noma'lum qatnashgan ifodaga bo'lib ildiz yo'qotish: $x^2 = 3x$ ni $x$ ga bo'lsak, faqat $x = 3$ qoladi. To'g'risi: $x^2 - 3x = 0$, $x(x - 3) = 0$, $x = 0$ yoki $x = 3$.
\end{remark}
\begin{remark}[3-xato]
Viyet teoremasini $D < 0$ da qo'llash. $x^2 + 2x + 5 = 0$ da $D = 4 - 20 < 0$ — haqiqiy ildizlar yo'q, shuning uchun "ildizlar yig'indisi $-2$" degan javob noto'g'ri. Avval $D$ ni tekshiring.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik tuzoqlar. Birinchisi — yig'indining kvadratini kvadratlar yig'indisi deb yozish. O'rta had, ikki a b, tushib qoladi. Ikkinchisi — iks kvadratdan ildiz, bu iks emas, iksning moduli.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(a + b)^2 = a^2 + b^2$ — XATO`, color: RED },
            { type: 'write', text: r`$(a + b)^2 = a^2 + 2ab + b^2$ ✓`, color: GREEN },
            { type: 'write', text: r`$\sqrt{x^2} = |x|$, $\ \sqrt{(-4)^2} = 4$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi tuzoq — noma'lumga bo'lish. $x^2 = 3x$ ni iksga bo'lsak, bitta ildiz qoladi, nol esa yo'qoladi. Chunki nolga bo'lib bo'lmaydi! To'g'ri yo'l — hammasini bir tomonga o'tkazib, ko'paytuvchilarga ajratish.`,
          board: [
            {
              type: 'write',
              text: r`$x^2 = 3x \ | : x \Rightarrow x = 3$ — ildiz yo'qoldi`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$x(x - 3) = 0 \Rightarrow x = 0$ yoki $x = 3$ ✓`,
              color: GREEN,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Uchinchi tuzoq ayyorona: "ildizlar yig'indisini toping" degan savolda Viyetni darhol qo'llashadi. Lekin diskriminant manfiy bo'lsa, haqiqiy ildizlar umuman yo'q! Shuning uchun avval diskriminantni tekshiring. Qani, sinab ko'ring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 + 2x + 5 = 0$: $D = 4 - 20 < 0$`, color: BLUE },
            { type: 'write', text: r`"$x_1 + x_2 = -2$" — XATO, ildiz yo'q`, color: RED },
          ],
          check: {
            question: r`$x^2 - 3x + 4 = 0$ tenglamaning haqiqiy ildizlari yig'indisi nimaga teng?`,
            choices: ["Haqiqiy ildizlar yo'q", '$3$', '$-3$', '$4$'],
            answerIndex: 0,
            explanation: r`$D = 9 - 16 = -7 < 0$, shuning uchun Viyet teoremasini qo'llab bo'lmaydi.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $(a \pm b)^2 = a^2 \pm 2ab + b^2$, $a^2 - b^2 = (a - b)(a + b)$; kasrni qisqartirishdan oldin ko'paytuvchilarga ajratamiz; $\sqrt{a^2} = |a|$.
\item Viyet: $x_1 + x_2 = -\frac{b}{a}$, $x_1x_2 = \frac{c}{a}$ (faqat $D \ge 0$ da); $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$.
\item Tengsizlikni manfiy songa bo'lganda belgi almashadi; kvadrat tengsizlik — ildizlar va parabola.
\item $a_n = a_1 + (n - 1)d$, $b_n = b_1q^{n-1}$.
\item Ochiq topshiriqda: AS $\to$ yechish $\to$ tekshirish.
\end{itemize}
\textbf{Keyingi mashq:} 10 ta soddalashtirish, 10 ta Viyet va parametrli tenglama, 5 ta kvadrat tengsizlik (butun yechimlar soni), 5 ta progressiya masalasi va 5 ta kasr-ratsional tenglama — ochiq topshiriq formatida, variantlarsiz.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Soddalashtirishda formulani ko'ramiz va faqat ko'paytuvchilarga ajratgandan keyin qisqartiramiz. Viyet teoremasi tez yo'l, lekin faqat diskriminant manfiy bo'lmaganda. Tengsizlikda manfiy songa bo'lsak, belgi almashadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: r`$a^2 - b^2 = (a - b)(a + b)$, $\ \sqrt{a^2} = |a|$` },
            {
              type: 'write',
              text: r`Viyet: $x_1 + x_2 = -\frac{b}{a}$, $x_1x_2 = \frac{c}{a}$ ($D \ge 0$)`,
            },
            { type: 'write', text: r`$a_n = a_1 + (n - 1)d$, $\ b_n = b_1q^{n-1}$` },
          ],
        },
        {
          say: r`Ochiq topshiriqlar uchun formula: aniqlanish sohasi, yechish, tekshirish. Keyingi mashq: soddalashtirish, Viyet va parametrli tenglamalar, tengsizliklar va progressiyalar — ayniqsa variantlarsiz, ochiq formatda. Omad!`,
          board: [
            { type: 'write', text: 'AS → yechish → tekshirish', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Mashq: Viyet, tengsizlik, progressiya', color: GRAY },
          ],
        },
      ],
    },
  ],
};
