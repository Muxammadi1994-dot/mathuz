import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 10-sinf. Tushuncha darsi: logarifm ta'rifi va xossalari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s2',
  conceptId: 'g10-logarithms',
  locale: 'uz',
  grade: 10,
  plan: {
    title: "Logarifm: ta'rifi va xossalari",
    objectives: [
      "Logarifmni daraja ko'rsatkichi sifatida ta'riflay oladi va ta'rifdagi shartlarni asoslay oladi",
      'Asosiy logarifmik ayniyatni va log_a 1 = 0, log_a a = 1 ni qo‘llay oladi',
      "Ko'paytma, bo'linma, daraja logarifmi va yangi asosga o'tish formulalarini daraja xossalaridan isbotlay oladi",
      'Logarifmik ifodalarni soddalashtira va hisoblay oladi, bir logarifm orqali boshqasini ifodalay oladi',
      'Logarifmlarga oid tipik xatolarni taniydi',
    ],
    prerequisites: [
      'Natural va butun ko‘rsatkichli daraja xossalari',
      "Ratsional ko'rsatkichli daraja",
      "Ko'rsatkichli funksiya y = aˣ",
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: daraja va uning xossalari',
        goal: 'Logarifm xossalariga asos bo‘ladigan daraja xossalarini yangilash',
        keyPoints: ['aᵐ · aⁿ = aᵐ⁺ⁿ', 'aᵐ : aⁿ = aᵐ⁻ⁿ', '(aᵐ)ⁿ = aᵐⁿ', 'a⁻ⁿ = 1/aⁿ, a^(1/n) = ⁿ√a'],
        exampleIdeas: ['10⁻² = 0,01', '27^(2/3) = 9'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Bakteriyalar qachon 1000 ta bo‘ladi?',
        goal: "2ˣ = 1000 tenglamaning yechimini mavjud belgilar bilan yozib bo'lmasligini ko'rsatish",
        keyPoints: ['Har soatda ikki baravar', '2⁹ = 512 < 1000 < 1024 = 2¹⁰', 'Yangi belgi kerak'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: '«Qaysi darajaga?» savoli',
        goal: "Daraja ko'rsatkichini topish savolini bir necha sonda mashq qilish",
        keyPoints: [
          '2 ning qaysi darajasi 8?',
          '3 ning qaysi darajasi 1/9?',
          '4 ning qaysi darajasi 2?',
        ],
        exampleIdeas: ['3', '−2', '1/2', 'log₅ 125 = 3'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Logarifm ta'rifi",
        goal: "Aniq ta'rif, shartlar va asosiy logarifmik ayniyat",
        keyPoints: [
          'logₐ b = c ⇔ aᶜ = b',
          'a > 0, a ≠ 1, b > 0 — nega?',
          'a^(logₐ b) = b',
          'logₐ 1 = 0, logₐ a = 1; lg va ln',
        ],
        exampleIdeas: ['log₂ (1/8) = −3'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Logarifm xossalari va isboti',
        goal: 'To‘rt xossani daraja xossalaridan keltirib chiqarish',
        keyPoints: [
          'logₐ(xy) = logₐ x + logₐ y',
          'logₐ(x/y) = logₐ x − logₐ y',
          'logₐ xᵏ = k logₐ x',
          'logₐ b = log_c b / log_c a',
        ],
        exampleIdeas: ['log₆ 4 + log₆ 9 = 2'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Ta'rif → ayniyat → xossalar → asosga o'tish → bir logarifm orqali ifodalash",
        keyPoints: [
          'log₃ 81, log_(1/2) 8, lg 0,001',
          '3^(2 + log₃ 5)',
          'log₂ 40 − log₂ 5, 2 lg 5 + lg 4',
          'log₄ 8, log₂ 3 · log₃ 32',
          'log₃ 2 = a: log₃ 18, log₃ 12',
        ],
        exampleIdeas: ['4; −3; −3', '45', '3; 2', '3/2; 5', '2 + a; 2a + 1'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Mavjud bo'lmagan «xossalar»ni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          'log(x + y) = log x + log y deb yozish',
          'log x / log y = log(x/y) deb yozish',
          'logₐ(−8) ni hisoblashga urinish; logₐ x² = 2 logₐ |x|',
        ],
        exampleIdeas: ['lg 10 ≠ lg 2 + lg 8', 'log₂ 8 : log₂ 2 = 3 ≠ 2'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy formulalarni jamlash',
        keyPoints: [
          'logₐ b — a ni b hosil qilish uchun ko‘tarish kerak bo‘lgan daraja ko‘rsatkichi (a > 0, a ≠ 1, b > 0).',
          "Ko'paytma logarifmi — logarifmlar yig'indisi, daraja logarifmi — ko'rsatkich karra logarifm.",
          'Yangi asosga o‘tish formulasi turli asosli logarifmlarni bog‘laydi.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`$a > 0$ va istalgan haqiqiy $m$, $n$ uchun:
\[ a^m \cdot a^n = a^{m+n}, \qquad \frac{a^m}{a^n} = a^{m-n}, \qquad (a^m)^n = a^{mn}, \qquad a^0 = 1. \]
Shuningdek $a^{-n} = \frac{1}{a^n}$, $\ a^{\frac{m}{n}} = \sqrt[n]{a^m}$.
\begin{example}
$10^{-2} = \frac{1}{100} = 0{,}01$; $\quad 8^{\frac{1}{3}} = \sqrt[3]{8} = 2$; $\quad 27^{\frac{2}{3}} = \left(\sqrt[3]{27}\right)^2 = 9$.
\end{example}
\begin{remark}
$a > 0$, $a \ne 1$ bo'lsa, $a^x$ har doim musbat va har bir musbat qiymatni faqat bitta $x$ da qabul qiladi.
\end{remark}`,
      steps: [
        {
          say: r`Salom! Bugun 10-sinfning eng muhim yangi tushunchasi — logarifm bilan tanishamiz. Logarifm darajaning «teskari» amali, shuning uchun avval daraja xossalarini eslaylik: ko'paytirishda ko'rsatkichlar qo'shiladi, bo'lishda ayriladi, darajani darajaga ko'targanda ko'paytiriladi.`,
          board: [
            { type: 'write', text: 'Daraja xossalari', color: BLUE },
            {
              type: 'formula',
              latex: r`a^m \cdot a^n = a^{m+n}, \quad \frac{a^m}{a^n} = a^{m-n}, \quad (a^m)^n = a^{mn}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Manfiy va kasr ko'rsatkichlarni ham eslaymiz. O'nning minus ikkinchi darajasi — yuzdan bir. Sakkizning uchdan bir darajasi — sakkizning kub ildizi, ikki. Va yana bir muhim fakt: musbat sonning istalgan darajasi musbat.`,
          board: [
            { type: 'write', text: r`$10^{-2} = \frac{1}{100} = 0{,}01$` },
            { type: 'write', text: r`$8^{\frac{1}{3}} = \sqrt[3]{8} = 2$` },
            { type: 'write', text: r`$a > 0 \Rightarrow a^x > 0$`, color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Yigirma yettining uchdan ikki darajasi nechaga teng? Avval kub ildiz, keyin kvadrat.`,
          board: [{ type: 'write', text: r`$27^{\frac{2}{3}} = \ ?$`, color: RED }],
          check: {
            question: r`$27^{\frac{2}{3}}$ nimaga teng?`,
            choices: ['$18$', '$9$', '$3$', '$6$'],
            answerIndex: 1,
            explanation: r`$27^{\frac{2}{3}} = \left(\sqrt[3]{27}\right)^2 = 3^2 = 9$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Bitta bakteriya har soatda ikkiga bo'linadi. Necha soatdan keyin bakteriyalar soni $1000$ ga yetadi?
\end{example}
$t$ soatdan keyin bakteriyalar soni $2^t$, demak $2^t = 1000$ tenglamani yechish kerak. $2^9 = 512 < 1000 < 1024 = 2^{10}$, shuning uchun $9 < t < 10$. Bunday $t$ mavjud va yagona (ko'rsatkichli funksiya o'sadi), lekin uni butun son, kasr yoki ildiz bilan aniq yozib bo'lmaydi. Uni belgilash uchun yangi belgi kiritamiz: $t = \log_2 1000$.`,
      steps: [
        {
          say: r`Endi hayotiy masala. Bitta bakteriya har soatda ikkiga bo'linadi: bir, ikki, to'rt, sakkiz... Necha soatdan keyin ular ming ta bo'ladi? Tenglama: ikkining t-darajasi teng ming.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Bakteriyalar', color: BLUE },
            { type: 'write', text: r`$1 \to 2 \to 4 \to 8 \to \ldots \to 2^t$` },
            { type: 'formula', latex: r`2^t = 1000` },
          ],
        },
        {
          say: r`Ikkining to'qqizinchi darajasi — besh yuz o'n ikki, o'ninchisi — ming yigirma to'rt. Demak, t to'qqiz bilan o'n orasida. Bunday son albatta bor, lekin uni ma'lum belgilar bilan yozib bo'lmaydi. Unga yangi nom va belgi beramiz — logarifm.`,
          board: [
            { type: 'write', text: r`$2^9 = 512 < 1000 < 1024 = 2^{10}$` },
            { type: 'write', text: r`$9 < t < 10$, $\ t = \ ?$`, color: RED },
            { type: 'write', text: r`Yangi belgi: $t = \log_2 1000$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Logarifm — «asosni qaysi darajaga ko'tarsak, berilgan son hosil bo'ladi?» degan savolga javob:
\begin{itemize}
\item $2$ ning qaysi darajasi $8$? $\ 2^3 = 8$, javob $3$: $\log_2 8 = 3$.
\item $3$ ning qaysi darajasi $\frac{1}{9}$? $\ 3^{-2} = \frac{1}{9}$, javob $-2$: $\log_3 \frac{1}{9} = -2$.
\item $10$ ning qaysi darajasi $1000$? $\ 10^3 = 1000$: $\log_{10} 1000 = 3$.
\item $4$ ning qaysi darajasi $2$? $\ 4^{\frac{1}{2}} = 2$: $\log_4 2 = \frac{1}{2}$.
\end{itemize}`,
      steps: [
        {
          say: r`Keling, yangi savolni mashq qilamiz: asosni qaysi darajaga ko'tarsak, kerakli son chiqadi? Ikkining qaysi darajasi sakkiz? Uchinchi darajasi! Uchning qaysi darajasi to'qqizdan bir? Minus ikkinchi — chunki uchning minus ikkinchi darajasi bir bo'lingan to'qqiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '«Qaysi darajaga?»', color: BLUE },
            { type: 'write', text: r`$2^{?} = 8 \Rightarrow 3$` },
            { type: 'write', text: r`$3^{?} = \frac{1}{9} \Rightarrow -2$` },
            { type: 'write', text: r`$10^{?} = 1000 \Rightarrow 3$` },
          ],
        },
        {
          say: r`Yana biri qiyinroq: to'rtning qaysi darajasi ikki? Butun son emas! To'rtning kvadrat ildizi ikki, demak ko'rsatkich — yarim. Javoblar butun, manfiy, kasr bo'lishi mumkin. Bu savolning javobi logarifm deyiladi.`,
          board: [
            { type: 'write', text: r`$4^{?} = 2 \Rightarrow \frac{1}{2}$, chunki $\sqrt{4} = 2$` },
            { type: 'write', text: r`Javob — logarifm: $\log_2 8 = 3$`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz: beshning qaysi darajasi bir yuz yigirma besh? Ya'ni logarifm besh asosli bir yuz yigirma besh nechaga teng?`,
          board: [{ type: 'write', text: r`$\log_5 125 = \ ?$`, color: RED }],
          check: {
            question: r`$\log_5 125$ nimaga teng?`,
            choices: ['$25$', '$3$', '$5$', r`$\frac{1}{3}$`],
            answerIndex: 1,
            explanation: r`$5^3 = 125$, demak $\log_5 125 = 3$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
$a > 0$, $a \ne 1$, $b > 0$ bo'lsin. $b$ sonining $a$ asos bo'yicha \textbf{logarifmi} deb, $b$ ni hosil qilish uchun $a$ ni ko'tarish kerak bo'lgan daraja ko'rsatkichiga aytiladi:
\[ \log_a b = c \iff a^c = b. \]
\end{definition}
\textbf{Shartlar nega kerak?} $a^c > 0$, shuning uchun $b \le 0$ ning logarifmi yo'q. $a = 1$ da $1^c = 1$ — boshqa son hosil bo'lmaydi. $a < 0$ da esa, masalan, $(-2)^{\frac{1}{2}}$ ma'noga ega emas.
\begin{property}
\[ a^{\log_a b} = b \ \ (\text{asosiy logarifmik ayniyat}), \qquad \log_a 1 = 0, \qquad \log_a a = 1, \qquad \log_a a^c = c. \]
\end{property}
O'nli logarifm $\lg b = \log_{10} b$, natural logarifm $\ln b = \log_e b$ ($e \approx 2{,}718$).`,
      steps: [
        {
          say: r`Endi aniq ta'rif. b sonining a asosli logarifmi — b ni hosil qilish uchun a ni ko'tarish kerak bo'lgan daraja ko'rsatkichi. Logarifm a asosli b teng c — bu a ning c-darajasi b ga teng degani. Bu ikki yozuv bitta faktning ikki xil aytilishi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ta'rif", color: BLUE },
            { type: 'formula', latex: r`\log_a b = c \iff a^c = b` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$a > 0$, $\ a \ne 1$, $\ b > 0$`, color: RED },
          ],
        },
        {
          say: r`Shartlar nega kerak? Musbat asosning istalgan darajasi musbat — demak manfiy son yoki nolning logarifmi yo'q. Asos bir bo'lsa, birning istalgan darajasi bir, boshqa son chiqmaydi. Manfiy asosda esa kasr darajalar ma'nosiz. Shuning uchun asos musbat va birdan farqli.`,
          board: [
            { type: 'write', text: r`$b \le 0$: $\ a^c > 0$ — logarifm yo'q` },
            { type: 'write', text: r`$a = 1$: $\ 1^c = 1$ har doim` },
            { type: 'write', text: r`$a < 0$: $\ (-2)^{\frac{1}{2}}$ — ma'nosiz` },
          ],
        },
        {
          say: r`Ta'rifdan to'g'ridan-to'g'ri muhim tengliklar chiqadi. a ni logarifm a asosli b darajaga ko'tarsak, b ning o'zi chiqadi — bu asosiy logarifmik ayniyat. Birning logarifmi nol, asosning logarifmi bir. O'nli logarifm lg, natural logarifm ln deb yoziladi.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`a^{\log_a b} = b` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$\log_a 1 = 0$, $\ \log_a a = 1$, $\ \log_a a^c = c$` },
            { type: 'write', text: r`$\lg b = \log_{10} b$, $\ \ln b = \log_e b$` },
          ],
        },
        {
          say: r`Tekshiramiz. Logarifm ikki asosli sakkizdan bir nechaga teng? Ikkining qaysi darajasi sakkizdan birni beradi?`,
          board: [{ type: 'write', text: r`$\log_2 \frac{1}{8} = \ ?$`, color: RED }],
          check: {
            question: r`$\log_2 \frac{1}{8}$ nimaga teng?`,
            choices: ['$3$', r`$\frac{1}{3}$`, '$-3$', 'Mavjud emas'],
            answerIndex: 2,
            explanation: r`$2^{-3} = \frac{1}{8}$, demak $\log_2 \frac{1}{8} = -3$. Logarifm manfiy bo'lishi mumkin — logarifm ostidagi son esa musbat bo'lishi shart.`,
          },
        },
      ],
    },
    /* 5. theorem */
    {
      materialLatex: r`\begin{theorem}[logarifm xossalari]
$a > 0$, $a \ne 1$, $x > 0$, $y > 0$ bo'lsin. U holda:
\begin{align*}
\log_a (xy) &= \log_a x + \log_a y, \\
\log_a \frac{x}{y} &= \log_a x - \log_a y, \\
\log_a x^k &= k \log_a x, \\
\log_a b &= \frac{\log_c b}{\log_c a} \quad (b > 0,\ c > 0,\ c \ne 1).
\end{align*}
\end{theorem}
\begin{proof}
$\log_a x = m$, $\log_a y = n$ bo'lsin, ya'ni $x = a^m$, $y = a^n$. U holda $xy = a^{m+n}$, ta'rif bo'yicha $\log_a(xy) = m + n$. Xuddi shunday $\frac{x}{y} = a^{m-n}$ va $x^k = a^{km}$.

Yangi asosga o'tish: $b = a^{\log_a b}$ tenglikning ikki tomonini $c$ asos bo'yicha logarifmlaymiz: $\log_c b = \log_a b \cdot \log_c a$. $a \ne 1$ bo'lgani uchun $\log_c a \ne 0$, unga bo'lamiz.
\end{proof}
Natijalar: $\log_a b = \frac{1}{\log_b a}$, $\ \log_{a^k} b = \frac{1}{k}\log_a b$.`,
      steps: [
        {
          say: r`Endi logarifmning kuchi — uning xossalari. Logarifm — daraja ko'rsatkichi, ko'paytirishda esa ko'rsatkichlar qo'shiladi. Demak, ko'paytmaning logarifmi logarifmlar yig'indisiga teng bo'lishi kerak. Isbotlaymiz: iks — a ning m-darajasi, igrek — a ning n-darajasi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\log_a x = m \Rightarrow x = a^m$; $\ \log_a y = n \Rightarrow y = a^n$`,
              color: BLUE,
            },
            { type: 'write', text: r`$xy = a^m \cdot a^n = a^{m+n}$` },
            { type: 'formula', latex: r`\log_a(xy) = m + n = \log_a x + \log_a y` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Xuddi shunday bo'lishda ko'rsatkichlar ayriladi — bo'linmaning logarifmi logarifmlar ayirmasi. Darajani darajaga ko'targanda ko'paytiriladi — daraja ko'rsatkichi logarifm oldiga chiqadi. Uchta xossa — uchta daraja xossasi!`,
          board: [
            { type: 'formula', latex: r`\log_a \frac{x}{y} = \log_a x - \log_a y` },
            { type: 'formula', latex: r`\log_a x^k = k \log_a x` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`To'rtinchisi — yangi asosga o'tish. b ni a ning logarifm darajasi sifatida yozamiz va ikki tomonni c asosda logarifmlaymiz. Daraja xossasi bo'yicha ko'rsatkich oldinga chiqadi. Natijada logarifm a asosli b — c asosli logarifmlarning nisbati. Bu formula turli asosli logarifmlarni bog'laydi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$b = a^{\log_a b}$ $\ \Rightarrow\ \log_c b = \log_a b \cdot \log_c a$`,
            },
            { type: 'formula', latex: r`\log_a b = \frac{\log_c b}{\log_c a}` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`Xususan: $\log_a b = \frac{1}{\log_b a}$, $\ \log_{a^k} b = \frac{1}{k}\log_a b$`,
            },
          ],
        },
        {
          say: r`Tekshiramiz. Logarifm olti asosli to'rt qo'shuv logarifm olti asosli to'qqiz. Alohida hisoblab bo'lmaydi, lekin birinchi xossani qo'llasak-chi?`,
          board: [{ type: 'write', text: r`$\log_6 4 + \log_6 9 = \ ?$`, color: RED }],
          check: {
            question: r`$\log_6 4 + \log_6 9$ nimaga teng?`,
            choices: [r`$\log_6 13$`, '$2$', '$36$', '$6$'],
            answerIndex: 1,
            explanation: r`$\log_6 (4 \cdot 9) = \log_6 36 = 2$, chunki $6^2 = 36$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{rule}[hisoblash rejasi]
\begin{enumerate}
\item Sonlarni bitta asosning darajasi ko'rinishida yozishga harakat qiling.
\item Xossalar yordamida ifodani bitta logarifmga yig'ing (yoki bo'laklarga ajrating).
\item Ta'rifni yoki asosiy ayniyatni qo'llang.
\end{enumerate}
\end{rule}
\begin{example}
$\log_3 81$, $\log_{\frac{1}{2}} 8$, $\lg 0{,}001$.
\end{example}
\begin{solution}
$3^4 = 81$: $4$. $\ \left(\frac{1}{2}\right)^{-3} = 8$: $-3$. $\ 10^{-3} = 0{,}001$: $-3$.
\end{solution}
\begin{example}
$3^{2 + \log_3 5}$.
\end{example}
\begin{solution}
$3^2 \cdot 3^{\log_3 5} = 9 \cdot 5 = 45$.
\end{solution}
\begin{example}
$\log_2 40 - \log_2 5$ va $2\lg 5 + \lg 4$.
\end{example}
\begin{solution}
$\log_2 \frac{40}{5} = \log_2 8 = 3$. $\ \lg 25 + \lg 4 = \lg 100 = 2$.
\end{solution}
\begin{example}
$\log_4 8$ va $\log_2 3 \cdot \log_3 32$.
\end{example}
\begin{solution}
$\log_4 8 = \frac{\log_2 8}{\log_2 4} = \frac{3}{2}$. $\ \log_2 3 \cdot \frac{\log_2 32}{\log_2 3} = \log_2 32 = 5$.
\end{solution}
\begin{example}[imtihon darajasi]
$\log_3 2 = a$. $\log_3 18$ va $\log_3 12$ ni $a$ orqali ifodalang.
\end{example}
\begin{solution}
$\log_3 18 = \log_3 (9 \cdot 2) = 2 + a$. $\ \log_3 12 = \log_3 (3 \cdot 4) = 1 + 2\log_3 2 = 1 + 2a$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi — faqat ta'rif. Logarifm uch asosli sakson bir: uchning to'rtinchi darajasi sakson bir — javob to'rt. Yarim asosli sakkiz: yarimning minus uchinchi darajasi sakkiz — minus uch. lg nol butun mingdan bir — minus uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\log_3 81 = 4$, chunki $3^4 = 81$`, color: GREEN },
            {
              type: 'write',
              text: r`$\log_{\frac{1}{2}} 8 = -3$, chunki $\left(\frac{1}{2}\right)^{-3} = 8$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\lg 0{,}001 = -3$, chunki $10^{-3} = 0{,}001$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchisi — asosiy ayniyat. Uchning ikki qo'shuv logarifm uch asosli besh darajasi. Ko'rsatkichdagi yig'indini ko'paytmaga aylantiramiz: uch kvadrat karra uchning logarifm darajasi. Ikkinchi ko'paytuvchi — asosiy ayniyat bo'yicha besh. To'qqiz karra besh — qirq besh.`,
          board: [
            { type: 'write', text: r`2) $3^{2 + \log_3 5} = 3^2 \cdot 3^{\log_3 5}$`, color: BLUE },
            { type: 'write', text: r`$= 9 \cdot 5 = 45$`, color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz shunday misolni yeching: ikkining uch qo'shuv logarifm ikki asosli besh darajasi. Xuddi shu usul!`,
          board: [{ type: 'write', text: r`$2^{3 + \log_2 5} = \ ?$`, color: RED }],
          check: {
            question: r`$2^{3 + \log_2 5}$ nimaga teng?`,
            choices: ['$15$', '$40$', '$13$', '$8$'],
            answerIndex: 1,
            explanation: r`$2^3 \cdot 2^{\log_2 5} = 8 \cdot 5 = 40$.`,
          },
        },
        {
          say: r`Uchinchisi — xossalar. Logarifm ikki asosli qirq ayiruv logarifm ikki asosli besh — bo'linmaning logarifmi: ikki asosli sakkiz, uch. Ikki lg besh qo'shuv lg to'rt: ikkini daraja qilib ichkariga kiritamiz — lg yigirma besh, keyin yig'indi — lg yuz, ya'ni ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $\log_2 40 - \log_2 5 = \log_2 8 = 3$`, color: GREEN },
            {
              type: 'write',
              text: r`$2\lg 5 + \lg 4 = \lg 25 + \lg 4 = \lg 100 = 2$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`To'rtinchisi — yangi asosga o'tish. Logarifm to'rt asosli sakkiz: ikkalasi ikkining darajasi, ikki asosga o'tamiz — uch bo'lingan ikki. Logarifm ikki asosli uch karra logarifm uch asosli o'ttiz ikki: ikkinchisini ikki asosga o'tkazsak, logarifm ikki asosli uch qisqaradi va besh qoladi.`,
          board: [
            {
              type: 'write',
              text: r`4) $\log_4 8 = \frac{\log_2 8}{\log_2 4} = \frac{3}{2}$`,
              color: GREEN,
            },
            {
              type: 'formula',
              latex: r`\log_2 3 \cdot \frac{\log_2 32}{\log_2 3} = \log_2 32 = 5`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Logarifm uch asosli ikki teng a. Logarifm uch asosli o'n sakkiz — o'n sakkizni to'qqiz karra ikki deb yozamiz: ikki qo'shuv a. Endi siz logarifm uch asosli o'n ikkini a orqali ifodalang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $\log_3 2 = a$`, color: BLUE },
            { type: 'write', text: r`$\log_3 18 = \log_3 9 + \log_3 2 = 2 + a$`, color: GREEN },
            { type: 'write', text: r`$\log_3 12 = \log_3 (3 \cdot 4) = \ ?$`, color: RED },
          ],
          check: {
            question: r`$\log_3 2 = a$ bo'lsa, $\log_3 12$ nimaga teng?`,
            choices: [r`$a + 4$`, r`$4a$`, r`$1 + 2a$`, r`$2 + a$`],
            answerIndex: 2,
            explanation: r`$\log_3 3 + \log_3 2^2 = 1 + 2a$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$\log_a (x + y) = \log_a x + \log_a y$ \emph{noto'g'ri}: ko'paytmaning logarifmi yig'indiga teng, yig'indining logarifmi uchun formula yo'q. Masalan, $\lg(2 + 8) = \lg 10 = 1$, lekin $\lg 2 + \lg 8 = \lg 16 \ne 1$.
\end{remark}
\begin{remark}[2-xato]
$\frac{\log_a x}{\log_a y} = \log_a \frac{x}{y}$ \emph{noto'g'ri}: $\frac{\log_2 8}{\log_2 2} = \frac{3}{1} = 3$, lekin $\log_2 \frac{8}{2} = 2$. Logarifmlar nisbati — bu yangi asosga o'tish: $\frac{\log_a x}{\log_a y} = \log_y x$.
\end{remark}
\begin{remark}[3-xato]
Manfiy sonning logarifmini hisoblash yoki $\log_a x^2 = 2\log_a x$ ni manfiy $x$ da qo'llash. $\log_2 (-2)^2 = \log_2 4 = 2$, lekin $2\log_2(-2)$ — mavjud emas. To'g'risi: $\log_a x^2 = 2\log_a |x|$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar — ular aslida mavjud bo'lmagan «xossalar». Birinchisi: yig'indining logarifmini logarifmlar yig'indisi deb yozish. Tekshiramiz: lg o'n — bir, lg ikki qo'shuv lg sakkiz esa lg o'n olti, bu birdan katta. Ikkinchisi: logarifmlar nisbatini bo'linmaning logarifmi deb yozish.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\lg(2 + 8) = \lg 2 + \lg 8$ ✗`, color: RED },
            { type: 'write', text: r`$\lg 10 = 1$, $\ \lg 2 + \lg 8 = \lg 16 \ne 1$` },
            {
              type: 'write',
              text: r`$\frac{\log_2 8}{\log_2 2} = 3$, $\ \log_2 \frac{8}{2} = 2$ — teng emas!`,
              color: RED,
            },
          ],
        },
        {
          say: r`Uchinchi xato — manfiy sonlar. Logarifm ostida faqat musbat son turadi. Logarifm ikki asosli minus ikkining kvadrati — bu logarifm ikki asosli to'rt, ya'ni ikki. Lekin ikkini oldinga chiqarib, ikki karra logarifm ikki asosli minus ikki deb yozib bo'lmaydi — modul kerak.`,
          board: [
            { type: 'write', text: r`$\log_2 (-2)^2 = 2\log_2(-2)$ ✗`, color: RED },
            { type: 'formula', latex: r`\log_a x^2 = 2\log_a |x|` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Quyidagi tengliklardan qaysi biri to'g'ri? Har birini xossalar bilan solishtiring.`,
          board: [],
          check: {
            question: 'Qaysi tenglik to‘g‘ri?',
            choices: [
              r`$\lg 50 + \lg 2 = 2$`,
              r`$\lg(50 + 2) = \lg 50 + \lg 2$`,
              r`$\frac{\lg 50}{\lg 2} = \lg 25$`,
              r`$\log_2 (-8) = -3$`,
            ],
            answerIndex: 0,
            explanation: r`$\lg 50 + \lg 2 = \lg 100 = 2$. Qolganlari — mavjud bo'lmagan «xossalar» va manfiy sonning logarifmi.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\log_a b = c \iff a^c = b$; $\ a > 0$, $a \ne 1$, $b > 0$.
\item $a^{\log_a b} = b$, $\ \log_a 1 = 0$, $\ \log_a a = 1$.
\item $\log_a(xy) = \log_a x + \log_a y$, $\ \log_a \frac{x}{y} = \log_a x - \log_a y$, $\ \log_a x^k = k\log_a x$.
\item $\log_a b = \frac{\log_c b}{\log_c a}$.
\item Yig'indining logarifmi uchun formula yo'q.
\end{itemize}
\textbf{Keyingi mavzular:} logarifmik funksiya va uning grafigi, logarifmik tenglama va tengsizliklar, ko'rsatkichli tenglamalarni logarifmlash.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Logarifm — daraja ko'rsatkichi: logarifm a asosli b — a ni b qilish uchun kerak bo'lgan daraja. Uning xossalari daraja xossalaridan kelib chiqadi: ko'paytma — yig'indi, bo'linma — ayirma, daraja — ko'paytuvchi. Va yangi asosga o'tish formulasi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`\log_a b = c \iff a^c = b` },
            {
              type: 'formula',
              latex: r`\log_a(xy) = \log_a x + \log_a y,\quad \log_a x^k = k\log_a x`,
            },
            { type: 'formula', latex: r`\log_a b = \frac{\log_c b}{\log_c a}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Darsimiz boshidagi bakteriyalar ming taga logarifm ikki asosli ming soatda yetadi — taxminan to'qqiz butun yuzdan to'qson yetti, ya'ni deyarli o'n soatda. Keyingi darslarda logarifmik funksiya va tenglamalarni o'rganamiz. Mashqlarda har doim avval shartlarni tekshiring. Omad!`,
          board: [
            { type: 'write', text: r`$t = \log_2 1000 \approx 9{,}97$ soat`, color: GREEN },
            { type: 'write', text: 'Keyin: logarifmik funksiya va tenglamalar' },
          ],
        },
      ],
    },
  ],
};
