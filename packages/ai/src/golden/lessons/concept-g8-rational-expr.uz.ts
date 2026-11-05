import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 8-sinf. Tushuncha darsi: algebraik kasrlar — qisqartirish va to'rt amal — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s1',
  conceptId: 'g8-rational-expr',
  locale: 'uz',
  grade: 8,
  plan: {
    title: 'Algebraik kasrlar',
    objectives: [
      'Algebraik kasrning ruxsat etilgan qiymatlarini topadi',
      "Kasrning asosiy xossasini asoslaydi va kasrni ko'paytuvchilarga ajratib qisqartiradi",
      "Algebraik kasrlarni ko'paytiradi va bo'ladi",
      "Umumiy maxrajga keltirib qo'shadi va ayiradi",
      'Ifodani soddalashtirib, berilgan qiymatda hisoblaydi',
    ],
    prerequisites: [
      "Ko'paytuvchilarga ajratish",
      "Qisqa ko'paytirish formulalari",
      'Oddiy kasrlar ustida amallar, EKUK',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: kasr va ko'paytuvchilar",
        goal: "Sonli kasrni qisqartirish va ko'paytuvchilarga ajratish formulalarini yangilash",
        keyPoints: ['24/36 = 2/3', 'x² − 9 = (x − 3)(x + 3)', 'x² + 6x + 9 = (x + 3)²'],
        exampleIdeas: ['x² − 4x = x(x − 4)'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Uzun hisobni qisqartiramiz',
        goal: "Kasrni soddalashtirish hisobni osonlashtirishini ko'rsatish",
        keyPoints: [
          '(x² − 9)/(x − 3) da x = 100',
          '9991 : 97 = 103 = x + 3',
          'x = 3 da ma’nosi yo‘q',
        ],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Jadval nimani ko‘rsatadi?',
        goal: '(x² − 9)/(x − 3) qiymatlari x + 3 ga tengligini payqash',
        keyPoints: ['x = 1: 4, x = 2: 5, x = 5: 8', 'x = 3: 0/0', '(x − 3) qisqaradi'],
        exampleIdeas: ['(x² − 1)/(x − 1), x = 4 → 5'],
      },
      {
        id: 'define',
        kind: 'define',
        title: "Ta'rif va asosiy xossa",
        goal: 'Algebraik kasr, ruxsat etilgan qiymatlar, asosiy xossa va qisqartirish qoidasi',
        keyPoints: [
          'P/Q, Q ≠ 0',
          'RQ: maxraj nolga aylanmaydigan x lar',
          'P/Q = PR/(QR), R ≠ 0',
          'Faqat ko‘paytuvchilar qisqaradi',
        ],
        exampleIdeas: ['(x + 2)/(x² − 4): x ≠ ±2'],
      },
      {
        id: 'method',
        kind: 'method',
        title: "To'rt amal",
        goal: "Ko'paytirish, bo'lish, umumiy maxrajga keltirib qo'shish va ayirish",
        keyPoints: [
          'a/b · c/d = ac/(bd)',
          'a/b : c/d = ad/(bc)',
          'Umumiy maxraj — maxrajlar ko‘paytuvchilaridan',
          '1/(x − 2) − 1/(x + 2) = 4/(x² − 4)',
        ],
        exampleIdeas: ['a/(a − b) + b/(b − a) = 1'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Qisqartirish → kvadrat formulasi bilan qisqartirish → ko'paytirish → ayirish → soddalashtirib hisoblash",
        keyPoints: [
          '(3x² − 6x)/(x² − 4)',
          '(x² + 6x + 9)/(x² − 9)',
          '(x² − 1)/(2x) · 4x²/(x + 1)',
          'x/(x − 3) − 6x/(x² − 9)',
          '(1/(x − 2) − 1/(x + 2)) · (x² − 4)/x, x = 0,5',
        ],
        exampleIdeas: ['3x/(x + 2)', '(x + 3)/(x − 3)', '2x(x − 1)', 'x/(x + 3)', '8'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Qo'shiluvchini qisqartirish, RQ ni unutish, ayirishda ishorani yo'qotish",
        keyPoints: ['(x + 3)/3 ≠ x', '(x² − 9)/(x − 3) = x + 3, lekin x ≠ 3', '−(x − 1) = −x + 1'],
        exampleIdeas: ['Qaysi qisqartirish to‘g‘ri?'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Algebraik kasrlarni jamlash',
        keyPoints: [
          'Avval ko‘paytuvchilarga ajratamiz, keyin qisqartiramiz.',
          'Faqat ko‘paytuvchilar qisqaradi, qo‘shiluvchilar emas.',
          'Ruxsat etilgan qiymatlar boshlang‘ich ifodadan topiladi.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Sonli kasrni qisqartirish uchun surat va maxrajni ko'paytuvchilarga ajratamiz: $\frac{24}{36} = \frac{2 \cdot 12}{3 \cdot 12} = \frac{2}{3}$.

Algebraik ifodalarni ko'paytuvchilarga ajratishning asosiy usullari:
\begin{itemize}
\item umumiy ko'paytuvchini qavsdan chiqarish: $x^2 - 4x = x(x - 4)$, $\ 3x^2 - 6x = 3x(x - 2)$;
\item kvadratlar ayirmasi: $a^2 - b^2 = (a - b)(a + b)$, masalan $x^2 - 9 = (x - 3)(x + 3)$;
\item to'la kvadrat: $a^2 + 2ab + b^2 = (a + b)^2$, masalan $x^2 + 6x + 9 = (x + 3)^2$.
\end{itemize}`,
      steps: [
        {
          say: r`Salom! Bugun algebraik kasrlar bilan ishlashni o'rganamiz. Ular oddiy kasrlarga juda o'xshaydi, faqat surat va maxrajda harfli ifodalar turadi. Avval sonli kasrni eslaylik: o'ttiz oltidan yigirma to'rtni qisqartirish uchun surat va maxrajni ko'paytuvchilarga ajratamiz — umumiy ko'paytuvchi o'n ikki qisqaradi.`,
          board: [
            { type: 'write', text: 'Sonli kasr', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{24}{36} = \frac{2 \cdot \cancel{12}}{3 \cdot \cancel{12}} = \frac{2}{3}`,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Algebraik kasrlarda ham kalit — ko'paytuvchilarga ajratish. Uchta usulni eslaymiz: umumiy ko'paytuvchini qavsdan chiqarish, kvadratlar ayirmasi va to'la kvadrat. Iks kvadrat ayiruv to'qqiz — iks ayiruv uch karra iks qo'shuv uch. Iks kvadrat qo'shuv olti iks qo'shuv to'qqiz — iks qo'shuv uchning kvadrati.`,
          board: [
            { type: 'write', text: r`$3x^2 - 6x = 3x(x - 2)$` },
            { type: 'write', text: r`$x^2 - 9 = (x - 3)(x + 3)$` },
            { type: 'write', text: r`$x^2 + 6x + 9 = (x + 3)^2$` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks kvadrat ayiruv to'rt iksni ko'paytuvchilarga ajrating. Qaysi usul mos keladi?`,
          board: [{ type: 'write', text: r`$x^2 - 4x = \ ?$`, color: RED }],
          check: {
            question: r`$x^2 - 4x$ ning ko'paytuvchilarga ajratilgani:`,
            choices: [r`$x(x - 4)$`, r`$(x - 2)^2$`, r`$(x - 2)(x + 2)$`, r`$x(x + 4)$`],
            answerIndex: 0,
            explanation: r`Umumiy ko'paytuvchi $x$: $\ x^2 - 4x = x(x - 4)$. $\ (x - 2)(x + 2) = x^2 - 4$ — boshqa ifoda.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
$\frac{x^2 - 9}{x - 3}$ ifodaning $x = 100$ dagi qiymatini toping.
\end{example}
To'g'ridan-to'g'ri hisoblasak: $\frac{10000 - 9}{100 - 3} = \frac{9991}{97}$ — bo'lish uzoq. Javob $103$ chiqadi, bu esa $x + 3$ ning aynan o'zi. Demak, ifodani avval soddalashtirsak, hisob bir zumda bajariladi. Lekin ehtiyot bo'lish kerak: $x = 3$ da ifoda ma'noga ega emas, chunki maxraj nolga aylanadi.`,
      steps: [
        {
          say: r`Endi bir masala. Iks kvadrat ayiruv to'qqizni iks ayiruv uchga bo'lgan ifodaning iks yuz bo'lgandagi qiymatini toping. To'g'ridan-to'g'ri: o'n ming ayiruv to'qqiz — to'qqiz ming to'qqiz yuz to'qson bir; yuz ayiruv uch — to'qson yetti. To'qqiz ming to'qqiz yuz to'qson birni to'qson yettiga bo'lish kerak — bu uzoq!`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\frac{x^2 - 9}{x - 3}, \quad x = 100` },
            { type: 'formula', latex: r`\frac{10000 - 9}{100 - 3} = \frac{9991}{97} = \ ?` },
          ],
        },
        {
          say: r`Natija bir yuz uch chiqadi. Qiziq: bu aynan yuz qo'shuv uch, ya'ni iks qo'shuv uch! Demak, ifodani avval soddalashtirsak, hisob bir zumda bajarilardi. Lekin bitta tuzoq bor: iks uch bo'lsa, maxraj nolga aylanadi va ifoda ma'nosini yo'qotadi. Bugun algebraik kasrlarni to'g'ri soddalashtirishni o'rganamiz.`,
          board: [
            { type: 'write', text: r`$9991 : 97 = 103 = 100 + 3$ — tasodifmi?`, color: GREEN },
            { type: 'write', text: r`$x = 3$: $\ \frac{0}{0}$ — ma'nosi yo'q!`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$\frac{x^2 - 9}{x - 3}$ ifodaning qiymatlari jadvali:
\begin{center}
\begin{tabular}{cccccc}
$x$ & $1$ & $2$ & $3$ & $5$ & $100$ \\
$\frac{x^2 - 9}{x - 3}$ & $\frac{-8}{-2} = 4$ & $\frac{-5}{-1} = 5$ & ma'nosiz & $\frac{16}{2} = 8$ & $103$ \\
$x + 3$ & $4$ & $5$ & $6$ & $8$ & $103$
\end{tabular}
\end{center}
$x \ne 3$ bo'lgan barcha $x$ larda qiymatlar teng. Sababi: $\frac{x^2 - 9}{x - 3} = \frac{(x - 3)(x + 3)}{x - 3}$ — surat va maxrajdagi umumiy ko'paytuvchi $x - 3$ qisqaradi.`,
      steps: [
        {
          say: r`Keling, sababini o'zimiz topamiz. Jadval tuzaman. Iks bir: minus sakkizni minus ikkiga bo'lsak — to'rt. Iks ikki: minus beshni minus birga — besh. Iks besh: o'n oltini ikkiga — sakkiz. Iks uch — nolni nolga, ma'nosiz. Endi pastki qatorni ko'ring: iks qo'shuv uch — to'rt, besh, sakkiz. Hamma joyda teng!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x$: $\quad 1,\ \ 2,\ \ 3,\ \ 5$`, color: BLUE },
            { type: 'write', text: r`$\frac{x^2 - 9}{x - 3}$: $\quad 4,\ \ 5,$ ma'nosiz, $8$` },
            { type: 'write', text: r`$x + 3$: $\quad 4,\ \ 5,\ \ 6,\ \ 8$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Nega shunday? Suratni ko'paytuvchilarga ajratamiz: iks ayiruv uch karra iks qo'shuv uch. Surat va maxrajda bir xil ko'paytuvchi bor — iks ayiruv uch. Oddiy kasrdagidek, uni qisqartiramiz. Faqat bitta shart bilan: iks uchga teng emas.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{x^2 - 9}{x - 3} = \frac{\cancel{(x - 3)}(x + 3)}{\cancel{x - 3}} = x + 3`,
            },
            { type: 'write', text: r`$x \ne 3$`, color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz. Iks kvadrat ayiruv birni iks ayiruv birga bo'lgan ifodaning iks to'rt bo'lgandagi qiymatini toping. To'g'ridan-to'g'ri hisoblang yoki avval qisqartiring — javob bir xil chiqishi kerak.`,
          board: [{ type: 'write', text: r`$\frac{x^2 - 1}{x - 1}$, $\ x = 4$`, color: RED }],
          check: {
            question: r`$\frac{x^2 - 1}{x - 1}$ ifodaning $x = 4$ dagi qiymati:`,
            choices: ['$5$', '$3$', '$15$', '$4$'],
            answerIndex: 0,
            explanation: r`$\frac{16 - 1}{4 - 1} = \frac{15}{3} = 5$. Yoki qisqartirib: $\frac{(x - 1)(x + 1)}{x - 1} = x + 1 = 5$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
$\frac{P}{Q}$ ko'rinishidagi ifoda, bu yerda $P$ va $Q$ — ko'phadlar, $Q$ — nol ko'phad emas, \textbf{algebraik kasr} deyiladi. O'zgaruvchining maxrajni nolga aylantirmaydigan qiymatlari \textbf{ruxsat etilgan qiymatlar} (RQ) deyiladi.
\end{definition}
Masalan, $\frac{x + 2}{x^2 - 4}$ da $x^2 - 4 = (x - 2)(x + 2) \ne 0$, ya'ni RQ: $x \ne 2$ va $x \ne -2$.
\begin{theorem}[kasrning asosiy xossasi]
$R \ne 0$ bo'lganda $\frac{P}{Q} = \frac{P \cdot R}{Q \cdot R}$.
\end{theorem}
\begin{proof}
O'zgaruvchilarning har bir ruxsat etilgan qiymatida $P$, $Q$, $R$ — sonlar ($Q \ne 0$, $R \ne 0$), sonli kasr uchun esa bu xossa ma'lum. Demak, tenglik barcha ruxsat etilgan qiymatlarda o'rinli.
\end{proof}
\begin{rule}[qisqartirish]
Surat va maxrajni ko'paytuvchilarga ajratamiz va umumiy \emph{ko'paytuvchiga} bo'lamiz. Qo'shiluvchilarni qisqartirib bo'lmaydi.
\end{rule}`,
      steps: [
        {
          say: r`Endi qat'iy ta'rif. Surat va maxraji ko'phad bo'lgan kasr algebraik kasr deyiladi. Maxraj nolga teng bo'lishi mumkin emas, shuning uchun har bir kasrning ruxsat etilgan qiymatlari bor — maxrajni nolga aylantirmaydigan iks qiymatlari. Masalan, iks kvadrat ayiruv to'rt maxrajida iks ikki ham, minus ikki ham bo'lmaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Algebraik kasr', color: BLUE },
            { type: 'formula', latex: r`\frac{P}{Q}, \qquad Q \ne 0` },
            { type: 'write', text: r`RQ — maxraj $\ne 0$ bo'lgan $x$ lar` },
            {
              type: 'write',
              text: r`$\frac{x + 2}{x^2 - 4}$: $\ (x - 2)(x + 2) \ne 0$ → $x \ne \pm 2$`,
              color: RED,
            },
          ],
        },
        {
          say: r`Asosiy xossa: surat va maxrajni nolga teng bo'lmagan bir xil ifodaga ko'paytirsak yoki bo'lsak, kasr o'zgarmaydi. Isboti oddiy: iksning har bir ruxsat etilgan qiymatida bu oddiy sonli kasr, sonli kasr uchun esa xossani bilamiz.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{P}{Q} = \frac{P \cdot R}{Q \cdot R}, \qquad R \ne 0`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'Har bir RQ da — oddiy sonli kasr' },
          ],
        },
        {
          say: r`Bundan qisqartirish qoidasi chiqadi: avval surat va maxrajni ko'paytuvchilarga ajratamiz, so'ng umumiy ko'paytuvchini qisqartiramiz. Diqqat — faqat ko'paytuvchini! Qo'shiluvchini qisqartirish katta xato, buni keyinroq alohida ko'ramiz.`,
          board: [
            { type: 'write', text: "1) Ko'paytuvchilarga ajratamiz", color: BLUE },
            { type: 'write', text: "2) Umumiy ko'paytuvchini qisqartiramiz", color: BLUE },
            { type: 'write', text: "Faqat ko'paytuvchi qisqaradi!", color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi siz: iks qo'shuv ikkini iks kvadrat ayiruv to'rtga bo'lgan kasrning ruxsat etilgan qiymatlarini aniqlang. Kasrni qisqartirishdan oldin qarang!`,
          board: [{ type: 'write', text: r`$\frac{x + 2}{x^2 - 4}$: RQ?`, color: RED }],
          check: {
            question: r`$\frac{x + 2}{x^2 - 4}$ kasrning ruxsat etilgan qiymatlari:`,
            choices: [r`$x \ne 2$`, r`$x \ne -2$`, r`$x \ne 2$ va $x \ne -2$`, r`$x \ne 4$`],
            answerIndex: 2,
            explanation: r`$x^2 - 4 = (x - 2)(x + 2) = 0$ da $x = \pm 2$. Qisqartirgandan keyin $\frac{1}{x - 2}$ qoladi, lekin $x = -2$ ham boshlang'ich kasrda taqiqlangan.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[ko'paytirish va bo'lish]
\[ \frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd}, \qquad \frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c} = \frac{ad}{bc}. \]
Ko'paytirishdan oldin hamma surat va maxrajni ko'paytuvchilarga ajratib, qisqartiramiz.
\end{rule}
\begin{rule}[qo'shish va ayirish]
Maxrajlarni ko'paytuvchilarga ajratamiz; umumiy maxraj — barcha maxrajlarning ko'paytuvchilaridan tuzilgan eng sodda ifoda (sonlardagi EKUK kabi). Har bir kasrni umumiy maxrajga keltiramiz va suratlarni qo'shamiz (ayiramiz).
\end{rule}
Masalan: $\frac{1}{x - 2} - \frac{1}{x + 2} = \frac{(x + 2) - (x - 2)}{(x - 2)(x + 2)} = \frac{4}{x^2 - 4}$.`,
      steps: [
        {
          say: r`Endi to'rt amal. Ko'paytirish va bo'lish oddiy kasrlardagidek: suratni suratga, maxrajni maxrajga ko'paytiramiz; bo'lishda ikkinchi kasrni ag'darib ko'paytiramiz. Maslahat: ko'paytirishdan oldin hamma narsani ko'paytuvchilarga ajrating va qisqartiring — ifoda ancha sodda bo'ladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\frac{a}{b} \cdot \frac{c}{d} = \frac{ac}{bd}, \qquad \frac{a}{b} : \frac{c}{d} = \frac{ad}{bc}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Qo'shish va ayirishda umumiy maxraj kerak. Iks ayiruv ikkidan bir ayiruv iks qo'shuv ikkidan bir. Umumiy maxraj — iks ayiruv ikki karra iks qo'shuv ikki. Birinchi kasrga iks qo'shuv ikki, ikkinchisiga iks ayiruv ikki qo'shimcha ko'paytuvchi. Suratda: iks qo'shuv ikki ayiruv qavs iks ayiruv ikki. Qavsni ochishda ishoralarga diqqat — to'rt qoladi.`,
          board: [
            {
              type: 'formula',
              latex: r`\frac{1}{x - 2} - \frac{1}{x + 2} = \frac{(x + 2) - (x - 2)}{(x - 2)(x + 2)}`,
            },
            { type: 'formula', latex: r`= \frac{x + 2 - x + 2}{x^2 - 4} = \frac{4}{x^2 - 4}` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz: a ni a ayiruv b ga bo'lgan kasr qo'shuv b ni b ayiruv a ga bo'lgan kasr. Maslahat: b ayiruv a — bu minus qavs a ayiruv b. Maxrajlarni bir xil qiling.`,
          board: [{ type: 'formula', latex: r`\frac{a}{a - b} + \frac{b}{b - a} = \ ?` }],
          check: {
            question: r`$\frac{a}{a - b} + \frac{b}{b - a}$ nimaga teng ($a \ne b$)?`,
            choices: ['$1$', r`$\frac{a + b}{a - b}$`, '$0$', '$-1$'],
            answerIndex: 0,
            explanation: r`$b - a = -(a - b)$: $\ \frac{a}{a - b} - \frac{b}{a - b} = \frac{a - b}{a - b} = 1$. $\ \frac{a + b}{a - b}$ — maxrajdagi minusni e'tiborsiz qoldirish.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Qisqartiring: $\frac{3x^2 - 6x}{x^2 - 4}$.
\end{example}
\begin{solution}
$\frac{3x(x - 2)}{(x - 2)(x + 2)} = \frac{3x}{x + 2}$ \ ($x \ne \pm 2$).
\end{solution}
\begin{example}
Qisqartiring: $\frac{x^2 + 6x + 9}{x^2 - 9}$.
\end{example}
\begin{solution}
$\frac{(x + 3)^2}{(x - 3)(x + 3)} = \frac{x + 3}{x - 3}$ \ ($x \ne \pm 3$).
\end{solution}
\begin{example}
Ko'paytiring: $\frac{x^2 - 1}{2x} \cdot \frac{4x^2}{x + 1}$.
\end{example}
\begin{solution}
$\frac{(x - 1)(x + 1) \cdot 4x^2}{2x \cdot (x + 1)} = 2x(x - 1)$ \ ($x \ne 0$, $x \ne -1$).
\end{solution}
\begin{example}
Ayiring: $\frac{x}{x - 3} - \frac{6x}{x^2 - 9}$.
\end{example}
\begin{solution}
Umumiy maxraj $(x - 3)(x + 3)$: $\ \frac{x(x + 3) - 6x}{(x - 3)(x + 3)} = \frac{x^2 - 3x}{(x - 3)(x + 3)} = \frac{x(x - 3)}{(x - 3)(x + 3)} = \frac{x}{x + 3}$.
\end{solution}
\begin{example}[imtihon darajasi]
Soddalashtiring va $x = 0{,}5$ da hisoblang: $\left(\frac{1}{x - 2} - \frac{1}{x + 2}\right) \cdot \frac{x^2 - 4}{x}$.
\end{example}
\begin{solution}
Qavs: $\frac{4}{x^2 - 4}$ (usul qismida topdik). $\ \frac{4}{x^2 - 4} \cdot \frac{x^2 - 4}{x} = \frac{4}{x}$. $\ x = 0{,}5$: $\ \frac{4}{0{,}5} = 8$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: uch iks kvadrat ayiruv olti iksni iks kvadrat ayiruv to'rtga bo'lgan kasr. Suratdan uch iksni chiqaramiz: uch iks karra iks ayiruv ikki. Maxraj — kvadratlar ayirmasi. Umumiy ko'paytuvchi iks ayiruv ikki qisqaradi: uch iksni iks qo'shuv ikkiga bo'lgan kasr qoladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`1)\ \ \frac{3x^2 - 6x}{x^2 - 4} = \frac{3x\cancel{(x - 2)}}{\cancel{(x - 2)}(x + 2)} = \frac{3x}{x + 2}`,
            },
            { type: 'write', text: r`$x \ne \pm 2$`, color: RED },
          ],
        },
        {
          say: r`Ikkinchisi: iks kvadrat qo'shuv olti iks qo'shuv to'qqizni iks kvadrat ayiruv to'qqizga bo'lgan kasr. Suratda to'la kvadrat, maxrajda kvadratlar ayirmasi. Ajrating va qisqartiring.`,
          board: [{ type: 'formula', latex: r`2)\ \ \frac{x^2 + 6x + 9}{x^2 - 9} = \ ?` }],
          check: {
            question: r`$\frac{x^2 + 6x + 9}{x^2 - 9}$ ni qisqartiring:`,
            choices: [
              r`$\frac{x + 3}{x - 3}$`,
              r`$\frac{x - 3}{x + 3}$`,
              r`$(x + 3)^2$`,
              r`$-\frac{6x}{9}$`,
            ],
            answerIndex: 0,
            explanation: r`$\frac{(x + 3)^2}{(x - 3)(x + 3)} = \frac{x + 3}{x - 3}$. $\ -\frac{6x}{9}$ — qo'shiluvchilarni «qisqartirish» xatosi.`,
          },
        },
        {
          say: r`Uchinchisi — ko'paytirish. Iks kvadrat ayiruv birni ajratamiz: iks ayiruv bir karra iks qo'shuv bir. Endi iks qo'shuv bir qisqaradi, to'rt iks kvadrat va ikki iks esa ikki iksga qisqaradi. Javob — ikki iks karra iks ayiruv bir. To'rtinchisi — ayirish: umumiy maxraj iks ayiruv uch karra iks qo'shuv uch. Suratda iks kvadrat qo'shuv uch iks ayiruv olti iks, ya'ni iks karra iks ayiruv uch. Yana qisqaradi: iksni iks qo'shuv uchga bo'lgan kasr.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`3)\ \ \frac{(x - 1)(x + 1)}{2x} \cdot \frac{4x^2}{x + 1} = 2x(x - 1)`,
            },
            {
              type: 'formula',
              latex: r`4)\ \ \frac{x(x + 3) - 6x}{(x - 3)(x + 3)} = \frac{x(x - 3)}{(x - 3)(x + 3)} = \frac{x}{x + 3}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi misol. Qavs ichida — usul qismida yechganimiz: to'rtni iks kvadrat ayiruv to'rtga bo'lgan kasr. Uni iks kvadrat ayiruv to'rtni iksga bo'lgan kasrga ko'paytiramiz. Iks kvadrat ayiruv to'rt qisqaradi — to'rtni iksga bo'lgan kasr qoladi. Hisoblash endi juda oson.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`5)\ \ \left(\frac{1}{x - 2} - \frac{1}{x + 2}\right) \cdot \frac{x^2 - 4}{x}`,
            },
            {
              type: 'formula',
              latex: r`= \frac{4}{x^2 - 4} \cdot \frac{x^2 - 4}{x} = \frac{4}{x}`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi qiymatni o'zingiz hisoblang: iks nol butun o'ndan besh. Avval tekshiring: bu qiymat ruxsat etilganmi — iks noldan, ikkidan va minus ikkidan farqlimi?`,
          board: [{ type: 'write', text: r`$\frac{4}{x}$, $\ x = 0{,}5$: $\ = \ ?$`, color: RED }],
          check: {
            question: r`Ifodaning $x = 0{,}5$ dagi qiymati:`,
            choices: ['$8$', '$2$', '$4$', r`$0{,}5$`],
            answerIndex: 0,
            explanation: r`$x = 0{,}5$ ruxsat etilgan ($x \ne 0, \pm 2$). $\ \frac{4}{0{,}5} = 8$. $\ 2$ — $4 \cdot 0{,}5$ deb ko'paytirib yuborish.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Qo'shiluvchini qisqartirish: «$\frac{x + 3}{3} = x$», «$\frac{x^2 + 4}{x + 2} = x + 2$» \emph{noto'g'ri}. Qisqartirish — umumiy \emph{ko'paytuvchiga} bo'lish. Tekshiruv: $x = 1$ da $\frac{1 + 3}{3} = \frac{4}{3} \ne 1$.
\end{remark}
\begin{remark}[2-xato]
Ruxsat etilgan qiymatlarni unutish. $\frac{x^2 - 9}{x - 3} = x + 3$ faqat $x \ne 3$ da: $x = 3$ da chap tomon ma'nosiz. RQ ni \emph{boshlang'ich} ifodadan topamiz.
\end{remark}
\begin{remark}[3-xato]
Ayirishda qavs oldidagi minusni yo'qotish: $\frac{x}{x - 1} - \frac{x - 1}{x - 1}$ da surat «$x - x - 1$» \emph{emas}, $x - (x - 1) = x - x + 1 = 1$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Eng ko'p uchraydigani — qo'shiluvchini qisqartirish. Iks qo'shuv uchni uchga bo'lsak, iks qolmaydi! Qisqartirish faqat ko'paytuvchiga mumkin. Ishonch hosil qilish uchun bir son qo'yib ko'ring: iks bir bo'lsa, to'rtni uchga bo'lish — bir emas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{x + 3}{3} = x$ ✗`, color: RED },
            { type: 'write', text: r`$\frac{x^2 + 4}{x + 2} = x + 2$ ✗`, color: RED },
            { type: 'write', text: r`Tekshiruv: $x = 1$: $\ \frac{4}{3} \ne 1$`, color: RED },
            { type: 'write', text: "Qisqaradi faqat ko'paytuvchi!", color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — ruxsat etilgan qiymatlarni unutish. Qisqartirgandan keyin maxraj yo'qolishi mumkin, lekin taqiq qoladi: iks kvadrat ayiruv to'qqizni iks ayiruv uchga bo'lsak, iks qo'shuv uch, faqat iks uchga teng emas. Uchinchi xato — ayirishda qavs oldidagi minus: u qavs ichidagi har bir hadning ishorasini almashtiradi.`,
          board: [
            { type: 'write', text: r`$\frac{x^2 - 9}{x - 3} = x + 3$, $\ x \ne 3$!`, color: BLUE },
            { type: 'write', text: r`$x - (x - 1) = x - x - 1$ ✗`, color: RED },
            { type: 'write', text: r`$x - (x - 1) = x - x + 1 = 1$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. To'rtta qisqartirishdan faqat bittasi to'g'ri. Har birida — ko'paytuvchi qisqardimi yoki qo'shiluvchimi?`,
          board: [{ type: 'write', text: 'Qaysi qisqartirish to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi qisqartirish to‘g‘ri?',
            choices: [
              r`$\frac{x + 5}{5} = x + 1$`,
              r`$\frac{x^2 - 25}{x - 5} = x + 5$, $\ x \ne 5$`,
              r`$\frac{x^2 + 9}{x + 3} = x + 3$`,
              r`$\frac{2x + 1}{2x} = 1$`,
            ],
            answerIndex: 1,
            explanation: r`$x^2 - 25 = (x - 5)(x + 5)$ — umumiy ko'paytuvchi $x - 5$ qisqaradi. Qolganlarida qo'shiluvchilar «qisqartirilgan»: masalan, $\frac{x + 5}{5} = \frac{x}{5} + 1$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Algebraik kasr $\frac{P}{Q}$: ruxsat etilgan qiymatlarda $Q \ne 0$; RQ boshlang'ich ifodadan topiladi.
\item Asosiy xossa: $\frac{P}{Q} = \frac{PR}{QR}$ ($R \ne 0$).
\item Qisqartirish: avval ko'paytuvchilarga ajratish, keyin umumiy ko'paytuvchiga bo'lish.
\item Ko'paytirish va bo'lish — oddiy kasrlar kabi; qo'shish va ayirish — umumiy maxraj orqali.
\item Qo'shiluvchilarni qisqartirib bo'lmaydi; qavs oldidagi minus hamma hadlarga ta'sir qiladi.
\end{itemize}
\textbf{Keyingi mavzular:} kasr-ratsional tenglamalar, $y = \frac{k}{x}$ funksiya, kvadrat ildiz xossalari.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Algebraik kasr — surat va maxraji ko'phad bo'lgan kasr; maxraj nol bo'lmaydi. Har qanday ish avval ko'paytuvchilarga ajratishdan boshlanadi. Qisqartirishda faqat ko'paytuvchi qisqaradi. Qo'shish va ayirishda umumiy maxraj topamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`\frac{P}{Q} = \frac{PR}{QR} \quad (R \ne 0)` },
            { type: 'write', text: "1) ko'paytuvchilarga ajratamiz, 2) qisqartiramiz" },
            { type: 'write', text: 'RQ — boshlang‘ich ifodadan', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Algebraik kasrlar keyingi mavzularning asosi: kasr-ratsional tenglamalar, giperbola, keyinchalik esa limit va hosila. Mashqlarda ikki qoidani unutmang: qisqartirishdan oldin ajrating va ruxsat etilgan qiymatlarni yozib qo'ying. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: kasr-ratsional tenglamalar' },
            { type: 'write', text: 'Avval ajrating, keyin qisqartiring!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
