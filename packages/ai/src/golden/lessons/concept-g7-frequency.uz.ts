import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

/** 7-sinf. Tushuncha darsi: chastotalar jadvali, o'rta arifmetik, moda va mediana — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s5',
  conceptId: 'g7-frequency',
  locale: 'uz',
  grade: 7,
  plan: {
    title: "Chastotalar jadvali: o'rta qiymat, moda va mediana",
    objectives: [
      "Ma'lumotlar qatoridan chastotalar jadvali va ustunli diagramma tuza oladi",
      "O'rta arifmetikni chastotalar jadvali bo'yicha hisoblay oladi",
      'Moda va medianani topa oladi (juft va toq sondagi ma’lumotlar uchun)',
      "Qaysi o'rta qiymat ma'lumotni yaxshiroq tavsiflashini tushuntira oladi",
      "Noma'lum chastota yoki qiymatni o'rta arifmetik bo'yicha topa oladi",
    ],
    prerequisites: ["O'rta arifmetik", 'Sonlarni tartiblash', 'Foiz va ulush', 'Ustunli diagramma'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: o'rta arifmetik",
        goal: "O'rta arifmetikni yangilash",
        keyPoints: ['(4 + 6 + 8) : 3 = 6', 'Yig‘indi : sonlar soni'],
        exampleIdeas: ['2, 5, 8, 9 → 6'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: '«O‘rtacha maosh — 7 million»',
        goal: "O'rta arifmetik har doim ham «odatdagi» qiymatni ko'rsatmasligini ko'rsatish",
        keyPoints: ['Maoshlar 2, 3, 3, 3, 4 va 27 mln', 'O‘rtacha 7, lekin 5 kishi 4 mln dan kam'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Baholarni jadvalga yig‘amiz',
        goal: 'Chastotalar jadvalini tuzish va undan o‘rtachani hisoblash',
        keyPoints: [
          '10 ta baho → jadval 3 | 4 | 5 va 2 | 5 | 3',
          'n = 2 + 5 + 3 = 10',
          'x̄ = (3 · 2 + 4 · 5 + 5 · 3) : 10 = 4,1',
        ],
        exampleIdeas: ['Moda 4, mediana 4'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Chastota, o‘rta arifmetik, moda, mediana',
        goal: 'Ta’riflar va formulalar; mediananing «chetdagi» qiymatlarga sezgir emasligi',
        keyPoints: [
          'f — chastota, n = Σf, nisbiy chastota f/n',
          'x̄ = Σxf : n',
          'Moda — eng ko‘p uchragan qiymat',
          'Mediana — tartiblangan qatorning o‘rtasi',
        ],
        exampleIdeas: ['7, 1, 9, 4, 3, 8 → mediana 5,5'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Jadval bo‘yicha hisoblash tartibi',
        goal: 'Jamlanma chastota bilan mediana; ustunli diagramma',
        keyPoints: [
          'Poyabzal o‘lchamlari 36–40, chastotalar 3, 6, 8, 2, 1',
          'x̄ = 752 : 20 = 37,6',
          'Jamlanma: 3, 9, 17 → 10- va 11-o‘rin — 38',
        ],
        exampleIdeas: ['Moda 38, mediana 38'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Uch o‘rtacha → qaysi biri mos → foiz → yangi qiymat → noma’lum chastota',
        keyPoints: [
          '12, 15, 11, 15, 17',
          'Maoshlar: o‘rtacha va mediana',
          'Ulush: 8 : 20 = 40%',
          '4 ta baho o‘rtachasi 4,5, beshtasiniki 4,6',
          'Chastotalar 4, k, 6, 2, o‘rtacha 2,4',
        ],
        exampleIdeas: ['14; 15; 15', 'mediana 3 mln', '40%', '5', 'k = 3'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Tartiblamasdan mediana, turli qiymatlar soniga bo‘lish, chastotani moda deb olish',
        keyPoints: [
          'Tartiblanmagan qatorning o‘rtasi ✗',
          '(3 + 4 + 5) : 3 = 4 ✗',
          'Moda — qiymat, chastota emas',
        ],
        exampleIdeas: ['2, 7, 7, 3, 7, 2 → moda 7'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Uch o‘rta qiymatni jamlash',
        keyPoints: [
          'x̄ = Σxf : n.',
          'Moda — eng ko‘p uchraydigan qiymat.',
          'Mediana — tartiblangan qatorning o‘rtasi; chetdagi qiymatlar unga ta’sir qilmaydi.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Bir nechta sonning \textbf{o'rta arifmetigi} — ularning yig'indisini sonlar soniga bo'lish natijasi:
\[ \bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n}. \]
Masalan, $4, 6, 8$ ning o'rta arifmetigi $\frac{4 + 6 + 8}{3} = 6$. O'rta arifmetik — sonlarni «tenglashtirsak», har biri qancha bo'lishini ko'rsatadi: $4 + 6 + 8 = 6 + 6 + 6$.`,
      steps: [
        {
          say: r`Salom! Bugun statistika bilan shug'ullanamiz: ko'p sonli ma'lumotni bir-ikki son bilan qanday tasvirlash mumkin. Avval beshinchi sinfdan tanish o'rta arifmetikni eslaylik. To'rt, olti va sakkizni qo'shamiz — o'n sakkiz, uchga bo'lamiz — olti. Bu shunday son: agar uchala sonni tenglashtirsak, har biri olti bo'lardi.`,
          board: [
            { type: 'write', text: "O'rta arifmetik", color: BLUE },
            { type: 'formula', latex: r`\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n}` },
            { type: 'box', color: BLUE },
            { type: 'write', text: r`$\frac{4 + 6 + 8}{3} = 6$, $\ 4 + 6 + 8 = 6 + 6 + 6$` },
          ],
        },
        {
          say: r`Chizmada buni ko'ramiz: to'rt, olti va sakkiz balandlikdagi ustunlar. Eng balandidan ikkita katakni olib, eng pastiga qo'ysak, hamma ustun olti bo'ladi. O'rta arifmetik — mana shu «tenglashgan» balandlik.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -6],
                [-3, -6],
                [-3, -2],
                [-5, -2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-1, -6],
                [1, -6],
                [1, 0],
                [-1, 0],
              ],
            },
            {
              type: 'polygon',
              points: [
                [3, -6],
                [5, -6],
                [5, 2],
                [3, 2],
              ],
            },
            { type: 'line', from: [-6, 0], to: [6, 0], color: RED },
            { type: 'point', at: [-4, -6.8], label: '4' },
            { type: 'point', at: [0, -6.8], label: '6' },
            { type: 'point', at: [4, -6.8], label: '8' },
            { type: 'point', at: [6.6, 0], label: 'x̄ = 6' },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Ikki, besh, sakkiz va to'qqizning o'rta arifmetigini toping.`,
          board: [{ type: 'write', text: r`$2, 5, 8, 9$: $\ \bar{x} = \ ?$`, color: RED }],
          check: {
            question: r`$2, 5, 8, 9$ sonlarining o'rta arifmetigi:`,
            choices: ['$6$', '$24$', r`$5{,}5$`, '$8$'],
            answerIndex: 0,
            explanation: r`$\frac{2 + 5 + 8 + 9}{4} = \frac{24}{4} = 6$. ($24$ — yig'indining o'zi, $5{,}5$ — ikkinchi va uchinchi sonning o'rtasi, ya'ni mediana.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Kichik firmada $6$ kishi ishlaydi. Oylik maoshlari (million so'm): $2, 3, 3, 3, 4$ va direktorniki $27$. E'londa: «Bizda o'rtacha maosh — $7$ million!» Bu to'g'rimi va bu son ishchining odatdagi maoshini ko'rsatadimi?
\end{example}
$\bar{x} = \frac{2 + 3 + 3 + 3 + 4 + 27}{6} = \frac{42}{6} = 7$ — hisob to'g'ri. Lekin $6$ kishidan $5$ tasi $4$ milliondan ko'p olmaydi! Bitta juda katta qiymat o'rta arifmetikni «tortib» ketdi. «Odatdagi» qiymatni ko'rsatadigan boshqa o'rtacha kerak.`,
      steps: [
        {
          say: r`Endi hayotiy masala. Kichik firmada olti kishi ishlaydi. Beshtasining maoshi — ikki, uch, uch, uch va to'rt million so'm, direktorniki esa yigirma yetti million. E'londa yozilgan: «Bizda o'rtacha maosh — yetti million!» Hisoblab ko'ramiz: yig'indi qirq ikki, oltiga bo'lsak — yetti. Hisob to'g'ri.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Maoshlar (mln): $2, 3, 3, 3, 4, 27$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\bar{x} = \frac{2 + 3 + 3 + 3 + 4 + 27}{6} = \frac{42}{6} = 7`,
            },
          ],
        },
        {
          say: r`Lekin o'ylab ko'ring: olti kishidan beshtasi to'rt milliondan ko'p olmaydi! Yangi ishchi yetti million kutib kelsa, aldangan bo'ladi. Bitta juda katta qiymat o'rta arifmetikni yuqoriga tortib ketdi. Demak, ma'lumotni tasvirlash uchun bitta o'rtacha yetmaydi — «odatdagi» qiymatni ko'rsatadigan boshqa o'lchovlar kerak.`,
          board: [
            { type: 'write', text: r`$5$ kishi $\le 4$ mln, $\ \bar{x} = 7$ ?!`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Bitta katta qiymat o‘rtachani tortib ketadi', color: GRAY },
            { type: 'write', text: '«Odatdagi» qiymat uchun boshqa o‘lchov kerak', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Nazorat ishida $10$ o'quvchi quyidagi baholarni oldi: $5, 4, 4, 3, 5, 4, 4, 3, 4, 5$. Har bir baho necha marta uchraganini sanaymiz — \textbf{chastotalar jadvali}:
\begin{center}
\begin{tabular}{c|ccc}
baho $x$ & $3$ & $4$ & $5$ \\ \hline
chastota $f$ & $2$ & $5$ & $3$
\end{tabular}
\end{center}
Chastotalar yig'indisi — o'quvchilar soni: $2 + 5 + 3 = 10$. Yig'indini qayta-qayta qo'shish o'rniga ko'paytiramiz: ikkita uch — $3 \cdot 2$, beshta to'rt — $4 \cdot 5$, uchta besh — $5 \cdot 3$:
\[ \bar{x} = \frac{3 \cdot 2 + 4 \cdot 5 + 5 \cdot 3}{10} = \frac{6 + 20 + 15}{10} = \frac{41}{10} = 4{,}1. \]
Eng ko'p uchragan baho — $4$. Tartiblangan qator: $3, 3, 4, 4, \mathbf{4}, \mathbf{4}, 4, 5, 5, 5$ — o'rtadagi ikki son $4$ va $4$.`,
      steps: [
        {
          say: r`Keling, ma'lumotni tartibga keltirishni o'rganamiz. O'nta o'quvchi nazorat ishida shunday baho oldi: besh, to'rt, to'rt, uch, besh, to'rt, to'rt, uch, to'rt, besh. Har bir baho necha marta uchraganini sanaymiz. Uch — ikki marta, to'rt — besh marta, besh — uch marta. Bu sonlar chastota deyiladi, jadval esa chastotalar jadvali.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Baholar: $5, 4, 4, 3, 5, 4, 4, 3, 4, 5$`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, 0],
                [6, 0],
                [6, 4],
                [-6, 4],
              ],
            },
            { type: 'line', from: [-6, 2], to: [6, 2], color: GRAY },
            { type: 'line', from: [-1.5, 0], to: [-1.5, 4], color: GRAY },
            { type: 'line', from: [1.5, 0], to: [1.5, 4], color: GRAY },
            { type: 'line', from: [4, 0], to: [4, 4], color: GRAY },
            { type: 'point', at: [-5.5, 3], label: 'baho x' },
            { type: 'point', at: [-5.5, 1], label: 'chastota f' },
            { type: 'point', at: [0, 3], label: '3' },
            { type: 'point', at: [2.7, 3], label: '4' },
            { type: 'point', at: [5, 3], label: '5' },
            { type: 'point', at: [0, 1], label: '2' },
            { type: 'point', at: [2.7, 1], label: '5' },
            { type: 'point', at: [5, 1], label: '3' },
            { type: 'write', text: r`$n = 2 + 5 + 3 = 10$`, color: GREEN },
          ],
        },
        {
          say: r`Endi jadvaldan o'rtachani hisoblaymiz. O'nta sonni bittalab qo'shish o'rniga ko'paytiramiz: ikkita uch — olti, beshta to'rt — yigirma, uchta besh — o'n besh. Jami qirq bir. Diqqat: qirq birni o'quvchilar soniga — o'nga bo'lamiz. Sinfning o'rtacha bahosi — to'rt butun o'ndan bir. Yana ikki narsani payqang: eng ko'p uchragan baho — to'rt; tartiblangan qatorning o'rtasida ham to'rt turibdi.`,
          board: [
            {
              type: 'formula',
              latex: r`\bar{x} = \frac{3 \cdot 2 + 4 \cdot 5 + 5 \cdot 3}{10} = \frac{41}{10} = 4{,}1`,
            },
            { type: 'write', text: r`Eng ko'p uchragani: $4$ (5 marta)` },
            {
              type: 'write',
              text: r`$3, 3, 4, 4, \mathbf{4}, \mathbf{4}, 4, 5, 5, 5$ — o'rtasi $4$`,
            },
          ],
        },
        {
          say: r`Endi siz. Boshqa sinfda jadval shunday: uch bahodan to'rtta, to'rtdan to'rtta, beshdan ikkita. Sinfning o'rtacha bahosi nechaga teng? Avval o'quvchilar sonini toping.`,
          board: [
            {
              type: 'write',
              text: r`$x$: $3, 4, 5$; $\ f$: $4, 4, 2$; $\ \bar{x} = \ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`Baholar $3, 4, 5$, chastotalar $4, 4, 2$. O'rtacha baho:`,
            choices: [r`$3{,}8$`, '$4$', '$38$', r`$12{,}67$`],
            answerIndex: 0,
            explanation: r`$n = 4 + 4 + 2 = 10$, $\ \bar{x} = \frac{3 \cdot 4 + 4 \cdot 4 + 5 \cdot 2}{10} = \frac{12 + 16 + 10}{10} = 3{,}8$. ($4 = \frac{3 + 4 + 5}{3}$ — chastotalar hisobga olinmagan, $12{,}67 = 38 : 3$ — turli baholar soniga bo'lingan.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Qiymatning \textbf{chastotasi} $f$ — u ma'lumotlar qatorida necha marta uchrashi. Barcha chastotalar yig'indisi ma'lumotlar soniga teng: $f_1 + f_2 + \dots + f_k = n$. \textbf{Nisbiy chastota} — $\frac{f}{n}$ (ko'pincha foizda).
\end{definition}
\begin{definition}
\begin{itemize}
\item \textbf{O'rta arifmetik} (chastotalar jadvali bo'yicha): $\bar{x} = \dfrac{x_1f_1 + x_2f_2 + \dots + x_kf_k}{n}$.
\item \textbf{Moda} — chastotasi eng katta qiymat (bir nechta bo'lishi yoki umuman bo'lmasligi mumkin).
\item \textbf{Mediana} — o'sish tartibida joylashtirilgan qatorning o'rtasidagi son: $n$ toq bo'lsa — $\frac{n + 1}{2}$-o'rindagi son; $n$ juft bo'lsa — o'rtadagi ikki sonning o'rta arifmetigi.
\end{itemize}
\end{definition}
\textbf{Asoslash.} Jadvaldagi $x$ qiymat $f$ marta uchraydi, ularning yig'indisi $x + x + \dots + x = x \cdot f$ — shuning uchun suratda $x_if_i$ lar yig'indisi turadi. Mediana uchun qiymatlarning yarmi undan kichik yoki teng, yarmi undan katta yoki teng; eng katta qiymatni qanchalik oshirsak ham, mediana o'zgarmaydi. Maoshlar misolida: $2, 3, \mathbf{3}, \mathbf{3}, 4, 27$ — mediana $3$, direktor maoshi $27$ emas, $270$ bo'lsa ham mediana $3$ qoladi.`,
      steps: [
        {
          say: r`Endi aniq ta'riflar. Chastota — qiymat necha marta uchrashi. Barcha chastotalar yig'indisi ma'lumotlar soniga teng — bu yaxshi tekshiruv. Nisbiy chastota — chastota bo'lingan n, ko'pincha foizda: masalan, beshlar ulushi o'ndan uch, ya'ni o'ttiz foiz. O'rta arifmetik jadvaldan shunday hisoblanadi: har bir qiymatni chastotasiga ko'paytirib qo'shamiz va n ga bo'lamiz. Chunki iks f marta uchrasa, ularning yig'indisi iks karra f.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Chastota $f$; $\ f_1 + \dots + f_k = n$; nisbiy: $\frac{f}{n}$`,
              color: BLUE,
            },
            { type: 'formula', latex: r`\bar{x} = \frac{x_1f_1 + x_2f_2 + \dots + x_kf_k}{n}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ikkita yangi o'lchov. Moda — eng ko'p uchraydigan qiymat, ya'ni chastotasi eng katta qiymat. Mediana — sonlarni o'sish tartibida joylashtirsak, aynan o'rtada turgan son. Sonlar toq bo'lsa, o'rtada bitta son bo'ladi. Juft bo'lsa, o'rtada ikkita son — ularning o'rta arifmetigini olamiz.`,
          board: [
            { type: 'write', text: 'Moda — eng ko‘p uchragan qiymat', color: GREEN },
            { type: 'write', text: 'Mediana — tartiblangan qatorning o‘rtasi', color: GREEN },
            {
              type: 'write',
              text: r`$n$ toq: $\frac{n + 1}{2}$-o'rin; $\ n$ juft: o'rtadagi $2$ sonning o'rtachasi`,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Mediananing kuchli tomoni bor. Maoshlarni tartiblaymiz: ikki, uch, uch, uch, to'rt, yigirma yetti. Olti son — juft, o'rtada uch va uch, mediana — uch million. Yarmi undan kam yoki teng, yarmi ko'p yoki teng. Direktor maoshini hatto ikki yuz yetmish million qilsak ham, mediana uch bo'lib qoladi. Shuning uchun maosh va narx kabi ma'lumotlarda mediana «odatdagi» qiymatni yaxshiroq ko'rsatadi.`,
          board: [
            {
              type: 'write',
              text: r`$2, 3, \mathbf{3}, \mathbf{3}, 4, 27$ → mediana $= 3$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$27 \to 270$: $\ \bar{x}$ o'zgaradi, mediana — yo'q`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Yetti, bir, to'qqiz, to'rt, uch, sakkiz sonlarining medianasini toping. Birinchi qadamni unutmang!`,
          board: [{ type: 'write', text: r`$7, 1, 9, 4, 3, 8$: mediana $= \ ?$`, color: RED }],
          check: {
            question: r`$7, 1, 9, 4, 3, 8$ sonlarining medianasi:`,
            choices: [r`$6{,}5$`, r`$5{,}5$`, r`$5{,}33$`, '$4$'],
            answerIndex: 1,
            explanation: r`Tartiblaymiz: $1, 3, 4, 7, 8, 9$. O'rtada $4$ va $7$: mediana $\frac{4 + 7}{2} = 5{,}5$. ($6{,}5$ — tartiblanmagan qatorning o'rtasi, $\frac{9 + 4}{2}$; $5{,}33$ — o'rta arifmetik.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[jadval bo'yicha hisoblash]
\begin{enumerate}
\item Qiymatlarni o'sish tartibida jadvalga yozing, chastotalarni sanang; $n = \sum f$.
\item O'rta arifmetik: $\bar{x} = \frac{\sum xf}{n}$.
\item Moda: eng katta chastotali qiymat.
\item Mediana: o'rtadagi o'rin(lar)ni toping va \emph{jamlanma chastotalar} bo'yicha shu o'rinda qaysi qiymat turganini aniqlang.
\end{enumerate}
\end{rule}
\begin{example}
Do'konda bir kunda sotilgan poyabzallar o'lchami:
\begin{center}
\begin{tabular}{c|ccccc}
o'lcham & $36$ & $37$ & $38$ & $39$ & $40$ \\ \hline
$f$ & $3$ & $6$ & $8$ & $2$ & $1$
\end{tabular}
\end{center}
\end{example}
\begin{solution}
$n = 20$. $\ \bar{x} = \frac{36 \cdot 3 + 37 \cdot 6 + 38 \cdot 8 + 39 \cdot 2 + 40 \cdot 1}{20} = \frac{108 + 222 + 304 + 78 + 40}{20} = \frac{752}{20} = 37{,}6$. Moda — $38$. Mediana: o'rtada $10$- va $11$-o'rinlar; jamlanma chastotalar $3, 9, 17, \dots$ — $10$- dan $17$-o'ringacha $38$ turadi, mediana $38$.
\end{solution}`,
      steps: [
        {
          say: r`Endi katta jadval bilan ishlash tartibi. Do'konda bir kunda yigirma juft poyabzal sotildi. O'lchamlar va chastotalar jadvalda, ustunli diagrammada ham chizdik: ustun balandligi — chastota. Birinchi — n: uch qo'shuv olti qo'shuv sakkiz qo'shuv ikki qo'shuv bir, yigirma. Ikkinchi — o'rtacha: har bir o'lchamni chastotasiga ko'paytirib qo'shamiz, yetti yuz ellik ikki, yigirmaga bo'lamiz — o'ttiz yetti butun o'ndan olti.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-7, -6], to: [7, -6] },
            {
              type: 'polygon',
              points: [
                [-5.5, -6],
                [-4.5, -6],
                [-4.5, -1.8],
                [-5.5, -1.8],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-3, -6],
                [-2, -6],
                [-2, 2.4],
                [-3, 2.4],
              ],
            },
            {
              type: 'polygon',
              points: [
                [-0.5, -6],
                [0.5, -6],
                [0.5, 5.2],
                [-0.5, 5.2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [2, -6],
                [3, -6],
                [3, -3.2],
                [2, -3.2],
              ],
            },
            {
              type: 'polygon',
              points: [
                [4.5, -6],
                [5.5, -6],
                [5.5, -4.6],
                [4.5, -4.6],
              ],
            },
            { type: 'point', at: [-5, -6.8], label: '36' },
            { type: 'point', at: [-2.5, -6.8], label: '37' },
            { type: 'point', at: [0, -6.8], label: '38' },
            { type: 'point', at: [2.5, -6.8], label: '39' },
            { type: 'point', at: [5, -6.8], label: '40' },
            { type: 'point', at: [-5, -1.1], label: '3' },
            { type: 'point', at: [-2.5, 3.1], label: '6' },
            { type: 'point', at: [0, 5.9], label: '8' },
            { type: 'point', at: [2.5, -2.5], label: '2' },
            { type: 'point', at: [5, -3.9], label: '1' },
            { type: 'write', text: r`$n = 3 + 6 + 8 + 2 + 1 = 20$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\bar{x} = \frac{108 + 222 + 304 + 78 + 40}{20} = \frac{752}{20} = 37{,}6`,
            },
          ],
        },
        {
          say: r`Moda — eng baland ustun: o'ttiz sakkiz. Do'kon egasi uchun eng foydali son aynan shu — qaysi o'lchamni ko'proq olib kelish kerak. Mediana uchun yigirmata sonni yozib chiqmaymiz. O'rtada o'ninchi va o'n birinchi o'rinlar. Jamlanma chastotalarni sanaymiz: o'ttiz oltilar birinchi-uchinchi o'rinda, o'ttiz yettilar — to'rtinchidan to'qqizinchigacha, o'ttiz sakkizlar — o'ninchidan o'n yettinchigacha.`,
          board: [
            { type: 'write', text: r`Moda: $38$ ($f = 8$)`, color: GREEN },
            { type: 'write', text: r`O'rtasi: $10$- va $11$-o'rin` },
            {
              type: 'write',
              text: r`Jamlanma: $36$ → $1$–$3$; $\ 37$ → $4$–$9$; $\ 38$ → $10$–$17$`,
            },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Endi xulosa qiling: o'ninchi va o'n birinchi o'rinlarda qaysi o'lcham turibdi? Poyabzal o'lchamlarining medianasi nechaga teng?`,
          board: [{ type: 'write', text: r`Mediana $= \ ?$`, color: RED }],
          check: {
            question: 'Sotilgan poyabzal o‘lchamlarining medianasi:',
            choices: ['$37$', r`$37{,}6$`, '$38$', r`$37{,}5$`],
            answerIndex: 2,
            explanation: r`$10$- dan $17$-o'ringacha $38$ turadi, demak $10$- va $11$-o'rindagi sonlar $38$ va $38$: mediana $38$. ($37{,}6$ — o'rta arifmetik.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$12, 15, 11, 15, 17$ qatorning o'rta arifmetigi, modasi va medianasini toping.
\end{example}
\begin{solution}
$\bar{x} = \frac{70}{5} = 14$. Tartiblangan: $11, 12, 15, 15, 17$ — mediana $15$ (3-o'rin), moda $15$.
\end{solution}
\begin{example}
Maoshlar: $2, 3, 3, 3, 4, 27$ mln. Qaysi o'lchov ishchining odatdagi maoshini yaxshiroq ko'rsatadi?
\end{example}
\begin{solution}
$\bar{x} = 7$, mediana $= 3$, moda $= 3$. Bitta juda katta qiymat bor, shuning uchun mediana yaxshiroq: odatdagi maosh $3$ mln.
\end{solution}
\begin{example}
Poyabzallar jadvalida $38$-o'lcham ulushi qancha?
\end{example}
\begin{solution}
Nisbiy chastota $\frac{8}{20} = 0{,}4 = 40\%$.
\end{solution}
\begin{example}
Lolaning $4$ ta bahosining o'rtachasi $4{,}5$ edi. Yana bitta baho olgach, o'rtacha $4{,}6$ bo'ldi. Beshinchi baho qanday?
\end{example}
\begin{solution}
Avvalgi yig'indi $4 \cdot 4{,}5 = 18$, yangisi $5 \cdot 4{,}6 = 23$. Beshinchi baho $23 - 18 = 5$.
\end{solution}
\begin{example}[imtihon darajasi]
Chastotalar jadvali: $x = 1, 2, 3, 4$, $\ f = 4, k, 6, 2$. O'rta arifmetik $2{,}4$ ga teng. $k$ ni toping.
\end{example}
\begin{solution}
$n = 12 + k$, $\ \frac{4 + 2k + 18 + 8}{12 + k} = 2{,}4$; $\ 30 + 2k = 28{,}8 + 2{,}4k$, $\ 1{,}2 = 0{,}4k$, $\ k = 3$. Tekshiruv: $\frac{36}{15} = 2{,}4$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Misollar zinapoyasi. Birinchisi: o'n ikki, o'n besh, o'n bir, o'n besh, o'n yetti. O'rtacha: yig'indi yetmish, beshga bo'lamiz — o'n to'rt. Mediana uchun tartiblaymiz: o'n bir, o'n ikki, o'n besh, o'n besh, o'n yetti — o'rtada uchinchi son, o'n besh. Moda ham o'n besh, u ikki marta uchraydi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`1) $12, 15, 11, 15, 17$: $\ \bar{x} = \frac{70}{5} = 14$`,
              color: BLUE,
            },
            { type: 'write', text: r`$11, 12, \mathbf{15}, 15, 17$: mediana $15$, moda $15$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — darsning boshidagi maoshlar. Uchta o'lchovni hisobladik: o'rta arifmetik — yetti, mediana — uch, moda — uch. Yangi ishchiga qaysi sonni aytish halol bo'ladi? Qaysi o'lchov odatdagi maoshni yaxshiroq ko'rsatadi va nega?`,
          board: [
            {
              type: 'write',
              text: r`2) $2, 3, 3, 3, 4, 27$: $\ \bar{x} = 7$, mediana $3$, moda $3$`,
              color: BLUE,
            },
          ],
          check: {
            question: 'Firmadagi odatdagi maoshni qaysi o‘lchov yaxshiroq ko‘rsatadi?',
            choices: [
              r`O'rta arifmetik, $7$ mln — chunki hamma maoshlar qatnashgan`,
              r`Mediana, $3$ mln — bitta juda katta qiymat unga ta'sir qilmaydi`,
              r`Eng katta maosh, $27$ mln`,
              r`Qamrov: $27 - 2 = 25$ mln`,
            ],
            answerIndex: 1,
            explanation: r`$27$ — boshqalardan keskin farq qiladigan qiymat, u o'rta arifmetikni $7$ gacha tortgan. Mediana $3$ — ishchilarning yarmi $3$ mln yoki kamroq, yarmi $3$ mln yoki ko'proq oladi.`,
          },
        },
        {
          say: r`Uchinchisi — ulush. Poyabzallar jadvalida o'ttiz sakkizinchi o'lcham sakkiz marta, jami yigirma juft. Nisbiy chastota — sakkiz bo'lingan yigirma, nol butun o'ndan to'rt, ya'ni qirq foiz. To'rtinchisi: Lolaning to'rtta bahosi o'rtachasi to'rt butun o'ndan besh, demak yig'indisi o'n sakkiz. Beshta baho o'rtachasi to'rt butun o'ndan olti — yig'indisi yigirma uch. Beshinchi baho — besh.`,
          board: [
            { type: 'write', text: r`3) $\frac{f}{n} = \frac{8}{20} = 0{,}4 = 40\%$`, color: BLUE },
            {
              type: 'write',
              text: r`4) Yig'indi: $4 \cdot 4{,}5 = 18$ → $5 \cdot 4{,}6 = 23$`,
              color: BLUE,
            },
            { type: 'write', text: r`Beshinchi baho: $23 - 18 = 5$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Bu hiylani eslab qoling: o'rtacha ma'lum bo'lsa, yig'indi — o'rtacha karra sonlar soni. Undan noma'lum qiymatni topish oson bo'ladi.`,
          board: [
            { type: 'formula', latex: r`\text{yig'indi} = \bar{x} \cdot n` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Jadvalda qiymatlar bir, ikki, uch, to'rt, chastotalar to'rt, k, olti, ikki. O'rtacha ikki butun o'ndan to'rt. k ni toping. Tenglama tuzing: n — o'n ikki qo'shuv k, surat — to'rt qo'shuv ikki k qo'shuv o'n sakkiz qo'shuv sakkiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) $x$: $1, 2, 3, 4$; $\ f$: $4, k, 6, 2$; $\ \bar{x} = 2{,}4$`,
              color: BLUE,
            },
            { type: 'formula', latex: r`\frac{4 + 2k + 18 + 8}{12 + k} = 2{,}4` },
          ],
          check: {
            question: r`$k$ nechaga teng?`,
            choices: ['$2$', '$3$', '$4$', '$5$'],
            answerIndex: 1,
            explanation: r`$30 + 2k = 2{,}4(12 + k) = 28{,}8 + 2{,}4k$, $\ 0{,}4k = 1{,}2$, $\ k = 3$. Tekshiruv: $\frac{4 + 6 + 18 + 8}{15} = \frac{36}{15} = 2{,}4$ ✓.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Medianani tartiblamasdan topish: $7, 1, 9, 4, 3, 8$ da «o'rtadagi $9$ va $4$» — \emph{noto'g'ri}. Avval tartiblaymiz: $1, 3, 4, 7, 8, 9$, mediana $5{,}5$.
\end{remark}
\begin{remark}[2-xato]
Turli qiymatlar soniga bo'lish: baholar jadvalida «$\frac{3 + 4 + 5}{3} = 4$» yoki «$\frac{41}{3}$» — \emph{noto'g'ri}. Bo'luvchi — ma'lumotlar soni $n = 10$, surat — $\sum xf$.
\end{remark}
\begin{remark}[3-xato]
Modani chastota bilan adashtirish: poyabzallarda «moda $= 8$» — \emph{noto'g'ri}, $8$ — chastota. Moda — qiymat: $38$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — medianani tartiblamasdan topish. Yetti, bir, to'qqiz, to'rt, uch, sakkiz qatorida o'rtada to'qqiz va to'rt turibdi, lekin bu mediana emas! Mediana — tartiblangan qatorning o'rtasi. Ikkinchi xato — jadvaldan o'rtachani hisoblashda chastotalarni unutish: uch, to'rt, beshni qo'shib uchga bo'lish. Bo'luvchi — ma'lumotlar soni, turli qiymatlar soni emas.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$7, 1, \mathbf{9}, \mathbf{4}, 3, 8$ → $6{,}5$ ✗`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$1, 3, \mathbf{4}, \mathbf{7}, 8, 9$ → $5{,}5$ ✓`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$\frac{3 + 4 + 5}{3} = 4$ ✗ $\quad$ $\frac{41}{10} = 4{,}1$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — modani chastota bilan adashtirish. Poyabzallarda eng katta chastota sakkiz, lekin moda sakkiz emas — sakkiz o'lchamli poyabzal yo'q! Moda — qiymatning o'zi, o'ttiz sakkiz. Chastota faqat qaysi qiymat moda ekanini ko'rsatadi.`,
          board: [
            { type: 'write', text: r`Moda $= 8$ ✗ ($8$ — chastota)`, color: RED },
            { type: 'write', text: r`Moda $= 38$ ✓ (qiymat)`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Ikki, yetti, yetti, uch, yetti, ikki qatorining modasi nechaga teng? Javoblar orasida bugungi uchta xato ham yashiringan.`,
          board: [{ type: 'write', text: r`$2, 7, 7, 3, 7, 2$: moda $= \ ?$`, color: RED }],
          check: {
            question: r`$2, 7, 7, 3, 7, 2$ qatorining modasi:`,
            choices: ['$3$', r`$4{,}67$`, '$7$', '$5$'],
            answerIndex: 2,
            explanation: r`$7$ uch marta uchraydi — eng ko'p. Moda $7$. ($3$ — uning chastotasi, $4{,}67 = \frac{28}{6}$ — o'rta arifmetik, $5 = \frac{3 + 7}{2}$ — mediana.)`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Chastotalar jadvali: qiymat $x$ va uning chastotasi $f$; $\ \sum f = n$; nisbiy chastota $\frac{f}{n}$.
\item O'rta arifmetik: $\bar{x} = \frac{\sum xf}{n}$; yig'indi $= \bar{x} \cdot n$.
\item Moda — eng ko'p uchraydigan qiymat.
\item Mediana — tartiblangan qatorning o'rtasi; juda katta yoki juda kichik qiymatlar unga ta'sir qilmaydi.
\end{itemize}
\textbf{Keyingi mavzular:} ehtimollik, dispersiya va standart chetlanish, ikki o'zgaruvchili ma'lumotlar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ma'lumotlarni chastotalar jadvaliga yig'amiz. Uch xil o'rta qiymat bor: o'rta arifmetik — qiymatlar karra chastotalar yig'indisi bo'lingan n; moda — eng ko'p uchraydigan qiymat; mediana — tartiblangan qatorning o'rtasi. Ma'lumotda keskin farq qiladigan qiymat bo'lsa, mediana odatdagi qiymatni yaxshiroq ko'rsatadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`\bar{x} = \frac{x_1f_1 + \dots + x_kf_k}{n}, \qquad n = f_1 + \dots + f_k`,
            },
            { type: 'box', color: RED },
            { type: 'write', text: 'Moda — eng ko‘p uchragan qiymat' },
            { type: 'write', text: 'Mediana — tartiblangan qatorning o‘rtasi' },
          ],
        },
        {
          say: r`Statistika har kuni atrofimizda: o'rtacha harorat, narxlar, imtihon natijalari. Endi siz bunday sonlarga tanqidiy qaray olasiz: «o'rtacha» deyilganda, qaysi o'rtacha ekanini so'rang. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: ehtimollik, dispersiya' },
            { type: 'write', text: '«Qaysi o‘rtacha?» deb so‘rang!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
