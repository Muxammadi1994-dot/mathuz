import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 8-sinf. Tushuncha darsi: modul qatnashgan tenglama va tengsizliklar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s5',
  conceptId: 'g8-modulus',
  locale: 'uz',
  grade: 8,
  plan: {
    title: 'Modul qatnashgan tenglama va tengsizliklar',
    objectives: [
      "|x − a| ni son o'qidagi masofa sifatida talqin qiladi",
      '|f(x)| = c va |f(x)| = |g(x)| tenglamalarni yechadi',
      '|f(x)| = g(x) tenglamada shartni tekshiradi va chet ildizni tashlaydi',
      '|f(x)| < c va |f(x)| > c tengsizliklarni yechadi',
      'Bir nechta modulli tenglamani oraliqlarga ajratib yechadi',
    ],
    prerequisites: ['Sonning moduli', 'Chiziqli tenglama va tengsizliklar', 'Sonli oraliqlar'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: modul nima?',
        goal: "Modul ta'rifini va hisoblashni yangilash",
        keyPoints: ['|x| = x (x ≥ 0), |x| = −x (x < 0)', '|−7| = 7, |3 − 8| = 5'],
        exampleIdeas: ['|2 − 9| + |−3| = 10'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Ruxsat etilgan xato',
        goal: "Modul «chetlanish» ni ifodalashini ko'rsatish",
        keyPoints: ['Suv 20° bo‘lishi kerak, xato ±3°', '|t − 20| ≤ 3'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Modul — masofa',
        goal: "|x − a| ni x va a orasidagi masofa sifatida ko'rib, tenglamani son o'qida yechish",
        keyPoints: [
          '|x − 3| = 5: 3 dan 5 birlik uzoq nuqtalar',
          'x = 8 yoki x = −2',
          '|x + 1| = |x − (−1)|',
        ],
        exampleIdeas: ['|x + 1| = 4 → 3, −5'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Asosiy turlar va ularning asoslanishi',
        goal: "To'rt asosiy turdagi tenglama va tengsizlikni modul ta'rifidan keltirib chiqarish",
        keyPoints: [
          '|f| = c: c < 0 — yo‘q, c = 0 — f = 0, c > 0 — f = ±c',
          '|f| = |g| ⇔ f = ±g',
          '|f| < c ⇔ −c < f < c',
          '|f| > c ⇔ f < −c yoki f > c',
        ],
        exampleIdeas: ['|x| < 3 → (−3; 3)'],
      },
      {
        id: 'method',
        kind: 'method',
        title: '|f(x)| = g(x): avval shart',
        goal: "g(x) ≥ 0 shartini qo'yib, ikkala holni yechish va tekshirish",
        keyPoints: ['g(x) ≥ 0', 'f = g yoki f = −g', 'Har bir ildizni shart bilan tekshirish'],
        exampleIdeas: ['|x + 3| = 2x → x = 3', '|x − 4| = 2x + 1 → x = 1'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: '|f| = c → |f| ≤ c → |f| > c → |f| = |g| → ikki modulli tenglama',
        keyPoints: [
          '|3x − 6| = 9',
          '|2x − 1| ≤ 5',
          '|x + 2| > 3',
          '|x − 1| = |2x + 4|',
          '|x − 1| + |x − 5| = 6',
        ],
        exampleIdeas: ['5 va −1', '[−2; 3], 6 ta butun', 'x < −5 yoki x > 1', '−5 va −1', '0 va 6'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Manfiy songa teng modul, |x| > c ni oraliq deb yozish, tekshirmaslik',
        keyPoints: ['|x − 3| = −2 — yechim yo‘q', '|x| > 3 ≠ −3 < x < 3', '|f| = g da chet ildiz'],
        exampleIdeas: ['|x − 2| ≥ 4'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Modulli tenglama va tengsizliklarni jamlash',
        keyPoints: [
          '|x − a| — x va a orasidagi masofa.',
          '|f| < c — bitta oraliq, |f| > c — ikki nur.',
          '|f| = g(x) da avval g(x) ≥ 0 shart.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
Sonning moduli:
\[ |x| = \begin{cases} x, & x \ge 0, \\ -x, & x < 0. \end{cases} \]
\end{definition}
Geometrik ma'nosi: $|x|$ — son o'qida $x$ nuqtadan $0$ gacha masofa. Modul hech qachon manfiy bo'lmaydi: $|7| = 7$, $\ |-7| = 7$, $\ |3 - 8| = |-5| = 5$.`,
      steps: [
        {
          say: r`Salom! Bugun modul qatnashgan tenglama va tengsizliklarni yechishni o'rganamiz. Avval ta'rifni eslaylik. Musbat son va nolning moduli — o'zi. Manfiy sonning moduli — unga qarama-qarshi son. Shuning uchun modul hech qachon manfiy bo'lmaydi.`,
          board: [
            { type: 'write', text: "Modul ta'rifi", color: BLUE },
            {
              type: 'formula',
              latex: r`|x| = \begin{cases} x, & x \ge 0, \\ -x, & x < 0 \end{cases}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Modulning geometrik ma'nosi — masofa: son o'qida shu sondan nolgacha bo'lgan masofa. Minus yetti ham, yetti ham noldan yetti birlik uzoqda. Uch ayiruv sakkizning moduli — avval qavs ichini hisoblaymiz, minus besh, moduli besh.`,
          board: [
            { type: 'line', from: [-7.5, -2], to: [7.5, -2] },
            { type: 'point', at: [-7, -2], label: '−7' },
            { type: 'point', at: [0, -2], label: '0' },
            { type: 'point', at: [7, -2], label: '7' },
            { type: 'write', text: r`$|-7| = |7| = 7$` },
            { type: 'write', text: r`$|3 - 8| = |-5| = 5$`, color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Ikki ayiruv to'qqizning moduli qo'shuv minus uchning moduli nechaga teng? Har bir modulni alohida hisoblang.`,
          board: [{ type: 'write', text: r`$|2 - 9| + |-3| = \ ?$`, color: RED }],
          check: {
            question: r`$|2 - 9| + |-3|$ nimaga teng?`,
            choices: ['$10$', '$-4$', '$4$', '$-10$'],
            answerIndex: 0,
            explanation: r`$|2 - 9| = |-7| = 7$, $\ |-3| = 3$; $\ 7 + 3 = 10$. $\ -4$ — modullarni ochmay $-7 + 3$ deb hisoblash.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Laboratoriyada suv harorati $20^\circ$ bo'lishi kerak, $3^\circ$ gacha chetlanishga ruxsat beriladi. Qaysi haroratlar maqbul?
\end{example}
Harorat $t$ ning $20^\circ$ dan chetlanishi — $|t - 20|$. Shart: $|t - 20| \le 3$. Son o'qida bu $20$ dan $3$ birlikdan uzoq bo'lmagan nuqtalar: $17 \le t \le 23$. «Chetlanish», «xato», «farq» degan so'zlar matematikada modul bilan yoziladi.`,
      steps: [
        {
          say: r`Endi hayotiy masala. Laboratoriyada suv harorati yigirma gradus bo'lishi kerak, uch gradusgacha xatoga ruxsat bor. Qaysi haroratlar maqbul? Harorat yigirmadan qancha farq qiladi — bu t ayiruv yigirmaning moduli. Shart: u uchdan oshmasin.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Kerak: $20^\circ$, xato $\le 3^\circ$`, color: BLUE },
            { type: 'formula', latex: r`|t - 20| \le 3` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Son o'qida qaraymiz: yigirmadan uch birlik chapga — o'n yetti, uch birlik o'ngga — yigirma uch. Maqbul haroratlar o'n yetti va yigirma uch orasida. Modul «chetlanish», «farq», «xato» degan so'zlarni matematika tiliga o'giradi. Bugun bunday tenglama va tengsizliklarni tez yechishni o'rganamiz.`,
          board: [
            { type: 'line', from: [-7.5, -2], to: [7.5, -2] },
            { type: 'line', from: [-4, -2], to: [4, -2], color: GREEN },
            { type: 'point', at: [-4, -2], label: '17' },
            { type: 'point', at: [0, -2], label: '20' },
            { type: 'point', at: [4, -2], label: '23' },
            { type: 'write', text: r`$17 \le t \le 23$`, color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$|x - a|$ — son o'qida $x$ va $a$ nuqtalar orasidagi masofa. Masalan, $|x - 3| = 5$ tenglama «$3$ dan $5$ birlik uzoqlikdagi nuqtalarni toping» degani: $x = 3 + 5 = 8$ yoki $x = 3 - 5 = -2$.

$|x + 1|$ ni $|x - (-1)|$ deb o'qiymiz: bu $x$ dan $-1$ gacha masofa. $|x + 1| = 4$: $\ x = -1 + 4 = 3$ yoki $x = -1 - 4 = -5$.`,
      steps: [
        {
          say: r`Keling, kalitni o'zimiz topamiz. Iks ayiruv a ning moduli — son o'qida iks va a nuqtalar orasidagi masofa. Iks ayiruv uchning moduli beshga teng tenglama aslida bunday savol: uchdan besh birlik uzoqda qaysi nuqtalar bor? Uchdan o'ngga besh — sakkiz, chapga besh — minus ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$|x - a|$ — $x$ dan $a$ gacha masofa`, color: BLUE },
            { type: 'line', from: [-7.5, 0], to: [7.5, 0] },
            { type: 'line', from: [-5, 0], to: [0, 0], color: RED },
            { type: 'line', from: [0, 0], to: [5, 0], color: RED },
            { type: 'point', at: [-5, 0], label: '−2' },
            { type: 'point', at: [0, 0], label: '3' },
            { type: 'point', at: [5, 0], label: '8' },
            { type: 'write', text: r`$|x - 3| = 5$: $\ x = 8$ yoki $x = -2$`, color: GREEN },
          ],
        },
        {
          say: r`Agar modul ichida qo'shuv bo'lsa-chi? Iks qo'shuv birni iks ayiruv minus bir deb o'qiymiz. Demak, iks qo'shuv birning moduli — iksdan minus birgacha masofa. Ana, nima uchun bunday tenglamalarda ikkita javob chiqadi: berilgan nuqtadan o'ngda ham, chapda ham.`,
          board: [
            { type: 'formula', latex: r`|x + 1| = |x - (-1)|` },
            { type: 'write', text: r`— $x$ dan $-1$ gacha masofa` },
            { type: 'write', text: 'Ikki javob: o‘ngda va chapda', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz. Iks qo'shuv birning moduli to'rtga teng. Minus birdan to'rt birlik uzoqdagi nuqtalarni toping.`,
          board: [{ type: 'write', text: r`$|x + 1| = 4$`, color: RED }],
          check: {
            question: r`$|x + 1| = 4$ tenglamaning ildizlari:`,
            choices: [r`$3$ va $-5$`, r`$5$ va $-3$`, '$3$', r`$4$ va $-4$`],
            answerIndex: 0,
            explanation: r`$-1 + 4 = 3$, $\ -1 - 4 = -5$. Tekshiruv: $|3 + 1| = 4$, $\ |-5 + 1| = 4$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[asosiy turlar]
$c$ — son, $f$, $g$ — ifodalar.
\begin{enumerate}
\item $|f| = c$: $\ c < 0$ bo'lsa yechim yo'q; $c = 0$ bo'lsa $f = 0$; $c > 0$ bo'lsa $f = c$ yoki $f = -c$.
\item $|f| = |g| \iff f = g$ yoki $f = -g$.
\item $|f| < c \iff -c < f < c$ \ ($c > 0$).
\item $|f| > c \iff f < -c$ yoki $f > c$ \ ($c > 0$).
\end{enumerate}
\end{theorem}
\begin{proof}
1) Modul manfiy emas, shuning uchun $c < 0$ da tenglik mumkin emas. $c \ge 0$ da modul ta'rifi bo'yicha $|f| = f$ yoki $|f| = -f$, demak $f = c$ yoki $-f = c$.

2) Ikki manfiy bo'lmagan son teng $\iff$ ularning kvadratlari teng: $f^2 = g^2 \iff (f - g)(f + g) = 0$.

3) $|f| < c$ — son o'qida $f$ dan $0$ gacha masofa $c$ dan kichik, ya'ni $f$ son $-c$ va $c$ orasida yotadi.

4) Bu 3-holning teskarisi: masofa $c$ dan katta — $f$ son $-c$ dan chapda yoki $c$ dan o'ngda.
\end{proof}`,
      steps: [
        {
          say: r`Endi asosiy turlarni tartibga solamiz. Birinchi tur: f ning moduli c ga teng. c manfiy bo'lsa — yechim yo'q, chunki modul manfiy bo'lmaydi. c nol bo'lsa — f nolga teng. c musbat bo'lsa — f plyus c yoki minus c. Bu to'g'ridan-to'g'ri ta'rifdan kelib chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $|f| = c$`, color: BLUE },
            { type: 'write', text: r`$c < 0$: yechim yo'q; $\ c = 0$: $f = 0$` },
            { type: 'write', text: r`$c > 0$: $\ f = c$ yoki $f = -c$`, color: GREEN },
            { type: 'write', text: r`2) $|f| = |g| \iff f = g$ yoki $f = -g$`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ikkinchi tur: ikki modul teng. Ikki manfiy bo'lmagan son teng bo'lsa, kvadratlari ham teng. f kvadrat ayiruv g kvadrat — f ayiruv g karra f qo'shuv g, nolga teng. Demak, f teng g yoki f teng minus g.`,
          board: [
            { type: 'formula', latex: r`|f| = |g| \iff f^2 = g^2 \iff (f - g)(f + g) = 0` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi tengsizliklar — bu yerda masofa juda yordam beradi. f ning moduli c dan kichik: noldan masofa c dan kichik, demak f minus c va c orasida — bitta oraliq. f ning moduli c dan katta: masofa katta, demak f minus c dan chapda yoki c dan o'ngda — ikkita nur.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $|f| < c \iff -c < f < c$`, color: BLUE },
            { type: 'line', from: [-7.5, 2], to: [7.5, 2] },
            { type: 'line', from: [-4, 2], to: [4, 2], color: GREEN },
            { type: 'point', at: [-4, 2], label: '−c' },
            { type: 'point', at: [4, 2], label: 'c' },
            { type: 'write', text: r`4) $|f| > c \iff f < -c$ yoki $f > c$`, color: BLUE },
            { type: 'line', from: [-7.5, -3], to: [7.5, -3] },
            { type: 'line', from: [-7.5, -3], to: [-4, -3], color: RED },
            { type: 'line', from: [4, -3], to: [7.5, -3], color: RED },
            { type: 'point', at: [-4, -3], label: '−c' },
            { type: 'point', at: [4, -3], label: 'c' },
          ],
        },
        {
          say: r`Endi siz: iksning moduli uchdan kichik tengsizligining yechimi qaysi? Noldan masofasi uchdan kichik bo'lgan nuqtalarni tasavvur qiling.`,
          board: [{ type: 'write', text: r`$|x| < 3$`, color: RED }],
          check: {
            question: r`$|x| < 3$ tengsizlikning yechimi:`,
            choices: [
              r`$(-3; 3)$`,
              r`$(-\infty; 3)$`,
              r`$(-\infty; -3) \cup (3; +\infty)$`,
              r`$[0; 3)$`,
            ],
            answerIndex: 0,
            explanation: r`Noldan masofa $3$ dan kichik: $-3 < x < 3$. $\ (-\infty; 3)$ noto'g'ri — masalan, $x = -5$ da $|x| = 5 > 3$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[$|f(x)| = g(x)$ tenglama]
\begin{enumerate}
\item Shart: $g(x) \ge 0$ (modul manfiy bo'lmaydi).
\item Ikki holni yechamiz: $f(x) = g(x)$ yoki $f(x) = -g(x)$.
\item Har bir ildizni $g(x) \ge 0$ shart bilan tekshiramiz; bajarilmasa — chet ildiz, tashlaymiz.
\end{enumerate}
\end{rule}
Masalan, $|x + 3| = 2x$. Shart: $2x \ge 0$. $\ x + 3 = 2x \Rightarrow x = 3$ ($2x = 6 \ge 0$ ✓). $\ x + 3 = -2x \Rightarrow x = -1$ ($2x = -2 < 0$ — chet ildiz). Javob: $x = 3$. Tekshiruv: $|3 + 3| = 6 = 2 \cdot 3$; $\ |-1 + 3| = 2 \ne -2$.`,
      steps: [
        {
          say: r`Endi eng ayyor tur: modulning o'ng tomonida son emas, ifoda turibdi. Masalan, iks qo'shuv uchning moduli ikki iksga teng. Birinchi qadam — shart: ikki iks manfiy bo'lmasligi kerak, chunki u modulga teng. Keyin ikki holni yechamiz va har bir ildizni shart bilan tekshiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$|f(x)| = g(x)$`, color: BLUE },
            { type: 'write', text: r`1) shart: $g(x) \ge 0$`, color: RED },
            { type: 'write', text: r`2) $f = g$ yoki $f = -g$` },
            { type: 'write', text: '3) ildizlarni shart bilan tekshiramiz' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Iks qo'shuv uch teng ikki iks — iks uch; ikki iks olti, musbat, ildiz yaroqli. Iks qo'shuv uch teng minus ikki iks — uch iks minus uch, iks minus bir. Shartni tekshiramiz: ikki iks minus ikki, manfiy! Bu chet ildiz. Haqiqatan, minus bir qo'shuv uchning moduli ikki, minus ikki emas. Javob — faqat uch.`,
          board: [
            { type: 'write', text: r`$|x + 3| = 2x$, $\ 2x \ge 0$`, color: BLUE },
            { type: 'write', text: r`$x + 3 = 2x \Rightarrow x = 3$ ✓ $(6 \ge 0)$`, color: GREEN },
            { type: 'write', text: r`$x + 3 = -2x \Rightarrow x = -1$ ✗ $(-2 < 0)$`, color: RED },
            { type: 'write', text: r`Javob: $x = 3$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz: iks ayiruv to'rtning moduli ikki iks qo'shuv birga teng. Avval shartni yozing, keyin ikki holni yeching va tekshiring.`,
          board: [{ type: 'write', text: r`$|x - 4| = 2x + 1$`, color: RED }],
          check: {
            question: r`$|x - 4| = 2x + 1$ tenglamaning yechimi:`,
            choices: ['$x = 1$', '$x = -5$', r`$x = 1$ va $x = -5$`, "Yechim yo'q"],
            answerIndex: 0,
            explanation: r`$x - 4 = 2x + 1 \Rightarrow x = -5$, lekin $2x + 1 = -9 < 0$ — chet ildiz. $x - 4 = -2x - 1 \Rightarrow x = 1$, $\ 2x + 1 = 3 \ge 0$ ✓. Tekshiruv: $|1 - 4| = 3$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$|3x - 6| = 9$ ni yeching.
\end{example}
\begin{solution}
$3x - 6 = 9 \Rightarrow x = 5$; $\ 3x - 6 = -9 \Rightarrow x = -1$.
\end{solution}
\begin{example}
$|2x - 1| \le 5$ ni yeching. Nechta butun yechimi bor?
\end{example}
\begin{solution}
$-5 \le 2x - 1 \le 5 \iff -4 \le 2x \le 6 \iff -2 \le x \le 3$. Butun yechimlar: $-2, -1, 0, 1, 2, 3$ — oltita.
\end{solution}
\begin{example}
$|x + 2| > 3$ ni yeching.
\end{example}
\begin{solution}
$x + 2 < -3$ yoki $x + 2 > 3$: $\ x < -5$ yoki $x > 1$. Javob: $(-\infty; -5) \cup (1; +\infty)$.
\end{solution}
\begin{example}
$|x - 1| = |2x + 4|$ ni yeching.
\end{example}
\begin{solution}
$x - 1 = 2x + 4 \Rightarrow x = -5$; $\ x - 1 = -(2x + 4) \Rightarrow 3x = -3 \Rightarrow x = -1$. Tekshiruv: $|-6| = |-6|$, $\ |-2| = |2|$.
\end{solution}
\begin{example}[imtihon darajasi]
$|x - 1| + |x - 5| = 6$ ni yeching.
\end{example}
\begin{solution}
Modul ichlari $x = 1$ va $x = 5$ da nolga aylanadi — son o'qini uch oraliqqa bo'lamiz.

$x < 1$: $(1 - x) + (5 - x) = 6 \Rightarrow 6 - 2x = 6 \Rightarrow x = 0$ ✓.

$1 \le x \le 5$: $(x - 1) + (5 - x) = 4 \ne 6$ — yechim yo'q.

$x > 5$: $(x - 1) + (x - 5) = 6 \Rightarrow 2x = 12 \Rightarrow x = 6$ ✓.

Javob: $x = 0$, $x = 6$. Geometrik ma'nosi: $1$ va $5$ gacha masofalar yig'indisi $6$ ga teng nuqtalar.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: uch iks ayiruv oltining moduli to'qqiz. O'ng tomon musbat son — ikki hol: uch iks ayiruv olti to'qqizga yoki minus to'qqizga teng. Birinchisidan iks besh, ikkinchisidan iks minus bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $|3x - 6| = 9$`, color: BLUE },
            { type: 'write', text: r`$3x - 6 = 9 \Rightarrow x = 5$` },
            { type: 'write', text: r`$3x - 6 = -9 \Rightarrow x = -1$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — tengsizlik: ikki iks ayiruv birning moduli beshdan katta emas. Modul kichik — demak, bitta oraliq: ikki iks ayiruv bir minus besh va besh orasida. Hamma qismga bir qo'shamiz, keyin ikkiga bo'lamiz: iks minus ikki va uch orasida. Bu oraliqda nechta butun son bor?`,
          board: [
            { type: 'write', text: r`2) $-5 \le 2x - 1 \le 5$`, color: BLUE },
            { type: 'write', text: r`$-4 \le 2x \le 6 \iff -2 \le x \le 3$` },
            { type: 'line', from: [-7.5, -4], to: [7.5, -4] },
            { type: 'line', from: [-4, -4], to: [6, -4], color: GREEN },
            { type: 'point', at: [-4, -4], label: '−2' },
            { type: 'point', at: [6, -4], label: '3' },
          ],
          check: {
            question: r`$|2x - 1| \le 5$ tengsizlik nechta butun yechimga ega?`,
            choices: ['$6$', '$5$', '$4$', '$7$'],
            answerIndex: 0,
            explanation: r`$-2 \le x \le 3$: $\ -2, -1, 0, 1, 2, 3$ — oltita. Uchlari ham kiradi, chunki tengsizlik noqat'iy.`,
          },
        },
        {
          say: r`Uchinchisi: iks qo'shuv ikkining moduli uchdan katta. Modul katta — ikki nur: iks qo'shuv ikki minus uchdan kichik yoki uchdan katta. Iks minus beshdan kichik yoki birdan katta. To'rtinchisi — ikki modul teng: iks ayiruv bir teng ikki iks qo'shuv to'rt, yoki unga qarama-qarshi. Ildizlar minus besh va minus bir.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $|x + 2| > 3$: $\ x + 2 < -3$ yoki $x + 2 > 3$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x < -5$ yoki $x > 1$`, color: GREEN },
            { type: 'write', text: r`4) $|x - 1| = |2x + 4|$`, color: BLUE },
            { type: 'write', text: r`$x - 1 = 2x + 4 \Rightarrow x = -5$` },
            { type: 'write', text: r`$x - 1 = -2x - 4 \Rightarrow x = -1$`, color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi tenglama: iks ayiruv birning moduli qo'shuv iks ayiruv beshning moduli oltiga teng. Modullar bir va beshda nolga aylanadi — son o'qini uch qismga bo'lamiz. O'rtadagi oraliqda yig'indi doim to'rt — bu bir va besh orasidagi masofa, oltiga teng emas. Chetki oraliqlarda modullarni ochib, tenglamani yeching.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $|x - 1| + |x - 5| = 6$`, color: BLUE },
            { type: 'line', from: [-7.5, 0], to: [7.5, 0] },
            { type: 'point', at: [-2, 0], label: '1' },
            { type: 'point', at: [2, 0], label: '5' },
            { type: 'write', text: r`$x < 1$: $\ 6 - 2x = 6$` },
            { type: 'write', text: r`$1 \le x \le 5$: $\ 4 \ne 6$` },
            { type: 'write', text: r`$x > 5$: $\ 2x - 6 = 6$` },
          ],
          check: {
            question: r`$|x - 1| + |x - 5| = 6$ tenglamaning ildizlari:`,
            choices: [r`$0$ va $6$`, r`$1$ va $5$`, r`$-1$ va $7$`, "Yechim yo'q"],
            answerIndex: 0,
            explanation: r`$x < 1$: $x = 0$; $\ x > 5$: $x = 6$. Tekshiruv: $|0 - 1| + |0 - 5| = 1 + 5 = 6$, $\ |6 - 1| + |6 - 5| = 5 + 1 = 6$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$|x - 3| = -2$ ni «$x - 3 = \pm 2$» deb yechish. Modul manfiy songa teng bo'lmaydi — \emph{yechim yo'q}.
\end{remark}
\begin{remark}[2-xato]
$|x| > 3$ ni «$-3 < x < 3$» deb yozish. Bu $|x| < 3$ ning yechimi! $|x| > 3 \iff x < -3$ yoki $x > 3$. Bitta sonni qo'yib tekshiring: $x = 0$ da $|0| = 0 > 3$ — noto'g'ri, demak $0$ yechim emas.
\end{remark}
\begin{remark}[3-xato]
$|f(x)| = g(x)$ da $g(x) \ge 0$ shartni tekshirmaslik. $|x + 3| = 2x$ da $x = -1$ chet ildiz: $|2| \ne -2$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — modulni manfiy songa tenglashtirish. Iks ayiruv uchning moduli minus ikki — buni yechishga urinmang, yechim yo'q: modul manfiy bo'lmaydi. Ikkinchisi — kichik va katta belgilarini adashtirish. Iksning moduli uchdan katta bo'lsa, javob ikki nur, oraliq emas. Nolni qo'yib ko'ring: nol uchdan katta emas.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$|x - 3| = -2$ → yechim yo'q!`, color: RED },
            { type: 'write', text: r`$|x| > 3$: $\ -3 < x < 3$ ✗`, color: RED },
            { type: 'write', text: r`$|x| > 3$: $\ x < -3$ yoki $x > 3$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — o'ng tomon ifoda bo'lganda shartni tekshirmaslik. Bugun ko'rdik: iks qo'shuv uchning moduli ikki iksga teng tenglamada minus bir chet ildiz. Uni javobga yozsangiz, modul manfiy songa teng bo'lib chiqadi. Doim qo'yib tekshiring!`,
          board: [
            { type: 'write', text: r`$|x + 3| = 2x$: $\ x = -1$ → $|2| = -2$ ✗`, color: RED },
            { type: 'write', text: r`$|f| = g$: avval $g \ge 0$!`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks ayiruv ikkining moduli to'rtdan katta yoki teng. Javob bitta oraliqmi yoki ikki nur? To'g'ri variantni tanlang.`,
          board: [{ type: 'write', text: r`$|x - 2| \ge 4$`, color: RED }],
          check: {
            question: r`$|x - 2| \ge 4$ tengsizlikning yechimi:`,
            choices: [
              r`$-2 \le x \le 6$`,
              r`$x \le -2$ yoki $x \ge 6$`,
              r`$x \ge 6$`,
              r`$x \le -4$ yoki $x \ge 4$`,
            ],
            answerIndex: 1,
            explanation: r`$x - 2 \le -4$ yoki $x - 2 \ge 4$: $\ x \le -2$ yoki $x \ge 6$. $\ -2 \le x \le 6$ — bu $|x - 2| \le 4$ ning yechimi.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $|x - a|$ — son o'qida $x$ va $a$ orasidagi masofa.
\item $|f| = c$: $c < 0$ — yechim yo'q, $c \ge 0$ — $f = \pm c$. $\ |f| = |g| \iff f = \pm g$.
\item $|f| < c \iff -c < f < c$ (oraliq); $\ |f| > c \iff f < -c$ yoki $f > c$ (ikki nur).
\item $|f| = g(x)$: avval $g(x) \ge 0$, keyin $f = \pm g$, ildizlarni tekshirish.
\item Bir nechta modul — modul ichlarining nollari bo'yicha oraliqlarga ajratamiz.
\end{itemize}
\textbf{Keyingi mavzular:} kvadrat tengsizliklar, intervallar usuli, modulli funksiyalar grafiklari.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Iks ayiruv a ning moduli — iks va a orasidagi masofa. Modul songa teng bo'lsa — ikki hol. Modul kichik bo'lsa — bitta oraliq, katta bo'lsa — ikki nur. O'ng tomonda ifoda bo'lsa, avval shart, keyin tekshiruv.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`|f| < c \iff -c < f < c` },
            { type: 'formula', latex: r`|f| > c \iff f < -c \ \text{yoki} \ f > c` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$|f| = g$: avval $g \ge 0$` },
          ],
        },
        {
          say: r`Modulli masalalar Milliy sertifikat va abituriyent testlarida juda ko'p uchraydi. Har bir masalada avval o'ylang: bu masofa haqidagi savolmi? Ko'pincha son o'qidagi bitta chizma butun yechimni ko'rsatib beradi. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: kvadrat tengsizliklar, intervallar usuli' },
            { type: 'write', text: "Modul — masofa: son o'qini chizing!", color: GREEN },
          ],
        },
      ],
    },
  ],
};
