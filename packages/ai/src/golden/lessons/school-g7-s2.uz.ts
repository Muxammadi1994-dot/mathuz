import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 7-sinf. Birhad va ko'phadlar, qisqa ko'paytirish formulalari, ko'paytuvchilarga ajratish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s2',
  locale: 'uz',
  grade: 7,
  plan: {
    title: "Birhad va ko'phadlar: qisqa ko'paytirish va ko'paytuvchilarga ajratish",
    objectives: [
      'Birhadni standart shaklga keltira oladi, koeffitsiyenti va darajasini aniqlay oladi',
      "Ko'phadlarni qo'sha, ayira va ko'paytira oladi",
      "Qisqa ko'paytirish formulalarini isbotlay oladi va og'zaki hisoblashda qo'llay oladi",
      "Ko'phadni to'rt usulda ko'paytuvchilarga ajrata oladi",
      'Ifoda qiymatini topish masalalarini (a + b va ab berilganda) yecha oladi',
    ],
    prerequisites: [
      'Natural ko‘rsatkichli daraja va uning xossalari',
      'Taqsimot qonuni',
      "O'xshash hadlarni ixchamlash",
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: daraja xossalari',
        goal: "Darajalarni ko'paytirish va darajani darajaga ko'tarish qoidalarini yangilash",
        keyPoints: ['aᵐ · aⁿ = aᵐ⁺ⁿ', '(aᵐ)ⁿ = aᵐⁿ', '(ab)ⁿ = aⁿbⁿ'],
        exampleIdeas: ['x³ · x⁴ = x⁷', '(2x³)² = 4x⁶'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak? Kalkulyatorsiz hisoblaymiz',
        goal: "Og'zaki hisoblash va yuza masalasi orqali formulalarga ehtiyoj tug'dirish",
        keyPoints: [
          '51² va 57 · 43 ni bir necha soniyada hisoblash',
          "Tomoni a + b bo'lgan kvadrat yuzasi",
        ],
        exampleIdeas: ['51² = 2601', '57 · 43 = 2451'],
      },
      {
        id: 'monomials',
        kind: 'define',
        title: "Birhad va ko'phad",
        goal: "Birhad, standart shakl, koeffitsiyent, daraja, ko'phad va o'xshash hadlar tushunchalari",
        keyPoints: [
          "Birhad — sonlar va o'zgaruvchilar darajalarining ko'paytmasi",
          "Koeffitsiyent — son ko'paytuvchi, daraja — ko'rsatkichlar yig'indisi",
          "Ko'phad — birhadlar yig'indisi",
        ],
        exampleIdeas: ['−3x²y: koeffitsiyent −3, daraja 3', '2a · (−5ab²) = −10a²b²'],
      },
      {
        id: 'operations',
        kind: 'method',
        title: "Ko'phadlar ustida amallar",
        goal: "Ko'phadlarni qo'shish, ayirish va ko'phadni ko'phadga ko'paytirish",
        keyPoints: [
          "Qavslarni ochib, o'xshash hadlarni ixchamlaymiz",
          "Ko'paytirishda har bir hadni har bir hadga ko'paytiramiz",
        ],
        exampleIdeas: ['(3x² − 2x + 5) − (x² − 4x + 1)', '(x + 2)(x − 5)', '(2x − 3)(x + 4)'],
      },
      {
        id: 'special-products',
        kind: 'theorem',
        title: "Qisqa ko'paytirish formulalari",
        goal: "Kvadrat rasmi va ko'paytirish orqali formulalarni chiqarish va og'zaki hisoblashda qo'llash",
        keyPoints: [
          '(a + b)² = a² + 2ab + b²',
          '(a − b)² = a² − 2ab + b²',
          '(a − b)(a + b) = a² − b²',
        ],
        exampleIdeas: ['51² = 2601', '57 · 43 = 2451', '99² = 9801'],
      },
      {
        id: 'factoring',
        kind: 'method',
        title: "Ko'paytuvchilarga ajratish usullari",
        goal: "To'rt usul: umumiy ko'paytuvchi, guruhlash, formulalar, kvadrat uchhad",
        keyPoints: [
          "Umumiy ko'paytuvchini qavsdan chiqarish",
          'Guruhlash',
          "Qisqa ko'paytirish formulalarini teskari qo'llash",
          'x² + px + q = (x + m)(x + n), m + n = p, mn = q',
        ],
        exampleIdeas: ['6x² + 9x = 3x(2x + 3)', 'ax + ay + bx + by', 'x² − 25', 'x² + 5x + 6'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Zinapoya: to'liq kvadrat → kvadratlar ayirmasi → guruhlash → uchhad → ifoda qiymati",
        keyPoints: [
          '4a² − 12a + 9',
          '9x² − 16y²',
          '2x³ − x² + 4x − 2',
          'x² − x − 6',
          'a + b = 5, ab = 6 ⇒ a² + b²; 53² − 47²',
        ],
        exampleIdeas: [
          '(2a − 3)²',
          '(3x − 4y)(3x + 4y)',
          '(2x − 1)(x² + 2)',
          '(x − 3)(x + 2)',
          '13; 600',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          '(a + b)² = a² + b² deb yozish',
          '(3x)² = 3x² deb yozish',
          "Umumiy ko'paytuvchini to'liq chiqarmaslik",
        ],
        exampleIdeas: [
          '(3 + 4)² = 49 ≠ 25',
          '(3x)² = 9x²',
          '6x² + 9x = 3(2x² + 3x) — tugallanmagan',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy fikrlarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          "Ko'phadlarni ko'paytirishda har bir hadni har bir hadga ko'paytiramiz va o'xshash hadlarni ixchamlaymiz.",
          "Qisqa ko'paytirish formulalari (a ± b)² = a² ± 2ab + b² va (a − b)(a + b) = a² − b² qavslarni tez ochish va og'zaki hisoblashga yordam beradi.",
          "Ko'paytuvchilarga ajratish umumiy ko'paytuvchi, guruhlash, formulalar va uchhad usullari bilan bajariladi; u kasrlarni qisqartirish va tenglamalar yechishda kerak bo'ladi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{property}[daraja xossalari]
Har qanday $a$, $b$ va natural $m$, $n$ uchun:
\[ a^m \cdot a^n = a^{m + n}, \qquad (a^m)^n = a^{mn}, \qquad (ab)^n = a^n b^n. \]
\end{property}
\begin{example}
$x^3 \cdot x^4 = x^7$, \quad $(x^2)^3 = x^6$, \quad $(2x^3)^2 = 2^2 \cdot (x^3)^2 = 4x^6$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun algebraning "ish qurollari" — birhad va ko'phadlar bilan tanishamiz. Avval daraja xossalarini eslaymiz. Asoslari bir xil darajalarni ko'paytirganda ko'rsatkichlar qo'shiladi: $x^3 \cdot x^4 = x^7$.`,
          board: [
            { type: 'write', text: 'Daraja xossalari', color: BLUE },
            { type: 'formula', latex: 'a^m \\cdot a^n = a^{m+n}' },
            { type: 'write', text: '$x^3 \\cdot x^4 = x^7$' },
          ],
        },
        {
          say: r`Darajani darajaga ko'targanda ko'rsatkichlar ko'paytiriladi. Ko'paytmani darajaga ko'targanda esa har bir ko'paytuvchi darajaga ko'tariladi — son ham, harf ham.`,
          board: [
            { type: 'formula', latex: '(a^m)^n = a^{mn}, \\quad (ab)^n = a^n b^n' },
            { type: 'write', text: '$(x^2)^3 = x^6$' },
          ],
        },
        {
          say: r`Tekshiramiz: $(2x^3)^2$ nimaga teng? Ikkala ko'paytuvchini ham kvadratga ko'tarishni unutmang.`,
          board: [],
          check: {
            question: r`$(2x^3)^2$ ni soddalashtiring.`,
            choices: ['$4x^6$', '$2x^6$', '$4x^5$', '$2x^9$'],
            answerIndex: 0,
            explanation: r`$(2x^3)^2 = 2^2 \cdot (x^3)^2 = 4x^6$: son kvadratga ko'tariladi, ko'rsatkichlar ko'paytiriladi.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Kalkulyatorsiz hisoblang: $51^2$ va $57 \cdot 43$. Ustun usulida bu bir necha daqiqa oladi. Ammo bugun o'rganadigan formulalar bilan javob bir necha soniyada topiladi:
\[ 51^2 = 2601, \qquad 57 \cdot 43 = 2451. \]
Bundan tashqari, tomoni $a + b$ bo'lgan kvadrat yuzasini $a$ va $b$ orqali qanday ifodalash mumkin? Bu savollarning barchasi ko'phadlar ustida amallarga keltiriladi.`,
      steps: [
        {
          say: r`Kichik musobaqa: kalkulyatorsiz $51^2$ va $57 \cdot 43$ ni hisoblang. Ustun usulida ancha vaqt ketadi, to'g'rimi? Dars oxirida bularni bir necha soniyada og'zaki hisoblaysiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Kalkulyatorsiz:', color: BLUE },
            { type: 'write', text: '$51^2 = ?$, $\\quad 57 \\cdot 43 = ?$', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Yana bir savol: tomoni $a + b$ bo'lgan kvadratning yuzi nimaga teng? $a^2 + b^2$ mi? Siz qanday o'ylaysiz? Javobni tez orada rasm bilan ko'ramiz.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-3, -3],
                [3, -3],
                [3, 3],
                [-3, 3],
              ],
            },
            { type: 'write', text: 'Tomon $a + b$: $S = ?$' },
          ],
        },
      ],
    },
    /* 3. monomials */
    {
      materialLatex: r`\begin{definition}
Sonlar, o'zgaruvchilar va ularning natural darajalari ko'paytmasi \textbf{birhad} deyiladi: $-3x^2y$, $5a$, $7$.
\end{definition}
Birhad \emph{standart shaklda} yozilgan bo'lsa, unda bitta son ko'paytuvchi — \textbf{koeffitsiyent} birinchi turadi va har bir o'zgaruvchi bir marta qatnashadi. O'zgaruvchilar ko'rsatkichlarining yig'indisi birhadning \textbf{darajasi} deyiladi.
\begin{example}
$-3x^2y$: koeffitsiyent $-3$, daraja $2 + 1 = 3$. \quad $2a \cdot (-5ab^2) = -10a^2b^2$.
\end{example}
\begin{definition}
Birhadlar yig'indisi \textbf{ko'phad} deyiladi: $4x^2 - 3x + 1$. Harf qismi bir xil hadlar \textbf{o'xshash hadlar} deyiladi: $5x^2 + 2x^2 = 7x^2$.
\end{definition}`,
      steps: [
        {
          say: r`Birhad — sonlar va harflar darajalarining ko'paytmasi, masalan $-3x^2y$. Undagi son — koeffitsiyent, bu yerda minus uch. Darajasi — harflar ko'rsatkichlari yig'indisi: $x$ da 2, $y$ da 1, jami 3.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Birhad: $-3x^2y$', color: BLUE },
            { type: 'write', text: 'koeffitsiyent: $-3$' },
            { type: 'write', text: 'daraja: $2 + 1 = 3$' },
          ],
        },
        {
          say: r`Birhadlarni ko'paytirganda koeffitsiyentlarni ko'paytiramiz, bir xil harflarning ko'rsatkichlarini qo'shamiz. $2a$ ni $-5ab^2$ ga ko'paytirsak, $-10a^2b^2$. Birhadlar yig'indisi esa ko'phad deyiladi, masalan $4x^2 - 3x + 1$.`,
          board: [
            { type: 'write', text: '$2a \\cdot (-5ab^2) = -10a^2b^2$' },
            { type: 'write', text: "Ko'phad: $4x^2 - 3x + 1$", color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Sinab ko'ring: $4x^3y^2$ birhadning darajasi nechaga teng? Koeffitsiyent darajaga kirmasligini unutmang.`,
          board: [],
          check: {
            question: r`$4x^3y^2$ birhadning darajasi nechaga teng?`,
            choices: ['$5$', '$6$', '$3$', '$9$'],
            answerIndex: 0,
            explanation: r`Daraja — o'zgaruvchilar ko'rsatkichlarining yig'indisi: $3 + 2 = 5$. Koeffitsiyent $4$ hisobga olinmaydi.`,
          },
        },
      ],
    },
    /* 4. operations */
    {
      materialLatex: r`\begin{rule}[qo'shish va ayirish]
Qavslarni ochamiz (oldida minus bo'lsa, ichidagi ishoralar almashadi) va o'xshash hadlarni ixchamlaymiz:
\[ (3x^2 - 2x + 5) - (x^2 - 4x + 1) = 3x^2 - 2x + 5 - x^2 + 4x - 1 = 2x^2 + 2x + 4. \]
\end{rule}
\begin{rule}[ko'paytirish]
Ko'phadni ko'phadga ko'paytirish uchun birinchisining \textbf{har bir} hadini ikkinchisining \textbf{har bir} hadiga ko'paytirib, natijalarni qo'shamiz:
\[ (x + 2)(x - 5) = x^2 - 5x + 2x - 10 = x^2 - 3x - 10. \]
\end{rule}
\begin{example}
$(2x - 3)(x + 4) = 2x^2 + 8x - 3x - 12 = 2x^2 + 5x - 12$.
\end{example}`,
      steps: [
        {
          say: r`Ko'phadlarni ayirish: ikkinchi qavs oldida minus — demak uning ichidagi barcha ishoralar almashadi. Keyin o'xshash hadlarni guruhlaymiz: $x^2$ lar, $x$ lar va sonlar alohida.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$(3x^2 - 2x + 5) - (x^2 - 4x + 1)$', color: BLUE },
            { type: 'write', text: '$= 3x^2 - 2x + 5 - x^2 + 4x - 1$' },
            { type: 'write', text: '$= 2x^2 + 2x + 4$', color: GREEN },
          ],
        },
        {
          say: r`Ko'paytirish: birinchi qavsning har bir hadini ikkinchisining har bir hadiga ko'paytiramiz. $x$ ni $x$ ga — $x^2$, $x$ ni minus beshga — $-5x$, ikkini $x$ ga — $2x$, ikkini minus beshga — $-10$. Jami to'rtta ko'paytma, keyin ixchamlaymiz.`,
          board: [
            { type: 'write', text: '$(x + 2)(x - 5) = x^2 - 5x + 2x - 10$' },
            { type: 'write', text: '$= x^2 - 3x - 10$', color: GREEN },
            { type: 'write', text: '$(2x - 3)(x + 4) = 2x^2 + 8x - 3x - 12$' },
            { type: 'write', text: '$= 2x^2 + 5x - 12$', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz: $(x + 3)(x - 4)$ ni ko'paytiring. To'rtta ko'paytmani yozib, o'xshash hadlarni qo'shing.`,
          board: [],
          check: {
            question: r`$(x + 3)(x - 4)$ ko'paytmani ko'phad shaklida yozing.`,
            choices: ['$x^2 - x - 12$', '$x^2 - 12$', '$x^2 + x - 12$', '$x^2 - 7x - 12$'],
            answerIndex: 0,
            explanation: r`$x^2 - 4x + 3x - 12 = x^2 - x - 12$. O'rtadagi hadlarni unutib $x^2 - 12$ deb yozish — tipik xato.`,
          },
        },
      ],
    },
    /* 5. special products */
    {
      materialLatex: r`\begin{theorem}[qisqa ko'paytirish formulalari]
\[ (a + b)^2 = a^2 + 2ab + b^2, \qquad (a - b)^2 = a^2 - 2ab + b^2, \qquad (a - b)(a + b) = a^2 - b^2. \]
\end{theorem}
\begin{proof}
Ko'phadlarni ko'paytirish qoidasi bo'yicha:
\[ (a + b)^2 = (a + b)(a + b) = a^2 + ab + ab + b^2 = a^2 + 2ab + b^2, \]
\[ (a - b)(a + b) = a^2 + ab - ab - b^2 = a^2 - b^2. \]
$(a - b)^2$ formulasi birinchisida $b$ ni $-b$ ga almashtirib hosil qilinadi.
\end{proof}
\begin{remark}
Geometrik ma'nosi: tomoni $a + b$ bo'lgan kvadrat ikkita kvadrat ($a^2$ va $b^2$) va ikkita to'g'ri to'rtburchakka ($ab$ va $ab$) bo'linadi.
\end{remark}
\begin{example}
$51^2 = (50 + 1)^2 = 2500 + 100 + 1 = 2601$; \quad $57 \cdot 43 = (50 + 7)(50 - 7) = 2500 - 49 = 2451$; \quad $99^2 = (100 - 1)^2 = 10\,000 - 200 + 1 = 9801$.
\end{example}`,
      steps: [
        {
          say: r`Darsning boshidagi kvadratga qaytamiz. Tomonini $a$ va $b$ bo'laklarga ajrataman va ikki chiziq o'tkazaman. Qarang: kvadrat to'rt qismga bo'lindi — katta kvadrat $a^2$, kichik kvadrat $b^2$ va ikkita bir xil to'g'ri to'rtburchak $ab$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -4],
                [4, -4],
                [4, 4],
                [-4, 4],
              ],
            },
            { type: 'line', from: [1, -4], to: [1, 4], color: RED },
            { type: 'line', from: [-4, 1], to: [4, 1], color: RED },
            { type: 'point', at: [-2, -2], label: 'a²' },
            { type: 'point', at: [2.5, 2.5], label: 'b²' },
            { type: 'point', at: [2.5, -2], label: 'ab' },
            { type: 'point', at: [-2, 2.5], label: 'ab' },
            { type: 'write', text: '$S = a^2 + ab + ab + b^2$' },
          ],
        },
        {
          say: r`Demak yuza $a^2 + b^2$ emas, ikkita $ab$ ham bor! Algebraik isbot ham shuni beradi: $(a + b)(a + b)$ ni ko'paytirsak, $a^2 + 2ab + b^2$. Xuddi shunday $(a - b)^2 = a^2 - 2ab + b^2$. Bu formulalarni ramkaga olamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Qisqa ko'paytirish formulalari", color: BLUE },
            { type: 'formula', latex: '(a + b)^2 = a^2 + 2ab + b^2' },
            { type: 'formula', latex: '(a - b)^2 = a^2 - 2ab + b^2' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Uchinchi formula — kvadratlar ayirmasi. $(a - b)(a + b)$ ni ko'paytirsak, o'rtadagi $ab$ va $-ab$ bir-birini yo'qotadi va $a^2 - b^2$ qoladi. Endi og'zaki hisob: $51^2 = 2601$, $57 \cdot 43 = 2451$, $99^2 = 9801$!`,
          board: [
            { type: 'formula', latex: '(a - b)(a + b) = a^2 - b^2' },
            { type: 'box', color: RED },
            { type: 'write', text: '$51^2 = 2500 + 100 + 1 = 2601$', color: GREEN },
            { type: 'write', text: '$57 \\cdot 43 = 50^2 - 7^2 = 2451$', color: GREEN },
            { type: 'write', text: '$99^2 = 10\\,000 - 200 + 1 = 9801$', color: GREEN },
          ],
        },
        {
          say: r`Endi siz ham sehrgar bo'lasiz. $49 \cdot 51$ ni og'zaki hisoblang. Ishora: ikkala son 50 ga qanchalik yaqin?`,
          board: [],
          check: {
            question: r`$49 \cdot 51$ ni hisoblang.`,
            choices: ['$2499$', '$2501$', '$2400$', '$2599$'],
            answerIndex: 0,
            explanation: r`$49 \cdot 51 = (50 - 1)(50 + 1) = 2500 - 1 = 2499$.`,
          },
        },
      ],
    },
    /* 6. factoring */
    {
      materialLatex: r`\begin{definition}
Ko'phadni bir nechta ko'phadlar ko'paytmasi shaklida yozish \textbf{ko'paytuvchilarga ajratish} deyiladi.
\end{definition}
\begin{rule}[asosiy usullar]
\begin{enumerate}
\item Umumiy ko'paytuvchini qavsdan chiqarish: $6x^2 + 9x = 3x(2x + 3)$.
\item Guruhlash: $ax + ay + bx + by = a(x + y) + b(x + y) = (x + y)(a + b)$.
\item Qisqa ko'paytirish formulalari: $x^2 - 25 = (x - 5)(x + 5)$, $\ x^2 - 6x + 9 = (x - 3)^2$.
\item Kvadrat uchhad: $x^2 + px + q = (x + m)(x + n)$, bunda $m + n = p$, $mn = q$. Masalan, $x^2 + 5x + 6 = (x + 2)(x + 3)$.
\end{enumerate}
\end{rule}
\begin{remark}
Natijani har doim tekshiring: qavslarni ochsangiz, dastlabki ko'phad hosil bo'lishi kerak.
\end{remark}`,
      steps: [
        {
          say: r`Endi teskari ishni o'rganamiz: ko'phadni ko'paytma shaklida yozish. Birinchi usul — umumiy ko'paytuvchini chiqarish. $6x^2$ va $9x$ ning umumiy qismi $3x$: qavsdan chiqarsak, $3x(2x + 3)$. Ikkinchi usul — guruhlash: hadlarni juftlab, har bir juftdan umumiy ko'paytuvchini chiqaramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ko'paytuvchilarga ajratish", color: BLUE },
            { type: 'write', text: '1) $6x^2 + 9x = 3x(2x + 3)$' },
            { type: 'write', text: '2) $ax + ay + bx + by$' },
            { type: 'write', text: '$= a(x + y) + b(x + y) = (x + y)(a + b)$' },
          ],
        },
        {
          say: r`Uchinchi usul — formulalarni o'ngdan chapga o'qish: $x^2 - 25$ — kvadratlar ayirmasi, $(x - 5)(x + 5)$. To'rtinchisi — kvadrat uchhad: $x^2 + 5x + 6$ uchun yig'indisi 5, ko'paytmasi 6 bo'lgan ikki son qidiramiz. Bular 2 va 3!`,
          board: [
            { type: 'write', text: '3) $x^2 - 25 = (x - 5)(x + 5)$' },
            { type: 'write', text: '4) $x^2 + 5x + 6$: $m + n = 5$, $mn = 6$' },
            { type: 'write', text: '$= (x + 2)(x + 3)$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Qaysi usul mos kelishini tanlang: $x^2 - 49$ qanday ajraladi?`,
          board: [],
          check: {
            question: r`$x^2 - 49$ ni ko'paytuvchilarga ajrating.`,
            choices: ['$(x - 7)(x + 7)$', '$(x - 7)^2$', '$x(x - 49)$'],
            answerIndex: 0,
            explanation: r`$x^2 - 49 = x^2 - 7^2 = (x - 7)(x + 7)$ — kvadratlar ayirmasi formulasi.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$4a^2 - 12a + 9$ ni ko'paytuvchilarga ajrating.
\end{example}
\begin{solution}
$4a^2 = (2a)^2$, $9 = 3^2$, $12a = 2 \cdot 2a \cdot 3$. Demak $4a^2 - 12a + 9 = (2a - 3)^2$.
\end{solution}
\begin{example}
$9x^2 - 16y^2 = (3x)^2 - (4y)^2 = (3x - 4y)(3x + 4y)$.
\end{example}
\begin{example}
$2x^3 - x^2 + 4x - 2$ ni ko'paytuvchilarga ajrating.
\end{example}
\begin{solution}
$2x^3 - x^2 + 4x - 2 = x^2(2x - 1) + 2(2x - 1) = (2x - 1)(x^2 + 2)$.
\end{solution}
\begin{example}
$x^2 - x - 6$: $m + n = -1$, $mn = -6$, bundan $m = -3$, $n = 2$: \quad $x^2 - x - 6 = (x - 3)(x + 2)$.
\end{example}
\begin{example}[imtihon darajasi]
$a + b = 5$, $ab = 6$ bo'lsa, $a^2 + b^2$ ni toping. Shuningdek $53^2 - 47^2$ ni hisoblang.
\end{example}
\begin{solution}
$a^2 + b^2 = (a + b)^2 - 2ab = 25 - 12 = 13$. \quad $53^2 - 47^2 = (53 - 47)(53 + 47) = 6 \cdot 100 = 600$.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi: $4a^2 - 12a + 9$. Chetdagi hadlar to'liq kvadratlar: $(2a)^2$ va $3^2$. O'rta had ikkilangan ko'paytmami? $2 \cdot 2a \cdot 3 = 12a$ — ha! Demak bu $(2a - 3)^2$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $4a^2 - 12a + 9$', color: BLUE },
            { type: 'write', text: '$= (2a)^2 - 2 \\cdot 2a \\cdot 3 + 3^2$' },
            { type: 'write', text: '$= (2a - 3)^2$', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: $9x^2 - 16y^2$. Bu ham kvadratlar ayirmasi: $3x$ ning kvadrati ayiruv $4y$ ning kvadrati. Formulani qo'llaymiz va ikki qavsni yozamiz.`,
          board: [
            { type: 'write', text: '2) $9x^2 - 16y^2 = (3x)^2 - (4y)^2$', color: BLUE },
            { type: 'write', text: '$= (3x - 4y)(3x + 4y)$', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — guruhlash. To'rt hadni ikkitadan ajratamiz: birinchi juftdan $x^2$ ni, ikkinchisidan 2 ni chiqaramiz. Qarang, ikkala qavs bir xil — $2x - 1$. Uni umumiy ko'paytuvchi sifatida chiqaramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '3) $2x^3 - x^2 + 4x - 2$', color: BLUE },
            { type: 'write', text: '$= x^2(2x - 1) + 2(2x - 1)$' },
            { type: 'write', text: '$= (2x - 1)(x^2 + 2)$', color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi — uchhad, lekin ishoralar qiyinroq: $x^2 - x - 6$. Yig'indisi minus bir, ko'paytmasi minus olti bo'lgan sonlar kerak. Ko'paytma manfiy — demak sonlarning ishoralari har xil: minus uch va ikki. Tekshiring: $-3 + 2 = -1$, $-3 \cdot 2 = -6$.`,
          board: [
            { type: 'write', text: '4) $x^2 - x - 6$: $m + n = -1$, $mn = -6$', color: BLUE },
            { type: 'write', text: '$m = -3$, $n = 2$' },
            { type: 'write', text: '$= (x - 3)(x + 2)$', color: GREEN },
          ],
          check: {
            question: r`$x^2 + 7x + 12$ ni ko'paytuvchilarga ajrating.`,
            choices: [
              '$(x + 3)(x + 4)$',
              '$(x + 2)(x + 6)$',
              '$(x - 3)(x - 4)$',
              '$(x + 1)(x + 12)$',
            ],
            answerIndex: 0,
            explanation: r`$3 + 4 = 7$ va $3 \cdot 4 = 12$. $2 \cdot 6 = 12$ bo'lsa ham, $2 + 6 = 8 \ne 7$.`,
          },
        },
        {
          say: r`Endi imtihon darajasi. $a + b = 5$, $ab = 6$ — $a^2 + b^2$ ni toping. $a$ va $b$ ni alohida topish shart emas! Formuladan: $(a + b)^2 = a^2 + b^2 + 2ab$, demak $a^2 + b^2 = 25 - 12 = 13$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5) $a + b = 5$, $ab = 6$', color: BLUE },
            { type: 'write', text: '$a^2 + b^2 = (a + b)^2 - 2ab$' },
            { type: 'write', text: '$= 25 - 12 = 13$', color: GREEN },
            { type: 'write', text: '$53^2 - 47^2 = 6 \\cdot 100 = 600$', color: GREEN },
          ],
        },
        {
          say: r`Ko'rdingizmi, $53^2 - 47^2$ ham kvadratlar ayirmasi bilan bir zumda: $6 \cdot 100 = 600$. Endi o'zingiz: $a + b = 7$, $ab = 10$ bo'lsa, $a^2 + b^2$ nechaga teng?`,
          board: [
            { type: 'formula', latex: 'a^2 + b^2 = (a + b)^2 - 2ab' },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$a + b = 7$, $ab = 10$. $a^2 + b^2$ ni toping.`,
            choices: ['$29$', '$39$', '$49$', '$9$'],
            answerIndex: 0,
            explanation: r`$a^2 + b^2 = 7^2 - 2 \cdot 10 = 49 - 20 = 29$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$(a + b)^2 = a^2 + b^2$ deb yozish — o'rta had $2ab$ unutiladi. Tekshirish: $(3 + 4)^2 = 49$, lekin $3^2 + 4^2 = 25$.
\end{remark}
\begin{remark}[2-xato]
$(3x)^2 = 3x^2$ deb yozish. To'g'risi: $(3x)^2 = 9x^2$ — son ham kvadratga ko'tariladi.
\end{remark}
\begin{remark}[3-xato]
Umumiy ko'paytuvchini to'liq chiqarmaslik: $6x^2 + 9x = 3(2x^2 + 3x)$ — qavs ichida hali $x$ umumiy. To'liq: $3x(2x + 3)$.
\end{remark}`,
      steps: [
        {
          say: r`Endi eng ko'p uchraydigan xato: $(a + b)^2 = a^2 + b^2$ deb yozish. Sonlar bilan tekshiramiz: $(3 + 4)^2 = 49$, lekin $9 + 16 = 25$. Farq aynan $2ab = 24$ — kvadrat rasmidagi ikkita to'g'ri to'rtburchak!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$(a + b)^2 = a^2 + b^2$ ✗', color: RED },
            { type: 'write', text: '$(3 + 4)^2 = 49 \\ne 9 + 16 = 25$', color: RED },
            { type: 'write', text: '$(a + b)^2 = a^2 + 2ab + b^2$ ✓', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: $(3x)^2$ ni $3x^2$ deb yozish. Kvadratga butun qavs ko'tariladi — son ham: $9x^2$. Uchinchi xato: umumiy ko'paytuvchini yarim-yorti chiqarish. $3(2x^2 + 3x)$ da qavs ichida hali $x$ umumiy — oxirigacha chiqaring: $3x(2x + 3)$.`,
          board: [
            { type: 'write', text: '$(3x)^2 = 3x^2$ ✗ $\\quad 9x^2$ ✓' },
            { type: 'write', text: '$3(2x^2 + 3x)$ ✗ $\\quad 3x(2x + 3)$ ✓' },
          ],
        },
        {
          say: r`Xatolarni bilib oldik. Endi tekshiramiz: $(x - 5)^2$ ni qavssiz yozing. O'rta hadni unutmang!`,
          board: [],
          check: {
            question: r`$(x - 5)^2$ ni ko'phad shaklida yozing.`,
            choices: ['$x^2 - 10x + 25$', '$x^2 - 25$', '$x^2 + 25$', '$x^2 - 5x + 25$'],
            answerIndex: 0,
            explanation: r`$(x - 5)^2 = x^2 - 2 \cdot x \cdot 5 + 5^2 = x^2 - 10x + 25$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Birhad: koeffitsiyent va daraja; ko'phad — birhadlar yig'indisi.
\item Ko'phadlarni ko'paytirish: har bir hadni har bir hadga ko'paytiramiz.
\item $(a \pm b)^2 = a^2 \pm 2ab + b^2$, \quad $(a - b)(a + b) = a^2 - b^2$.
\item Ko'paytuvchilarga ajratish: umumiy ko'paytuvchi, guruhlash, formulalar, kvadrat uchhad.
\end{itemize}
\textbf{Keyingi mavzular:} algebraik kasrlarni qisqartirish, kvadrat tenglamalar ($ab = 0$ bo'lsa $a = 0$ yoki $b = 0$), ifodalarning qiymatini topish.`,
      steps: [
        {
          say: r`Xulosa. Ko'phadlarni ko'paytirishda har bir hadni har bir hadga ko'paytiramiz. Qisqa ko'paytirish formulalari bu ishni tezlashtiradi va og'zaki hisoblashga yordam beradi. Ko'paytuvchilarga ajratish esa teskari jarayon — to'rt usul bilan.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: '(a \\pm b)^2 = a^2 \\pm 2ab + b^2' },
            { type: 'formula', latex: '(a - b)(a + b) = a^2 - b^2' },
            { type: 'write', text: "Ajratish: umumiy ko'p., guruhlash, formulalar, uchhad" },
          ],
        },
        {
          say: r`Bu formulalar keyingi mavzularda har qadamda kerak bo'ladi: kasrlarni qisqartirishda va kvadrat tenglamalarni yechishda. Masalan, $x^2 - 5x = 0$ ni $x(x - 5) = 0$ deb yozsak, ildizlar 0 va 5 ekani darhol ko'rinadi. Omad!`,
          board: [
            { type: 'write', text: '$x^2 - 5x = 0 \\Rightarrow x(x - 5) = 0$' },
            { type: 'write', text: '$x = 0$ yoki $x = 5$', color: GREEN },
          ],
        },
      ],
    },
  ],
};
