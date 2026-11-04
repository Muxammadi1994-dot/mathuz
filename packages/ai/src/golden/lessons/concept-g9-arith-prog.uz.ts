import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 9-sinf. Tushuncha darsi: arifmetik progressiya — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s2',
  conceptId: 'g9-arith-prog',
  locale: 'uz',
  grade: 9,
  plan: {
    title: 'Arifmetik progressiya',
    objectives: [
      "Arifmetik progressiya ta'rifini va ayirmasini tushuntira oladi",
      "n-had formulasini keltirib chiqara oladi va qo'llay oladi",
      "Xarakteristik xossani (o'rta had) biladi va asoslay oladi",
      "Dastlabki n ta had yig'indisi formulasini Gauss usulida isbotlay oladi",
      "Ikki shart bo'yicha a₁ va d ni topa oladi, imtihon masalalarini yecha oladi",
    ],
    prerequisites: [
      'Sonli ketma-ketlik, aₙ belgisi',
      'Chiziqli tenglamalar va sistemalar',
      'Chiziqli funksiya',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: sonli ketma-ketlik',
        goal: 'aₙ belgisini va formula bilan berilgan ketma-ketlikni yangilash',
        keyPoints: ['aₙ — n-o‘rindagi had', 'aₙ = 2n + 1: 3, 5, 7, …'],
        exampleIdeas: ['aₙ = 3n − 1, a₄ = 11'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Kichik Gaussning masalasi',
        goal: "1 dan 100 gacha sonlar yig'indisini tez topish istagini uyg'otish",
        keyPoints: ['1 + 2 + … + 100 = ?', 'Juftlab qo‘shish g‘oyasi'],
        exampleIdeas: ['5050'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Qadam bir xil bo‘lsa',
        goal: 'Har had oldingisidan bir xil songa farq qilishini va aₙ = a₁ + (n − 1)d ni payqash',
        keyPoints: ['3, 7, 11, 15, … — qadam 4', 'a₂ = a₁ + d, a₃ = a₁ + 2d, …'],
        exampleIdeas: ['a₁₀ = 39', '5, 8, 11, …: a₁₀ = 32'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: "Ta'rif, n-had, xossa va yig'indi",
        goal: 'Ta‘rif va uch formulani isbotlash',
        keyPoints: [
          'aₙ₊₁ = aₙ + d',
          'aₙ = a₁ + (n − 1)d',
          'aₙ = (aₙ₋₁ + aₙ₊₁)/2',
          'Sₙ = (a₁ + aₙ)n/2 — Gauss usuli',
          'Sₙ = (2a₁ + (n − 1)d)n/2',
        ],
        exampleIdeas: ['2 + 4 + … + 20 = 110'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'a₁ va d ni topish',
        goal: 'Ikki shartdan sistema tuzish usuli',
        keyPoints: ['Har bir shartni a₁ va d orqali yozish', 'Ayirib d ni topish'],
        exampleIdeas: ['a₃ = 10, a₇ = 22 → d = 3, a₁ = 4', 'a₁₅ = 46'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'n-had → hadmi? → yig‘indi → sanash + yig‘indi → simmetriya',
        keyPoints: [
          'a₁ = −3, d = 4: a₂₀',
          '100 soni 4, 7, 10, … ning hadimi?',
          'a₁ = 5, d = 3: S₂₀',
          '7 ga karrali ikki xonali sonlar yig‘indisi',
          'a₂ + a₈ = 24: S₉',
        ],
        exampleIdeas: ['73', 'ha, a₃₃', '670', '728', '108'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'n − 1, hadlar soni va kamayuvchi progressiya bilan bog‘liq xatolar',
        keyPoints: [
          'aₙ = a₁ + nd deb yozish',
          'Hadlar sonini bittaga kam sanash',
          'Kamayuvchi progressiyada d > 0 olish',
        ],
        exampleIdeas: ['20, 17, 14, …: a₈ = −1'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Formulalarni jamlash',
        keyPoints: [
          'aₙ₊₁ = aₙ + d; aₙ = a₁ + (n − 1)d.',
          "Har bir had qo'shnilarining o'rta arifmetigi.",
          'Sₙ = (a₁ + aₙ)n/2: chetlardan teng uzoqlikdagi hadlar yig‘indisi bir xil.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Natural sonlarga mos qo'yilgan sonlar $a_1, a_2, a_3, \ldots$ \textbf{sonli ketma-ketlik} deyiladi; $a_n$ — uning $n$-hadi. Ketma-ketlik ko'pincha $n$-had formulasi bilan beriladi.
\begin{example}
$a_n = 2n + 1$: $a_1 = 3$, $a_2 = 5$, $a_3 = 7$, $a_5 = 2 \cdot 5 + 1 = 11$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun ketma-ketliklarning eng mashhur turi — arifmetik progressiyani o'rganamiz. Avval eslaylik: sonli ketma-ketlik — tartiblangan sonlar qatori, a n esa uning n-o'rindagi hadi. Masalan, a n teng ikki n qo'shuv bir.`,
          board: [
            { type: 'write', text: 'Sonli ketma-ketlik', color: BLUE },
            { type: 'write', text: r`$a_1, a_2, a_3, \ldots, a_n, \ldots$` },
            { type: 'write', text: r`$a_n = 2n + 1$: $\ 3,\ 5,\ 7,\ 9,\ 11, \ldots$` },
          ],
        },
        {
          say: r`Formula bo'lsa, istalgan hadni darhol topamiz: n o'rniga raqamini qo'yamiz. Beshinchi had — ikki karra besh qo'shuv bir, o'n bir. Yuzinchi had esa — ikki yuz bir. Oldingi hadlarni yozib chiqish shart emas!`,
          board: [
            { type: 'write', text: r`$a_5 = 2 \cdot 5 + 1 = 11$` },
            { type: 'write', text: r`$a_{100} = 2 \cdot 100 + 1 = 201$`, color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. a n teng uch n ayiruv bir bo'lsa, to'rtinchi had nechaga teng?`,
          board: [{ type: 'write', text: r`$a_n = 3n - 1$: $\ a_4 = \ ?$`, color: RED }],
          check: {
            question: r`$a_n = 3n - 1$ bo'lsa, $a_4$ nechaga teng?`,
            choices: ['$11$', '$12$', '$9$', '$13$'],
            answerIndex: 0,
            explanation: r`$a_4 = 3 \cdot 4 - 1 = 11$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Rivoyat qilinishicha, o'qituvchi sinfni band qilish uchun $1$ dan $100$ gacha bo'lgan barcha natural sonlarni qo'shishni topshirgan. Kichik Karl Gauss bir necha daqiqada javob bergan:
\[ 1 + 2 + 3 + \ldots + 99 + 100 = 5050. \]
U sonlarni juftlab qo'shgan: $1 + 100 = 101$, $2 + 99 = 101$, $3 + 98 = 101$, … Bunday juftlar $50$ ta, demak yig'indi $50 \cdot 101 = 5050$. Bu usul faqat qo'shni sonlar orasidagi farq bir xil bo'lgan ketma-ketliklarda ishlaydi.`,
      steps: [
        {
          say: r`Endi bir tarixiy voqea. O'qituvchi sinfga birdan yuzgacha bo'lgan barcha sonlarni qo'shishni topshirdi — uzoq vaqt band bo'lishsin deb. Lekin kichik Karl Gauss bir necha daqiqada javob berdi: besh ming ellik. Qanday qilib?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Gauss masalasi', color: BLUE },
            { type: 'formula', latex: r`1 + 2 + 3 + \ldots + 99 + 100 = \ ?` },
          ],
        },
        {
          say: r`U sonlarni chetlardan juftlab qo'shdi: bir qo'shuv yuz — bir yuz bir, ikki qo'shuv to'qson to'qqiz — yana bir yuz bir. Har bir juftda bir xil yig'indi! Juftlar ellikta, demak ellik karra bir yuz bir. Bu g'oya qaysi ketma-ketliklarda ishlaydi? Bugun aniqlaymiz.`,
          board: [
            { type: 'write', text: r`$1 + 100 = 2 + 99 = 3 + 98 = \ldots = 101$` },
            { type: 'write', text: r`$50$ juft: $\ 50 \cdot 101 = 5050$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$3, 7, 11, 15, 19, \ldots$ ketma-ketlikda har bir had oldingisidan $4$ ga katta. Shuning uchun:
\begin{align*}
a_2 &= a_1 + 4, \\
a_3 &= a_1 + 2 \cdot 4, \\
a_4 &= a_1 + 3 \cdot 4, \\
a_n &= a_1 + (n - 1) \cdot 4.
\end{align*}
$n$-hadga yetish uchun birinchi haddan $n - 1$ ta «qadam» tashlaymiz. Masalan, $a_{10} = 3 + 9 \cdot 4 = 39$.`,
      steps: [
        {
          say: r`Keling, qonuniyatni o'zimiz topamiz. Uch, yetti, o'n bir, o'n besh... Har bir had oldingisidan to'rtga katta. Ikkinchi hadga yetish uchun bitta qadam, uchinchisiga — ikkita, to'rtinchisiga — uchta. O'ninchi hadga nechta qadam kerak?`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$3,\ 7,\ 11,\ 15,\ 19, \ldots$ $\quad$ qadam $+4$`,
              color: BLUE,
            },
            { type: 'write', text: r`$a_2 = 3 + 1 \cdot 4$` },
            { type: 'write', text: r`$a_3 = 3 + 2 \cdot 4$` },
            { type: 'write', text: r`$a_4 = 3 + 3 \cdot 4$` },
          ],
        },
        {
          say: r`To'g'ri — to'qqizta! n-hadga yetish uchun n ayiruv bir qadam. Demak, a n teng birinchi had qo'shuv n ayiruv bir karra qadam. O'ninchi had — uch qo'shuv to'qqiz karra to'rt, ya'ni o'ttiz to'qqiz.`,
          board: [
            { type: 'write', text: r`$a_n = 3 + (n - 1) \cdot 4$`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$a_{10} = 3 + 9 \cdot 4 = 39$`, color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz sinab ko'ring. Besh, sakkiz, o'n bir... Qadam qancha? O'ninchi hadni toping.`,
          board: [{ type: 'write', text: r`$5,\ 8,\ 11, \ldots$: $\ a_{10} = \ ?$`, color: RED }],
          check: {
            question: r`$5, 8, 11, \ldots$ ketma-ketlikning $10$-hadi:`,
            choices: ['$35$', '$32$', '$30$', '$29$'],
            answerIndex: 1,
            explanation: r`Qadam $3$: $a_{10} = 5 + 9 \cdot 3 = 32$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
Ikkinchisidan boshlab har bir hadi oldingi hadga bitta va o'sha sonni qo'shishdan hosil bo'ladigan ketma-ketlik \textbf{arifmetik progressiya} deyiladi: $a_{n+1} = a_n + d$. $d$ son progressiyaning \textbf{ayirmasi} deyiladi: $d = a_{n+1} - a_n$.
\end{definition}
\begin{theorem}[n-had formulasi]
$a_n = a_1 + (n - 1)d$.
\end{theorem}
\begin{proof}
$a_2 = a_1 + d$, $a_3 = a_2 + d = a_1 + 2d$, … Har qadamda $d$ qo'shiladi; $a_1$ dan $a_n$ gacha $n - 1$ ta qadam bor.
\end{proof}
\begin{property}[xarakteristik xossa]
$n \ge 2$ da $a_n = \frac{a_{n-1} + a_{n+1}}{2}$, chunki $a_{n-1} = a_n - d$, $a_{n+1} = a_n + d$.
\end{property}
\begin{theorem}[yig'indi]
Dastlabki $n$ ta had yig'indisi:
\[ S_n = \frac{a_1 + a_n}{2} \cdot n = \frac{2a_1 + (n - 1)d}{2} \cdot n. \]
\end{theorem}
\begin{proof}
Yig'indini ikki marta — to'g'ri va teskari tartibda yozib, ustma-ust qo'shamiz:
\begin{align*}
S_n &= a_1 + a_2 + \ldots + a_n, \\
S_n &= a_n + a_{n-1} + \ldots + a_1, \\
2S_n &= (a_1 + a_n) + (a_2 + a_{n-1}) + \ldots + (a_n + a_1).
\end{align*}
Har bir qavs $a_1 + a_n$ ga teng: $a_2 + a_{n-1} = (a_1 + d) + (a_n - d) = a_1 + a_n$, va hokazo. Qavslar $n$ ta, shuning uchun $2S_n = (a_1 + a_n)n$.
\end{proof}`,
      steps: [
        {
          say: r`Endi aniq ta'rif. Har bir hadi oldingisiga bir xil son qo'shishdan hosil bo'ladigan ketma-ketlik arifmetik progressiya deyiladi. Bu son — d — progressiyaning ayirmasi. d musbat bo'lsa, progressiya o'sadi, manfiy bo'lsa — kamayadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Arifmetik progressiya', color: BLUE },
            { type: 'formula', latex: r`a_{n+1} = a_n + d, \qquad d = a_{n+1} - a_n` },
            { type: 'formula', latex: r`a_n = a_1 + (n - 1)d` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Qiziq tomoni: a n formulasi n ga nisbatan chiziqli. Shuning uchun progressiya hadlarini nuqtalar sifatida chizsak, ular bitta to'g'ri chiziqda yotadi. Masalan, minus uch, minus bir, bir, uch, besh — ayirmasi ikki. Bundan yana bir xossa chiqadi: har bir had qo'shnilarining o'rta arifmetigi.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: '2*x - 5', color: GRAY },
            { type: 'point', at: [1, -3], label: 'a₁' },
            { type: 'point', at: [2, -1], label: 'a₂' },
            { type: 'point', at: [3, 1], label: 'a₃' },
            { type: 'point', at: [4, 3], label: 'a₄' },
            { type: 'point', at: [5, 5], label: 'a₅' },
            { type: 'write', text: r`$a_n = \frac{a_{n-1} + a_{n+1}}{2}$`, color: RED },
          ],
        },
        {
          say: r`Endi Gauss g'oyasini umumiy holda isbotlaymiz. Yig'indini ikki marta yozamiz: oldinga va orqaga. Ustma-ust qo'shsak, har bir juftda a bir qo'shuv a n chiqadi — chunki bir had d ga oshsa, ikkinchisi d ga kamayadi. Juftlar n ta, demak ikki S n — a bir qo'shuv a n karra n.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$S_n = a_1 + a_2 + \ldots + a_n$` },
            { type: 'write', text: r`$S_n = a_n + a_{n-1} + \ldots + a_1$` },
            { type: 'write', text: r`$2S_n = (a_1 + a_n) \cdot n$`, color: BLUE },
            {
              type: 'formula',
              latex: r`S_n = \frac{a_1 + a_n}{2} \cdot n = \frac{2a_1 + (n - 1)d}{2} \cdot n`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Tekshiramiz. Ikki, to'rt, olti, ..., yigirma — juft sonlar yig'indisi. Hadlar soni o'nta. Formula bo'yicha yig'indini toping.`,
          board: [{ type: 'write', text: r`$2 + 4 + 6 + \ldots + 20 = \ ?$`, color: RED }],
          check: {
            question: r`$2 + 4 + 6 + \ldots + 20$ yig'indi nechaga teng?`,
            choices: ['$220$', '$100$', '$110$', '$120$'],
            answerIndex: 2,
            explanation: r`$n = 10$: $S_{10} = \frac{2 + 20}{2} \cdot 10 = 110$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`Progressiya $a_1$ va $d$ bilan to'liq aniqlanadi. Shuning uchun ko'p masalalarda:
\begin{rule}
\begin{enumerate}
\item Har bir shartni $a_1$ va $d$ orqali yozing: $a_k = a_1 + (k - 1)d$.
\item Hosil bo'lgan sistemani yeching (ko'pincha tenglamalarni ayirish qulay).
\item So'ralgan kattalikni formulalar bo'yicha toping.
\end{enumerate}
\end{rule}
\begin{example}
$a_3 = 10$, $a_7 = 22$. $a_{15}$ ni toping.
\end{example}
\begin{solution}
$a_1 + 2d = 10$, $a_1 + 6d = 22$. Ayiramiz: $4d = 12$, $d = 3$, $a_1 = 4$. $\ a_{15} = 4 + 14 \cdot 3 = 46$.
\end{solution}`,
      steps: [
        {
          say: r`Progressiyani bilish uchun ikkita son yetarli: a bir va d. Shuning uchun masalada ikki shart berilsa, har birini a bir va d orqali yozamiz. Masalan, uchinchi had o'n, yettinchi had yigirma ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a_3 = 10$, $\ a_7 = 22$`, color: BLUE },
            { type: 'write', text: r`$a_1 + 2d = 10$` },
            { type: 'write', text: r`$a_1 + 6d = 22$` },
          ],
        },
        {
          say: r`Ikkinchi tenglamadan birinchisini ayiramiz: to'rt d teng o'n ikki, d — uch. Keyin a bir — o'n ayiruv olti, to'rt. Bu mantiqan ham tushunarli: uchinchidan yettinchi hadga to'rtta qadam, ular o'n ikki beradi.`,
          board: [
            { type: 'write', text: r`$4d = 12 \Rightarrow d = 3$`, color: GREEN },
            { type: 'write', text: r`$a_1 = 10 - 2 \cdot 3 = 4$`, color: GREEN },
            { type: 'write', text: r`Qisqa yo'l: $a_7 - a_3 = 4d$` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi siz shu progressiyaning o'n beshinchi hadini toping. a bir — to'rt, d — uch.`,
          board: [{ type: 'write', text: r`$a_{15} = 4 + 14 \cdot 3 = \ ?$`, color: RED }],
          check: {
            question: r`$a_1 = 4$, $d = 3$ bo'lsa, $a_{15}$ nechaga teng?`,
            choices: ['$49$', '$45$', '$46$', '$42$'],
            answerIndex: 2,
            explanation: r`$a_{15} = 4 + (15 - 1) \cdot 3 = 4 + 42 = 46$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$a_1 = -3$, $d = 4$. $a_{20}$ ni toping.
\end{example}
\begin{solution}
$a_{20} = -3 + 19 \cdot 4 = 73$.
\end{solution}
\begin{example}
$100$ soni $4, 7, 10, \ldots$ progressiyaning hadimi?
\end{example}
\begin{solution}
$4 + 3(n - 1) = 100$, $3(n - 1) = 96$, $n = 33$ — natural son. Ha, $a_{33} = 100$.
\end{solution}
\begin{example}
$a_1 = 5$, $d = 3$. $S_{20}$ ni toping.
\end{example}
\begin{solution}
$S_{20} = \frac{2 \cdot 5 + 19 \cdot 3}{2} \cdot 20 = 67 \cdot 10 = 670$.
\end{solution}
\begin{example}
$7$ ga karrali barcha ikki xonali sonlar yig'indisini toping.
\end{example}
\begin{solution}
$14, 21, \ldots, 98$: $d = 7$. $98 = 14 + 7(n - 1)$, $n = 13$. $S_{13} = \frac{14 + 98}{2} \cdot 13 = 56 \cdot 13 = 728$.
\end{solution}
\begin{example}[imtihon darajasi]
Arifmetik progressiyada $a_2 + a_8 = 24$. $S_9$ ni toping.
\end{example}
\begin{solution}
$a_2 + a_8 = (a_1 + d) + (a_9 - d) = a_1 + a_9$. Shuning uchun $S_9 = \frac{a_1 + a_9}{2} \cdot 9 = 12 \cdot 9 = 108$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: a bir — minus uch, d — to'rt. Yigirmanchi had — minus uch qo'shuv o'n to'qqiz karra to'rt, ya'ni yetmish uch. Ikkinchisi: yuz soni to'rt, yetti, o'n progressiyaning hadimi? Tenglama tuzamiz va n natural son chiqishini tekshiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $a_{20} = -3 + 19 \cdot 4 = 73$`, color: GREEN },
            { type: 'write', text: r`2) $4 + 3(n - 1) = 100$`, color: BLUE },
            { type: 'write', text: r`$3(n - 1) = 96$, $\ n = 33$ — natural` },
            { type: 'write', text: r`Ha: $a_{33} = 100$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — yig'indi. a bir — besh, d — uch, birinchi yigirmata had. a n ni hisoblamasdan ikkinchi formuladan foydalanamiz: ikki karra besh qo'shuv o'n to'qqiz karra uch — oltmish yetti; ikkiga bo'lib, yigirmaga ko'paytiramiz.`,
          board: [
            { type: 'write', text: r`3) $a_1 = 5$, $\ d = 3$, $\ S_{20} = \ ?$`, color: BLUE },
            { type: 'formula', latex: r`S_{20} = \frac{2 \cdot 5 + 19 \cdot 3}{2} \cdot 20` },
          ],
          check: {
            question: r`$a_1 = 5$, $d = 3$ bo'lsa, $S_{20}$ nechaga teng?`,
            choices: ['$670$', '$1340$', '$620$', '$335$'],
            answerIndex: 0,
            explanation: r`$\frac{10 + 57}{2} \cdot 20 = 67 \cdot 10 = 670$.`,
          },
        },
        {
          say: r`To'rtinchisi — yettiga karrali ikki xonali sonlar yig'indisi. Eng kichigi — o'n to'rt, eng kattasi — to'qson sakkiz. Eng muhim qadam — hadlar sonini to'g'ri sanash. Tenglama tuzamiz: to'qson sakkiz teng o'n to'rt qo'shuv yetti karra n ayiruv bir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $14, 21, \ldots, 98$; $\ d = 7$`, color: BLUE },
            { type: 'write', text: r`$98 = 14 + 7(n - 1) \Rightarrow n - 1 = 12$` },
            { type: 'write', text: r`$S = \frac{14 + 98}{2} \cdot n = \ ?$`, color: RED },
          ],
          check: {
            question: r`$7$ ga karrali ikki xonali sonlar yig'indisi:`,
            choices: ['$672$', '$728$', '$784$', '$1456$'],
            answerIndex: 1,
            explanation: r`$n = 13$ (12 emas!): $S = 56 \cdot 13 = 728$.`,
          },
        },
        {
          say: r`Va imtihon darajasidagi masala. a ikki qo'shuv a sakkiz — yigirma to'rt, S to'qqizni toping. a bir va d ni alohida topib bo'lmaydi — shart bitta! Lekin Gauss g'oyasi yordam beradi: a ikki va a sakkiz chetlardan teng uzoqlikda, shuning uchun ularning yig'indisi a bir qo'shuv a to'qqizga teng.`,
          board: [
            { type: 'write', text: r`5) $a_2 + a_8 = 24$, $\ S_9 = ?$`, color: BLUE },
            { type: 'write', text: r`$a_2 + a_8 = (a_1 + d) + (a_9 - d) = a_1 + a_9$` },
            { type: 'formula', latex: r`S_9 = \frac{a_1 + a_9}{2} \cdot 9 = 12 \cdot 9 = 108` },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$a_n = a_1 + nd$ deb yozish \emph{noto'g'ri}: $a_1$ dan $a_n$ gacha $n - 1$ ta qadam bor. Tekshirish: $n = 1$ da formula $a_1$ ni berishi kerak.
\end{remark}
\begin{remark}[2-xato]
Hadlar sonini noto'g'ri sanash: $14$ dan $98$ gacha $7$ qadam bilan «$\frac{98 - 14}{7} = 12$ ta had» \emph{noto'g'ri}. Bu qadamlar soni; hadlar bittaga ko'p: $13$ ta.
\end{remark}
\begin{remark}[3-xato]
Kamayuvchi progressiyada ayirmani musbat olish: $20, 17, 14, \ldots$ da $d = 17 - 20 = -3$, $3$ emas.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — a n teng a bir qo'shuv n d deb yozish. Oson tekshiruv: n o'rniga bir qo'ying, birinchi hadning o'zi chiqishi kerak. a bir qo'shuv d chiqsa — formula xato. Ikkinchi xato — hadlar sonini qadamlar soni bilan adashtirish.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$a_n = a_1 + nd$ ✗ $\quad a_n = a_1 + (n - 1)d$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`Tekshiruv: $n = 1 \Rightarrow a_1$` },
            { type: 'write', text: r`$14 \ldots 98$: $12$ qadam, lekin $13$ ta had!`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Bu xato hayotda ham uchraydi: o'nta ustunli panjarada to'qqizta oraliq bor. Uchinchi xato — kamayuvchi progressiyada d ni musbat olish. Yigirma, o'n yetti, o'n to'rt: d — keyingi had ayiruv oldingisi, ya'ni minus uch.`,
          board: [
            { type: 'write', text: r`$20, 17, 14, \ldots$: $\ d = 3$ ✗`, color: RED },
            { type: 'write', text: r`$d = 17 - 20 = -3$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Yigirma, o'n yetti, o'n to'rt progressiyaning sakkizinchi hadi nechaga teng? Ayirma ishorasiga va n ayiruv birga e'tibor bering!`,
          board: [{ type: 'write', text: r`$20, 17, 14, \ldots$: $\ a_8 = \ ?$`, color: RED }],
          check: {
            question: r`$20, 17, 14, \ldots$ progressiyaning $a_8$ hadi:`,
            choices: ['$-4$', '$41$', '$-1$', '$2$'],
            answerIndex: 2,
            explanation: r`$d = -3$: $a_8 = 20 + 7 \cdot (-3) = -1$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ta'rif: $a_{n+1} = a_n + d$, $\ d$ — ayirma.
\item $n$-had: $a_n = a_1 + (n - 1)d$.
\item Xossa: $a_n = \frac{a_{n-1} + a_{n+1}}{2}$; chetlardan teng uzoqlikdagi hadlar yig'indisi bir xil: $a_k + a_{n+1-k} = a_1 + a_n$.
\item Yig'indi: $S_n = \frac{a_1 + a_n}{2} \cdot n = \frac{2a_1 + (n - 1)d}{2} \cdot n$.
\end{itemize}
\textbf{Keyingi mavzular:} geometrik progressiya (har bir had oldingisiga ko'paytirib hosil qilinadi), murakkab foizlar, 11-sinfda ketma-ketlik limiti.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Arifmetik progressiyada har bir qadam bir xil — d. n-had — a bir qo'shuv n ayiruv bir qadam. Yig'indi Gauss g'oyasidan kelib chiqadi: chetki hadlar yig'indisining yarmi karra hadlar soni.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`a_n = a_1 + (n - 1)d` },
            { type: 'formula', latex: r`S_n = \frac{a_1 + a_n}{2} \cdot n` },
            { type: 'write', text: r`$a_n$ — qo'shnilarining o'rta arifmetigi` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keyingi darsda geometrik progressiyani o'rganamiz — u yerda qadam qo'shish emas, ko'paytirish bo'ladi. Mashqlarda har doim avval a bir va d ni yozib oling, hadlar sonini esa ehtiyotkorlik bilan sanang. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: geometrik progressiya' },
            { type: 'formula', latex: r`b_n = b_1 \cdot q^{n-1}` },
          ],
        },
      ],
    },
  ],
};
