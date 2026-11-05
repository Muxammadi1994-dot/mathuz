import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 10-sinf. Tushuncha darsi: logarifmik tenglamalar va aniqlanish sohasi — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s2',
  conceptId: 'g10-log-equations',
  locale: 'uz',
  grade: 10,
  plan: {
    title: 'Logarifmik tenglamalar',
    objectives: [
      'Eng sodda logarifmik tenglamani ta’rif bo‘yicha yecha oladi',
      'log_a f = log_a g ⇔ f = g > 0 o‘tishni asoslay oladi',
      'Xossalar yordamida tenglamani bitta logarifmga keltira oladi',
      'Yangi o‘zgaruvchi kiritish va boshqa asosga o‘tish usullarini qo‘llay oladi',
      'Har doim aniqlanish sohasini (AS) yozib, ildizlarni tekshiradi',
    ],
    prerequisites: [
      'Logarifm ta’rifi va xossalari',
      'Logarifmik funksiya grafigi',
      'Kvadrat tenglama',
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: logarifm va uning xossalari',
        goal: 'Ta’rif, shartlar va asosiy xossalarni yangilash',
        keyPoints: [
          'log_a b = c ⇔ a^c = b',
          'a > 0, a ≠ 1, b > 0',
          'log(xy) = log x + log y, log x^k = k log x',
        ],
        exampleIdeas: ['log₂ 32 = 5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Shovqin necha marta kuchli?',
        goal: 'Logarifm ichidagi noma’lumni topish zaruratini ko‘rsatish',
        keyPoints: ['L = 10 lg(I/I₀)', '80 dB: lg x = 8'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Ta’rif bo‘yicha yechamiz',
        goal: 'Eng sodda tenglamalar; grafikda bitta kesishish',
        keyPoints: [
          'log₂ x = 2 → x = 4',
          'y = log₂ x va y = 2 — bitta nuqta',
          'log₂(x + 1) + log₂(x + 3) = 3 → x = 1; −5 ?',
        ],
        exampleIdeas: ['log₃(x − 1) = 2 → x = 10'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Teng kuchli o‘tishlar',
        goal: 'Monotonlik orqali log_a f = log_a g ⇔ f = g > 0 ni isbotlash; xossalar sohani kengaytirishi',
        keyPoints: [
          'log_a f = c ⇔ f = a^c',
          'log_a f = log_a g ⇔ f = g > 0',
          'log f + log g = log(fg) — AS kengayadi',
        ],
        exampleIdeas: ['log₅(2x − 1) = log₅(x + 3) → x = 4'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Yechish usullari',
        goal: 'AS → bitta logarifm → yechish → tekshirish; yangi o‘zgaruvchi',
        keyPoints: ['Algoritm', 'log₂²x − 3 log₂x + 2 = 0, t = log₂ x', 'Boshqa asosga o‘tish'],
        exampleIdeas: ['lg²x − lg x − 2 = 0 → 100 va 0,1'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Ta’rif → bir xil asos → yig‘indi → turli asos → noma’lum asos',
        keyPoints: [
          'log₂(3x − 1) = 3',
          'log₃(x² − 4x) = log₃(2x − 5)',
          'log₂(x + 1) + log₂(x + 3) = 3',
          'log₂ x + log₄ x = 6',
          'log_x(x + 6) = 2',
        ],
        exampleIdeas: ['x = 3', 'x = 5', 'x = 1', 'x = 16', 'x = 3'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'AS ni unutish, yig‘indining logarifmi, log x² = 2 log x da ildiz yo‘qotish',
        keyPoints: [
          'x = −5 ni javobga yozish',
          'log(f + g) = log f + log g ✗',
          'log₃ x² = 2 → x = ±3',
        ],
        exampleIdeas: ['log₃ x² = 2'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Usulni jamlash',
        keyPoints: [
          'log_a f = c ⇔ f = a^c.',
          'log_a f = log_a g ⇔ f = g > 0.',
          'Avval AS, oxirida tekshiruv.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
$a > 0$, $a \ne 1$, $b > 0$ bo'lsa, $\log_a b$ — $b$ ni hosil qilish uchun $a$ ni ko'tarish kerak bo'lgan daraja: $\log_a b = c \iff a^c = b$.
\end{definition}
Xossalar ($x, y > 0$): $\ \log_a(xy) = \log_a x + \log_a y$, $\ \log_a \frac{x}{y} = \log_a x - \log_a y$, $\ \log_a x^k = k\log_a x$, $\ \log_{a^m} x = \frac{1}{m}\log_a x$. O'nli logarifm: $\lg x = \log_{10} x$.`,
      steps: [
        {
          say: r`Salom! Bugun logarifmik tenglamalarni yechamiz. Avval ta'rifni eslaylik: a asosga ko'ra b ning logarifmi — b ni hosil qilish uchun a ni qaysi darajaga ko'tarish kerakligi. Ikki asosiy shart: asos musbat va birga teng emas, logarifm ostidagi son esa musbat. Bugun bu shart — bosh qahramon.`,
          board: [
            { type: 'write', text: 'Logarifm', color: BLUE },
            { type: 'formula', latex: r`\log_a b = c \iff a^c = b` },
            { type: 'write', text: r`$a > 0$, $\ a \ne 1$, $\ b > 0$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Xossalar: ko'paytmaning logarifmi — logarifmlar yig'indisi, bo'linmaniki — ayirmasi, darajaniki — ko'rsatkich karra logarifm. Asos daraja bo'lsa, ko'rsatkich oldinga teskari son bo'lib chiqadi: to'rt asosga ko'ra logarifm — ikki asosga ko'ra logarifmning yarmi.`,
          board: [
            {
              type: 'formula',
              latex: r`\log_a(xy) = \log_a x + \log_a y, \qquad \log_a \frac{x}{y} = \log_a x - \log_a y`,
            },
            {
              type: 'formula',
              latex: r`\log_a x^k = k \log_a x, \qquad \log_{a^m} x = \frac{1}{m}\log_a x`,
            },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Ikki asosga ko'ra o'ttiz ikkining logarifmi nechaga teng?`,
          board: [{ type: 'formula', latex: r`\log_2 32 = \ ?` }],
          check: {
            question: r`$\log_2 32$ nechaga teng?`,
            choices: ['$16$', '$5$', '$6$', r`$\frac{1}{5}$`],
            answerIndex: 1,
            explanation: r`$2^5 = 32$, demak $\log_2 32 = 5$. ($16 = 32 : 2$ — logarifm bo'lish emas.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Tovush balandligi detsibelda $L = 10\lg\frac{I}{I_0}$ formula bilan o'lchanadi ($I_0$ — eng past eshitiladigan tovush intensivligi). Gavjum ko'chada $L = 80$ dB. Ko'cha shovqinining intensivligi $I_0$ dan necha marta katta?
\end{example}
$x = \frac{I}{I_0}$ desak, $10\lg x = 80$, $\ \lg x = 8$. Noma'lum logarifm ostida turibdi — bu \textbf{logarifmik tenglama}. Ta'rif bo'yicha $x = 10^8$: yuz million marta!`,
      steps: [
        {
          say: r`Bir hayotiy masala. Tovush balandligi detsibelda o'lchanadi: o'n karra o'nli logarifm I bo'lingan I nol. Gavjum ko'chada sakson detsibel. Ko'cha shovqini eng past eshitiladigan tovushdan necha marta kuchli? Noma'lum son logarifm ostida turibdi.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`L = 10 \lg \frac{I}{I_0}` },
            { type: 'write', text: r`$L = 80$ dB: $\ \frac{I}{I_0} = x = \ ?$`, color: RED },
          ],
        },
        {
          say: r`Iksni belgilaymiz: o'n karra lg iks teng sakson, ya'ni lg iks teng sakkiz. Noma'lum logarifm ostida bo'lgan tenglama — logarifmik tenglama. Ta'rif bo'yicha: iks — o'nning sakkizinchi darajasi, yuz million marta! Bu eng sodda hol. Murakkabroq tenglamalarda bitta tuzoq bor — uni bugun topamiz.`,
          board: [
            {
              type: 'formula',
              latex: r`10\lg x = 80 \;\Rightarrow\; \lg x = 8 \;\Rightarrow\; x = 10^8`,
            },
            { type: 'underline', color: GREEN },
            { type: 'write', text: 'Noma’lum logarifm ostida — logarifmik tenglama', color: BLUE },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Eng sodda tenglamalar ta'rif bo'yicha yechiladi: $\log_2 x = 2 \iff x = 2^2 = 4$; $\ \log_3(x - 1) = 2 \iff x - 1 = 9$, $x = 10$. Grafikda $y = \log_2 x$ o'suvchi va har bir qiymatni bir marta qabul qiladi — $y = 2$ to'g'ri chiziq bilan bitta nuqtada, $(4; 2)$ da kesishadi.

Endi murakkabroq: $\log_2(x + 1) + \log_2(x + 3) = 3$. Xossa bo'yicha $\log_2\big((x + 1)(x + 3)\big) = 3$, $(x + 1)(x + 3) = 8$, $x^2 + 4x - 5 = 0$, $x = 1$ yoki $x = -5$. Lekin $x = -5$ da $\log_2(-4)$ — ma'noga ega emas! Chet ildiz qaerdan paydo bo'ldi?`,
      steps: [
        {
          say: r`Eng sodda tenglamadan boshlaymiz: ikki asosga ko'ra iksning logarifmi teng ikki. Ta'rif bo'yicha iks — ikkining kvadrati, to'rt. Grafikda ko'ramiz: logarifm grafigi o'suvchi, igrek teng ikki to'g'ri chiziq bilan bitta nuqtada, to'rt, ikki nuqtada kesishadi. Demak, bunday tenglamaning doim bitta ildizi bor.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'log(x) / log(2)', color: BLUE },
            { type: 'plot', expr: '2', color: RED },
            { type: 'point', at: [4, 2], label: '(4; 2)' },
            { type: 'write', text: r`$\log_2 x = 2 \iff x = 2^2 = 4$`, color: GREEN },
          ],
        },
        {
          say: r`Endi murakkabroq tenglama: ikki asosga ko'ra iks qo'shuv birning logarifmi qo'shuv iks qo'shuv uchning logarifmi teng uch. Logarifmlar yig'indisini ko'paytmaning logarifmiga aylantiramiz. Ko'paytma sakkizga teng — kvadrat tenglama, ildizlari bir va minus besh. Minus beshni tekshiramiz: iks qo'shuv bir — minus to'rt, manfiy sonning logarifmi yo'q! Minus besh — chet ildiz. Gap shundaki, ko'paytma ikki manfiy son uchun ham musbat — xossa sohani kengaytirib yubordi.`,
          board: [
            { type: 'formula', latex: r`\log_2(x + 1) + \log_2(x + 3) = 3` },
            { type: 'formula', latex: r`(x + 1)(x + 3) = 8 \;\Rightarrow\; x^2 + 4x - 5 = 0` },
            { type: 'write', text: r`$x = 1$ ✓; $\ x = -5$: $\log_2(-4)$ ✗`, color: RED },
            { type: 'write', text: r`$(-4)(-2) = 8 > 0$ — soha kengaydi`, color: GRAY },
          ],
        },
        {
          say: r`Endi o'zingiz ta'rif bo'yicha yeching: uch asosga ko'ra iks ayiruv birning logarifmi teng ikki.`,
          board: [{ type: 'formula', latex: r`\log_3(x - 1) = 2` }],
          check: {
            question: r`$\log_3(x - 1) = 2$ tenglamaning ildizi:`,
            choices: ['$7$', '$10$', '$9$', '$8$'],
            answerIndex: 1,
            explanation: r`$x - 1 = 3^2 = 9$, $\ x = 10$. ($7$: $x - 1 = 3 \cdot 2$ — daraja o'rniga ko'paytirish; $9$: birni qo'shish unutilgan.)`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}
$a > 0$, $a \ne 1$ bo'lsin. U holda
\[ \log_a f(x) = c \iff f(x) = a^c, \qquad \log_a f(x) = \log_a g(x) \iff \begin{cases} f(x) = g(x), \\ f(x) > 0. \end{cases} \]
\end{theorem}
\begin{proof}
Birinchisi — ta'rifning o'zi; $f(x) = a^c > 0$ avtomatik. Ikkinchisi: $y = \log_a t$ funksiya qat'iy monoton ($a > 1$ da o'sadi, $0 < a < 1$ da kamayadi), shuning uchun har bir qiymatni faqat bitta nuqtada qabul qiladi: logarifmlar teng bo'lsa, argumentlar teng. Aksincha, $f = g > 0$ bo'lsa, logarifmlar mavjud va teng. $g > 0$ shart $f = g$ dan kelib chiqadi.
\end{proof}
\textbf{Ogohlantirish.} $\log_a f + \log_a g = \log_a(fg)$ tenglik faqat $f > 0$, $g > 0$ da o'rinli, o'ng tomon esa $f < 0$, $g < 0$ da ham ma'noga ega. Bunday o'zgartirish aniqlanish sohasini (AS) kengaytiradi va chet ildiz qo'shishi mumkin. Shuning uchun AS \emph{dastlabki} tenglama bo'yicha yoziladi.`,
      steps: [
        {
          say: r`Endi aniq qoidalar. Birinchisi — ta'rifning o'zi: logarifm f teng c bo'lsa, f teng a ning c darajasi. Bu yerda f musbatligi avtomatik: daraja doim musbat. Ikkinchisi: bir xil asosli logarifmlar teng bo'lsa, ifodalar teng — lekin musbat bo'lishi sharti bilan.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\log_a f(x) = c \iff f(x) = a^c` },
            { type: 'formula', latex: r`\log_a f(x) = \log_a g(x) \iff f(x) = g(x) > 0` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Nega ikkinchi qoida to'g'ri? Logarifmik funksiya qat'iy monoton: asos birdan katta bo'lsa o'sadi, kichik bo'lsa kamayadi. Monoton funksiya har bir qiymatni faqat bir marta qabul qiladi — grafikda ko'rdik, gorizontal chiziq uni bitta nuqtada kesadi. Demak, logarifmlar teng bo'lsa, argumentlar teng. Ikkinchi ifodaning musbatligi esa f teng g dan o'zi kelib chiqadi.`,
          board: [
            { type: 'write', text: r`$y = \log_a t$ — qat'iy monoton`, color: BLUE },
            { type: 'write', text: r`$\log_a f = \log_a g \Rightarrow f = g$` },
            { type: 'write', text: r`$f = g > 0 \Rightarrow$ ikkala logarifm bor va teng` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ogohlantirish. Logarifmlar yig'indisini ko'paytmaning logarifmiga aylantirish faqat ikkala ifoda musbat bo'lganda to'g'ri. O'ng tomon esa ikkala ifoda manfiy bo'lganda ham ma'noga ega — soha kengayadi, chet ildiz kiradi. Shuning uchun aniqlanish sohasini, qisqasi AS ni, har doim dastlabki tenglama bo'yicha yozamiz.`,
          board: [
            { type: 'formula', latex: r`\log_a f + \log_a g = \log_a(fg) \quad (f > 0,\ g > 0)` },
            { type: 'write', text: 'AS — dastlabki tenglama bo‘yicha!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Besh asosga ko'ra ikki iks ayiruv birning logarifmi teng besh asosga ko'ra iks qo'shuv uchning logarifmi. Ildizni toping va musbatlik shartini tekshiring.`,
          board: [{ type: 'formula', latex: r`\log_5(2x - 1) = \log_5(x + 3)` }],
          check: {
            question: r`$\log_5(2x - 1) = \log_5(x + 3)$ tenglamaning yechimi:`,
            choices: [r`$x = -4$`, r`$x = 4$`, r`$x = \frac{2}{3}$`, 'ildizi yo‘q'],
            answerIndex: 1,
            explanation: r`$2x - 1 = x + 3$, $\ x = 4$; $\ x + 3 = 7 > 0$ ✓ (va $2x - 1 = 7 > 0$). Javob: $x = 4$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[yechish algoritmi]
\begin{enumerate}
\item AS ni yozing: barcha logarifm ostidagi ifodalar musbat; asosda $x$ bo'lsa — asos musbat va $1$ ga teng emas.
\item Xossalar yordamida $\log_a f = c$ yoki $\log_a f = \log_a g$ ko'rinishiga keltiring (asoslar har xil bo'lsa — bitta asosga o'ting).
\item Hosil bo'lgan tenglamani yeching.
\item Ildizlarni AS bo'yicha tekshiring.
\end{enumerate}
\end{rule}
\textbf{Yangi o'zgaruvchi.} $\log_2^2 x - 3\log_2 x + 2 = 0$: $t = \log_2 x$, $\ t^2 - 3t + 2 = 0$, $\ t = 1$ yoki $t = 2$; $\ x = 2$ yoki $x = 4$ (ikkalasi ham $x > 0$ ✓). Bu yerda $t$ istalgan haqiqiy son bo'lishi mumkin — ildiz tanlashda $t$ ga shart qo'yilmaydi, faqat $x > 0$.`,
      steps: [
        {
          say: r`Endi ish tartibi. Birinchi qadam doim bir xil — AS: logarifm ostidagi hamma ifodalar musbat, asosda iks bo'lsa, asos musbat va birga teng emas. Ikkinchi: xossalar bilan tenglamani bitta logarifmga keltiramiz — logarifm teng son yoki logarifm teng logarifm. Uchinchi: yechamiz. To'rtinchi: ildizlarni AS bilan solishtiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) AS: logarifm ostida > 0, asos > 0 va ≠ 1', color: RED },
            { type: 'write', text: r`2) $\log_a f = c$ yoki $\log_a f = \log_a g$ ga keltirish` },
            { type: 'write', text: '3) Yechish  4) AS bo‘yicha tekshirish', color: GREEN },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Logarifm kvadrati bor tenglamalarda yangi o'zgaruvchi yordam beradi. Ikki asosga ko'ra iks logarifmining kvadrati ayiruv uch karra logarifm qo'shuv ikki teng nol. Te teng logarifm iks: te kvadrat ayiruv uch te qo'shuv ikki — te bir yoki ikki. Qaytamiz: iks — ikki yoki to'rt. Diqqat: te manfiy bo'lishi ham mumkin edi — logarifm istalgan son bo'la oladi, musbat bo'lishi kerak bo'lgan narsa — iks.`,
          board: [
            { type: 'formula', latex: r`\log_2^2 x - 3\log_2 x + 2 = 0, \qquad t = \log_2 x` },
            {
              type: 'formula',
              latex: r`t^2 - 3t + 2 = 0 \;\Rightarrow\; t = 1, \ t = 2 \;\Rightarrow\; x = 2, \ x = 4`,
            },
            { type: 'write', text: r`$t$ — istalgan son; shart faqat $x > 0$`, color: BLUE },
          ],
        },
        {
          say: r`Endi siz: lg iksning kvadrati ayiruv lg iks ayiruv ikki teng nol. Ildizlarni toping va ularning ko'paytmasini hisoblang.`,
          board: [{ type: 'formula', latex: r`\lg^2 x - \lg x - 2 = 0` }],
          check: {
            question: r`$\lg^2 x - \lg x - 2 = 0$ tenglama ildizlarining ko'paytmasi:`,
            choices: ['$-2$', '$100$', '$10$', '$1$'],
            answerIndex: 2,
            explanation: r`$t = \lg x$: $t^2 - t - 2 = 0$, $t = 2$ yoki $t = -1$; $\ x = 100$ yoki $x = 0{,}1$. Ko'paytma $100 \cdot 0{,}1 = 10$. ($-2$ — $t$ larning ko'paytmasi, $x$ larniki emas.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$\log_2(3x - 1) = 3$.
\end{example}
\begin{solution}
$3x - 1 = 2^3 = 8$, $\ x = 3$.
\end{solution}
\begin{example}
$\log_3(x^2 - 4x) = \log_3(2x - 5)$.
\end{example}
\begin{solution}
$x^2 - 4x = 2x - 5$, $\ x^2 - 6x + 5 = 0$, $\ x = 1$ yoki $x = 5$. Shart $2x - 5 > 0$: $x = 1$ da $-3$ ✗; $x = 5$ da $5 > 0$ ✓. Javob: $x = 5$.
\end{solution}
\begin{example}
$\log_2(x + 1) + \log_2(x + 3) = 3$.
\end{example}
\begin{solution}
AS: $x > -1$. $(x + 1)(x + 3) = 8$, $x = 1$ yoki $x = -5$; AS ga faqat $x = 1$ kiradi.
\end{solution}
\begin{example}
$\log_2 x + \log_4 x = 6$.
\end{example}
\begin{solution}
AS: $x > 0$. $\log_4 x = \log_{2^2} x = \frac{1}{2}\log_2 x$: $\ \frac{3}{2}\log_2 x = 6$, $\log_2 x = 4$, $x = 16$.
\end{solution}
\begin{example}[imtihon darajasi]
$\log_x(x + 6) = 2$.
\end{example}
\begin{solution}
AS: $x > 0$, $x \ne 1$ (asos), $x + 6 > 0$. Ta'rif bo'yicha $x^2 = x + 6$, $x = 3$ yoki $x = -2$. Asos manfiy bo'la olmaydi — javob $x = 3$ ($\log_3 9 = 2$ ✓).
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi ta'rif bo'yicha: ikki asosga ko'ra uch iks ayiruv birning logarifmi teng uch. Uch iks ayiruv bir teng ikki kub, sakkiz. Iks — uch. Ikkinchisi — bir xil asos: logarifm ostidagi ifodalarni tenglaymiz. Kvadrat tenglama, ildizlar — bir va besh. Endi shart: ikki iks ayiruv besh musbat bo'lishi kerak. Birda — minus uch, chiqadi. Beshda — besh, yaxshi. Javob — besh.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`1)\ \ \log_2(3x - 1) = 3 \;\Rightarrow\; 3x - 1 = 8 \;\Rightarrow\; x = 3`,
            },
            { type: 'formula', latex: r`2)\ \ x^2 - 4x = 2x - 5 \;\Rightarrow\; x^2 - 6x + 5 = 0` },
            {
              type: 'write',
              text: r`$x = 1$: $\ 2x - 5 = -3$ ✗; $\quad x = 5$: $\ 5 > 0$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Uchinchisi — darsning o'rtasidagi tenglama, endi to'g'ri tartibda. Avval AS: iks qo'shuv bir musbat va iks qo'shuv uch musbat, ya'ni iks minus birdan katta. Keyin ko'paytmaga o'tamiz va kvadrat tenglamani yechamiz. Qaysi ildiz qoladi?`,
          board: [
            {
              type: 'formula',
              latex: r`3)\ \ \log_2(x + 1) + \log_2(x + 3) = 3, \qquad \text{AS: } x > -1`,
            },
            { type: 'formula', latex: r`(x + 1)(x + 3) = 8 \;\Rightarrow\; x = 1, \ x = -5` },
          ],
          check: {
            question: r`$\log_2(x + 1) + \log_2(x + 3) = 3$ tenglamaning yechimi:`,
            choices: [r`$x = 1$ va $x = -5$`, r`$x = -5$`, r`$x = 1$`, 'ildizi yo‘q'],
            answerIndex: 2,
            explanation: r`AS: $x > -1$. $x = -5$ AS ga kirmaydi. Tekshiruv $x = 1$: $\log_2 2 + \log_2 4 = 1 + 2 = 3$ ✓.`,
          },
        },
        {
          say: r`To'rtinchisi — har xil asoslar: ikki asosga ko'ra logarifm qo'shuv to'rt asosga ko'ra logarifm teng olti. To'rt — ikkining kvadrati, shuning uchun to'rt asosli logarifm ikki asoslining yarmi. Bir butun yarim karra ikki asosga ko'ra logarifm teng olti — logarifm to'rt, iks — o'n olti. Tekshiruv: to'rt qo'shuv ikki — olti.`,
          board: [
            {
              type: 'formula',
              latex: r`4)\ \ \log_2 x + \log_4 x = 6, \qquad \log_4 x = \frac{1}{2}\log_2 x`,
            },
            {
              type: 'formula',
              latex: r`\frac{3}{2}\log_2 x = 6 \;\Rightarrow\; \log_2 x = 4 \;\Rightarrow\; x = 16`,
            },
            {
              type: 'write',
              text: r`Tekshiruv: $\log_2 16 + \log_4 16 = 4 + 2 = 6$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Va imtihon darajasidagi tenglama: iks asosga ko'ra iks qo'shuv oltining logarifmi teng ikki. Bu yerda noma'lum asosda ham turibdi! AS ni to'liq yozing: asos musbat va birga teng emas, logarifm ostidagi ifoda musbat. Keyin ta'rif bo'yicha yeching.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`5)\ \ \log_x(x + 6) = 2` },
            { type: 'write', text: r`AS: $x > 0$, $\ x \ne 1$, $\ x + 6 > 0$`, color: RED },
            { type: 'formula', latex: r`x^2 = x + 6 \;\Rightarrow\; x^2 - x - 6 = 0` },
          ],
          check: {
            question: r`$\log_x(x + 6) = 2$ tenglamaning yechimi:`,
            choices: [r`$x = 3$ va $x = -2$`, r`$x = -2$`, 'ildizi yo‘q', r`$x = 3$`],
            answerIndex: 3,
            explanation: r`$x^2 - x - 6 = 0$: $x = 3$ yoki $x = -2$. Asos $x > 0$ bo'lishi kerak, shuning uchun $x = -2$ chet ildiz. Tekshiruv: $\log_3 9 = 2$ ✓.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
AS ni yozmaslik va chet ildizni javobga qo'shish: $\log_2(x + 1) + \log_2(x + 3) = 3$ da «$x = 1$; $x = -5$» — \emph{noto'g'ri}.
\end{remark}
\begin{remark}[2-xato]
Yig'indining logarifmini hadlab yozish: «$\log_a(f + g) = \log_a f + \log_a g$» — \emph{noto'g'ri}. Xossa ko'paytma uchun: $\log_a(fg) = \log_a f + \log_a g$.
\end{remark}
\begin{remark}[3-xato]
Juft darajani oldinga chiqarib, ildiz yo'qotish: $\log_3 x^2 = 2$ da «$2\log_3 x = 2$, $x = 3$» — ildiz yo'qoldi. $x^2$ manfiy $x$ da ham musbat, AS: $x \ne 0$. To'g'risi: $\log_3 x^2 = 2\log_3|x|$, yoki ta'rif bo'yicha $x^2 = 9$, $\ x = \pm 3$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — AS ni yozmaslik. Uchinchi misolda minus beshni javobga qo'shish — eng ko'p uchraydigan xato, imtihonda bu javob albatta variantlar orasida bo'ladi. Ikkinchi xato — yig'indining logarifmini hadlab yozish. Xossa ko'paytma uchun! Yig'indining logarifmi uchun hech qanday soddalashtiradigan formula yo'q.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`«$x = 1$; $x = -5$» — AS siz ✗`, color: RED },
            { type: 'write', text: r`$\log_a(f + g) = \log_a f + \log_a g$ ✗`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$\log_a(fg) = \log_a f + \log_a g$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato nozikroq — ildiz yo'qotish. Uch asosga ko'ra iks kvadratning logarifmi teng ikki. Ko'pchilik ikkini oldinga chiqaradi: ikki karra uch asosga ko'ra iks logarifmi — va iks teng uch deb yozadi. Lekin iks kvadrat iks manfiy bo'lganda ham musbat — minus uch ham ildiz! Juft darajani chiqarsak, modul yoziladi.`,
          board: [
            {
              type: 'write',
              text: r`$\log_3 x^2 = 2 \Rightarrow 2\log_3 x = 2 \Rightarrow x = 3$ — ildiz yo'qoldi ✗`,
              color: RED,
            },
            { type: 'formula', latex: r`\log_a x^2 = 2\log_a |x|` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Uch asosga ko'ra iks kvadratning logarifmi teng ikki. Ta'rif bo'yicha yeching va hamma ildizlarni yozing.`,
          board: [{ type: 'formula', latex: r`\log_3 x^2 = 2` }],
          check: {
            question: r`$\log_3 x^2 = 2$ tenglamaning yechimi:`,
            choices: [r`$x = 3$`, r`$x = \pm 3$`, r`$x = 9$`, r`$x = \pm 9$`],
            answerIndex: 1,
            explanation: r`AS: $x \ne 0$. Ta'rif bo'yicha $x^2 = 3^2 = 9$, $\ x = \pm 3$; ikkalasida ham $x^2 = 9 > 0$ ✓.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\log_a f(x) = c \iff f(x) = a^c$.
\item $\log_a f(x) = \log_a g(x) \iff f(x) = g(x) > 0$ (logarifmik funksiya monoton).
\item AS dastlabki tenglama bo'yicha yoziladi: logarifm ostida musbat, asos musbat va $1$ ga teng emas.
\item Usullar: bitta logarifmga keltirish, yangi o'zgaruvchi $t = \log_a x$, bitta asosga o'tish.
\item Oxirida ildizlarni AS bo'yicha tekshiramiz.
\end{itemize}
\textbf{Keyingi mavzular:} logarifmik tengsizliklar: $a > 1$ da ishora saqlanadi, $0 < a < 1$ da almashadi — va AS bu yerda ham majburiy.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Eng sodda logarifmik tenglama ta'rif bo'yicha yechiladi. Bir xil asosli logarifmlar teng bo'lsa, ifodalar teng va musbat — logarifmik funksiya monoton bo'lgani uchun. Murakkab tenglamani xossalar va yangi o'zgaruvchi yordamida soddalashtiramiz. Eng muhimi: AS ni boshida yozamiz, ildizlarni oxirida tekshiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`\log_a f = c \iff f = a^c, \qquad \log_a f = \log_a g \iff f = g > 0`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'Boshida AS, oxirida tekshiruv!', color: GREEN },
          ],
        },
        {
          say: r`Keyingi darsda logarifmik tengsizliklarni yechamiz: u yerda asos birdan katta bo'lsa, tengsizlik belgisi saqlanadi, kichik bo'lsa — almashadi. AS esa u yerda ham birinchi qadam bo'ladi. Omad!`,
          board: [
            { type: 'write', text: r`Keyin: tengsizliklar, $a > 1$ va $0 < a < 1$` },
            { type: 'write', text: 'AS — har doim birinchi qadam', color: GREEN },
          ],
        },
      ],
    },
  ],
};
