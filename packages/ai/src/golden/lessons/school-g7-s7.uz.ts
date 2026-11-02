import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 7-sinf. Natural ko'rsatkichli daraja va uning xossalari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s7',
  locale: 'uz',
  grade: 7,
  plan: {
    title: "Natural ko'rsatkichli daraja va uning xossalari",
    objectives: [
      "Darajaning asosi va ko'rsatkichini ajrata oladi, manfiy asosli darajaning ishorasini aniqlay oladi",
      "Bir xil asosli darajalarni ko'paytirish va bo'lish qoidalarini isbotlay va qo'llay oladi",
      "Darajani darajaga ko'tarish, ko'paytma va bo'linmani darajaga ko'tarish qoidalarini qo'llay oladi",
      'Turli asoslarni bitta asosga keltirib, ifodalarni soddalashtira oladi',
      'Darajaning oxirgi raqamini davriylik orqali topa oladi',
    ],
    prerequisites: [
      'Daraja tushunchasi (5-sinf)',
      'Ratsional sonlar ustida amallar',
      "Ko'paytirishning o'rin almashtirish va guruhlash qonunlari",
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: daraja nima?',
        goal: "Daraja ta'rifi, asos va ko'rsatkichni yangilash",
        keyPoints: ["aⁿ — n ta a ning ko'paytmasi", "a — asos, n — ko'rsatkich", '(−2)³ = −8'],
        exampleIdeas: ['2⁵ = 32', '(−2)³ = −8', '(−2)⁴ = 16'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak? Bakteriyalar',
        goal: "Katta sonlar bilan ishlashda daraja xossalari vaqtni tejashini ko'rsatish",
        keyPoints: ['Har soatda ikki baravar: 2ⁿ', '2¹⁰ = 1024', '2¹⁰ · 2¹⁰ ni hisoblash'],
        exampleIdeas: ['1, 2, 4, 8, …', '10 soatda 1024 ta'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Qonuniyatni topamiz',
        goal: "Ko'paytuvchilarni yozib chiqib, ko'rsatkichlar qo'shilishi/ayirilishi/ko'paytirilishini payqash",
        keyPoints: ['2³ · 2⁴ = 2⁷', '3⁵ : 3² = 3³', '(2³)² = 2⁶'],
        exampleIdeas: ['3 + 4 = 7', '5 − 2 = 3', '3 · 2 = 6'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Daraja xossalari va isboti',
        goal: 'Uchta asosiy xossani ifodalash, isbotlash va nolinchi darajani kiritish',
        keyPoints: [
          'aᵐ · aⁿ = aᵐ⁺ⁿ',
          'aᵐ : aⁿ = aᵐ⁻ⁿ (a ≠ 0, m > n)',
          '(aᵐ)ⁿ = aᵐⁿ',
          'a¹ = a, a⁰ = 1 (a ≠ 0)',
        ],
        exampleIdeas: ['a³ · a⁴: 3 + 4 ta ko‘paytuvchi'],
      },
      {
        id: 'method',
        kind: 'method',
        title: "Ko'paytma va bo'linmaning darajasi, bitta asosga keltirish",
        goal: '(ab)ⁿ, (a/b)ⁿ, manfiy asos va turli asoslarni bir asosga keltirish',
        keyPoints: [
          '(ab)ⁿ = aⁿbⁿ',
          '(a/b)ⁿ = aⁿ/bⁿ',
          'Manfiy asos: juft daraja musbat, toq daraja manfiy',
          '4 = 2², 8 = 2³, 9 = 3², 27 = 3³',
        ],
        exampleIdeas: ['2¹⁰ · 5¹⁰ = 10¹⁰', '(2/3)³ = 8/27', '(−1)²⁰²⁵ = −1'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan olimpiadagacha',
        goal: "Zinapoya: soddalashtirish → darajaning darajasi → bitta asos → umumiy ko'paytuvchi → oxirgi raqam",
        keyPoints: [
          'a⁵ · a³ : a⁶',
          '(x³)⁴ · x² : x¹⁰',
          '4³ · 8² / 2⁹',
          '3ⁿ⁺² − 3ⁿ',
          '7⁵⁰ ning oxirgi raqami',
        ],
        exampleIdeas: ['a²', 'x⁴', '8', '8 · 3ⁿ', '9'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          "Ko'paytirishda ko'rsatkichlarni ko'paytirish",
          'Turli asoslarni «birlashtirish»: 2³ · 3² = 6⁵',
          '−2⁴ va (−2)⁴ ni adashtirish',
          '(2a)³ = 2a³ deb yozish',
        ],
        exampleIdeas: ['a³ · a⁴ = a⁷, a¹² emas', '8 · 9 = 72 ≠ 6⁵', '−16 va 16', '(2a)³ = 8a³'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy fikrlarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          "Bir xil asosli darajalar ko'paytirilganda ko'rsatkichlar qo'shiladi, bo'linganda ayiriladi, daraja darajaga ko'tarilganda esa ko'rsatkichlar ko'paytiriladi.",
          "Ko'paytma va bo'linmani darajaga ko'tarishda har bir ko'paytuvchi darajaga ko'tariladi; manfiy son juft darajada musbat, toq darajada manfiy bo'ladi.",
          "Turli asoslar (4, 8, 9, 27, …) avval bitta asosga keltiriladi; xossalar faqat bir xil asosli darajalar yoki bir xil ko'rsatkichli darajalar uchun ishlaydi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
$a$ sonning $n$-darajasi ($n$ — natural son, $n \ge 2$) deb $n$ ta $a$ ning ko'paytmasiga aytiladi:
\[ a^n = \underbrace{a\cdot a\cdots a}_{n\ \text{ta}}. \]
$a$ — darajaning \textbf{asosi}, $n$ — \textbf{ko'rsatkichi}. Shuningdek $a^1 = a$.
\end{definition}
Masalan, $2^5 = 2\cdot 2\cdot 2\cdot 2\cdot 2 = 32$.
\begin{remark}
Manfiy asos: $(-2)^3 = (-2)(-2)(-2) = -8$, $\ (-2)^4 = 16$. Juft sondagi manfiy ko'paytuvchilar ko'paytmasi musbat, toq sondagisi manfiy.
\end{remark}`,
      steps: [
        {
          say: r`Salom! Bugun darajalar bilan tezkor hisoblash sirlarini o'rganamiz. Avval eslaylik: $2^5$ — bu beshta ikkining ko'paytmasi. Pastdagi ikki — asos, tepadagi besh — ko'rsatkich. Natija o'ttiz ikki.`,
          board: [
            { type: 'write', text: 'Daraja', color: BLUE },
            { type: 'formula', latex: r`a^n = \underbrace{a\cdot a\cdots a}_{n}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$2^5 = 2\cdot 2\cdot 2\cdot 2\cdot 2 = 32$` },
          ],
        },
        {
          say: r`Asos manfiy bo'lsa, ishoraga e'tibor bering. Minus ikkining kubi: uchta manfiy ko'paytuvchi — natija manfiy, minus sakkiz. To'rtinchi darajada esa to'rtta manfiy ko'paytuvchi bor. Natija qanday bo'ladi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$(-2)^3 = (-2)(-2)(-2) = -8$` },
            { type: 'write', text: r`$(-2)^4 = \ ?$`, color: RED },
          ],
          check: {
            question: r`$(-2)^4$ nimaga teng?`,
            choices: [r`$16$`, r`$-16$`, r`$-8$`, r`$8$`],
            answerIndex: 0,
            explanation: r`To'rtta manfiy ko'paytuvchi — juft son, natija musbat: $(-2)^4 = 16$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Bakteriya har soatda ikkiga bo'linadi. Boshida $1$ ta bakteriya bo'lsa, $n$ soatdan keyin nechta bo'ladi?
\end{example}
\begin{solution}
Har soatda son ikki baravar ortadi: $1, 2, 4, 8, \dots$ — $n$ soatdan keyin $2^n$ ta. $10$ soatdan keyin $2^{10} = 1024$ ta.
\end{solution}
$20$ soatdan keyin-chi? $2^{20}$ ni yigirmata ikkini ko'paytirib hisoblash uzoq. Lekin $2^{20} = 2^{10}\cdot 2^{10} = 1024\cdot 1024$ ekanini bilsak, ish ancha osonlashadi. Bunday «yorliqlar»ni \textbf{daraja xossalari} beradi.`,
      steps: [
        {
          say: r`Tasavvur qiling: bitta bakteriya har soatda ikkiga bo'linadi. Bir soatdan keyin — ikkita, ikki soatdan keyin — to'rtta, uch soatdan keyin — sakkizta. Qarang, n soatdan keyin $2^n$ ta bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Bakteriyalar: har soatda ×2', color: BLUE },
            { type: 'point', at: [-6, 0], label: '1' },
            { type: 'line', from: [-6, 0], to: [-3, 2] },
            { type: 'line', from: [-6, 0], to: [-3, -2] },
            { type: 'point', at: [-3, 2], label: '' },
            { type: 'point', at: [-3, -2], label: '2' },
            { type: 'line', from: [-3, 2], to: [0, 3] },
            { type: 'line', from: [-3, 2], to: [0, 1] },
            { type: 'line', from: [-3, -2], to: [0, -1] },
            { type: 'line', from: [-3, -2], to: [0, -3] },
            { type: 'point', at: [0, 3], label: '' },
            { type: 'point', at: [0, 1], label: '' },
            { type: 'point', at: [0, -1], label: '' },
            { type: 'point', at: [0, -3], label: '4' },
            { type: 'write', text: r`$1,\ 2,\ 4,\ 8,\ \dots,\ 2^n$` },
          ],
        },
        {
          say: r`O'n soatda $2^{10}$, ya'ni ming yigirma to'rtta. Yigirma soatda-chi? Yigirmata ikkini ketma-ket ko'paytirish uzoq. Ammo $2^{20}$ — bu $2^{10}$ ni $2^{10}$ ga ko'paytirish ekanini bilsak, ish ikki marta qisqaradi. Bugun shunday qoidalarni o'rganamiz.`,
          board: [
            { type: 'write', text: r`$2^{10} = 1024$`, color: GREEN },
            { type: 'write', text: r`$2^{20} = 2^{10}\cdot 2^{10} = \ ?$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Darajalarni ko'paytuvchilarga yoyib yozamiz:
\[ 2^3\cdot 2^4 = (2\cdot 2\cdot 2)\cdot(2\cdot 2\cdot 2\cdot 2) = 2^7, \quad 3 + 4 = 7. \]
\[ 3^5 : 3^2 = \frac{3\cdot 3\cdot 3\cdot 3\cdot 3}{3\cdot 3} = 3^3, \quad 5 - 2 = 3. \]
\[ (2^3)^2 = 2^3\cdot 2^3 = 2^6, \quad 3\cdot 2 = 6. \]
Ko'paytirishda ko'rsatkichlar qo'shildi, bo'lishda ayirildi, darajani darajaga ko'targanda ko'paytirildi.`,
      steps: [
        {
          say: r`Keling, qonuniyatni o'zimiz topamiz. $2^3$ ni $2^4$ ga ko'paytiramiz. Har birini yoyib yozaman: uchta ikki va to'rtta ikki. Jami nechta ikki ko'paytirilyapti? Yettita! Demak $2^7$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2^3\cdot 2^4 = (2\cdot 2\cdot 2)(2\cdot 2\cdot 2\cdot 2)$` },
            { type: 'write', text: r`$= 2^7$; $\ 3 + 4 = 7$`, color: GREEN },
          ],
        },
        {
          say: r`Endi bo'lish: $3^5$ ni $3^2$ ga. Kasr ko'rinishida yozamiz va ikkita uchni qisqartiramiz — uchta uch qoladi: $3^3$. Besh ayiruv ikki — uch. Darajaning darajasi: $(2^3)^2$ — bu $2^3$ ni ikki marta ko'paytirish, ya'ni oltita ikki.`,
          board: [
            {
              type: 'formula',
              latex: r`3^5 : 3^2 = \frac{3\cdot 3\cdot 3\cdot 3\cdot 3}{3\cdot 3} = 3^3`,
            },
            { type: 'write', text: r`$(2^3)^2 = 2^3\cdot 2^3 = 2^6$` },
          ],
        },
        {
          say: r`Sizningcha, qanday qonuniyat bor? Ko'paytirishda ko'rsatkichlar bilan nima bo'ldi? Javobni tanlang.`,
          board: [{ type: 'write', text: r`$5^4\cdot 5^3 = 5^{\ ?}$`, color: RED }],
          check: {
            question: r`$5^4\cdot 5^3$ ni bitta daraja ko'rinishida yozing.`,
            choices: [r`$5^7$`, r`$5^{12}$`, r`$25^7$`, r`$5^1$`],
            answerIndex: 0,
            explanation: r`To'rtta va uchta beshlik — jami yettita: $5^{4+3} = 5^7$. Asos o'zgarmaydi!`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[daraja xossalari]
Istalgan $a$ son va $m$, $n$ natural sonlar uchun:
\[ a^m\cdot a^n = a^{m+n}, \qquad (a^m)^n = a^{mn}, \]
\[ a^m : a^n = a^{m-n} \quad (a \ne 0,\ m > n). \]
\end{theorem}
\begin{proof}
$a^m\cdot a^n$ da avval $m$ ta, keyin $n$ ta $a$ ko'paytiriladi — jami $m + n$ ta $a$, ya'ni $a^{m+n}$.

Bo'lish: $a^{m-n}\cdot a^n = a^{m-n+n} = a^m$, demak bo'linma $a^m : a^n = a^{m-n}$.

$(a^m)^n = \underbrace{a^m\cdot a^m\cdots a^m}_{n} = a^{m + m + \dots + m} = a^{mn}$.
\end{proof}
\begin{definition}
$a \ne 0$ uchun $a^0 = 1$. Bu ta'rif bo'lish qoidasiga mos: $a^3 : a^3 = 1$ va $a^{3-3} = a^0$.
\end{definition}`,
      steps: [
        {
          say: r`Endi qonuniyatlarni xossalar sifatida yozamiz. Bir xil asosli darajalarni ko'paytirganda asos o'zgarmaydi, ko'rsatkichlar qo'shiladi. Bo'lganda — ayiriladi. Darajani darajaga ko'targanda — ko'paytiriladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Daraja xossalari', color: BLUE },
            { type: 'formula', latex: r`a^m\cdot a^n = a^{m+n}` },
            { type: 'formula', latex: r`a^m : a^n = a^{m-n}\ \ (a \ne 0)` },
            { type: 'formula', latex: r`(a^m)^n = a^{mn}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Isbotlaymiz. $a^m$ da m ta a, $a^n$ da n ta a bor. Ko'paytirsak, jami m qo'shuv n ta a ko'paytiriladi — bu $a^{m+n}$. Darajaning darajasida esa $a^m$ n marta takrorlanadi: m ni n marta qo'shamiz, ya'ni mn.`,
          board: [
            { type: 'write', text: r`$a^m\cdot a^n$: $m$ ta $+$ $n$ ta $= m + n$ ta $a$` },
            { type: 'write', text: r`$(a^m)^n$: $m + m + \dots + m = mn$` },
          ],
        },
        {
          say: r`Bo'lish qoidasidan qiziq natija chiqadi: $a^3$ ni $a^3$ ga bo'lsak, bir chiqadi, qoida bo'yicha esa $a^0$. Shuning uchun nolga teng bo'lmagan har qanday sonning nolinchi darajasi birga teng deb kelishilgan.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a^3 : a^3 = 1$ va $a^{3-3} = a^0$` },
            { type: 'formula', latex: r`a^0 = 1\ \ (a \ne 0)` },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`$(x^4)^3 : x^5$ ni soddalashtiring.`,
            choices: [r`$x^7$`, r`$x^2$`, r`$x^{12}$`, r`$x^{\frac{12}{5}}$`],
            answerIndex: 0,
            explanation: r`$(x^4)^3 = x^{12}$, keyin $x^{12} : x^5 = x^{12-5} = x^7$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{theorem}
Ko'paytma va bo'linmani darajaga ko'tarishda har bir ko'paytuvchi (surat va maxraj) darajaga ko'tariladi:
\[ (ab)^n = a^n b^n, \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}\ \ (b \ne 0). \]
\end{theorem}
Bu xossani teskari tomonga ham qo'llaymiz: $2^{10}\cdot 5^{10} = (2\cdot 5)^{10} = 10^{10}$.
\begin{rule}
\begin{enumerate}
\item Manfiy asos: juft daraja musbat, toq daraja manfiy. $(-1)^{2025} = -1$, $(-1)^{100} = 1$.
\item Turli asoslarni bitta asosga keltiring: $4 = 2^2$, $8 = 2^3$, $16 = 2^4$, $9 = 3^2$, $27 = 3^3$.
\end{enumerate}
\end{rule}
\begin{example}
$\left(\frac{2}{3}\right)^3 = \frac{8}{27}$; $\ (3x)^2 = 9x^2$; $\ 0{,}25^5\cdot 4^6 = (0{,}25\cdot 4)^5\cdot 4 = 4$.
\end{example}`,
      steps: [
        {
          say: r`Yana ikki xossa. Ko'paytmani darajaga ko'targanda har bir ko'paytuvchi darajaga ko'tariladi: $(ab)^n = a^n b^n$. Kasrda esa surat ham, maxraj ham. Masalan, uchdan ikkining kubi — yigirma yettidan sakkiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`(ab)^n = a^n b^n, \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}`,
            },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$(3x)^2 = 9x^2$; $\ \left(\frac{2}{3}\right)^3 = \frac{8}{27}$`,
            },
          ],
        },
        {
          say: r`Bu xossa teskari yo'nalishda juda kuchli. $2^{10}\cdot 5^{10}$ ni hisoblash qiyinmi? Yo'q: ko'rsatkichlar bir xil, demak asoslarni ko'paytiramiz — $10^{10}$, ya'ni birdan keyin o'nta nol!`,
          board: [
            {
              type: 'write',
              text: r`$2^{10}\cdot 5^{10} = (2\cdot 5)^{10} = 10^{10}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Agar asoslar har xil bo'lsa, ularni bitta asosga keltiramiz: to'rt — ikkining kvadrati, sakkiz — ikkining kubi, to'qqiz — uchning kvadrati. Qani, quyidagi ifodani hisoblang — ikki xossadan birini tanlang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4 = 2^2$, $8 = 2^3$, $9 = 3^2$, $27 = 3^3$`, color: BLUE },
            { type: 'write', text: r`$0{,}25^5\cdot 4^6 = \ ?$`, color: RED },
          ],
          check: {
            question: r`$0{,}25^5\cdot 4^6$ nimaga teng?`,
            choices: [r`$4$`, r`$1$`, r`$16$`, r`$4^{11}$`],
            answerIndex: 0,
            explanation: r`$4^6 = 4^5\cdot 4$, demak $(0{,}25\cdot 4)^5\cdot 4 = 1^5\cdot 4 = 4$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Soddalashtiring: $a^5\cdot a^3 : a^6$.
\end{example}
\begin{solution}
$a^{5+3-6} = a^2$.
\end{solution}
\begin{example}
Soddalashtiring: $(x^3)^4\cdot x^2 : x^{10}$.
\end{example}
\begin{solution}
$x^{12}\cdot x^2 : x^{10} = x^{12+2-10} = x^4$.
\end{solution}
\begin{example}
Hisoblang: $\dfrac{4^3\cdot 8^2}{2^9}$.
\end{example}
\begin{solution}
$4^3 = (2^2)^3 = 2^6$, $8^2 = (2^3)^2 = 2^6$. $\dfrac{2^6\cdot 2^6}{2^9} = 2^{12-9} = 2^3 = 8$.
\end{solution}
\begin{example}
Umumiy ko'paytuvchini qavsdan chiqaring: $3^{n+2} - 3^n$.
\end{example}
\begin{solution}
$3^{n+2} = 3^n\cdot 3^2 = 9\cdot 3^n$, shuning uchun $3^{n+2} - 3^n = 3^n(9 - 1) = 8\cdot 3^n$.
\end{solution}
\begin{example}[olimpiada]
$7^{50}$ sonining oxirgi raqamini toping.
\end{example}
\begin{solution}
$7^1 = 7$, $7^2 = 49$, $7^3 = 343$, $7^4 = 2401$: oxirgi raqamlar $7, 9, 3, 1$ va keyin takrorlanadi (davr $4$). $50 = 4\cdot 12 + 2$, demak $7^{50}$ ning oxirgi raqami $7^2$ niki bilan bir xil — $9$.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi: $a^5\cdot a^3 : a^6$. Ko'paytirishda qo'shamiz, bo'lishda ayiramiz: besh qo'shuv uch ayiruv olti — ikki. Javob $a^2$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $a^5\cdot a^3 : a^6 = a^{5+3-6} = a^2$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: $(x^3)^4\cdot x^2 : x^{10}$. Avval darajaning darajasi: uch karra to'rt — o'n ikki. Keyin o'n ikki qo'shuv ikki ayiruv o'n. Qancha chiqadi?`,
          board: [
            { type: 'write', text: r`2) $(x^3)^4\cdot x^2 : x^{10}$`, color: BLUE },
            { type: 'write', text: r`$= x^{12}\cdot x^2 : x^{10}$` },
          ],
          check: {
            question: r`$(x^3)^4\cdot x^2 : x^{10}$ nimaga teng?`,
            choices: [r`$x^4$`, r`$x^{-1}$`, r`$x^{14}$`, r`$x^9$`],
            answerIndex: 0,
            explanation: r`$x^{12+2-10} = x^4$.`,
          },
        },
        {
          say: r`Uchinchisi — turli asoslar: $4^3\cdot 8^2$ ni $2^9$ ga bo'lish. Hammasini ikkining darajasiga keltiramiz: $4^3 = 2^6$, $8^2 = 2^6$. Surat $2^{12}$, uni $2^9$ ga bo'lsak — $2^3$, ya'ni sakkiz. Kalkulyatorsiz!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $\frac{4^3\cdot 8^2}{2^9}$`, color: BLUE },
            {
              type: 'write',
              text: r`$= \frac{(2^2)^3\cdot(2^3)^2}{2^9} = \frac{2^6\cdot 2^6}{2^9}$`,
            },
            { type: 'write', text: r`$= 2^{12-9} = 2^3 = 8$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi: $3^{n+2} - 3^n$. Ko'rsatkichda harf bor, lekin qo'rqmang: $3^{n+2}$ — bu $3^n$ ni to'qqizga ko'paytirish. Endi $3^n$ ni qavsdan chiqaramiz: to'qqiz ayiruv bir — sakkiz.`,
          board: [
            { type: 'write', text: r`4) $3^{n+2} - 3^n = 3^n\cdot 9 - 3^n$`, color: BLUE },
            { type: 'write', text: r`$= 3^n(9 - 1) = 8\cdot 3^n$`, color: GREEN },
          ],
        },
        {
          say: r`Va olimpiada savoli: $7^{50}$ ning oxirgi raqami. Kichik darajalarni ko'raylik: yetti, to'qqiz, uch, bir — va yana yetti, to'qqiz... Har to'rt qadamda takrorlanadi. Ellikni to'rtga bo'lsak, qoldiq ikki. Demak oxirgi raqam qaysi?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) $7^1 = 7$, $7^2 = 49$, $7^3 = 343$, $7^4 = 2401$`,
              color: BLUE,
            },
            { type: 'write', text: r`Oxirgi raqamlar: $7, 9, 3, 1, 7, 9, \dots$` },
            { type: 'write', text: r`$50 = 4\cdot 12 + 2$` },
          ],
          check: {
            question: r`$7^{50}$ sonining oxirgi raqami qaysi?`,
            choices: [r`$9$`, r`$7$`, r`$3$`, r`$1$`],
            answerIndex: 0,
            explanation: r`Davr $4$, $50$ ni $4$ ga bo'lganda qoldiq $2$: oxirgi raqam $7^2 = 49$ niki kabi — $9$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ko'paytirishda ko'rsatkichlarni ko'paytirish: $a^3\cdot a^4 = a^{12}$ \emph{noto'g'ri}. To'g'risi: $a^{3+4} = a^7$. Ko'rsatkichlar faqat $(a^m)^n$ da ko'paytiriladi.
\end{remark}
\begin{remark}[2-xato]
Turli asos va turli ko'rsatkichli darajalarni «birlashtirish»: $2^3\cdot 3^2 = 6^5$ \emph{noto'g'ri}. Aslida $8\cdot 9 = 72$, $6^5 = 7776$. Bunday ko'paytmani soddalashtirib bo'lmaydi.
\end{remark}
\begin{remark}[3-xato]
$-2^4$ va $(-2)^4$ ni adashtirish. $-2^4 = -(2^4) = -16$, $\ (-2)^4 = 16$: daraja faqat qavs ichidagi songa tegishli.
\end{remark}
\begin{remark}[4-xato]
$(2a)^3 = 2a^3$ \emph{noto'g'ri}: har bir ko'paytuvchi darajaga ko'tariladi, $(2a)^3 = 8a^3$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi: ko'paytirishda ko'rsatkichlarni ko'paytirib yuborish. $a^3\cdot a^4$ ni $a^{12}$ deb yozishadi. Yo'q! Uchta va to'rtta a — jami yettita: $a^7$. Ko'paytirish faqat darajaning darajasida.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a^3\cdot a^4 = a^{12}$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$a^3\cdot a^4 = a^7$ ✓; $\ (a^3)^4 = a^{12}$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchi xato: asoslar ham, ko'rsatkichlar ham har xil bo'lsa ham "birlashtirish". $2^3\cdot 3^2$ ni $6^5$ deyishadi. Tekshiring: sakkiz karra to'qqiz — yetmish ikki, $6^5$ esa yetti ming yetti yuz yetmish olti!`,
          board: [
            { type: 'write', text: r`$2^3\cdot 3^2 = 6^5$ ✗`, color: RED },
            { type: 'write', text: r`$2^3\cdot 3^2 = 8\cdot 9 = 72$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato: qavsga e'tibor bermaslik. $-2^4$ da daraja faqat ikkiga tegishli: minus o'n olti. $(-2)^4$ da esa butun minus ikki ko'tariladi: o'n olti. Xuddi shunday $(2a)^3$ da ikki ham kubga ko'tariladi. Qani, tekshiramiz!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$-2^4 = -16$, $\ (-2)^4 = 16$`, color: RED },
            { type: 'write', text: r`$(2a)^3 = 8a^3$, $2a^3$ emas`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: 'Qaysi tenglik to‘g‘ri?',
            choices: [
              r`$(3a)^2 = 9a^2$`,
              r`$-3^2 = 9$`,
              r`$a^2\cdot a^5 = a^{10}$`,
              r`$2^2\cdot 3^3 = 6^5$`,
            ],
            answerIndex: 0,
            explanation: r`$(3a)^2 = 3^2a^2 = 9a^2$. Qolganlari: $-3^2 = -9$, $a^2\cdot a^5 = a^7$, $4\cdot 27 = 108 \ne 6^5$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $a^m\cdot a^n = a^{m+n}$, $\ a^m : a^n = a^{m-n}$, $\ (a^m)^n = a^{mn}$, $\ a^0 = 1$ ($a \ne 0$).
\item $(ab)^n = a^n b^n$, $\ \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$.
\item Manfiy asos: juft daraja musbat, toq daraja manfiy; $-a^n \ne (-a)^n$ (juft $n$ da).
\item Turli asoslarni bitta asosga keltiring: $4 = 2^2$, $8 = 2^3$, $27 = 3^3$.
\end{itemize}
\textbf{Keyingi mavzular:} birhad va ko'phadlar, qisqa ko'paytirish formulalari, 8-sinfda — butun ko'rsatkichli daraja va sonning standart ko'rinishi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Bir xil asosli darajalarni ko'paytirganda ko'rsatkichlar qo'shiladi, bo'lganda ayiriladi, darajani darajaga ko'targanda ko'paytiriladi. Ko'paytma va kasrni darajaga ko'targanda har bir qism darajaga ko'tariladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`a^m a^n = a^{m+n}, \quad a^m : a^n = a^{m-n}` },
            { type: 'formula', latex: r`(a^m)^n = a^{mn}, \quad (ab)^n = a^n b^n` },
          ],
        },
        {
          say: r`Esda tuting: turli asoslarni avval bitta asosga keltiramiz, manfiy asosda esa ishorani juft-toqlikka qarab aniqlaymiz. Keyingi mavzu — birhad va ko'phadlar, u yerda bu xossalar har qadamda kerak bo'ladi. Uy vazifasida omad!`,
          board: [
            { type: 'write', text: r`$4 = 2^2$, $8 = 2^3$, $27 = 3^3$`, color: GREEN },
            {
              type: 'write',
              text: r`$(-1)^{\text{juft}} = 1$, $(-1)^{\text{toq}} = -1$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
