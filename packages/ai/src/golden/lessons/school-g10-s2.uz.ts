import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 10-sinf. Ko'rsatkichli va logarifmik funksiyalar: logarifm, xossalari, grafiklar, tenglamalar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s2',
  locale: 'uz',
  grade: 10,
  plan: {
    title: "Logarifm: ta'rifi, xossalari va grafigi",
    objectives: [
      "Logarifm ta'rifini aytib bera oladi va uni daraja ko'rsatkichi sifatida tushuntira oladi",
      'Logarifm xossalarini daraja xossalaridan keltirib chiqara oladi va ifodalarni soddalashtira oladi',
      "y = 2^x va y = log_2 x grafiklarini chizib, ularni o'zaro teskari funksiyalar sifatida taqqoslay oladi",
      "Sodda ko'rsatkichli va logarifmik tenglamalarni aniqlanish sohasini tekshirib yecha oladi",
      'Milliy sertifikat darajasidagi logarifmik masalalarni yecha oladi',
    ],
    prerequisites: [
      'Daraja va uning xossalari',
      "Ratsional ko'rsatkichli daraja",
      'Kvadrat tenglamalar',
      'Funksiya, aniqlanish sohasi, teskari funksiya',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: daraja xossalari',
        goal: "Logarifm xossalariga asos bo'ladigan daraja xossalarini yangilash",
        keyPoints: [
          'a^m · a^n = a^(m+n), a^m : a^n = a^(m−n), (a^m)^n = a^(mn)',
          'a^0 = 1, a^(−n) = 1/a^n',
          "a > 0, a ≠ 1 da a^m = a^n bo'lsa, m = n",
        ],
        exampleIdeas: ['2^3 · 2^4 : 2^5 = 4', '2^(−3) = 1/8'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega yangi tushuncha kerak?',
        goal: "2^x = 5 tenglamasining yechimini mavjud belgilar bilan yozib bo'lmasligini ko'rsatish",
        keyPoints: [
          '2^x = 8 oson: x = 3',
          '2^x = 5: 2 < x < 3, lekin x butun emas',
          'Yangi belgi: x = log_2 5',
        ],
        exampleIdeas: ['2^2 = 4 < 5 < 8 = 2^3', 'log_2 5 ≈ 2,32'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Logarifm ta'rifi",
        goal: "Logarifmning aniq ta'rifi, shartlari va asosiy logarifmik ayniyat",
        keyPoints: [
          'log_a b = c ⇔ a^c = b (a > 0, a ≠ 1, b > 0)',
          'Har bir shart nega kerakligi',
          'Asosiy ayniyat: a^(log_a b) = b; log_a 1 = 0, log_a a = 1',
          "O'nli (lg) va natural (ln) logarifm",
        ],
        exampleIdeas: ['log_2 32 = 5', 'log_3 (1/9) = −2', 'lg 1000 = 3', 'log_8 4 = 2/3'],
      },
      {
        id: 'properties',
        kind: 'theorem',
        title: 'Logarifm xossalari va ularning isboti',
        goal: "Ko'paytma, bo'linma, daraja va yangi asosga o'tish formulalarini isbotlash",
        keyPoints: [
          'log_a(xy) = log_a x + log_a y',
          'log_a(x/y) = log_a x − log_a y',
          'log_a x^k = k·log_a x',
          "O'tish formulasi: log_a b = log_c b / log_c a",
        ],
        exampleIdeas: ['log_6 4 + log_6 9 = 2', 'log_9 27 = 3/2'],
      },
      {
        id: 'graphs',
        kind: 'discover',
        title: 'Grafiklar: y = 2^x va y = log_2 x',
        goal: "Ikki grafikning y = x ga nisbatan simmetrikligini ko'rish va xossalarini solishtirish",
        keyPoints: [
          'y = 2^x nuqtalari: (0;1), (1;2), (2;4), (−1;1/2)',
          "y = log_2 x nuqtalari — x va y o'rni almashgan",
          "Aniqlanish sohasi va qiymatlar sohasi o'rin almashadi",
          "a > 1 da o'suvchi, 0 < a < 1 da kamayuvchi",
        ],
        exampleIdeas: ['y = log_2(x − 3) ning aniqlanish sohasi: x > 3'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Tenglamalarni yechish usullari',
        goal: "Sodda ko'rsatkichli va logarifmik tenglamalarni yechish algoritmi",
        keyPoints: [
          'a^f(x) = a^g(x) ⇔ f(x) = g(x)',
          'a^x = b ⇔ x = log_a b',
          'log_a f(x) = c ⇔ f(x) = a^c',
          'Aniqlanish sohasi (AS) va ildizni tekshirish',
        ],
        exampleIdeas: ['3^(x−1) = 27 → x = 4', 'log_3(2x − 1) = 2 → x = 5'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: hisoblash → xossalar → o‘tish formulasi → tenglamalar',
        keyPoints: [
          'Ta’rif bo‘yicha hisoblash',
          'Yig‘indi va ayirmani bitta logarifmga keltirish',
          "O'tish formulasi va asosiy ayniyat",
          "Yangi o'zgaruvchi kiritiladigan ko'rsatkichli tenglama",
          'AS tekshiriladigan logarifmik tenglama',
        ],
        exampleIdeas: [
          'log_5 125 − log_2 (1/16) = 7',
          'log_3 54 − log_3 2 = 3; 2 lg 5 + lg 4 = 2',
          'log_2 3 · log_3 8 = 3; 3^(2 log_3 5) = 25',
          '4^x − 3·2^x − 4 = 0 → x = 2',
          'log_2(x+1) + log_2(x+3) = 3 → x = 1',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Imtihonda ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          'log_a(x + y) ni log_a x + log_a y deb yozish',
          "Logarifmlar bo'linmasini bo'linmaning logarifmi deb olish",
          'log_a x^2 = 2 log_a x deb ildizni yo‘qotish',
          'AS ni tekshirmay begona ildizni javobga qo‘shish',
        ],
        exampleIdeas: ['log_2(2 + 6) = 3 ≠ 1 + log_2 6', 'log_2 x^2 = 2 → x = ±2'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash va keyingi mavzularga bog‘lash',
        keyPoints: [
          "Logarifm — bu daraja ko'rsatkichi: log_a b = c tenglik a^c = b ni bildiradi, bunda a > 0, a ≠ 1, b > 0.",
          "Logarifm xossalari daraja xossalaridan kelib chiqadi, y = a^x va y = log_a x esa o'zaro teskari funksiyalar bo'lib, grafiklari y = x ga nisbatan simmetrik.",
          'Logarifmik tenglamalarni yechishda avval aniqlanish sohasini yozamiz va topilgan har bir ildizni shu shart bilan tekshiramiz.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Logarifm — darajaning "teskarisi", shuning uchun avval daraja xossalarini eslaymiz. $a > 0$ va $m, n$ — ixtiyoriy haqiqiy sonlar bo'lsin.
\begin{property}
\[ a^m \cdot a^n = a^{m+n}, \qquad \frac{a^m}{a^n} = a^{m-n}, \qquad (a^m)^n = a^{mn}. \]
\end{property}
Shuningdek $a^0 = 1$ va $a^{-n} = \frac{1}{a^n}$; masalan, $2^{-3} = \frac{1}{8}$.
\begin{remark}
$a > 0$, $a \ne 1$ bo'lsa, $y = a^x$ funksiya monoton (yoki o'suvchi, yoki kamayuvchi). Shuning uchun u har bir qiymatni faqat bir marta qabul qiladi: $a^m = a^n \Rightarrow m = n$.
\end{remark}`,
      steps: [
        {
          say: r`Salom! Bugun 10-sinf algebrasining eng muhim tushunchalaridan biri — logarifm bilan tanishamiz. Lekin avval daraja xossalarini eslab olamiz, chunki logarifmning barcha xossalari aynan ulardan kelib chiqadi.`,
          board: [
            { type: 'write', text: 'Daraja xossalari ($a > 0$)', color: BLUE },
            { type: 'formula', latex: r`a^m \cdot a^n = a^{m+n}` },
            { type: 'formula', latex: r`\frac{a^m}{a^n} = a^{m-n}` },
            { type: 'formula', latex: r`(a^m)^n = a^{mn}` },
          ],
        },
        {
          say: r`Yana ikkita kelishuvni eslaymiz: istalgan musbat sonning nolinchi darajasi birga teng, manfiy daraja esa kasrni bildiradi. Masalan, $2^{-3}$ — bu sakkizdan bir.`,
          board: [
            { type: 'write', text: r`$a^0 = 1$, $\quad a^{-n} = \frac{1}{a^n}$` },
            { type: 'write', text: r`$2^{-3} = \frac{1}{2^3} = \frac{1}{8}$`, color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Kichik mashq bilan qizdirib olamiz. Ko'rsatkichlarni qo'shib-ayirib hisoblang: ikkining kub darajasini ikkining to'rtinchi darajasiga ko'paytirib, ikkining beshinchi darajasiga bo'lamiz.`,
          board: [{ type: 'write', text: r`$\frac{2^3 \cdot 2^4}{2^5} = \ ?$`, color: RED }],
          check: {
            question: r`$\frac{2^3 \cdot 2^4}{2^5}$ nimaga teng?`,
            choices: ['$4$', '$2^7$', '$64$', '$2^{12}$'],
            answerIndex: 0,
            explanation: r`$2^{3+4-5} = 2^2 = 4$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Ikki tenglamani solishtiraylik.
\begin{example}
$2^x = 8$ tenglamani yeching.
\end{example}
\begin{solution}
$8 = 2^3$, demak $x = 3$.
\end{solution}
\begin{example}
$2^x = 5$ tenglamani yeching.
\end{example}
\begin{solution}
$2^2 = 4 < 5 < 8 = 2^3$ bo'lgani uchun ildiz $2$ va $3$ orasida. $y = 2^x$ o'suvchi va uzluksiz, shuning uchun bunday ildiz mavjud va yagona. Lekin u butun ham, oddiy kasr ham emas, biz bilgan belgilar bilan yozib bo'lmaydi. Unga yangi nom beramiz: $x = \log_2 5 \approx 2{,}32$.
\end{solution}`,
      steps: [
        {
          say: r`Endi bir savol. Qanday $x$ uchun $2^x = 8$ bo'ladi? Bu oson: ikkini uch marta o'ziga ko'paytirsak sakkiz chiqadi, demak $x = 3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Savol: $2^x = 8$', color: BLUE },
            { type: 'write', text: r`$8 = 2^3 \Rightarrow x = 3$`, color: GREEN },
          ],
        },
        {
          say: r`Endi $2^x = 5$ ni yechib ko'ring. Ikkining kvadrati to'rt, kubi sakkiz — besh esa ular orasida. Demak $x$ ikki bilan uch orasidagi qandaydir son. Lekin u butun ham emas, oddiy kasr ham emas. Uni qanday yozamiz?`,
          board: [
            { type: 'write', text: 'Savol: $2^x = 5$', color: BLUE },
            { type: 'write', text: '$2^2 = 4 < 5 < 8 = 2^3$' },
            { type: 'write', text: r`$2 < x < 3$, $\ x = \ ?$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Bu sonni bizdagi hech qaysi belgi bilan yozib bo'lmaydi. Shuning uchun matematiklar unga yangi nom berishgan: ikki asosga ko'ra beshning logarifmi. Taxminan u 2,32 ga teng. Hozir uning aniq ta'rifini beramiz.`,
          board: [
            { type: 'formula', latex: r`x = \log_2 5 \approx 2{,}32` },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 3. define */
    {
      materialLatex: r`\begin{definition}
$a > 0$, $a \ne 1$, $b > 0$ bo'lsin. $b$ sonning $a$ asosga ko'ra \textbf{logarifmi} deb, $b$ ni hosil qilish uchun $a$ ni ko'tarish kerak bo'lgan daraja ko'rsatkichiga aytiladi:
\[ \log_a b = c \iff a^c = b. \]
\end{definition}
\begin{remark}
Shartlar tasodifiy emas. $a < 0$ bo'lsa, masalan $(-2)^{1/2}$ mavjud emas. $a = 1$ bo'lsa, $1^c = 1$ har doim, shuning uchun $1$ dan farqli $b$ hosil bo'lmaydi. Musbat asosning istalgan darajasi musbat, shuning uchun $b > 0$ bo'lishi shart.
\end{remark}
Ta'rifdan bevosita \textbf{asosiy logarifmik ayniyat} kelib chiqadi:
\[ a^{\log_a b} = b, \qquad \log_a 1 = 0, \qquad \log_a a = 1. \]
$\lg b = \log_{10} b$ — o'nli logarifm, $\ln b = \log_e b$ — natural logarifm ($e \approx 2{,}718$).
\begin{example}
$\log_2 32 = 5$, chunki $2^5 = 32$; $\log_3 \frac{1}{9} = -2$, chunki $3^{-2} = \frac{1}{9}$; $\lg 1000 = 3$; $\log_8 4 = \frac{2}{3}$, chunki $8^{2/3} = \left(\sqrt[3]{8}\right)^2 = 4$; $5^{\log_5 7} = 7$.
\end{example}`,
      steps: [
        {
          say: r`Ta'rif: $b$ sonning $a$ asosga ko'ra logarifmi deb, $b$ ni hosil qilish uchun $a$ ni ko'tarish kerak bo'lgan daraja ko'rsatkichiga aytiladi. Qisqasi, logarifm — bu daraja ko'rsatkichi. Buni ramkaga olamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ta'rif", color: BLUE },
            { type: 'formula', latex: r`\log_a b = c \iff a^c = b` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Shartlar: $a > 0$, $a \ne 1$, $b > 0$` },
          ],
        },
        {
          say: r`Nega aynan shunday shartlar? Asos manfiy bo'lsa, masalan minus ikkining yarim darajasi mavjud emas. Asos bir bo'lsa, birning istalgan darajasi bir — beshni hech qachon bermaydi. Musbat asosning darajasi esa doim musbat, shuning uchun $b$ ham musbat bo'lishi shart.`,
          board: [
            { type: 'write', text: r`$a < 0$: $(-2)^{1/2}$ — mavjud emas`, color: RED },
            { type: 'write', text: r`$a = 1$: $1^c = 1$ har doim`, color: RED },
            { type: 'write', text: r`$a^c > 0 \Rightarrow b > 0$` },
          ],
        },
        {
          say: r`Ta'rif bo'yicha hisoblaymiz. $\log_2 32$: ikkini qaysi darajaga ko'tarsak 32 bo'ladi? Beshinchi darajaga. $\log_3 \frac{1}{9}$ esa minus ikki, chunki $3^{-2} = \frac{1}{9}$. O'nli logarifm $\lg 1000$ uchga teng.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\log_2 32 = 5$, chunki $2^5 = 32$` },
            { type: 'write', text: r`$\log_3 \frac{1}{9} = -2$, chunki $3^{-2} = \frac{1}{9}$` },
            { type: 'write', text: r`$\lg 1000 = 3$, chunki $10^3 = 1000$` },
          ],
          check: {
            question: r`$\log_3 81$ nimaga teng?`,
            choices: ['$4$', '$27$', '$3$'],
            answerIndex: 0,
            explanation: r`$3^4 = 81$, demak $\log_3 81 = 4$.`,
          },
        },
        {
          say: r`Ta'rifdan darhol asosiy logarifmik ayniyat chiqadi: $a$ ni $\log_a b$ darajaga ko'tarsak, yana $b$ ning o'zini olamiz. Shuningdek, birning logarifmi nolga, asosning o'z logarifmi esa birga teng.`,
          board: [
            { type: 'formula', latex: r`a^{\log_a b} = b` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\log_a 1 = 0$, $\quad \log_a a = 1$` },
            { type: 'write', text: r`$5^{\log_5 7} = 7$`, color: GREEN },
          ],
          check: {
            question: r`$\log_8 4$ nimaga teng?`,
            choices: [r`$\frac{2}{3}$`, '$2$', r`$\frac{1}{2}$`, r`$\frac{3}{2}$`],
            answerIndex: 0,
            explanation: r`$8^{2/3} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4$, demak $\log_8 4 = \frac{2}{3}$.`,
          },
        },
      ],
    },
    /* 4. properties (theorem) */
    {
      materialLatex: r`\begin{theorem}[logarifm xossalari]
$a > 0$, $a \ne 1$, $x > 0$, $y > 0$, $k$ — ixtiyoriy haqiqiy son bo'lsin. U holda
\[ \log_a(xy) = \log_a x + \log_a y, \qquad \log_a \frac{x}{y} = \log_a x - \log_a y, \qquad \log_a x^k = k \log_a x. \]
\end{theorem}
\begin{proof}
$\log_a x = m$, $\log_a y = n$ deb belgilaymiz. Ta'rifga ko'ra $x = a^m$, $y = a^n$. Daraja xossalaridan
\[ xy = a^{m+n}, \qquad \frac{x}{y} = a^{m-n}, \qquad x^k = a^{km}. \]
Yana ta'rifga ko'ra $\log_a(xy) = m + n$, $\log_a \frac{x}{y} = m - n$, $\log_a x^k = km$.
\end{proof}
\begin{theorem}[yangi asosga o'tish formulasi]
$a, c > 0$, $a \ne 1$, $c \ne 1$, $b > 0$ bo'lsa,
\[ \log_a b = \frac{\log_c b}{\log_c a}. \]
\end{theorem}
\begin{proof}
$\log_a b = t$ bo'lsin, ya'ni $a^t = b$. Tenglikning ikkala tomonini $c$ asosga ko'ra logarifmlaymiz va daraja xossasini qo'llaymiz: $t \log_c a = \log_c b$. $a \ne 1$ bo'lgani uchun $\log_c a \ne 0$, demak $t = \frac{\log_c b}{\log_c a}$.
\end{proof}
Natijalar: $\log_a b = \frac{1}{\log_b a}$ ($b \ne 1$), $\log_{a^p} x = \frac{1}{p} \log_a x$, $\log_a b \cdot \log_b c = \log_a c$.`,
      steps: [
        {
          say: r`Endi logarifm xossalari. Ular yodlash uchun berilgan tayyor qoidalar emas — har biri daraja xossasidan kelib chiqadi. Ko'paytmaning logarifmi logarifmlar yig'indisiga, bo'linmaning logarifmi ayirmaga teng, daraja ko'rsatkichi esa oldinga chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Xossalar ($x > 0$, $y > 0$)`, color: BLUE },
            { type: 'formula', latex: r`\log_a(xy) = \log_a x + \log_a y` },
            { type: 'formula', latex: r`\log_a \frac{x}{y} = \log_a x - \log_a y` },
            { type: 'formula', latex: r`\log_a x^k = k \log_a x` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Birinchisini isbotlaymiz. $\log_a x = m$, $\log_a y = n$ deb belgilaymiz. Ta'rifga ko'ra $x = a^m$, $y = a^n$. Ularni ko'paytiramiz: daraja ko'rsatkichlari qo'shiladi. Demak, yana ta'rifga ko'ra, $\log_a(xy) = m + n$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Isbot: $\log_a x = m$, $\log_a y = n$`, color: BLUE },
            { type: 'write', text: r`$x = a^m$, $\quad y = a^n$` },
            { type: 'write', text: r`$xy = a^m \cdot a^n = a^{m+n}$` },
            { type: 'formula', latex: r`\log_a(xy) = m + n` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Bo'linma uchun ham xuddi shunday: $\frac{x}{y} = a^{m-n}$, demak logarifmlar ayiriladi. Daraja uchun: $x^k = a^{km}$, ya'ni $k$ oldinga chiqadi. Ko'rdingizmi, daraja ko'rsatkichlari qanday ishlasa, logarifmlar ham shunday ishlaydi.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{x}{y} = a^{m-n} \Rightarrow \log_a \frac{x}{y} = m - n$`,
            },
            { type: 'write', text: r`$x^k = a^{km} \Rightarrow \log_a x^k = k\,m$` },
          ],
          check: {
            question: r`$\log_6 4 + \log_6 9$ nimaga teng?`,
            choices: ['$2$', r`$\log_6 13$`, '$6$', '$36$'],
            answerIndex: 0,
            explanation: r`Ko'paytma xossasi: $\log_6 (4 \cdot 9) = \log_6 36 = 2$, chunki $6^2 = 36$.`,
          },
        },
        {
          say: r`Va eng kuchli xossa — yangi asosga o'tish formulasi. $\log_a b = t$ bo'lsin, ya'ni $a^t = b$. Ikkala tomonni $c$ asosga ko'ra logarifmlaymiz: daraja oldinga chiqadi va $t \log_c a = \log_c b$ hosil bo'ladi. Endi $t$ ni topamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Yangi asosga o'tish", color: BLUE },
            { type: 'write', text: r`$\log_a b = t \iff a^t = b$` },
            { type: 'write', text: r`$\log_c a^t = \log_c b \Rightarrow t \log_c a = \log_c b$` },
            { type: 'formula', latex: r`\log_a b = \frac{\log_c b}{\log_c a}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Natija: $\log_a b = \frac{1}{\log_b a}$` },
          ],
          check: {
            question: r`$\log_9 27$ nimaga teng?`,
            choices: [r`$\frac{3}{2}$`, '$3$', r`$\frac{2}{3}$`],
            answerIndex: 0,
            explanation: r`$3$ asosga o'tamiz: $\log_9 27 = \frac{\log_3 27}{\log_3 9} = \frac{3}{2}$.`,
          },
        },
      ],
    },
    /* 5. graphs (discover) */
    {
      materialLatex: r`$y = 2^x$ va $y = \log_2 x$ funksiyalarning qiymatlar jadvalini tuzamiz:
\begin{center}
\begin{tabular}{ccc}
$x$ & $y = 2^x$ & $y = \log_2 x$ \\
$\frac{1}{2}$ & $\sqrt{2}$ & $-1$ \\
$1$ & $2$ & $0$ \\
$2$ & $4$ & $1$ \\
$4$ & $16$ & $2$
\end{tabular}
\end{center}
$y = 2^x$ grafigidagi har bir $(p; q)$ nuqtaga $y = \log_2 x$ grafigidagi $(q; p)$ nuqta mos keladi: $(0;1) \leftrightarrow (1;0)$, $(1;2) \leftrightarrow (2;1)$, $(2;4) \leftrightarrow (4;2)$. Demak grafiklar $y = x$ to'g'ri chiziqqa nisbatan simmetrik: bu funksiyalar \textbf{o'zaro teskari}, ya'ni $\log_a(a^x) = x$ va $a^{\log_a x} = x$.
\begin{property}
\begin{itemize}
\item $y = a^x$: aniqlanish sohasi $\mathbb{R}$, qiymatlar sohasi $(0; +\infty)$.
\item $y = \log_a x$: aniqlanish sohasi $(0; +\infty)$, qiymatlar sohasi $\mathbb{R}$.
\item $a > 1$ da ikkala funksiya o'suvchi, $0 < a < 1$ da kamayuvchi.
\end{itemize}
\end{property}`,
      steps: [
        {
          say: r`Endi grafiklarni chizamiz. $y = 2^x$ uchun nuqtalar: nolda bir, birda ikki, ikkida to'rt, minus birda esa yarim. Qarang, grafik o'ngga qarab keskin o'sadi, chapda esa $Ox$ o'qiga yaqinlashadi, lekin uni hech qachon kesmaydi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$y = 2^x$: $(0;1)$, $(1;2)$, $(2;4)$, $(-1;\frac{1}{2})$`,
              color: BLUE,
            },
            { type: 'axes' },
            { type: 'plot', expr: '2^x', color: BLUE },
            { type: 'point', at: [0, 1], label: 'A' },
          ],
        },
        {
          say: r`Endi $y = \log_2 x$. Uning nuqtalari: bir nolda, ikki birda, to'rt ikkida. Qarang, bu oldingi nuqtalarning o'zi, faqat $x$ va $y$ o'rin almashgan! Shuning uchun ikki grafik $y = x$ to'g'ri chiziqqa nisbatan simmetrik — ular o'zaro teskari funksiyalar.`,
          board: [
            { type: 'write', text: r`$y = \log_2 x$: $(1;0)$, $(2;1)$, $(4;2)$`, color: GREEN },
            { type: 'plot', expr: 'log(x, 2)', color: GREEN },
            { type: 'plot', expr: 'x', color: GRAY },
            { type: 'point', at: [1, 0], label: 'B' },
            { type: 'write', text: r`Simmetriya o'qi: $y = x$`, color: RED },
          ],
        },
        {
          say: r`Xossalarini solishtiramiz. Ko'rsatkichli funksiya barcha sonlarda aniqlangan, qiymatlari esa faqat musbat. Logarifmik funksiyada aksincha: faqat musbat $x$ larda aniqlangan, qiymati esa istalgan son. Asos birdan katta bo'lsa ikkalasi o'suvchi, birdan kichik bo'lsa kamayuvchi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$y = 2^x$: $D = \mathbb{R}$, $E = (0; +\infty)$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$y = \log_2 x$: $D = (0; +\infty)$, $E = \mathbb{R}$`,
              color: GREEN,
            },
            { type: 'write', text: r`$a > 1$ — o'suvchi, $0 < a < 1$ — kamayuvchi` },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`$y = \log_2(x - 3)$ funksiyaning aniqlanish sohasi qanday?`,
            choices: [r`$x > 3$`, r`$x > 0$`, r`$x \ge 3$`, r`$x > -3$`],
            answerIndex: 0,
            explanation: r`Logarifm ostidagi ifoda musbat bo'lishi kerak: $x - 3 > 0$, ya'ni $x > 3$.`,
          },
        },
      ],
    },
    /* 6. method */
    {
      materialLatex: r`\begin{rule}
\begin{enumerate}
\item Ikkala tomonni bir xil asosli darajaga keltirish mumkin bo'lsa: $a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$ (chunki $y = a^x$ monoton).
\item Asosni keltirib bo'lmasa, logarifmlaymiz: $a^x = b$ ($b > 0$) $\iff x = \log_a b$. $b \le 0$ bo'lsa, yechim yo'q.
\item Logarifmik tenglamada avval \textbf{aniqlanish sohasini} (AS) yozamiz: logarifm ostidagi barcha ifodalar musbat. So'ng $\log_a f(x) = c \iff f(x) = a^c$.
\item Topilgan ildizlarni AS bo'yicha tekshiramiz va begonalarini tashlaymiz.
\end{enumerate}
\end{rule}
\begin{example}
$3^{x-1} = 27$: $27 = 3^3$, $x - 1 = 3$, $x = 4$.
\end{example}
\begin{example}
$\log_3(2x - 1) = 2$: AS $x > \frac{1}{2}$; $2x - 1 = 3^2 = 9$, $x = 5$ — AS ga tegishli.
\end{example}`,
      steps: [
        {
          say: r`Endi tenglamalarni yechish usullari. Birinchi tur: ikkala tomonni bir xil asosga keltiramiz. Masalan, $3^{x-1} = 27$. Yigirma yetti — bu uchning kubi. Ko'rsatkichli funksiya monoton, demak ko'rsatkichlar teng: $x - 1 = 3$, $x = 4$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$`, color: BLUE },
            { type: 'write', text: r`$3^{x-1} = 27 = 3^3$` },
            { type: 'write', text: r`$x - 1 = 3 \Rightarrow x = 4$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi tur: asosni keltirib bo'lmasa, logarifm yordamga keladi. Darsning boshidagi $2^x = 5$ ning yechimi aynan $x = \log_2 5$. Uchinchi tur: $\log_a f(x) = c$ bo'lsa, ta'rifga ko'ra $f(x) = a^c$.`,
          board: [
            { type: 'write', text: r`2) $a^x = b \ (b > 0) \iff x = \log_a b$`, color: BLUE },
            { type: 'write', text: r`$2^x = 5 \Rightarrow x = \log_2 5$`, color: GREEN },
            { type: 'write', text: r`3) $\log_a f(x) = c \iff f(x) = a^c$`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Muhim qoida: logarifmik tenglamada avval aniqlanish sohasini yozamiz — logarifm ostidagi barcha ifodalar musbat bo'lishi kerak. Oxirida topilgan ildizni albatta shu shart bilan tekshiramiz. Qani, $\log_3(2x - 1) = 2$ ni o'zingiz yeching.`,
          board: [
            { type: 'write', text: 'AS: logarifm ostida — musbat!', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$\log_3(2x - 1) = 2$, $\ x = \ ?$` },
          ],
          check: {
            question: r`$\log_3(2x - 1) = 2$ tenglamaning ildizi qaysi?`,
            choices: [r`$x = 5$`, r`$x = \frac{7}{2}$`, r`$x = 4$`],
            answerIndex: 0,
            explanation: r`AS: $x > \frac{1}{2}$. $2x - 1 = 3^2 = 9$, $x = 5$; $5 > \frac{1}{2}$, ildiz mos.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Hisoblang: $\log_5 125 - \log_2 \frac{1}{16}$.
\end{example}
\begin{solution}
$5^3 = 125$, $2^{-4} = \frac{1}{16}$, demak $3 - (-4) = 7$.
\end{solution}
\begin{example}
Hisoblang: a) $\log_3 54 - \log_3 2$; b) $2 \lg 5 + \lg 4$.
\end{example}
\begin{solution}
a) $\log_3 \frac{54}{2} = \log_3 27 = 3$. b) $\lg 5^2 + \lg 4 = \lg(25 \cdot 4) = \lg 100 = 2$.
\end{solution}
\begin{example}
Hisoblang: a) $\log_2 3 \cdot \log_3 8$; b) $3^{2 \log_3 5}$.
\end{example}
\begin{solution}
a) O'tish formulasi bo'yicha $\log_3 8 = \frac{\log_2 8}{\log_2 3}$, demak ko'paytma $\log_2 8 = 3$. b) $3^{2\log_3 5} = \left(3^{\log_3 5}\right)^2 = 5^2 = 25$.
\end{solution}
\begin{example}[imtihon darajasi]
Tenglamani yeching: $4^x - 3 \cdot 2^x - 4 = 0$.
\end{example}
\begin{solution}
$4^x = (2^x)^2$. $t = 2^x > 0$ belgilaymiz: $t^2 - 3t - 4 = 0$, $(t - 4)(t + 1) = 0$. $t = -1 < 0$ mos emas, $t = 4$: $2^x = 4$, $x = 2$. Tekshirish: $16 - 12 - 4 = 0$.
\end{solution}
\begin{example}[imtihon darajasi]
Tenglamani yeching: $\log_2(x + 1) + \log_2(x + 3) = 3$.
\end{example}
\begin{solution}
AS: $x + 1 > 0$ va $x + 3 > 0$, ya'ni $x > -1$. Ko'paytma xossasi: $\log_2\big((x+1)(x+3)\big) = 3$, demak $(x + 1)(x + 3) = 8$, $x^2 + 4x - 5 = 0$, $x = 1$ yoki $x = -5$. $x = -5$ AS ga kirmaydi. Javob: $x = 1$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi — osondan qiyinga. Birinchisi faqat ta'rif bo'yicha: beshni uchinchi darajaga ko'tarsak 125, ikkini minus to'rtinchi darajaga ko'tarsak o'n oltidan bir. Demak uch ayiruv minus to'rt — yetti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\log_5 125 - \log_2 \frac{1}{16}$`, color: BLUE },
            { type: 'write', text: r`$5^3 = 125$, $\quad 2^{-4} = \frac{1}{16}$` },
            { type: 'write', text: r`$3 - (-4) = 7$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisida xossalar ishlaydi. Logarifmlar ayirmasi — bo'linmaning logarifmi: 54 ni 2 ga bo'lsak 27, uning uch asosli logarifmi uch. Keyingisida avval ikkini daraja qilib ichkariga kiritamiz: lg 25 qo'shuv lg 4 — bu lg 100, ya'ni ikki.`,
          board: [
            { type: 'write', text: r`2) $\log_3 54 - \log_3 2 = \log_3 27 = 3$`, color: GREEN },
            { type: 'write', text: r`$2\lg 5 + \lg 4 = \lg 25 + \lg 4$` },
            { type: 'write', text: r`$= \lg 100 = 2$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — o'tish formulasi. $\log_3 8$ ni ikki asosga o'tkazsak, kasr hosil bo'ladi va $\log_2 3$ qisqarib ketadi. Natija $\log_2 8$, ya'ni uch. Asosiy ayniyat bilan esa $3^{2\log_3 5}$ — bu beshning kvadrati, yigirma besh.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $\log_2 3 \cdot \frac{\log_2 8}{\log_2 3} = \log_2 8 = 3$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$3^{2\log_3 5} = \left(3^{\log_3 5}\right)^2 = 5^2 = 25$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`$7^{\log_7 4 + 1}$ nimaga teng?`,
            choices: ['$28$', '$11$', '$5$', '$4$'],
            answerIndex: 0,
            explanation: r`$7^{\log_7 4} \cdot 7^1 = 4 \cdot 7 = 28$.`,
          },
        },
        {
          say: r`Endi imtihon darajasi. $4^x - 3 \cdot 2^x - 4 = 0$. To'rtning $x$ darajasi — bu $2^x$ ning kvadrati. Yangi o'zgaruvchi kiritamiz: $t = 2^x$, va u albatta musbat. Kvadrat tenglama ildizlari to'rt va minus bir; minus bir mos emas. $2^x = 4$, demak $x = 2$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $4^x - 3 \cdot 2^x - 4 = 0$`, color: BLUE },
            { type: 'write', text: r`$t = 2^x > 0$: $\ t^2 - 3t - 4 = 0$` },
            { type: 'write', text: r`$(t - 4)(t + 1) = 0$, $\ t = -1$ — mos emas` },
            { type: 'write', text: r`$2^x = 4 \Rightarrow x = 2$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Va oxirgisi — Milliy sertifikatda tez-tez uchraydigan tur. $\log_2(x + 1) + \log_2(x + 3) = 3$. Birinchi ish — aniqlanish sohasi: ikkala ifoda musbat, ya'ni $x > -1$. Keyin logarifmlarni birlashtiramiz: ko'paytma sakkizga teng bo'lishi kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $\log_2(x+1) + \log_2(x+3) = 3$`, color: BLUE },
            { type: 'write', text: r`AS: $x > -1$`, color: RED },
            { type: 'write', text: r`$(x + 1)(x + 3) = 2^3 = 8$` },
            { type: 'write', text: r`$x^2 + 4x - 5 = 0$` },
          ],
        },
        {
          say: r`Kvadrat tenglamaning ildizlari bir va minus besh. Endi eng muhim qadam — AS bilan tekshirish. Minus besh minus birdan kichik, u begona ildiz. Javob: $x = 1$. Tekshiramiz: $\log_2 2 + \log_2 4 = 1 + 2 = 3$ — to'g'ri!`,
          board: [
            { type: 'write', text: r`$x_1 = 1$, $\ x_2 = -5$` },
            { type: 'write', text: r`$x_2 = -5 < -1$ — begona ildiz`, color: RED },
            { type: 'write', text: r`Javob: $x = 1$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`$\log_2(x - 1) + \log_2(x + 1) = 3$ tenglamani yeching.`,
            choices: ['$3$', r`$\pm 3$`, '$-3$', '$9$'],
            answerIndex: 0,
            explanation: r`AS: $x > 1$. $(x - 1)(x + 1) = 8$, $x^2 = 9$, $x = \pm 3$; AS ga faqat $x = 3$ kiradi.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$\log_a(x + y) = \log_a x + \log_a y$ deb yozish \emph{noto'g'ri}. Masalan, $\log_2(2 + 6) = \log_2 8 = 3$, lekin $\log_2 2 + \log_2 6 = 1 + \log_2 6 \approx 3{,}58$. Logarifmlar yig'indisi \textbf{ko'paytmaning} logarifmiga teng.
\end{remark}
\begin{remark}[2-xato]
$\frac{\log_a x}{\log_a y} = \log_a \frac{x}{y}$ deb yozish. Masalan, $\frac{\log_2 8}{\log_2 4} = \frac{3}{2}$, lekin $\log_2 \frac{8}{4} = 1$. Logarifmlar bo'linmasi — bu o'tish formulasi: $\frac{\log_a x}{\log_a y} = \log_y x$.
\end{remark}
\begin{remark}[3-xato]
$\log_a x^2 = 2 \log_a x$ deb almashtirib, ildiz yo'qotish. Bu tenglik faqat $x > 0$ da to'g'ri; umumiy holda $\log_a x^2 = 2 \log_a |x|$. Masalan, $\log_2 x^2 = 2$: $x^2 = 4$, $x = \pm 2$ — ikkala ildiz ham mos.
\end{remark}
\begin{remark}[4-xato]
Aniqlanish sohasini tekshirmay, begona ildizni javobga qo'shish (yuqoridagi 5-misoldagi $x = -5$).
\end{remark}`,
      steps: [
        {
          say: r`Endi imtihonda eng ko'p uchraydigan xatolar. Birinchisi: yig'indining logarifmini logarifmlar yig'indisiga ajratish. Tekshiramiz: $\log_2 8$ — bu uch, lekin $\log_2 2 + \log_2 6$ taxminan 3,58. Teng emas! Yig'indiga ko'paytmaning logarifmi teng.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\log_a(x + y) \ne \log_a x + \log_a y$`, color: RED },
            { type: 'write', text: r`$\log_2(2 + 6) = 3$, lekin $1 + \log_2 6 \approx 3{,}58$` },
            { type: 'write', text: r`$\log_a x + \log_a y = \log_a(xy)$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: logarifmlar bo'linmasini bo'linmaning logarifmi deb olish. $\log_2 8$ ni $\log_2 4$ ga bo'lsak, uchni ikkiga bo'lamiz — bir yarim chiqadi. $\log_2 \frac{8}{4}$ esa $\log_2 2$, ya'ni bir. Logarifmlar bo'linmasi — bu aslida o'tish formulasi.`,
          board: [
            {
              type: 'write',
              text: r`$\frac{\log_2 8}{\log_2 4} = \frac{3}{2} \ne \log_2 \frac{8}{4} = 1$`,
              color: RED,
            },
            { type: 'write', text: r`$\frac{\log_a x}{\log_a y} = \log_y x$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato yashirin: $\log_2 x^2 = 2$ tenglamada ikkini oldinga chiqarib, $\log_2 x = 1$ deb yozishadi va faqat $x = 2$ ni topishadi. Lekin $x = -2$ ham ildiz, chunki $(-2)^2 = 4$. To'g'ri formula modul bilan yoziladi. Qaysi tenglik har doim to'g'ri?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\log_2 x^2 = 2 \Rightarrow x^2 = 4 \Rightarrow x = \pm 2$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$2\log_2 x = 2 \Rightarrow x = 2$ — ildiz yo'qoldi!`,
              color: RED,
            },
            { type: 'formula', latex: r`\log_a x^2 = 2\log_a |x|` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$x \ne 0$ bo'lganda qaysi tenglik har doim to'g'ri?`,
            choices: [
              r`$\log_a x^2 = 2 \log_a |x|$`,
              r`$\log_a x^2 = 2 \log_a x$`,
              r`$\log_a x^2 = (\log_a x)^2$`,
            ],
            answerIndex: 0,
            explanation: r`$x^2 = |x|^2$ va $|x| > 0$, shuning uchun daraja xossasi $|x|$ uchun ishlaydi. $\log_a x$ esa $x < 0$ da mavjud emas.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\log_a b = c \iff a^c = b$, bunda $a > 0$, $a \ne 1$, $b > 0$; $a^{\log_a b} = b$.
\item $\log_a(xy) = \log_a x + \log_a y$, $\log_a \frac{x}{y} = \log_a x - \log_a y$, $\log_a x^k = k \log_a x$, $\log_a b = \frac{\log_c b}{\log_c a}$.
\item $y = a^x$ va $y = \log_a x$ — o'zaro teskari funksiyalar, grafiklari $y = x$ ga nisbatan simmetrik.
\item Logarifmik tenglamada avval AS yoziladi, oxirida ildizlar tekshiriladi.
\end{itemize}
\textbf{Keyingi mavzular:} logarifmik tengsizliklar (asos $0 < a < 1$ bo'lganda belgi almashadi), ko'rsatkichli tengsizliklar, $y = e^x$ va $y = \ln x$ hosilalari.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Logarifm — bu daraja ko'rsatkichi. Uning xossalari daraja xossalaridan kelib chiqadi: ko'paytma — yig'indi, bo'linma — ayirma, daraja esa oldinga chiqadi. Ko'rsatkichli va logarifmik funksiyalar o'zaro teskari, grafiklari $y = x$ ga nisbatan simmetrik.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`\log_a b = c \iff a^c = b` },
            { type: 'write', text: r`$\log_a(xy) = \log_a x + \log_a y$` },
            { type: 'write', text: r`$\log_a b = \frac{\log_c b}{\log_c a}$` },
            { type: 'write', text: r`$y = a^x$ va $y = \log_a x$ — teskari` },
          ],
        },
        {
          say: r`Tenglamalarda eng muhim qoida — avval aniqlanish sohasi, oxirida tekshirish. Keyingi darsda logarifmik tengsizliklarni o'rganamiz: u yerda asos birdan kichik bo'lsa, belgi almashadi. Endi uy vazifasini bajaring. Omad!`,
          board: [
            { type: 'write', text: 'AS → yechish → tekshirish', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Keyin: logarifmik tengsizliklar' },
          ],
        },
      ],
    },
  ],
};
