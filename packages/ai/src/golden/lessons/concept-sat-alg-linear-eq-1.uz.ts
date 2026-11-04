import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 7-sinf. Tushuncha darsi: bir noma'lumli chiziqli tenglama — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s1',
  conceptId: 'sat-alg-linear-eq-1',
  locale: 'uz',
  grade: 7,
  plan: {
    title: "Bir noma'lumli chiziqli tenglama",
    objectives: [
      'Tenglama, ildiz va teng kuchli tenglamalar tushunchalarini tushuntira oladi',
      "Teng kuchli almashtirishlar yordamida chiziqli tenglamani ax = b ko'rinishga keltira oladi",
      "ax = b tenglamaning ildizlari soni a va b ga qanday bog'liqligini asoslay oladi",
      "Qavsli, kasrli va o'nli kasrli chiziqli tenglamalarni yecha oladi va tekshira oladi",
      'Matnli va parametrli masalalarni chiziqli tenglamaga keltira oladi',
    ],
    prerequisites: [
      'Ratsional sonlar ustida amallar',
      'Qavslarni ochish, o‘xshash hadlarni ixchamlash',
      'EKUK',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: tenglama va uning ildizi',
        goal: 'Tenglama ildizi tushunchasini va tekshirish usulini yangilash',
        keyPoints: [
          "Ildiz — tenglamani to'g'ri tenglikka aylantiradigan son",
          "O'rniga qo'yib tekshirish",
        ],
        exampleIdeas: ['2x + 1 = 7, x = 3', '3x − 5 = 7, x = 4'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Tanlab topish yetarli emas',
        goal: 'Tasodifiy tanlash o‘rniga umumiy usul kerakligini ko‘rsatish',
        keyPoints: ['Daftar narxi masalasi', 'Kasr va katta sonlarda tanlash ishlamaydi'],
        exampleIdeas: ['3x + 5000 = 14 000'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Tarozi usuli',
        goal: 'Ikki pallaga bir xil amal bajarish g‘oyasini kashf qilish',
        keyPoints: ['Ikki tomondan bir xil son ayirish', 'Ikki tomonni bir xil songa bo‘lish'],
        exampleIdeas: ['3x + 2 = 11', '5x − 4 = 2x + 8', '4x + 1 = 2x + 9'],
      },
      {
        id: 'define',
        kind: 'theorem',
        title: "Ta'rif, teng kuchli almashtirishlar va ildizlar soni",
        goal: "ax = b ning yechimlari sonini to'liq tahlil qilish",
        keyPoints: [
          "Chiziqli tenglama ta'rifi: ax = b",
          'Teng kuchli almashtirishlar: qo‘shish, nolga teng bo‘lmagan songa ko‘paytirish',
          'a ≠ 0: bitta ildiz x = b/a',
          'a = 0, b = 0: cheksiz ko‘p; a = 0, b ≠ 0: ildiz yo‘q',
        ],
        exampleIdeas: ['2x + 3 = 2x + 5 — ildiz yo‘q'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Yechish algoritmi',
        goal: 'Olti qadamli algoritmni qavsli misolda ko‘rsatish',
        keyPoints: [
          'Qavslarni ochish',
          'Maxrajlardan qutulish',
          "Hadlarni ko'chirish (ishora almashadi)",
          'Ixchamlash, bo‘lish, tekshirish',
        ],
        exampleIdeas: ['3(x − 2) = 5 − (x + 3)', '2(x + 1) = x + 7'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: oddiy → kasrli → o‘nli → matnli → parametrli',
        keyPoints: [
          '7x − 3 = 4x + 12',
          '(x + 3)/4 − (x − 1)/6 = 1',
          '0,2(x − 5) = 0,5x − 4',
          'Uchta ketma-ket son',
          '(a − 2)x = a² − 4',
        ],
        exampleIdeas: ['x = 5', 'x = 1', 'x = 10', '28, 29, 30', 'a = 2'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Ishora va maxraj bilan bog‘liq xatolarni tushunish',
        keyPoints: [
          "Hadni ko'chirganda ishorani o'zgartirmaslik",
          'Kasr oldidagi minusni faqat birinchi hadga tatbiq qilish',
          '0 · x = 5 ni «x = 0» deb yozish',
        ],
        exampleIdeas: ['5x − 3 = 2x + 9', '(x − 1)/2 − (x + 1)/3 = 1'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          "Chiziqli tenglama teng kuchli almashtirishlar bilan ax = b ko'rinishga keltiriladi.",
          "a ≠ 0 bo'lsa yagona ildiz x = b/a; a = 0 bo'lsa yo ildiz yo'q, yo cheksiz ko'p.",
          'Har bir yechimni dastlabki tenglamaga qo‘yib tekshiramiz.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\begin{definition}
Harf bilan belgilangan noma'lum son qatnashgan tenglik \textbf{tenglama} deyiladi. Tenglamani to'g'ri sonli tenglikka aylantiradigan noma'lumning qiymati tenglamaning \textbf{ildizi} (yechimi) deyiladi.
\end{definition}
Tenglamani yechish — uning barcha ildizlarini topish yoki ildizi yo'qligini ko'rsatish demakdir.
\begin{example}
$x = 3$ soni $2x + 1 = 7$ tenglamaning ildizi, chunki $2 \cdot 3 + 1 = 7$ — to'g'ri tenglik. $x = 2$ esa ildiz emas: $2 \cdot 2 + 1 = 5 \ne 7$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun algebraning eng asosiy vositasi — bir noma'lumli chiziqli tenglamani chuqur o'rganamiz. Avval eslaylik: tenglama — bu noma'lum son qatnashgan tenglik. Ildiz esa uni to'g'ri tenglikka aylantiradigan son.`,
          board: [
            { type: 'write', text: 'Tenglama va ildiz', color: BLUE },
            { type: 'write', text: r`$2x + 1 = 7$` },
            { type: 'write', text: r`$x = 3$: $\ 2 \cdot 3 + 1 = 7$ ✓ — ildiz`, color: GREEN },
            {
              type: 'write',
              text: r`$x = 2$: $\ 2 \cdot 2 + 1 = 5 \ne 7$ — ildiz emas`,
              color: RED,
            },
          ],
        },
        {
          say: r`Ko'ryapsizmi, sonning ildiz ekanini tekshirish oson: o'rniga qo'yamiz va ikki tomonni solishtiramiz. Bu tekshiruv usuli darsimiz davomida ko'p kerak bo'ladi — har bir javobni shunday tekshiramiz.`,
          board: [
            { type: 'write', text: "Tekshirish: o'rniga qo'yib, ikki tomonni solishtiramiz" },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. To'rt soni uch iks ayiruv besh teng yetti tenglamaning ildizimi?`,
          board: [{ type: 'write', text: r`$3x - 5 = 7$, $\ x = 4$ ?`, color: RED }],
          check: {
            question: r`$x = 4$ soni $3x - 5 = 7$ tenglamaning ildizimi?`,
            choices: ['Ha', "Yo'q", "Aniqlab bo'lmaydi"],
            answerIndex: 0,
            explanation: r`$3 \cdot 4 - 5 = 12 - 5 = 7$ — to'g'ri tenglik, demak $4$ ildiz.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Uchta bir xil daftar va $5\,000$ so'mlik ruchka uchun $14\,000$ so'm to'landi. Bitta daftar necha so'm?
\end{example}
Daftar narxini $x$ deb belgilasak, $3x + 5\,000 = 14\,000$ tenglama hosil bo'ladi. Javobni tanlab topish mumkin, lekin noma'lum kasr son bo'lsa yoki tenglama murakkabroq bo'lsa (masalan, $\frac{x+3}{4} - \frac{x-1}{6} = 1$), tanlash usuli ishlamaydi. Bizga har doim ishlaydigan \textbf{umumiy usul} kerak.`,
      steps: [
        {
          say: r`Endi hayotiy masala. Uchta bir xil daftar va besh ming so'mlik ruchka uchun o'n to'rt ming so'm to'landi. Bitta daftar necha so'm? Daftar narxini iks deb belgilaymiz va tenglama tuzamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Daftar masalasi', color: BLUE },
            { type: 'write', text: r`$x$ — bitta daftar narxi` },
            { type: 'formula', latex: r`3x + 5\,000 = 14\,000` },
          ],
        },
        {
          say: r`Bu tenglamada javobni taxmin qilsa bo'ladi. Lekin mana bunday tenglamani ko'ring: kasrlar, qavslar, minuslar. Bu yerda tanlab topish juda qiyin. Bizga istalgan chiziqli tenglamani yecha oladigan umumiy usul kerak — bugun shuni o'rganamiz.`,
          board: [
            { type: 'formula', latex: r`\frac{x+3}{4} - \frac{x-1}{6} = 1` },
            { type: 'write', text: 'Tanlash ishlamaydi → umumiy usul kerak', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Tenglamani muvozanatdagi tarozi deb tasavvur qilaylik. Pallalarning ikkalasidan bir xil yuk olsak yoki ikkalasidagi yukni bir xil marta kamaytirsak, muvozanat buzilmaydi.

$3x + 2 = 11$. Ikki tomondan $2$ ni ayiramiz: $3x = 9$. Ikki tomonni $3$ ga bo'lamiz: $x = 3$.

$5x - 4 = 2x + 8$. Ikki tomondan $2x$ ni ayiramiz: $3x - 4 = 8$. Ikki tomonga $4$ ni qo'shamiz: $3x = 12$, $x = 4$. Tekshiruv: $5 \cdot 4 - 4 = 16$, $2 \cdot 4 + 8 = 16$.

Ko'rinib turibdiki, $-2$ ni chapdan olib tashlash uni o'ng tomonga \emph{qarama-qarshi ishora bilan} o'tkazish bilan bir xil.`,
      steps: [
        {
          say: r`Keling, usulni o'zimiz topamiz. Tenglamani muvozanatdagi tarozi deb tasavvur qiling. Chap pallada uchta bir xil quti va 2 kilogramm toshi bor, o'ng pallada 11 kilogramm. Ikkala palladan 2 kilogrammni olsak, muvozanat buziladimi?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-1, -6],
                [1, -6],
                [0, -4],
              ],
            },
            { type: 'line', from: [-6, -4], to: [6, -4] },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [-2, -4],
                [-3, -5],
                [-5, -5],
              ],
            },
            {
              type: 'polygon',
              points: [
                [2, -4],
                [6, -4],
                [5, -5],
                [3, -5],
              ],
            },
            { type: 'write', text: r`$3x + 2 = 11$`, color: BLUE },
            { type: 'write', text: r`$3x + 2 - 2 = 11 - 2$` },
            { type: 'write', text: r`$3x = 9$` },
            { type: 'write', text: r`$x = 9 : 3 = 3$`, color: GREEN },
          ],
        },
        {
          say: r`Buzilmaydi! Endi qiyinroq: noma'lum ikkala tomonda. Ikki tomondan ikki iksni ayiramiz, keyin ikki tomonga to'rtni qo'shamiz. Qarang: chapdagi minus to'rt o'ngga plyus to'rt bo'lib o'tdi. Bu — hadni qarama-qarshi ishora bilan ko'chirish.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$5x - 4 = 2x + 8$`, color: BLUE },
            { type: 'write', text: r`$5x - 2x - 4 = 8$ $\quad (-2x)$` },
            { type: 'write', text: r`$3x = 8 + 4$ $\quad (+4)$` },
            { type: 'write', text: r`$3x = 12$, $\ x = 4$`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $20 - 4 = 16$, $\ 8 + 8 = 16$ ✓` },
          ],
        },
        {
          say: r`Endi siz tarozi usulini qo'llang: to'rt iks qo'shuv bir teng ikki iks qo'shuv to'qqiz. Avval iksli hadlarni bir tomonga yig'ing.`,
          board: [{ type: 'write', text: r`$4x + 1 = 2x + 9$`, color: RED }],
          check: {
            question: r`$4x + 1 = 2x + 9$ tenglamaning ildizi qaysi?`,
            choices: ['$x = 5$', '$x = 4$', '$x = 8$', r`$x = \frac{5}{3}$`],
            answerIndex: 1,
            explanation: r`$4x - 2x = 9 - 1$, $2x = 8$, $x = 4$. Tekshiruv: $17 = 17$.`,
          },
        },
      ],
    },
    /* 4. define / theorem */
    {
      materialLatex: r`\begin{definition}
$ax = b$ ko'rinishidagi tenglama ($x$ — noma'lum, $a$ va $b$ — berilgan sonlar) \textbf{bir noma'lumli chiziqli tenglama} deyiladi.
\end{definition}
Ildizlari bir xil bo'lgan tenglamalar \textbf{teng kuchli} deyiladi.
\begin{property}[teng kuchli almashtirishlar]
\begin{enumerate}
\item Tenglamaning ikkala qismiga bir xil sonni (yoki ifodani) qo'shish yoki ayirish; xususan, hadni qarama-qarshi ishora bilan boshqa qismga o'tkazish.
\item Tenglamaning ikkala qismini \textbf{noldan farqli} bir xil songa ko'paytirish yoki bo'lish.
\end{enumerate}
Bu almashtirishlar ildizlarni o'zgartirmaydi.
\end{property}
\begin{theorem}
$ax = b$ tenglama:
\begin{itemize}
\item $a \ne 0$ bo'lsa, yagona ildizga ega: $x = \frac{b}{a}$;
\item $a = 0$, $b = 0$ bo'lsa ($0 \cdot x = 0$), istalgan son ildiz — ildizlar cheksiz ko'p;
\item $a = 0$, $b \ne 0$ bo'lsa ($0 \cdot x = b$), ildizga ega emas.
\end{itemize}
\end{theorem}
\begin{proof}
$a \ne 0$ bo'lsa, ikki qismni $a$ ga bo'lamiz — bu teng kuchli almashtirish: $x = \frac{b}{a}$. $a = 0$ bo'lsa, chap qism istalgan $x$ da $0$ ga teng; tenglik $b = 0$ bo'lgandagina bajariladi.
\end{proof}`,
      steps: [
        {
          say: r`Endi aniq ta'rif. a iks teng b ko'rinishidagi tenglama bir noma'lumli chiziqli tenglama deyiladi. Iks — noma'lum, a va b — berilgan sonlar. Har qanday chiziqli tenglamani almashtirishlar bilan shu ko'rinishga keltiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Chiziqli tenglama', color: BLUE },
            { type: 'formula', latex: r`ax = b` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Qaysi almashtirishlar ildizlarni o'zgartirmaydi? Ikkitasi: ikki tomonga bir xil son qo'shish yoki ayirish, va ikki tomonni noldan farqli bir xil songa ko'paytirish yoki bo'lish. Diqqat: nolga ko'paytirish mumkin emas — unda istalgan tenglama nol teng nolga aylanib qoladi!`,
          board: [
            { type: 'write', text: 'Teng kuchli almashtirishlar:', color: BLUE },
            { type: 'write', text: "1) ikki tomonga bir xil son qo'shish" },
            { type: 'write', text: r`2) ikki tomonni $k \ne 0$ ga ko'paytirish` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi asosiy savol: chiziqli tenglamaning nechta ildizi bo'ladi? Agar a noldan farqli bo'lsa, ikki tomonni a ga bo'lamiz va yagona ildiz b bo'lingan a ni olamiz. Agar a nolga teng bo'lsa, chap tomon doim nol. Unda b ham nol bo'lsa — istalgan son ildiz; b noldan farqli bo'lsa — birorta ham ildiz yo'q.`,
          board: [
            { type: 'write', text: r`$a \ne 0$: $\ x = \frac{b}{a}$ — bitta ildiz`, color: GREEN },
            { type: 'write', text: r`$a = 0,\ b = 0$: $\ 0 \cdot x = 0$ — cheksiz ko'p` },
            {
              type: 'write',
              text: r`$a = 0,\ b \ne 0$: $\ 0 \cdot x = b$ — ildiz yo'q`,
              color: RED,
            },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Bir misolda ko'ramiz. Ikki iks qo'shuv uch teng ikki iks qo'shuv besh. Iksli hadlarni chapga yig'sak, ular yo'qolib ketadi. Nima deb o'ylaysiz, bu tenglamaning nechta ildizi bor?`,
          board: [
            { type: 'write', text: r`$2x + 3 = 2x + 5$` },
            { type: 'write', text: r`$2x - 2x = 5 - 3$` },
            { type: 'write', text: r`$0 \cdot x = 2$`, color: RED },
          ],
          check: {
            question: r`$2x + 3 = 2x + 5$ tenglama nechta ildizga ega?`,
            choices: ['Bitta: $x = 0$', 'Ildizi yo‘q', 'Cheksiz ko‘p', 'Bitta: $x = 2$'],
            answerIndex: 1,
            explanation: r`$0 \cdot x = 2$: chap tomon doim $0$, u $2$ ga teng bo'la olmaydi. Ildiz yo'q.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[yechish algoritmi]
\begin{enumerate}
\item Qavslarni oching (oldida minus bo'lsa, ichidagi hamma ishoralar o'zgaradi).
\item Kasrlar bo'lsa, ikki qismni maxrajlarning EKUKiga ko'paytiring.
\item Noma'lumli hadlarni bir tomonga, sonlarni ikkinchi tomonga o'tkazing (ishora o'zgaradi).
\item O'xshash hadlarni ixchamlang: $ax = b$.
\item $a \ne 0$ bo'lsa, $x = \frac{b}{a}$; $a = 0$ bo'lsa, teoremadagi hollarni qarang.
\item Ildizni dastlabki tenglamaga qo'yib tekshiring.
\end{enumerate}
\end{rule}
\begin{example}
$3(x - 2) = 5 - (x + 3)$.
\end{example}
\begin{solution}
$3x - 6 = 5 - x - 3$, $\ 3x - 6 = 2 - x$, $\ 3x + x = 2 + 6$, $\ 4x = 8$, $\ x = 2$. Tekshiruv: $3 \cdot 0 = 0$, $\ 5 - 5 = 0$.
\end{solution}`,
      steps: [
        {
          say: r`Endi har qanday chiziqli tenglamani yechish uchun olti qadamli reja. Qavslar, kasrlar, ko'chirish, ixchamlash, bo'lish va albatta tekshirish. Bu tartibni yodlab oling — u sizni ko'p xatolardan saqlaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Algoritm', color: BLUE },
            { type: 'write', text: '1) Qavslarni ochish' },
            { type: 'write', text: '2) Maxrajlardan qutulish (EKUK ga ko‘paytirish)' },
            { type: 'write', text: "3) Hadlarni ko'chirish — ishora almashadi" },
            { type: 'write', text: r`4) Ixchamlash: $ax = b$` },
            { type: 'write', text: r`5) $x = \frac{b}{a}$ $\quad$ 6) Tekshirish` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: uch karra iks ayiruv ikki teng besh ayiruv qavs ichida iks qo'shuv uch. Qavs oldida minus turibdi — ichidagi ikkala ishora o'zgaradi. Keyin iksli hadlarni chapga, sonlarni o'ngga o'tkazamiz. To'rt iks teng sakkiz, iks teng ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3(x - 2) = 5 - (x + 3)$`, color: BLUE },
            { type: 'write', text: r`$3x - 6 = 5 - x - 3$` },
            { type: 'write', text: r`$3x + x = 2 + 6$` },
            { type: 'write', text: r`$4x = 8$, $\ x = 2$`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $3 \cdot 0 = 0$, $\ 5 - 5 = 0$ ✓` },
          ],
        },
        {
          say: r`Endi o'zingiz algoritm bo'yicha yeching: ikki karra qavs ichida iks qo'shuv bir teng iks qo'shuv yetti. Javobni tekshirishni unutmang!`,
          board: [{ type: 'write', text: r`$2(x + 1) = x + 7$`, color: RED }],
          check: {
            question: r`$2(x + 1) = x + 7$ tenglamaning ildizi qaysi?`,
            choices: ['$x = 6$', '$x = 8$', '$x = 5$', r`$x = \frac{8}{3}$`],
            answerIndex: 2,
            explanation: r`$2x + 2 = x + 7$, $x = 5$. Tekshiruv: $2 \cdot 6 = 12$, $5 + 7 = 12$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$7x - 3 = 4x + 12$.
\end{example}
\begin{solution}
$7x - 4x = 12 + 3$, $\ 3x = 15$, $\ x = 5$.
\end{solution}
\begin{example}
$\frac{x+3}{4} - \frac{x-1}{6} = 1$.
\end{example}
\begin{solution}
$\text{EKUK}(4; 6) = 12$. Ikki qismni $12$ ga ko'paytiramiz: $3(x + 3) - 2(x - 1) = 12$, $\ 3x + 9 - 2x + 2 = 12$, $\ x + 11 = 12$, $\ x = 1$.
\end{solution}
\begin{example}
$0{,}2(x - 5) = 0{,}5x - 4$.
\end{example}
\begin{solution}
$0{,}2x - 1 = 0{,}5x - 4$, $\ -0{,}3x = -3$, $\ x = 10$. (Yoki avval ikki qismni $10$ ga ko'paytirish mumkin: $2(x - 5) = 5x - 40$.)
\end{solution}
\begin{example}
Ketma-ket kelgan uchta natural sonning yig'indisi $87$. Bu sonlarni toping.
\end{example}
\begin{solution}
Sonlar $x$, $x + 1$, $x + 2$: $\ 3x + 3 = 87$, $\ 3x = 84$, $\ x = 28$. Javob: $28$, $29$, $30$.
\end{solution}
\begin{example}[imtihon darajasi]
$a$ ning qanday qiymatida $(a - 2)x = a^2 - 4$ tenglama cheksiz ko'p ildizga ega?
\end{example}
\begin{solution}
Cheksiz ko'p ildiz uchun $a - 2 = 0$ va $a^2 - 4 = 0$ bo'lishi kerak. Birinchisidan $a = 2$, u holda $a^2 - 4 = 0$ ham bajariladi. $a = -2$ da esa $-4x = 0$, $x = 0$ — bitta ildiz. Javob: $a = 2$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi oddiy: yetti iks ayiruv uch teng to'rt iks qo'shuv o'n ikki. To'rt iksni chapga — minus bilan, minus uchni o'ngga — plyus bilan o'tkazamiz. Uch iks teng o'n besh, iks teng besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $7x - 3 = 4x + 12$`, color: BLUE },
            { type: 'write', text: r`$7x - 4x = 12 + 3$` },
            { type: 'write', text: r`$3x = 15$, $\ x = 5$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — kasrli tenglama, darsning boshida ko'rgan o'sha qo'rqinchli tenglama. Maxrajlar 4 va 6, EKUK — 12. Ikki tomonni 12 ga ko'paytiramiz. Diqqat: ikkinchi kasr oldida minus bor, shuning uchun qavsni ochganda minus ikki karra minus bir — plyus ikki bo'ladi.`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{x+3}{4} - \frac{x-1}{6} = 1$ $\quad | \cdot 12$`,
              color: BLUE,
            },
            { type: 'write', text: r`$3(x + 3) - 2(x - 1) = 12$` },
            { type: 'write', text: r`$3x + 9 - 2x + 2 = 12$` },
            { type: 'write', text: r`$x + 11 = 12$, $\ x = 1$`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $\frac{4}{4} - \frac{0}{6} = 1$ ✓` },
          ],
        },
        {
          say: r`Uchinchisi — o'nli kasrlar bilan. Nol butun ikki karra qavs ichida iks ayiruv besh teng nol butun besh iks ayiruv to'rt. Qavsni oching va o'zingiz oxirigacha yeching.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $0{,}2(x - 5) = 0{,}5x - 4$`, color: BLUE },
            { type: 'write', text: r`$0{,}2x - 1 = 0{,}5x - 4$` },
          ],
          check: {
            question: r`$0{,}2(x - 5) = 0{,}5x - 4$ tenglamaning ildizi qaysi?`,
            choices: ['$x = -10$', '$x = 1$', '$x = 10$', '$x = 3$'],
            answerIndex: 2,
            explanation: r`$0{,}2x - 0{,}5x = -4 + 1$, $\ -0{,}3x = -3$, $\ x = 10$. Tekshiruv: $0{,}2 \cdot 5 = 1$, $5 - 4 = 1$.`,
          },
        },
        {
          say: r`To'rtinchisi — matnli masala. Ketma-ket uchta natural sonning yig'indisi 87. Kichigini iks desak, keyingilari iks qo'shuv bir va iks qo'shuv ikki. Tenglama: uch iks qo'shuv uch teng 87. Daftar masalasi ham xuddi shunday yechiladi: uch iks teng to'qqiz ming, iks — uch ming so'm.`,
          board: [
            { type: 'write', text: r`4) $x + (x + 1) + (x + 2) = 87$`, color: BLUE },
            { type: 'write', text: r`$3x + 3 = 87$, $\ 3x = 84$, $\ x = 28$` },
            { type: 'write', text: r`Javob: $28,\ 29,\ 30$`, color: GREEN },
            { type: 'write', text: r`Daftar: $3x = 9\,000$, $\ x = 3\,000$ so'm` },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala — parametr bilan. a ning qanday qiymatida a ayiruv ikki karra iks teng a kvadrat ayiruv to'rt tenglama cheksiz ko'p ildizga ega? Teoremamizni eslang: buning uchun iks oldidagi koeffitsiyent ham, o'ng tomon ham nol bo'lishi kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $(a - 2)x = a^2 - 4$`, color: BLUE },
            { type: 'write', text: r`Cheksiz ko'p: $\ a - 2 = 0$ va $a^2 - 4 = 0$` },
            { type: 'write', text: r`$a = -2$: $\ -4x = 0$, $\ x = 0$ — bitta ildiz` },
          ],
          check: {
            question: r`$a$ ning qanday qiymatida $(a - 2)x = a^2 - 4$ cheksiz ko'p ildizga ega?`,
            choices: ['$a = -2$', '$a = 2$', r`$a = \pm 2$`, "Bunday $a$ yo'q"],
            answerIndex: 1,
            explanation: r`$a = 2$ da $0 \cdot x = 0$ — istalgan son ildiz. $a = -2$ da $-4x = 0$ — faqat $x = 0$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Hadni ko'chirganda ishorani o'zgartirmaslik: $5x - 3 = 2x + 9 \Rightarrow 5x - 2x = 9 - 3$ \emph{noto'g'ri}. To'g'risi: $3x = 9 + 3 = 12$, $x = 4$.
\end{remark}
\begin{remark}[2-xato]
Kasr oldidagi minusni faqat birinchi hadga tatbiq qilish: $\frac{x-1}{2} - \frac{x+1}{3} = 1 \Rightarrow 3(x - 1) - 2x + 2 = 6$ \emph{noto'g'ri}. Kasr surati qavsga olinadi: $3(x - 1) - 2(x + 1) = 6$, $\ x - 5 = 6$, $\ x = 11$.
\end{remark}
\begin{remark}[3-xato]
$0 \cdot x = 5$ tenglamani «$x = 0$» yoki «$x = 5$» deb yechish. Nolga bo'lib bo'lmaydi: bu tenglamaning ildizi yo'q.
\end{remark}`,
      steps: [
        {
          say: r`Endi eng ko'p uchraydigan xatolar. Birinchisi — ishorani unutish. Besh iks ayiruv uch teng ikki iks qo'shuv to'qqiz. Minus uchni o'ngga o'tkazganda u plyus uch bo'lishi kerak. Ko'pchilik to'qqiz ayiruv uch deb yozadi va noto'g'ri javob oladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$5x - 3 = 2x + 9$`, color: BLUE },
            { type: 'write', text: r`$3x = 9 - 3$ ✗`, color: RED },
            { type: 'write', text: r`$3x = 9 + 3 = 12$, $\ x = 4$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — kasr oldidagi minus. Kasr chizig'i qavs vazifasini bajaradi: minus butun suratga tegishli. Uchinchi xato: nol karra iks teng besh tenglamani «iks teng nol» deb yozish. Nolga bo'lib bo'lmaydi — bu tenglamaning ildizi yo'q.`,
          board: [
            {
              type: 'write',
              text: r`$-\frac{x+1}{3} \to -2x + 2$ ✗ $\quad -2(x + 1)$ ✓`,
              color: RED,
            },
            { type: 'write', text: 'Kasr chizig‘i — qavs!', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$0 \cdot x = 5$: «$x = 0$» ✗, ildiz yo'q ✓` },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks ayiruv bir bo'lingan ikki ayiruv iks qo'shuv bir bo'lingan uch teng bir. Kasr oldidagi minusga e'tibor bering! Ildiz nechaga teng?`,
          board: [{ type: 'write', text: r`$\frac{x-1}{2} - \frac{x+1}{3} = 1$`, color: RED }],
          check: {
            question: r`$\frac{x-1}{2} - \frac{x+1}{3} = 1$ tenglamaning ildizi qaysi?`,
            choices: ['$x = 7$', '$x = 11$', '$x = 1$', '$x = -1$'],
            answerIndex: 1,
            explanation: r`$3(x - 1) - 2(x + 1) = 6$, $\ 3x - 3 - 2x - 2 = 6$, $\ x = 11$. Tekshiruv: $5 - 4 = 1$. ($x = 7$ — minusni unutganda chiqadigan xato javob.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Chiziqli tenglama: $ax = b$.
\item Teng kuchli almashtirishlar: ikki qismga bir xil son qo'shish; ikki qismni noldan farqli songa ko'paytirish.
\item $a \ne 0$: yagona ildiz $x = \frac{b}{a}$; $\ a = 0, b = 0$: cheksiz ko'p; $\ a = 0, b \ne 0$: ildiz yo'q.
\item Algoritm: qavslar $\to$ maxrajlar $\to$ ko'chirish $\to$ ixchamlash $\to$ bo'lish $\to$ tekshirish.
\end{itemize}
\textbf{Keyingi mavzular:} chiziqli funksiya $y = kx + b$, ikki noma'lumli tenglamalar sistemasi, tengsizliklar va 8-sinfda kvadrat tenglamalar — ularning hammasi oxir-oqibat chiziqli tenglamaga keltiriladi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Chiziqli tenglamani teng kuchli almashtirishlar bilan a iks teng b ko'rinishga keltiramiz. a noldan farqli bo'lsa — bitta ildiz, a nol bo'lsa — yo ildiz yo'q, yo cheksiz ko'p. Va har doim tekshiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`ax = b \ \Rightarrow\ x = \frac{b}{a}\quad (a \ne 0)` },
            { type: 'write', text: r`$a = 0$: ildiz yo'q yoki cheksiz ko'p` },
            { type: 'write', text: "Ko'chirishda ishora almashadi!", color: RED },
          ],
        },
        {
          say: r`Bu usul keyingi barcha mavzularda kerak bo'ladi: chiziqli funksiya, tenglamalar sistemasi, tengsizliklar, hatto kvadrat tenglamalar ham oxir-oqibat chiziqli tenglamalarga keltiriladi. Mashqlarda har bir qadamni alohida qatorda yozing. Omad!`,
          board: [
            { type: 'write', text: r`Keyin: $y = kx + b$, sistemalar, tengsizliklar` },
            { type: 'write', text: 'Har qadam — alohida qator', color: GREEN },
          ],
        },
      ],
    },
  ],
};
