import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 7-sinf. Tushuncha darsi: ko'phadni ko'paytuvchilarga ajratish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s2',
  conceptId: 'g7-factoring',
  locale: 'uz',
  grade: 7,
  plan: {
    title: "Ko'phadni ko'paytuvchilarga ajratish",
    objectives: [
      "Umumiy ko'paytuvchini qavsdan to'liq chiqara oladi",
      "Guruhlash usulini qo'llay oladi",
      "Qisqa ko'paytirish formulalarini «teskari» o'qiy oladi",
      "x² + px + q uchhadni (x + m)(x + n) ko'rinishida yoza oladi",
      "Usullarni birlashtirib, hisoblash va tenglama yechishda qo'llay oladi",
    ],
    prerequisites: [
      "Ko'paytirishning taqsimot qonuni",
      "Qisqa ko'paytirish formulalari",
      "Birhad va ko'phadlarni ko'paytirish",
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: qavslarni ochish va formulalar',
        goal: 'Taqsimot qonuni va qisqa ko‘paytirish formulalarini yangilash',
        keyPoints: ['a(b + c) = ab + ac', '(a − b)(a + b) = a² − b²', '(a ± b)² = a² ± 2ab + b²'],
        exampleIdeas: ['(x + 3)² = x² + 6x + 9'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Ko‘paytma nimaga qulay?',
        goal: 'Ko‘paytma shakli hisob va tenglamada qulay ekanini ko‘rsatish',
        keyPoints: ['53² − 47² ni tez hisoblash', 'x² − 5x = 0: ko‘paytma nolga teng bo‘lsa…'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Yuzani bo‘laklardan yig‘amiz',
        goal: 'To‘g‘ri to‘rtburchak yuzi: yig‘indi ↔ ko‘paytma',
        keyPoints: ['x² + 3x + 2x + 6 = (x + 2)(x + 3)', '6x² + 9x = 3x(2x + 3)'],
        exampleIdeas: ['Umumiy ko‘paytuvchi 3x'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Ta’rif va to‘rt usul',
        goal: 'Ko‘paytuvchilarga ajratish ta’rifi; usullar va uchhad qoidasining asoslanishi',
        keyPoints: [
          'Umumiy ko‘paytuvchi',
          'Guruhlash',
          'Formulalar',
          'x² + px + q = (x + m)(x + n), m + n = p, mn = q',
        ],
        exampleIdeas: ['x² + 7x + 12 = (x + 3)(x + 4)'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Qaysi usulni tanlash kerak?',
        goal: 'Usul tanlash algoritmi; guruhlash',
        keyPoints: [
          'Avval umumiy ko‘paytuvchi',
          'Hadlar soni: 2 → kvadratlar ayirmasi, 3 → to‘la kvadrat yoki uchhad, 4 → guruhlash',
          'Qavslarni ochib tekshirish',
        ],
        exampleIdeas: ['2x³ − 3x² + 4x − 6 = (2x − 3)(x² + 2)', 'xy − 3y + 2x − 6'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Umumiy ko‘paytuvchi → formulalar → tez hisob → bir necha usul → tenglama',
        keyPoints: [
          '5a²b − 10ab²',
          '9x² − 49, 4x² − 12x + 9',
          '87² − 2 · 87 · 77 + 77², 53² − 47²',
          '2x³ − 18x',
          'x³ − 4x² − 9x + 36 = 0',
        ],
        exampleIdeas: [
          '5ab(a − 2b)',
          '(3x − 7)(3x + 7), (2x − 3)²',
          '100, 600',
          '2x(x − 3)(x + 3)',
          'x = 4; 3; −3',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Chala chiqarish, yig‘indini ajratish, ishoralarda adashish',
        keyPoints: [
          '6x² + 9x = 3(2x² + 3x) — chala',
          'x² + 9 = (x + 3)(x − 3) ✗',
          'x² − x − 6 = (x + 3)(x − 2) ✗',
        ],
        exampleIdeas: ['x² − 2x − 15 = (x − 5)(x + 3)'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Usullarni jamlash',
        keyPoints: [
          'Avval umumiy ko‘paytuvchi.',
          'Keyin formula, uchhad yoki guruhlash.',
          'Tekshiruv — qavslarni ochish.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Ko'paytirishning taqsimot qonuni: $a(b + c) = ab + ac$. Qisqa ko'paytirish formulalari:
\[ (a - b)(a + b) = a^2 - b^2, \qquad (a + b)^2 = a^2 + 2ab + b^2, \qquad (a - b)^2 = a^2 - 2ab + b^2. \]
Masalan, $3x(2x + 3) = 6x^2 + 9x$, $\ (x + 3)^2 = x^2 + 6x + 9$, $\ (x - 5)(x + 5) = x^2 - 25$.`,
      steps: [
        {
          say: r`Salom! Bugun ko'phadni ko'paytuvchilarga ajratishni o'rganamiz. Avval ko'paytirishni eslaylik. Uch iks karra ikki iks qo'shuv uch — qavsni ochamiz: olti iks kvadrat qo'shuv to'qqiz iks. Bu taqsimot qonuni: qavs oldidagi ko'paytuvchi har bir hadga ko'paytiriladi.`,
          board: [
            { type: 'write', text: 'Taqsimot qonuni', color: BLUE },
            { type: 'formula', latex: r`a(b + c) = ab + ac` },
            { type: 'formula', latex: r`3x(2x + 3) = 6x^2 + 9x` },
          ],
        },
        {
          say: r`Va uchta qisqa ko'paytirish formulasi. Ayirma karra yig'indi — kvadratlar ayirmasi. Yig'indining kvadrati — a kvadrat qo'shuv ikki a b qo'shuv b kvadrat. Ayirmaning kvadrati — o'rtadagi had minus bilan. Bugun bu formulalarni o'ngdan chapga o'qishni o'rganamiz.`,
          board: [
            { type: 'formula', latex: r`(a - b)(a + b) = a^2 - b^2` },
            { type: 'formula', latex: r`(a \pm b)^2 = a^2 \pm 2ab + b^2` },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks qo'shuv uchning kvadrati nechaga teng? O'rtadagi hadni unutmang.`,
          board: [{ type: 'formula', latex: r`(x + 3)^2 = \ ?` }],
          check: {
            question: r`$(x + 3)^2$ ga teng ko'phad:`,
            choices: [r`$x^2 + 9$`, r`$x^2 + 6x + 9$`, r`$x^2 + 3x + 9$`, r`$x^2 + 6x + 6$`],
            answerIndex: 1,
            explanation: r`$(x + 3)^2 = x^2 + 2 \cdot x \cdot 3 + 3^2 = x^2 + 6x + 9$. $x^2 + 9$ — o'rtadagi $2ab$ had unutilgan.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Kalkulyatorsiz hisoblang: $53^2 - 47^2$.
\end{example}
Kvadratlarni hisoblash uzoq: $2809 - 2209 = 600$. Lekin ifodani ko'paytma shaklida yozsak: $53^2 - 47^2 = (53 - 47)(53 + 47) = 6 \cdot 100 = 600$ — og'zaki!
\begin{example}
$x^2 - 5x = 0$ tenglamani yeching.
\end{example}
Ko'paytma shaklida: $x(x - 5) = 0$. Ko'paytma nolga teng — ko'paytuvchilardan biri nolga teng: $x = 0$ yoki $x = 5$.`,
      steps: [
        {
          say: r`Nega yig'indini ko'paytmaga aylantirish kerak? Ikki misol. Ellik uchning kvadratidan qirq yettining kvadratini ayiring — kalkulyatorsiz. Kvadratlarni hisoblash uzoq. Lekin formulani teskari o'qisak: ayirma karra yig'indi — olti karra yuz, olti yuz. Og'zaki!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$53^2 - 47^2 = 2809 - 2209 = 600$ — uzoq`, color: GRAY },
            { type: 'formula', latex: r`53^2 - 47^2 = (53 - 47)(53 + 47) = 6 \cdot 100 = 600` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — tenglama: iks kvadrat ayiruv besh iks teng nol. Uni hali yechishni bilmaymiz. Lekin iksni qavsdan chiqarsak: iks karra iks ayiruv besh teng nol. Ikki sonning ko'paytmasi nol bo'lsa, ulardan biri nol. Demak, iks nol yoki besh. Ko'paytma shakli — kuchli qurol. Uni qanday hosil qilishni o'rganamiz.`,
          board: [
            { type: 'formula', latex: r`x^2 - 5x = 0 \;\Rightarrow\; x(x - 5) = 0` },
            { type: 'write', text: r`$x = 0$ yoki $x = 5$`, color: GREEN },
            { type: 'write', text: 'Yig‘indi → ko‘paytma: qanday?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`To'g'ri to'rtburchakning tomonlari $x + 3$ va $x + 2$. Uni to'rt bo'lakka bo'lamiz: kvadrat $x^2$, to'g'ri to'rtburchaklar $3x$ va $2x$, kichik to'g'ri to'rtburchak $6$. Yuzni ikki usulda yozamiz:
\[ (x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6. \]
Chapdan o'ngga — qavslarni ochish, o'ngdan chapga — \textbf{ko'paytuvchilarga ajratish}: bo'laklardan butun to'g'ri to'rtburchakni yig'ish. Xuddi shunday, $6x^2 + 9x$ da ikkala hadda ham $3x$ bor: $6x^2 + 9x = 3x \cdot 2x + 3x \cdot 3 = 3x(2x + 3)$.`,
      steps: [
        {
          say: r`Keling, rasm bilan tushunamiz. To'g'ri to'rtburchakning eni iks qo'shuv uch, bo'yi iks qo'shuv ikki. Uni to'rt bo'lakka bo'lamiz: katta kvadrat — iks kvadrat, o'ngdagi bo'lak — uch iks, pastdagi — ikki iks, burchakdagi kichkina bo'lak — olti. Butun yuza — bo'laklar yig'indisi: iks kvadrat qo'shuv besh iks qo'shuv olti.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -4],
                [3, -4],
                [3, 3],
                [-5, 3],
              ],
            },
            { type: 'line', from: [0, -4], to: [0, 3], color: GRAY },
            { type: 'line', from: [-5, -2], to: [3, -2], color: GRAY },
            { type: 'point', at: [-2.5, 0.5], label: 'x²' },
            { type: 'point', at: [1.5, 0.5], label: '3x' },
            { type: 'point', at: [-2.5, -3], label: '2x' },
            { type: 'point', at: [1.5, -3], label: '6' },
            { type: 'point', at: [-2.5, 3.6], label: 'x' },
            { type: 'point', at: [1.5, 3.6], label: '3' },
            { type: 'point', at: [-5.8, 0.5], label: 'x' },
            { type: 'point', at: [-5.8, -3], label: '2' },
            { type: 'formula', latex: r`(x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6` },
          ],
        },
        {
          say: r`Endi teskarisiga o'qiymiz: iks kvadrat qo'shuv besh iks qo'shuv olti berilgan — bo'laklarni to'g'ri to'rtburchakka yig'amiz va uning tomonlarini topamiz. Bu ko'paytuvchilarga ajratish. Eng sodda holda hamma hadlarda umumiy ko'paytuvchi bor: olti iks kvadrat va to'qqiz iks — ikkalasida ham uch iks. Uni chiqarsak, qavsda ikki iks qo'shuv uch qoladi.`,
          board: [
            {
              type: 'write',
              text: 'Yig‘indi → ko‘paytma: ko‘paytuvchilarga ajratish',
              color: BLUE,
            },
            { type: 'formula', latex: r`6x^2 + 9x = 3x \cdot 2x + 3x \cdot 3 = 3x(2x + 3)` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz tekshiring. Javoblardan qaysi biri olti iks kvadrat qo'shuv to'qqiz iksga aynan teng? Qavsni ochib tekshirish mumkin.`,
          board: [{ type: 'formula', latex: r`6x^2 + 9x = \ ?` }],
          check: {
            question: r`Qaysi ko'paytma $6x^2 + 9x$ ga teng?`,
            choices: [r`$3x(2x + 3)$`, r`$3x(2x + 9)$`, r`$3(2x + 3)$`, r`$x(6x + 3)$`],
            answerIndex: 0,
            explanation: r`$3x(2x + 3) = 6x^2 + 9x$ ✓. Qolganlari: $6x^2 + 27x$, $\ 6x + 9$, $\ 6x^2 + 3x$ — qavsni ochib ko'rsangiz, teng emas.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Ko'phadni \textbf{ko'paytuvchilarga ajratish} — uni ikki yoki undan ortiq ko'phadlar (birhadlar) ko'paytmasi shaklida yozish.
\end{definition}
\textbf{Asosiy usullar.}
\begin{enumerate}
\item \emph{Umumiy ko'paytuvchini qavsdan chiqarish} (taqsimot qonuni o'ngdan chapga): $ab + ac = a(b + c)$.
\item \emph{Guruhlash}: $ax + ay + bx + by = a(x + y) + b(x + y) = (x + y)(a + b)$.
\item \emph{Formulalar}: $a^2 - b^2 = (a - b)(a + b)$, $\ a^2 \pm 2ab + b^2 = (a \pm b)^2$.
\item \emph{Kvadrat uchhad}: $x^2 + px + q = (x + m)(x + n)$, bunda $m + n = p$, $\ mn = q$.
\end{enumerate}
\textbf{4-usulning asoslanishi.} Qavslarni ochamiz: $(x + m)(x + n) = x^2 + nx + mx + mn = x^2 + (m + n)x + mn$. Demak, ko'paytmasi $q$ ga, yig'indisi $p$ ga teng ikki son topilsa, uchhad ajraladi. Masalan, $x^2 + 7x + 12$: $3 \cdot 4 = 12$, $3 + 4 = 7$, shuning uchun $x^2 + 7x + 12 = (x + 3)(x + 4)$.`,
      steps: [
        {
          say: r`Ta'rif: ko'phadni ko'paytuvchilarga ajratish — uni bir nechta ko'phadlar ko'paytmasi shaklida yozish. Buning to'rtta asosiy usuli bor. Birinchisi — umumiy ko'paytuvchini qavsdan chiqarish: bu taqsimot qonunining o'ngdan chapga o'qilishi. Ikkinchisi — guruhlash: hadlarni juftlab, har juftdan umumiy ko'paytuvchi chiqaramiz va bir xil qavs hosil qilamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Ko‘paytuvchilarga ajratish usullari', color: BLUE },
            { type: 'write', text: r`1) $ab + ac = a(b + c)$` },
            { type: 'write', text: r`2) $ax + ay + bx + by = (x + y)(a + b)$` },
          ],
        },
        {
          say: r`Uchinchisi — qisqa ko'paytirish formulalari, teskari tomondan: kvadratlar ayirmasi — ayirma karra yig'indi; to'la kvadrat — yig'indi yoki ayirmaning kvadrati. To'rtinchisi — kvadrat uchhad. Iks kvadrat qo'shuv p iks qo'shuv q ni iks qo'shuv m karra iks qo'shuv n shaklida yozamiz, bunda m qo'shuv n teng p, m karra n teng q.`,
          board: [
            {
              type: 'write',
              text: r`3) $a^2 - b^2 = (a - b)(a + b)$, $\ a^2 \pm 2ab + b^2 = (a \pm b)^2$`,
            },
            {
              type: 'formula',
              latex: r`4)\ \ x^2 + px + q = (x + m)(x + n), \quad m + n = p,\ \ mn = q`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Nega to'rtinchi qoida to'g'ri? Qavslarni ochamiz: iks kvadrat, n iks, m iks va m n. O'rtadagi ikki hadni birlashtirsak — m qo'shuv n karra iks. Demak, iksning koeffitsiyenti — sonlar yig'indisi, ozod had — ularning ko'paytmasi. Masalan, iks kvadrat qo'shuv yetti iks qo'shuv o'n ikki: ko'paytmasi o'n ikki, yig'indisi yetti — bu uch va to'rt.`,
          board: [
            { type: 'formula', latex: r`(x + m)(x + n) = x^2 + (m + n)x + mn` },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$x^2 + 7x + 12$: $\ 3 \cdot 4 = 12$, $\ 3 + 4 = 7$` },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks kvadrat qo'shuv yetti iks qo'shuv o'n ikki qaysi ko'paytmaga teng? Ko'paytmasi o'n ikki bo'lgan juftlar ko'p — yig'indisi yetti bo'lganini tanlang.`,
          board: [{ type: 'formula', latex: r`x^2 + 7x + 12 = \ ?` }],
          check: {
            question: r`$x^2 + 7x + 12$ ni ko'paytuvchilarga ajrating:`,
            choices: [
              r`$(x + 2)(x + 6)$`,
              r`$(x + 1)(x + 12)$`,
              r`$(x + 3)(x + 4)$`,
              r`$(x - 3)(x - 4)$`,
            ],
            answerIndex: 2,
            explanation: r`$3 \cdot 4 = 12$ va $3 + 4 = 7$: $(x + 3)(x + 4)$. Boshqalari: $x^2 + 8x + 12$, $\ x^2 + 13x + 12$, $\ x^2 - 7x + 12$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[usulni tanlash]
\begin{enumerate}
\item Avval har doim umumiy ko'paytuvchini qavsdan chiqaring.
\item Qavs ichidagi hadlarni sanang: $2$ ta — kvadratlar ayirmasi; $3$ ta — to'la kvadrat yoki uchhad; $4$ ta — guruhlash.
\item Hosil bo'lgan har bir ko'paytuvchini yana ajralmaydimi, tekshiring.
\item Qavslarni ochib tekshiring.
\end{enumerate}
\end{rule}
Guruhlashga misol: $2x^3 - 3x^2 + 4x - 6 = x^2(2x - 3) + 2(2x - 3) = (2x - 3)(x^2 + 2)$.`,
      steps: [
        {
          say: r`Endi qaysi usulni qachon tanlashni o'rganamiz. Birinchi qadam doim bir xil: umumiy ko'paytuvchi bormi? Keyin qavs ichidagi hadlarni sanaymiz. Ikki had bo'lsa — kvadratlar ayirmasini qidiramiz. Uch had — to'la kvadrat yoki uchhad. To'rt had — guruhlash. Oxirida qavslarni ochib tekshiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Umumiy ko‘paytuvchi', color: RED },
            {
              type: 'write',
              text: r`2) Hadlar: $2$ → $a^2 - b^2$; $\ 3$ → $(a \pm b)^2$ yoki uchhad`,
            },
            { type: 'write', text: r`$\quad 4$ → guruhlash` },
            { type: 'write', text: '3) Yana ajraladimi?  4) Tekshiruv', color: GREEN },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Guruhlashni misolda ko'ramiz. Ikki iks kub ayiruv uch iks kvadrat qo'shuv to'rt iks ayiruv olti — to'rt had, umumiy ko'paytuvchi yo'q. Birinchi ikki haddan iks kvadratni chiqaramiz: iks kvadrat karra ikki iks ayiruv uch. Keyingi ikkitasidan ikkini: ikki karra ikki iks ayiruv uch. Qavslar bir xil chiqdi — endi aynan shu qavsni umumiy ko'paytuvchi sifatida chiqaramiz.`,
          board: [
            { type: 'formula', latex: r`2x^3 - 3x^2 + 4x - 6` },
            { type: 'formula', latex: r`= x^2(2x - 3) + 2(2x - 3)` },
            { type: 'formula', latex: r`= (2x - 3)(x^2 + 2)` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz guruhlang: iks igrek ayiruv uch igrek qo'shuv ikki iks ayiruv olti. Birinchi juftdan igrekni, ikkinchisidan ikkini chiqaring.`,
          board: [{ type: 'formula', latex: r`xy - 3y + 2x - 6 = \ ?` }],
          check: {
            question: r`$xy - 3y + 2x - 6$ ni ko'paytuvchilarga ajrating:`,
            choices: [
              r`$(x + 3)(y - 2)$`,
              r`$(x - 3)(y + 2)$`,
              r`$(x - 3)(y - 2)$`,
              r`$(x + 2)(y - 3)$`,
            ],
            answerIndex: 1,
            explanation: r`$y(x - 3) + 2(x - 3) = (x - 3)(y + 2)$. Tekshiruv: $(x - 3)(y + 2) = xy + 2x - 3y - 6$ ✓.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$5a^2b - 10ab^2$ ni ko'paytuvchilarga ajrating.
\end{example}
\begin{solution}
Umumiy ko'paytuvchi: sonlardan $\text{EKUB}(5; 10) = 5$, harflardan eng kichik darajalar $a$ va $b$: $\ 5ab(a - 2b)$.
\end{solution}
\begin{example}
$9x^2 - 49$ va $4x^2 - 12x + 9$ ni ajrating.
\end{example}
\begin{solution}
$9x^2 - 49 = (3x)^2 - 7^2 = (3x - 7)(3x + 7)$. $\ 4x^2 - 12x + 9 = (2x)^2 - 2 \cdot 2x \cdot 3 + 3^2 = (2x - 3)^2$.
\end{solution}
\begin{example}
Hisoblang: $87^2 - 2 \cdot 87 \cdot 77 + 77^2$ va $53^2 - 47^2$.
\end{example}
\begin{solution}
$(87 - 77)^2 = 10^2 = 100$; $\ (53 - 47)(53 + 47) = 6 \cdot 100 = 600$.
\end{solution}
\begin{example}
$2x^3 - 18x$ ni ajrating.
\end{example}
\begin{solution}
$2x(x^2 - 9) = 2x(x - 3)(x + 3)$ — avval umumiy ko'paytuvchi, keyin formula.
\end{solution}
\begin{example}[imtihon darajasi]
$x^3 - 4x^2 - 9x + 36 = 0$ tenglamani yeching.
\end{example}
\begin{solution}
Guruhlash: $x^2(x - 4) - 9(x - 4) = (x - 4)(x^2 - 9) = (x - 4)(x - 3)(x + 3) = 0$. Ildizlar: $x = 4$, $x = 3$, $x = -3$; ularning yig'indisi $4$.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi: besh a kvadrat b ayiruv o'n a b kvadrat. Umumiy ko'paytuvchini qismlab qidiramiz: sonlardan — besh va o'nning EKUBi, besh; harflardan — eng kichik darajalar, a va b. Besh a b ni chiqaramiz: qavsda a ayiruv ikki b qoladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) Sonlar: EKUB $= 5$; harflar: $a$, $b$`, color: BLUE },
            { type: 'formula', latex: r`5a^2b - 10ab^2 = 5ab(a - 2b)` },
          ],
        },
        {
          say: r`Ikkinchisi — formulalar. To'qqiz iks kvadrat — uch iksning kvadrati, qirq to'qqiz — yettining kvadrati: kvadratlar ayirmasi, uch iks ayiruv yetti karra uch iks qo'shuv yetti. To'rt iks kvadrat ayiruv o'n ikki iks qo'shuv to'qqiz: chetlari ikki iks va uchning kvadratlari, o'rtadagi had — ikki karra ikki iks karra uch, o'n ikki iks. Demak, to'la kvadrat: ikki iks ayiruv uchning kvadrati.`,
          board: [
            { type: 'formula', latex: r`2)\ \ 9x^2 - 49 = (3x - 7)(3x + 7)` },
            { type: 'formula', latex: r`4x^2 - 12x + 9 = (2x - 3)^2` },
            { type: 'write', text: r`Tekshiruv: $2 \cdot 2x \cdot 3 = 12x$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — tez hisoblash. Sakson yetti kvadrat ayiruv ikki karra sakson yetti karra yetmish yetti qo'shuv yetmish yetti kvadrat — bu to'la kvadrat: o'n kvadrat, yuz. Endi siz: ellik uch kvadrat ayiruv qirq yetti kvadrat — formulani qo'llang.`,
          board: [
            {
              type: 'formula',
              latex: r`3)\ \ 87^2 - 2 \cdot 87 \cdot 77 + 77^2 = (87 - 77)^2 = 100`,
            },
            { type: 'formula', latex: r`53^2 - 47^2 = \ ?` },
          ],
          check: {
            question: r`$53^2 - 47^2$ nechaga teng?`,
            choices: ['$36$', '$600$', '$6$', '$100$'],
            answerIndex: 1,
            explanation: r`$(53 - 47)(53 + 47) = 6 \cdot 100 = 600$. ($36 = (53 - 47)^2$ — $a^2 - b^2$ ni $(a - b)^2$ bilan adashtirish.)`,
          },
        },
        {
          say: r`To'rtinchisi — ikki usulni ketma-ket qo'llaymiz. Ikki iks kub ayiruv o'n sakkiz iks. Avval umumiy ko'paytuvchi — ikki iks: qavsda iks kvadrat ayiruv to'qqiz. To'xtamaymiz! Qavs ichida kvadratlar ayirmasi — uni ham ajratamiz: iks ayiruv uch karra iks qo'shuv uch.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`4)\ \ 2x^3 - 18x = 2x(x^2 - 9) = 2x(x - 3)(x + 3)` },
            { type: 'write', text: 'Oxirigacha ajratamiz!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala: iks kub ayiruv to'rt iks kvadrat ayiruv to'qqiz iks qo'shuv o'ttiz olti teng nol. To'rt had — guruhlaymiz. Birinchi juftdan iks kvadrat, ikkinchisidan minus to'qqiz: iks ayiruv to'rt qavsi ikki marta chiqadi. Keyin kvadratlar ayirmasi. Ko'paytma nolga teng — har bir ko'paytuvchini nolga tenglang va ildizlar yig'indisini toping.`,
          board: [
            { type: 'formula', latex: r`5)\ \ x^3 - 4x^2 - 9x + 36 = 0` },
            { type: 'formula', latex: r`x^2(x - 4) - 9(x - 4) = (x - 4)(x - 3)(x + 3) = 0` },
          ],
          check: {
            question: r`$x^3 - 4x^2 - 9x + 36 = 0$ tenglama ildizlarining yig'indisi:`,
            choices: ['$4$', '$10$', '$-4$', '$0$'],
            answerIndex: 0,
            explanation: r`Ildizlar: $4$, $3$, $-3$; yig'indisi $4 + 3 - 3 = 4$. ($10 = 4 + 3 + 3$ — manfiy ildiz yo'qotilgan.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Umumiy ko'paytuvchini chala chiqarish: «$6x^2 + 9x = 3(2x^2 + 3x)$» — tenglik to'g'ri, lekin qavsda hali $x$ umumiy. To'liq: $3x(2x + 3)$.
\end{remark}
\begin{remark}[2-xato]
Kvadratlar \emph{yig'indisini} ajratish: «$x^2 + 9 = (x + 3)(x - 3)$» \emph{noto'g'ri} — o'ng tomon $x^2 - 9$. $x^2 + 9$ (haqiqiy sonlarda) ko'paytuvchilarga ajralmaydi.
\end{remark}
\begin{remark}[3-xato]
Ishoralarda adashish: «$x^2 - x - 6 = (x + 3)(x - 2)$» \emph{noto'g'ri} — ochsak, $x^2 + x - 6$. Ko'paytmasi $-6$, yig'indisi $-1$ bo'lgan sonlar: $-3$ va $2$, ya'ni $(x - 3)(x + 2)$. Har doim qavslarni ochib tekshiring.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — umumiy ko'paytuvchini chala chiqarish. Olti iks kvadrat qo'shuv to'qqiz iksdan faqat uchni chiqarsak, tenglik to'g'ri, lekin ish tugamagan: qavs ichida hali iks umumiy. Ikkinchi xato — kvadratlar yig'indisini ajratish. Iks kvadrat qo'shuv to'qqiz — iks qo'shuv uch karra iks ayiruv uch emas: bu ko'paytma iks kvadrat ayiruv to'qqiz beradi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$6x^2 + 9x = 3(2x^2 + 3x)$ — chala`, color: RED },
            { type: 'write', text: r`To'liq: $3x(2x + 3)$`, color: GREEN },
            { type: 'write', text: r`$x^2 + 9 = (x + 3)(x - 3)$ ✗`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$a^2 - b^2$ ajraladi, $\ a^2 + b^2$ — yo'q`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — uchhadda ishoralarni adashtirish. Iks kvadrat ayiruv iks ayiruv olti. Ko'paytmasi minus olti, yig'indisi minus bir bo'lgan sonlar — minus uch va ikki. Plyus uch va minus ikki emas: ularning yig'indisi plyus bir! Oddiy davo — qavslarni ochib tekshirish, bu bir daqiqa ham olmaydi.`,
          board: [
            { type: 'write', text: r`$x^2 - x - 6 = (x + 3)(x - 2)$ ✗`, color: RED },
            { type: 'write', text: r`$mn = -6$, $\ m + n = -1$: $\ -3$ va $2$` },
            { type: 'formula', latex: r`x^2 - x - 6 = (x - 3)(x + 2)` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks kvadrat ayiruv ikki iks ayiruv o'n besh qaysi ko'paytmaga teng? Ishoralarga diqqat!`,
          board: [{ type: 'formula', latex: r`x^2 - 2x - 15 = \ ?` }],
          check: {
            question: r`$x^2 - 2x - 15$ ni ko'paytuvchilarga ajrating:`,
            choices: [
              r`$(x + 5)(x - 3)$`,
              r`$(x - 5)(x + 3)$`,
              r`$(x - 5)(x - 3)$`,
              r`$(x - 15)(x + 1)$`,
            ],
            answerIndex: 1,
            explanation: r`$(-5) \cdot 3 = -15$, $\ -5 + 3 = -2$: $(x - 5)(x + 3)$. Boshqalari: $x^2 + 2x - 15$, $\ x^2 - 8x + 15$, $\ x^2 - 14x - 15$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ko'paytuvchilarga ajratish — ko'phadni ko'paytma shaklida yozish.
\item Avval umumiy ko'paytuvchi; keyin hadlar soniga qarab: formula, uchhad ($m + n = p$, $mn = q$) yoki guruhlash.
\item Har bir ko'paytuvchini oxirigacha ajratamiz va qavslarni ochib tekshiramiz.
\item Qo'llanishi: tez hisoblash, $ab = 0$ tenglamalari, kasrlarni qisqartirish.
\end{itemize}
\textbf{Keyingi mavzular:} algebraik kasrlarni qisqartirish, kvadrat tenglamalar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ko'paytuvchilarga ajratish — ko'phadni ko'paytma qilib yozish. Avval har doim umumiy ko'paytuvchini chiqaramiz. Keyin hadlarni sanaymiz: ikki had — kvadratlar ayirmasi, uch had — to'la kvadrat yoki uchhad, to'rt had — guruhlash. Oxirigacha ajratamiz va tekshiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: '1) Umumiy ko‘paytuvchi', color: RED },
            {
              type: 'formula',
              latex: r`a^2 - b^2 = (a - b)(a + b), \quad a^2 \pm 2ab + b^2 = (a \pm b)^2`,
            },
            { type: 'formula', latex: r`x^2 + px + q = (x + m)(x + n)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bu ko'nikma 8-sinfda algebraik kasrlarni qisqartirishda va kvadrat tenglamalarda har kuni kerak bo'ladi. Ko'paytma nolga teng bo'lsa, ko'paytuvchilardan biri nolga teng — bu fikrni yodda saqlang. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: kasrlarni qisqartirish, kvadrat tenglamalar' },
            { type: 'write', text: r`$ab = 0 \Rightarrow a = 0$ yoki $b = 0$`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
