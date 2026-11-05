import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 7-sinf. Tushuncha darsi: natural ko'rsatkichli daraja xossalari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s7',
  conceptId: 'g7-power-props',
  locale: 'uz',
  grade: 7,
  plan: {
    title: "Natural ko'rsatkichli daraja xossalari",
    objectives: [
      "Daraja ta'rifini va manfiy asosli daraja ishorasini qo'llaydi",
      "Ko'paytma, bo'linma, darajaning darajasi xossalarini isbotlaydi",
      'Sonlarni bir asosga keltirib, ifodalarni hisoblaydi',
      'Umumiy darajani qavsdan chiqaradi va darajalarni taqqoslaydi',
    ],
    prerequisites: [
      "Ko'paytirish, amallar tartibi",
      'Musbat va manfiy sonlar ustida amallar',
      'Birhad tushunchasi',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: daraja nima?',
        goal: "Daraja ta'rifini, asos va ko'rsatkichni, manfiy asos ishorasini yangilash",
        keyPoints: ['2⁵ = 2·2·2·2·2 = 32', '(−2)⁴ = 16, (−2)³ = −8'],
        exampleIdeas: ['(−3)³ = −27'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Megabaytda nechta bayt?',
        goal: "Katta darajalar bilan qisqa hisoblash zaruratini ko'rsatish",
        keyPoints: ['1 KB = 2¹⁰ bayt, 1 MB = 2¹⁰ KB', 'Yigirmata ikkini ko‘paytiramizmi?'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Ko'paytuvchilarni sanaymiz",
        goal: "Ko'paytuvchilarni yoyib yozish orqali xossalarni payqash",
        keyPoints: ['2³·2² = 2⁵', '3⁵ : 3² = 3³', '(a²)³ = a⁶'],
        exampleIdeas: ['a⁴·a⁵ = a⁹'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Daraja xossalari va ularning isboti',
        goal: 'Beshta xossani isbotlash va a⁰ = 1 ni asoslash',
        keyPoints: [
          'aᵐ·aⁿ = aᵐ⁺ⁿ',
          'aᵐ : aⁿ = aᵐ⁻ⁿ (a ≠ 0, m > n)',
          '(aᵐ)ⁿ = aᵐⁿ',
          '(ab)ⁿ = aⁿbⁿ, (a/b)ⁿ = aⁿ/bⁿ',
          'a⁰ = 1 (a ≠ 0)',
        ],
        exampleIdeas: ['(2x³)⁴ = 16x¹²'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Bir asosga keltirish',
        goal: '4, 8, 9, 27, 25 kabi sonlarni tub asos darajasi qilib yozish',
        keyPoints: ['4 = 2², 8 = 2³, 16 = 2⁴', '9 = 3², 27 = 3³', '8²·4³ = 2⁶·2⁶ = 2¹²'],
        exampleIdeas: ['27² : 9² = 9'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Megabayt → harfli ifoda → sonli kasr → qavsdan chiqarish → taqqoslash',
        keyPoints: [
          '2¹⁰·2¹⁰',
          '(x³)⁴·x² : x¹⁰',
          '4³·8² / 2⁹',
          '(3¹² − 3¹⁰) : (8·3⁹)',
          '2³⁰ va 3²⁰',
        ],
        exampleIdeas: ['2²⁰ = 1 048 576', 'x⁴', '8', '3', '3²⁰ katta'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'rsatkichlarni ko'paytirish, turli asoslar, yig'indining darajasi, −2⁴",
        keyPoints: ['a³·a⁴ ≠ a¹²', '2³·3² ≠ 6⁵', '(a + b)² ≠ a² + b²', '2⁴ + 2⁴ ≠ 2⁸'],
        exampleIdeas: ['Qaysi tenglik to‘g‘ri?'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Xossalarni jamlash',
        keyPoints: [
          "Bir xil asosli darajalarni ko'paytirishda ko'rsatkichlar qo'shiladi.",
          'Darajaning darajasida ko‘rsatkichlar ko‘paytiriladi.',
          "Xossalar faqat ko'paytma va bo'linma uchun, yig'indi uchun emas.",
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
\[ a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ ta}}, \qquad a^1 = a. \]
$a$ — \textbf{asos}, $n$ — \textbf{daraja ko'rsatkichi}.
\end{definition}
Masalan, $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$. Manfiy asosning juft darajasi musbat, toq darajasi manfiy: $(-2)^4 = 16$, $\ (-2)^3 = -8$.`,
      steps: [
        {
          say: r`Salom! Bugun darajalar bilan tez va xatosiz hisoblash sirlarini o'rganamiz. Avval eslaylik: ikkining beshinchi darajasi — beshta ikkining ko'paytmasi, o'ttiz ikki. Ikki — asos, besh — ko'rsatkich. Ko'rsatkich nechta bir xil ko'paytuvchi borligini aytadi.`,
          board: [
            { type: 'write', text: 'Daraja', color: BLUE },
            {
              type: 'formula',
              latex: r`a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n \text{ ta}}`,
            },
            { type: 'write', text: r`$2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$` },
            { type: 'write', text: r`$a$ — asos, $\ n$ — ko'rsatkich` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Manfiy asosga e'tibor bering. Minus ikkining to'rtinchi darajasi: to'rtta minus — juft, ular juft-juft bo'lib plyusga aylanadi, javob o'n olti. Minus ikkining kubi: uchta minus — toq, javob minus sakkiz.`,
          board: [
            { type: 'write', text: r`$(-2)^4 = 16$ — juft ko'rsatkich`, color: GREEN },
            { type: 'write', text: r`$(-2)^3 = -8$ — toq ko'rsatkich`, color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Minus uchning kubi nechaga teng? Avval ishorani aniqlang, keyin modulni hisoblang.`,
          board: [{ type: 'write', text: r`$(-3)^3 = \ ?$`, color: RED }],
          check: {
            question: r`$(-3)^3$ nimaga teng?`,
            choices: ['$27$', '$-27$', '$-9$', '$9$'],
            answerIndex: 1,
            explanation: r`$(-3)\cdot(-3)\cdot(-3)$: uchta minus — toq, natija manfiy; $3^3 = 27$. Javob $-27$. $\ -9$ — asosni ko'rsatkichga ko'paytirish xatosi.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Kompyuter xotirasida $1$ kilobayt $= 2^{10}$ bayt, $1$ megabayt $= 2^{10}$ kilobayt. $1$ megabaytda necha bayt bor?
\end{example}
Javob $2^{10} \cdot 2^{10}$ — yigirmata ikkining ko'paytmasi. Ularni birma-bir ko'paytirish uzoq va xato qilish oson. Darajalar bilan qisqa hisoblash uchun ularning xossalarini bilish kerak.`,
      steps: [
        {
          say: r`Endi hayotiy savol. Kompyuterda bir kilobayt — ikkining o'ninchi darajasi bayt, bir megabayt esa ikkining o'ninchi darajasi kilobayt. Bir megabaytda necha bayt bor? Javob — ikkining o'ninchi darajasini ikkining o'ninchi darajasiga ko'paytirish.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1$ KB $= 2^{10}$ bayt`, color: BLUE },
            { type: 'write', text: r`$1$ MB $= 2^{10}$ KB`, color: BLUE },
            { type: 'write', text: r`$1$ MB $= 2^{10} \cdot 2^{10}$ bayt $= \ ?$`, color: RED },
          ],
        },
        {
          say: r`Yigirmata ikkini birma-bir ko'paytirasizmi? Bu uzoq va xato qilish oson. Darajalar bilan aynan shunday ishlar uchun maxsus xossalar bor. Ularni bilsangiz, bunday hisob bir qatorda bajariladi. Bugun ularni kashf qilamiz va isbotlaymiz.`,
          board: [
            {
              type: 'write',
              text: r`$2 \cdot 2 \cdot 2 \cdot \ldots \cdot 2$ — $20$ marta?`,
              color: RED,
            },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Qisqa yo‘l bormi?' },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Darajalarni ko'paytuvchilarga yoyib yozamiz va ko'paytuvchilarni sanaymiz:
\begin{itemize}
\item $2^3 \cdot 2^2 = (2 \cdot 2 \cdot 2) \cdot (2 \cdot 2) = 2^5$ — $3 + 2 = 5$ ta ikki.
\item $3^5 : 3^2 = \frac{3 \cdot 3 \cdot 3 \cdot 3 \cdot 3}{3 \cdot 3} = 3^3$ — $5 - 2 = 3$ ta uch qoldi.
\item $(a^2)^3 = a^2 \cdot a^2 \cdot a^2 = a^6$ — $3$ guruh, har birida $2$ ta: $2 \cdot 3 = 6$.
\end{itemize}`,
      steps: [
        {
          say: r`Keling, qonuniyatni o'zimiz topamiz. Ikkining kubini ikkining kvadratiga ko'paytiramiz. Har birini yoyib yozaman: uchta ikki va yana ikkita ikki. Jami beshta ikki — ikkining beshinchi darajasi. Ko'rsatkichlar qo'shildi: uch qo'shuv ikki — besh.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`2^3 \cdot 2^2 = (2 \cdot 2 \cdot 2) \cdot (2 \cdot 2) = 2^5`,
            },
            { type: 'write', text: r`$3 + 2 = 5$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi bo'lish: uchning beshinchi darajasini uchning kvadratiga bo'lamiz. Kasr qilib yozsak, suratda beshta uch, maxrajda ikkita. Ikkitasi qisqaradi — uchta qoladi. Ko'rsatkichlar ayirildi. Darajaning darajasi esa: a kvadratning kubi — uchta a kvadrat, har birida ikkitadan a, jami oltita. Ko'rsatkichlar ko'paytirildi.`,
          board: [
            {
              type: 'formula',
              latex: r`3^5 : 3^2 = \frac{3 \cdot 3 \cdot 3 \cdot \cancel{3} \cdot \cancel{3}}{\cancel{3} \cdot \cancel{3}} = 3^3`,
            },
            { type: 'write', text: r`$5 - 2 = 3$`, color: GREEN },
            { type: 'formula', latex: r`(a^2)^3 = a^2 \cdot a^2 \cdot a^2 = a^6` },
            { type: 'write', text: r`$2 \cdot 3 = 6$`, color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz. a ning to'rtinchi darajasini a ning beshinchi darajasiga ko'paytiring. Jami nechta a ko'paytuvchi bo'ladi?`,
          board: [{ type: 'write', text: r`$a^4 \cdot a^5 = \ ?$`, color: RED }],
          check: {
            question: r`$a^4 \cdot a^5$ nimaga teng?`,
            choices: [r`$a^{20}$`, r`$a^9$`, r`$2a^9$`, r`$a^{45}$`],
            answerIndex: 1,
            explanation: r`To'rtta va beshta $a$ — jami $9$ ta: $a^{4+5} = a^9$. $\ a^{20}$ — ko'rsatkichlarni ko'paytirish xatosi.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{theorem}[daraja xossalari]
Istalgan $a$, $b$ sonlar va $m$, $n$ natural sonlar uchun:
\begin{enumerate}
\item $a^m \cdot a^n = a^{m+n}$;
\item $a^m : a^n = a^{m-n}$ \ ($a \ne 0$, $m > n$);
\item $(a^m)^n = a^{mn}$;
\item $(ab)^n = a^n b^n$, $\ \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$ \ ($b \ne 0$).
\end{enumerate}
\end{theorem}
\begin{proof}
1) $a^m \cdot a^n$ — avval $m$ ta, keyin $n$ ta $a$; jami $m + n$ ta $a$ ning ko'paytmasi, ya'ni $a^{m+n}$.

2) 1-xossa bo'yicha $a^{m-n} \cdot a^n = a^{m-n+n} = a^m$. Demak, $a^m$ ni $a^n$ ga bo'lganda $a^{m-n}$ chiqadi.

3) $(a^m)^n = \underbrace{a^m \cdot \ldots \cdot a^m}_{n \text{ ta}} = a^{m + m + \ldots + m} = a^{mn}$.

4) $(ab)^n = (ab)(ab)\ldots(ab)$; o'rin almashtirish va guruhlash qonunlari bo'yicha barcha $a$ larni va barcha $b$ larni yonma-yon yig'amiz: $a^n b^n$. Bo'linma uchun ham xuddi shunday.
\end{proof}
\begin{definition}
$a \ne 0$ bo'lsa, $a^0 = 1$. Sababi: 2-xossa $m = n$ da ham saqlanishi uchun $a^n : a^n = 1$ bo'lishi kerak, ya'ni $a^{n-n} = a^0 = 1$.
\end{definition}`,
      steps: [
        {
          say: r`Endi kashfiyotlarimizni teorema qilib yozamiz. Birinchi xossa: bir xil asosli darajalarni ko'paytirishda ko'rsatkichlar qo'shiladi. Isboti — sanash: avval m ta a, keyin n ta a, jami m qo'shuv n ta. Ikkinchi xossa: bo'lishda ko'rsatkichlar ayiriladi. Isbot: a ning m ayiruv n darajasini a ning n darajasiga ko'paytirsak, a ning m darajasi chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Daraja xossalari', color: BLUE },
            { type: 'formula', latex: r`a^m \cdot a^n = a^{m+n}` },
            { type: 'formula', latex: r`a^m : a^n = a^{m-n} \quad (a \ne 0,\ m > n)` },
            { type: 'write', text: r`Isbot: $a^{m-n} \cdot a^n = a^m$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Uchinchi xossa: darajani darajaga ko'tarishda ko'rsatkichlar ko'paytiriladi — n ta guruh, har birida m tadan a. To'rtinchi xossa: ko'paytmaning darajasi — darajalar ko'paytmasi. a b ni n marta ko'paytirsak, o'rin almashtirish qonuni bilan hamma a larni bir joyga, hamma b larni boshqa joyga yig'amiz.`,
          board: [
            { type: 'formula', latex: r`(a^m)^n = a^{mn}` },
            {
              type: 'formula',
              latex: r`(ab)^n = a^n b^n, \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: r`$(ab)^3 = ab \cdot ab \cdot ab = a^3 b^3$` },
          ],
        },
        {
          say: r`Nol ko'rsatkich haqida ham bilib qo'ying. Biror sonni o'ziga bo'lsak, bir chiqadi. Ikkinchi xossa bu holda ham ishlashi uchun a ning nolinchi darajasi birga teng deb kelishilgan. Faqat a noldan farqli bo'lishi shart.`,
          board: [
            { type: 'formula', latex: r`a^n : a^n = a^0 = 1 \quad (a \ne 0)` },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$5^0 = 1$, $\ (-7)^0 = 1$` },
          ],
        },
        {
          say: r`Endi siz: ikki iks kubni to'rtinchi darajaga ko'taring. Ko'paytmaning darajasi xossasini qo'llang: ikkini ham, iks kubni ham to'rtinchi darajaga ko'tarasiz.`,
          board: [{ type: 'write', text: r`$(2x^3)^4 = \ ?$`, color: RED }],
          check: {
            question: r`$(2x^3)^4$ nimaga teng?`,
            choices: [r`$8x^{12}$`, r`$16x^7$`, r`$16x^{12}$`, r`$2x^{12}$`],
            answerIndex: 2,
            explanation: r`$(2x^3)^4 = 2^4 \cdot (x^3)^4 = 16x^{12}$. $\ 8x^{12}$ — $2^4$ o'rniga $2 \cdot 4$; $\ 2x^{12}$ — koeffitsiyentni darajaga ko'tarmaslik.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[bir asosga keltirish]
Xossalar bir xil asosli darajalarga qo'llanadi. Asoslar har xil bo'lsa, ularni bitta tub son darajasi qilib yozamiz:
\[ 4 = 2^2,\ \ 8 = 2^3,\ \ 16 = 2^4,\ \ 32 = 2^5;\qquad 9 = 3^2,\ \ 27 = 3^3,\ \ 81 = 3^4;\qquad 25 = 5^2,\ \ 125 = 5^3. \]
\end{rule}
Masalan, $8^2 \cdot 4^3 = (2^3)^2 \cdot (2^2)^3 = 2^6 \cdot 2^6 = 2^{12}$.`,
      steps: [
        {
          say: r`Endi asosiy usul. Xossalar faqat bir xil asosli darajalar uchun ishlaydi. Asoslar har xil bo'lsa, ularni bitta asosga keltiramiz. Buning uchun bu jadvalni yoddan bilish kerak: to'rt — ikki kvadrat, sakkiz — ikki kub, o'n olti — ikkining to'rtinchi darajasi; to'qqiz — uch kvadrat, yigirma yetti — uch kub.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Bir asosga keltirish', color: BLUE },
            { type: 'write', text: r`$4 = 2^2$, $\ 8 = 2^3$, $\ 16 = 2^4$, $\ 32 = 2^5$` },
            { type: 'write', text: r`$9 = 3^2$, $\ 27 = 3^3$, $\ 81 = 3^4$` },
            { type: 'write', text: r`$25 = 5^2$, $\ 125 = 5^3$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Masalan, sakkiz kvadrat karra to'rt kub. Sakkizni ikki kub, to'rtni ikki kvadrat deb yozamiz. Darajaning darajasi: ikkining oltinchi darajasi va yana ikkining oltinchi darajasi. Ko'paytirsak, ko'rsatkichlar qo'shiladi — ikkining o'n ikkinchi darajasi.`,
          board: [
            {
              type: 'formula',
              latex: r`8^2 \cdot 4^3 = (2^3)^2 \cdot (2^2)^3 = 2^6 \cdot 2^6 = 2^{12}`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz: yigirma yetti kvadratni to'qqiz kvadratga bo'ling. Ikkalasini uchning darajasi qilib yozing, keyin ko'rsatkichlarni ayiring.`,
          board: [{ type: 'write', text: r`$27^2 : 9^2 = \ ?$`, color: RED }],
          check: {
            question: r`$27^2 : 9^2$ nimaga teng?`,
            choices: ['$3$', '$9$', '$81$', '$27$'],
            answerIndex: 1,
            explanation: r`$27^2 = (3^3)^2 = 3^6$, $\ 9^2 = (3^2)^2 = 3^4$; $\ 3^6 : 3^4 = 3^2 = 9$. Tekshiruv: $729 : 81 = 9$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$1$ megabaytda necha bayt bor ($1$ KB $= 2^{10}$ bayt, $1$ MB $= 2^{10}$ KB)?
\end{example}
\begin{solution}
$2^{10} \cdot 2^{10} = 2^{20} = 1\,048\,576$ bayt.
\end{solution}
\begin{example}
Soddalashtiring: $(x^3)^4 \cdot x^2 : x^{10}$.
\end{example}
\begin{solution}
$x^{12} \cdot x^2 : x^{10} = x^{14} : x^{10} = x^4$.
\end{solution}
\begin{example}
Hisoblang: $\frac{4^3 \cdot 8^2}{2^9}$.
\end{example}
\begin{solution}
$\frac{2^6 \cdot 2^6}{2^9} = \frac{2^{12}}{2^9} = 2^3 = 8$.
\end{solution}
\begin{example}
Hisoblang: $(3^{12} - 3^{10}) : (8 \cdot 3^9)$.
\end{example}
\begin{solution}
Umumiy ko'paytuvchi $3^{10}$ ni qavsdan chiqaramiz: $3^{12} - 3^{10} = 3^{10}(3^2 - 1) = 8 \cdot 3^{10}$. $\ \frac{8 \cdot 3^{10}}{8 \cdot 3^9} = 3$.
\end{solution}
\begin{example}[imtihon darajasi]
Qaysi son katta: $2^{30}$ yoki $3^{20}$?
\end{example}
\begin{solution}
Ko'rsatkichlarni tenglashtiramiz: $2^{30} = (2^3)^{10} = 8^{10}$, $\ 3^{20} = (3^2)^{10} = 9^{10}$. $\ 8 < 9$, demak $8^{10} < 9^{10}$, ya'ni $2^{30} < 3^{20}$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi — darsning boshidagi megabayt. Ikkining o'ninchi darajasi karra ikkining o'ninchi darajasi — ko'rsatkichlar qo'shiladi, ikkining yigirmanchi darajasi. Bu bir million qirq sakkiz ming besh yuz yetmish olti bayt. Ikkinchisi — harfli ifoda: iks kubning to'rtinchi darajasi — iksning o'n ikkinchi darajasi; iks kvadratga ko'paytirsak — o'n to'rtinchi; iksning o'ninchi darajasiga bo'lsak — iksning to'rtinchi darajasi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $2^{10} \cdot 2^{10} = 2^{20} = 1\,048\,576$ bayt`,
              color: BLUE,
            },
            { type: 'write', text: r`2) $(x^3)^4 \cdot x^2 : x^{10}$`, color: BLUE },
            {
              type: 'write',
              text: r`$= x^{12} \cdot x^2 : x^{10} = x^{14 - 10} = x^4$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — sonli kasr: to'rt kub karra sakkiz kvadrat, bo'lingan ikkining to'qqizinchi darajasi. Hamma sonni ikkining darajasi qilib yozing va xossalarni qo'llang. Kalkulyator kerak emas!`,
          board: [{ type: 'formula', latex: r`3)\ \ \frac{4^3 \cdot 8^2}{2^9} = \ ?` }],
          check: {
            question: r`$\frac{4^3 \cdot 8^2}{2^9}$ nimaga teng?`,
            choices: ['$8$', '$2$', '$16$', '$4$'],
            answerIndex: 0,
            explanation: r`$4^3 = 2^6$, $\ 8^2 = 2^6$: $\ \frac{2^{12}}{2^9} = 2^3 = 8$.`,
          },
        },
        {
          say: r`To'rtinchisi — ayirma bor joyda xossalar to'g'ridan-to'g'ri ishlamaydi. Uchning o'n ikkinchi darajasidan uchning o'ninchi darajasini ayiramiz. Umumiy ko'paytuvchini — uchning o'ninchi darajasini — qavsdan chiqaramiz: qavsda to'qqiz ayiruv bir, sakkiz qoladi. Endi bo'lish oson: sakkizlar qisqaradi, uchning o'ninchi darajasini to'qqizinchi darajasiga bo'lsak — uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $(3^{12} - 3^{10}) : (8 \cdot 3^9)$`, color: BLUE },
            { type: 'write', text: r`$3^{12} - 3^{10} = 3^{10}(3^2 - 1) = 8 \cdot 3^{10}$` },
            { type: 'formula', latex: r`\frac{8 \cdot 3^{10}}{8 \cdot 3^9} = 3` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi savol: ikkining o'ttizinchi darajasi kattami yoki uchning yigirmanchi darajasi? Asoslar ham, ko'rsatkichlar ham har xil. Hiyla — ko'rsatkichlarni tenglashtirish: o'ttiz ham, yigirma ham o'nga bo'linadi. Ikkala sonni biror sonning o'ninchi darajasi qilib yozing.`,
          board: [
            { type: 'write', text: r`5) $2^{30}$ yoki $3^{20}$?`, color: BLUE },
            { type: 'write', text: r`$2^{30} = (2^3)^{10}$, $\ 3^{20} = (3^2)^{10}$` },
          ],
          check: {
            question: r`$2^{30}$ va $3^{20}$ ni taqqoslang:`,
            choices: [
              r`$2^{30} > 3^{20}$`,
              r`$2^{30} < 3^{20}$`,
              r`$2^{30} = 3^{20}$`,
              "Taqqoslab bo'lmaydi",
            ],
            answerIndex: 1,
            explanation: r`$2^{30} = 8^{10}$, $\ 3^{20} = 9^{10}$; $\ 8 < 9$, shuning uchun $2^{30} < 3^{20}$. Ko'rsatkich katta bo'lsa ham, son katta bo'lishi shart emas.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ko'paytirishda ko'rsatkichlarni ko'paytirish: «$a^3 \cdot a^4 = a^{12}$» \emph{noto'g'ri}. To'g'risi: $a^{3+4} = a^7$. Ko'rsatkichlar faqat $(a^3)^4 = a^{12}$ da ko'paytiriladi.
\end{remark}
\begin{remark}[2-xato]
Turli asosli darajalarni birlashtirish: «$2^3 \cdot 3^2 = 6^5$» \emph{noto'g'ri}. Xossalar bir xil asos yoki bir xil ko'rsatkich uchun: $2^3 \cdot 3^2 = 8 \cdot 9 = 72$; $\ 2^3 \cdot 3^3 = 6^3$ esa to'g'ri.
\end{remark}
\begin{remark}[3-xato]
Yig'indini hadlab darajaga ko'tarish: «$(a + b)^2 = a^2 + b^2$» \emph{noto'g'ri} ($(1 + 2)^2 = 9$, $\ 1 + 4 = 5$). Shuningdek «$2^4 + 2^4 = 2^8$» \emph{noto'g'ri}: $2^4 + 2^4 = 2 \cdot 2^4 = 2^5$.
\end{remark}
\begin{remark}[4-xato]
$-2^4 = -16$, chunki daraja faqat $2$ ga tegishli; $(-2)^4 = 16$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — ko'paytirishda ko'rsatkichlarni ko'paytirib yuborish. a kub karra a ning to'rtinchi darajasi — a ning yettinchi darajasi, o'n ikkinchi emas. Ikkinchisi — turli asoslarni birlashtirish: ikki kub karra uch kvadrat oltining beshinchi darajasi emas, yetmish ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$a^3 \cdot a^4 = a^{12}$ ✗ $\quad a^7$ ✓`, color: RED },
            {
              type: 'write',
              text: r`$2^3 \cdot 3^2 = 6^5$ ✗ $\quad 8 \cdot 9 = 72$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — xossalarni yig'indiga qo'llash. Xossalar faqat ko'paytma va bo'linma uchun! a qo'shuv b ning kvadrati a kvadrat qo'shuv b kvadrat emas. Ikkining to'rtinchi darajasi qo'shuv ikkining to'rtinchi darajasi — bu ikki karra ikkining to'rtinchi darajasi, ya'ni ikkining beshinchi darajasi, sakkizinchi emas.`,
          board: [
            { type: 'write', text: r`$(a + b)^2 \ne a^2 + b^2$`, color: RED },
            { type: 'write', text: r`$2^4 + 2^4 = 2 \cdot 2^4 = 2^5$`, color: GREEN },
            { type: 'write', text: "Xossalar — faqat ko'paytma va bo'linma uchun", color: BLUE },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. To'rtta tenglikdan faqat bittasi to'g'ri. Har birini xossalar bilan solishtiring.`,
          board: [{ type: 'write', text: 'Qaysi tenglik to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi tenglik to‘g‘ri?',
            choices: [
              r`$2^3 \cdot 2^4 = 2^{12}$`,
              r`$3^2 \cdot 3^3 = 9^5$`,
              r`$(5^2)^3 = 5^6$`,
              r`$2^4 + 2^4 = 2^8$`,
            ],
            answerIndex: 2,
            explanation: r`$(5^2)^3 = 5^{2 \cdot 3} = 5^6$ — to'g'ri. Qolganlari: $2^3 \cdot 2^4 = 2^7$; $\ 3^2 \cdot 3^3 = 3^5$; $\ 2^4 + 2^4 = 2^5$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $a^m \cdot a^n = a^{m+n}$, $\ a^m : a^n = a^{m-n}$, $\ (a^m)^n = a^{mn}$.
\item $(ab)^n = a^n b^n$, $\ \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$, $\ a^0 = 1$ ($a \ne 0$).
\item Har xil asoslarni bir asosga keltiramiz: $4 = 2^2$, $8 = 2^3$, $9 = 3^2$, $27 = 3^3$.
\item Ayirma va yig'indida umumiy darajani qavsdan chiqaramiz.
\item Darajalarni taqqoslashda asoslarni yoki ko'rsatkichlarni tenglashtiramiz.
\end{itemize}
\textbf{Keyingi mavzular:} birhadlar va ko'phadlar, qisqa ko'paytirish formulalari, butun ko'rsatkichli daraja.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Bir xil asosli darajalarni ko'paytirishda ko'rsatkichlar qo'shiladi, bo'lishda ayiriladi, darajani darajaga ko'tarishda ko'paytiriladi. Asoslar har xil bo'lsa, bir asosga keltiramiz. Va eng muhimi: xossalar yig'indi uchun ishlamaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`a^m a^n = a^{m+n},\quad a^m : a^n = a^{m-n},\quad (a^m)^n = a^{mn}`,
            },
            { type: 'formula', latex: r`(ab)^n = a^n b^n,\qquad a^0 = 1` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Daraja xossalari keyingi barcha mavzularda kerak bo'ladi: ko'phadlar, standart shakldagi sonlar, keyinchalik ko'rsatkichli funksiya va logarifmlar. Mashqlarda har safar o'zingizdan so'rang: asoslar bir xilmi? Ko'paytmami yoki yig'indimi? Omad!`,
          board: [
            { type: 'write', text: "Keyin: ko'phadlar, standart shakl" },
            { type: 'write', text: "Asos bir xilmi? Ko'paytmami?", color: GREEN },
          ],
        },
      ],
    },
  ],
};
