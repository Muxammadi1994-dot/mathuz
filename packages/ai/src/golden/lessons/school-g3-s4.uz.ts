import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const rect = (x: number, y: number, w: number, h: number) => ({
  type: 'polygon' as const,
  points: [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ] as P[],
});
/** One group of a number drawn with place-value blocks: t tens (tall sticks) and o ones (small circles). */
const group = (x0: number, y0: number, t: number, o: number) => [
  ...Array.from({ length: t }, (_, i) => rect(x0 + i * 0.8, y0, 0.5, 2.6)),
  ...Array.from({ length: o }, (_, i) => ({
    type: 'circle' as const,
    center: [x0 + t * 0.8 + 0.4, y0 + 0.4 + i * 0.9] as P,
    r: 0.3,
  })),
];

/** 3-sinf. Ikki xonali sonni bir xonali songa ko'paytirish va bo'lish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s4',
  locale: 'uz',
  grade: 3,
  plan: {
    title: "Yozma ko'paytirish va bo'lish",
    objectives: [
      "Ikki xonali sonni o'nlik va birliklarga ajratib, bir xonali songa ko'paytira oladi: 23 · 3 = 60 + 9",
      "Ustun shaklida ko'paytira oladi va yodda saqlangan o'nlikni qo'shishni unutmaydi",
      "Bo'linuvchini qulay qo'shiluvchilarga ajratib bo'la oladi: 84 : 3 = (60 + 24) : 3",
      "Bo'lishni ko'paytirish bilan tekshira oladi, qoldiqli bo'lishda qoldiq bo'luvchidan kichikligini biladi",
      'Javobni taxmin bilan baholay oladi: 47 · 6 ≈ 50 · 6 = 300',
    ],
    prerequisites: [
      "Ko'paytirish jadvali",
      "Yaxlit o'nliklarni ko'paytirish va bo'lish: 40 · 6, 60 : 3",
      "Qoldiqli bo'lish",
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: yaxlit o'nliklar",
        goal: "Jadval va yaxlit o'nliklarni ko'paytirish/bo'lishni yangilash",
        keyPoints: [
          "4 · 6 = 24, demak 4 o'nlik · 6 = 24 o'nlik = 240",
          "60 : 3 = 6 o'nlik : 3 = 2 o'nlik = 20",
          "Ikki xonali son = o'nliklar + birliklar: 47 = 40 + 7",
        ],
        exampleIdeas: ['40 · 6 = 240', '60 : 3 = 20', '47 = 40 + 7'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Jadvaldan tashqarida',
        goal: "Jadvalda yo'q ko'paytirish va bo'lish kerak bo'lgan vaziyat",
        keyPoints: [
          '6 ta qutida 47 tadan qalam — jami nechta?',
          "84 ta daftarni 3 ta sinfga teng bo'lish",
          "Bu sonlar ko'paytirish jadvalida yo'q",
        ],
        exampleIdeas: ['47 · 6', '84 : 3'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Bloklar bilan ko'paytiramiz",
        goal: "O'nlik va birliklarni alohida ko'paytirish g'oyasini rasmda ko'rish",
        keyPoints: [
          "23 ni uch marta olamiz: har birida 2 o'nlik va 3 birlik",
          "O'nliklar: 20 · 3 = 60, birliklar: 3 · 3 = 9",
          '23 · 3 = 60 + 9 = 69',
        ],
        exampleIdeas: ['23 · 3 = 69'],
      },
      {
        id: 'mult',
        kind: 'method',
        title: "Ko'paytirish: yoyib va ustun shaklida",
        goal: '(a + b) · c = a · c + b · c qoidasi va ustun shaklida yodda saqlash',
        keyPoints: [
          "Sonni o'nlik va birliklarga ajratamiz, har birini ko'paytirib, qo'shamiz",
          'Ustunda avval birliklar: 7 · 6 = 42, 2 ni yozamiz, 4 yodda',
          "Keyin o'nliklar: 4 · 6 = 24, 24 + 4 = 28",
          'Taxmin: 47 ≈ 50, 50 · 6 = 300',
        ],
        exampleIdeas: ['47 · 6 = 240 + 42 = 282', '36 · 4 = 144'],
      },
      {
        id: 'div',
        kind: 'method',
        title: "Bo'lish: qulay qo'shiluvchilar",
        goal: '(a + b) : c = a : c + b : c qoidasi, tekshirish va qoldiq',
        keyPoints: [
          "Bo'linuvchini bo'luvchiga oson bo'linadigan qo'shiluvchilarga ajratamiz",
          "Avval o'nliklardan bo'linadiganini olamiz: 84 = 60 + 24",
          "Tekshirish ko'paytirish bilan: 28 · 3 = 84",
          "Qoldiq bo'luvchidan kichik: 50 : 6 = 8 (qoldiq 2)",
        ],
        exampleIdeas: ['84 : 3 = 20 + 8 = 28', '96 : 4 = 20 + 4 = 24', '50 : 6 = 8 (q. 2)'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Zinapoya: yodda saqlashsiz → yodda saqlash bilan → bo'lish → qoldiqli masala → ikki amalli masala",
        keyPoints: [
          "Yodda saqlashsiz ko'paytirish",
          "Yodda saqlash bilan ko'paytirish",
          "Bo'lish va tekshirish",
          '«Nechta kerak?» — qoldiq uchun yana bitta',
          "Ko'paytirish va bo'lish bitta masalada",
        ],
        exampleIdeas: [
          '32 · 3 = 96',
          '58 · 4 = 232',
          '72 : 4 = 18',
          '50 : 6 → 9 ta qayiq',
          '15 · 6 = 90, 90 : 5 = 18',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: "Ehtiyot bo'ling: tipik xatolar",
        goal: "Yodda saqlash, raqamlab bo'lish va qoldiqdagi xatolarni tuzatish",
        keyPoints: [
          "Yodda saqlangan o'nlikni unutish: 47 · 6 = 242",
          "Raqamlarni alohida bo'lish: 84 : 3 = 21",
          "Qoldiq bo'luvchidan katta: 50 : 6 = 7 (q. 8)",
        ],
        exampleIdeas: ['242 ✗ → 282 ✓', '21 ✗ → 28 ✓', '7 (q. 8) ✗ → 8 (q. 2) ✓'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Darsda o'rganilganlarni jamlash",
        keyPoints: [
          "Ikki xonali sonni ko'paytirish uchun uni o'nlik va birliklarga ajratamiz, har birini ko'paytirib qo'shamiz; ustunda yodda saqlangan o'nlikni qo'shishni unutmaymiz.",
          "Bo'lishda bo'linuvchini bo'luvchiga oson bo'linadigan qo'shiluvchilarga ajratamiz va javobni ko'paytirish bilan tekshiramiz.",
          "Qoldiq doim bo'luvchidan kichik bo'ladi, javobni esa taxmin bilan baholab olamiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Ko'paytirish jadvalidan bilamiz: $4\cdot 6=24$. Agar $4$ ta \textbf{o'nlik}ni $6$ ga ko'paytirsak, $24$ ta o'nlik chiqadi:
\[ 40\cdot 6 = 240, \qquad 20\cdot 3 = 60. \]
Bo'lishda ham shunday: $6$ o'nlik $:3=2$ o'nlik, ya'ni
\[ 60:3=20, \qquad 80:4=20. \]
\begin{rule}
Har qanday ikki xonali son o'nliklar va birliklardan iborat: $47=40+7$, $84=80+4$.
\end{rule}`,
      steps: [
        {
          say: r`Salom! Avval yaxlit o'nliklarni eslaymiz. To'rt karra olti — yigirma to'rt. Agar to'rtta o'nlikni oltiga ko'paytirsak-chi? Yigirma to'rtta o'nlik chiqadi, ya'ni ikki yuz qirq. Bo'lishda ham shunday: oltmishni uchga bo'lsak — yigirma.`,
          board: [
            { type: 'write', text: "Eslaymiz: yaxlit o'nliklar", color: BLUE },
            { type: 'write', text: r`$4 \cdot 6 = 24$` },
            { type: 'write', text: r`$40 \cdot 6 = 240$ (24 ta o'nlik)`, color: GREEN },
            { type: 'write', text: r`$60 : 3 = 20$ (6 o'nlik : 3 = 2 o'nlik)`, color: GREEN },
            { type: 'write', text: r`$47 = 40 + 7$` },
          ],
        },
        {
          say: r`Qani, tez hisoblang: yetmishni ikkiga ko'paytirsak qancha bo'ladi? Yettita o'nlikni ikki marta olamiz. Javobni o'nliklar bilan o'ylang, keyin oddiy son qilib ayting.`,
          board: [{ type: 'write', text: r`$70 \cdot 2 = \ ?$`, color: RED }],
          check: {
            question: r`$70 \cdot 2$ nechaga teng?`,
            choices: ['$140$', '$14$', '$72$', '$1400$'],
            answerIndex: 0,
            explanation: r`$7$ o'nlik $\cdot 2 = 14$ o'nlik, ya'ni $140$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[qalamlar]
Do'konga $6$ ta quti qalam keltirildi, har bir qutida $47$ tadan qalam. Jami nechta qalam keltirildi?
\end{example}
\begin{example}[daftarlar]
$84$ ta daftarni $3$ ta sinfga teng bo'lish kerak. Har bir sinfga nechta daftar tegadi?
\end{example}
Kerakli amallar — $47\cdot 6$ va $84:3$. Ular ko'paytirish jadvalida yo'q. Bugun ularni qanday hisoblashni o'rganamiz.`,
      steps: [
        {
          say: r`Endi hayotiy masala. Do'konga oltita quti qalam keltirishdi, har bir qutida qirq yettitadan. Jami nechta qalam? Qirq yetti karra olti — lekin bunday misol ko'paytirish jadvalida yo'q-ku!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '6 quti, har birida 47 tadan qalam', color: BLUE },
            { type: 'write', text: r`Jami: $47 \cdot 6 = \ ?$`, color: RED },
            rect(-7.5, -3, 2, 2),
            rect(-5, -3, 2, 2),
            rect(-2.5, -3, 2, 2),
            rect(0, -3, 2, 2),
            rect(2.5, -3, 2, 2),
            rect(5, -3, 2, 2),
            { type: 'point', at: [-6.5, -2], label: '47' },
            { type: 'point', at: [6, -2], label: '47' },
          ],
        },
        {
          say: r`Yana bir masala: sakson to'rtta daftarni uchta sinfga teng bo'lish kerak. Sakson to'rtni uchga bo'lish ham jadvalda yo'q. Lekin bizda sirli kalit bor — sonni o'nlik va birliklarga ajratish. Bugun shu kalit bilan ishlaymiz!`,
          board: [
            { type: 'write', text: '84 ta daftar, 3 ta sinfga teng', color: BLUE },
            { type: 'write', text: r`$84 : 3 = \ ?$`, color: RED },
            { type: 'write', text: "Kalit: o'nlik + birlik", color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$23\cdot 3$ ni bloklar bilan ko'ramiz: $23$ — bu $2$ ta o'nlik tayoqcha va $3$ ta birlik. Uni $3$ marta olamiz.
\begin{itemize}
\item O'nliklar: $2\cdot 3=6$ o'nlik, ya'ni $20\cdot 3=60$.
\item Birliklar: $3\cdot 3=9$.
\end{itemize}
\[ 23\cdot 3 = 20\cdot 3 + 3\cdot 3 = 60 + 9 = 69. \]`,
      steps: [
        {
          say: r`Keling, bloklar bilan ko'ramiz. Yigirma uch — bu ikkita o'nlik tayoqcha va uchta birlik doiracha. Yigirma uchni uch marta olamiz — doskada uchta bir xil guruh chizdim.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$23 \cdot 3$ — bloklar bilan`, color: BLUE },
            ...group(-7.5, -1, 2, 3),
            ...group(-2.5, -1, 2, 3),
            ...group(2.5, -1, 2, 3),
            { type: 'write', text: "23 = 2 o'nlik + 3 birlik" },
          ],
        },
        {
          say: r`Endi alohida sanaymiz. Tayoqchalar: har guruhda ikkita, uch guruhda — oltita o'nlik, ya'ni oltmish. Doirachalar: uch karra uch — to'qqiz. Hammasi: oltmish qo'shuv to'qqiz — oltmish to'qqiz!`,
          board: [
            { type: 'write', text: r`O'nliklar: $20 \cdot 3 = 60$` },
            { type: 'write', text: r`Birliklar: $3 \cdot 3 = 9$` },
            { type: 'formula', latex: r`23 \cdot 3 = 60 + 9 = 69` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi siz bloklarni ko'z oldingizga keltiring. O'n to'rtni to'rtga ko'paytiramiz: bitta o'nlik va to'rtta birlik, to'rt marta. O'nliklar qancha, birliklar qancha, hammasi qancha?`,
          board: [
            { type: 'write', text: r`$14 \cdot 4 = 10 \cdot 4 + 4 \cdot 4 = \ ?$`, color: RED },
          ],
          check: {
            question: r`$14 \cdot 4$ nechaga teng?`,
            choices: ['$56$', '$44$', '$416$', '$54$'],
            answerIndex: 0,
            explanation: r`$10\cdot 4=40$, $4\cdot 4=16$, $40+16=56$.`,
          },
        },
      ],
    },
    /* 4. mult (method) */
    {
      materialLatex: r`\begin{rule}[yig'indini songa ko'paytirish]
Ikki xonali sonni bir xonali songa ko'paytirish uchun uni o'nliklar va birliklarga ajratamiz, har birini ko'paytiramiz va natijalarni qo'shamiz:
\[ (a+b)\cdot c = a\cdot c + b\cdot c. \]
\end{rule}
\begin{example}
$47\cdot 6 = 40\cdot 6 + 7\cdot 6 = 240 + 42 = 282$.
\end{example}
\begin{rule}[ustun shaklida]
Avval \textbf{birliklarni} ko'paytiramiz: $7\cdot 6=42$ — $2$ ni birliklar xonasiga yozamiz, $4$ o'nlikni \textbf{yodda saqlaymiz}. Keyin \textbf{o'nliklarni}: $4\cdot 6=24$ o'nlik, unga yoddagi $4$ ni qo'shamiz — $28$ o'nlik.
\[ \begin{array}{r} 47 \\ \times\,\ 6 \\ \hline 282 \end{array} \]
\end{rule}
\begin{remark}[taxmin]
$47\approx 50$, $50\cdot 6=300$. Javob $300$ ga yaqin bo'lishi kerak — $282$ to'g'ri ko'rinadi.
\end{remark}`,
      steps: [
        {
          say: r`Endi qalamlar masalasiga qaytamiz: qirq yetti karra olti. Qirq yettini qirq va yettiga ajratamiz. Qirq karra olti — ikki yuz qirq. Yetti karra olti — qirq ikki. Qo'shamiz: ikki yuz sakson ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Yoyib ko'paytiramiz", color: BLUE },
            { type: 'write', text: r`$47 \cdot 6 = 40 \cdot 6 + 7 \cdot 6$` },
            { type: 'write', text: r`$= 240 + 42$` },
            { type: 'write', text: r`$= 282$`, color: GREEN },
            { type: 'formula', latex: r`(a + b) \cdot c = a \cdot c + b \cdot c` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Xuddi shuni ustun shaklida qisqa yozamiz. Avval birliklar: yetti karra olti — qirq ikki. Ikkini birliklar ostiga yozamiz, to'rt o'nlikni yodda saqlaymiz — qizil bilan tepaga yozib qo'ydim. Keyin o'nliklar: to'rt karra olti — yigirma to'rt, qo'shuv yoddagi to'rt — yigirma sakkiz.`,
          board: [
            { type: 'write', text: 'Ustun shaklida', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & & {\color{#e03131}\scriptstyle 4} & \\ & & 4 & 7 \\ \times & & & 6 \\ \hline & 2 & 8 & 2 \end{array}`,
            },
            { type: 'write', text: r`$7 \cdot 6 = 42$: 2 ni yozamiz, 4 yodda` },
            { type: 'write', text: r`$4 \cdot 6 = 24$, $24 + 4 = 28$` },
          ],
        },
        {
          say: r`Javobni taxmin bilan tekshiramiz. Qirq yetti — taxminan ellik. Ellik karra olti — uch yuz. Bizning javob ikki yuz sakson ikki — uch yuzga yaqin, demak, ishonsa bo'ladi. Endi o'zingiz: o'ttiz olti karra to'rt.`,
          board: [
            { type: 'write', text: r`Taxmin: $47 \approx 50$, $50 \cdot 6 = 300$` },
            { type: 'write', text: r`$282$ — $300$ ga yaqin ✓`, color: GREEN },
            { type: 'write', text: r`$36 \cdot 4 = \ ?$`, color: RED },
          ],
          check: {
            question: r`$36 \cdot 4$ nechaga teng?`,
            choices: ['$144$', '$124$', '$1224$', '$134$'],
            answerIndex: 0,
            explanation: r`$6\cdot 4=24$: $4$ ni yozamiz, $2$ yodda. $3\cdot 4=12$, $12+2=14$. Javob: $144$. Yoki: $120+24=144$.`,
          },
        },
      ],
    },
    /* 5. div (method) */
    {
      materialLatex: r`\begin{rule}[yig'indini songa bo'lish]
Bo'linuvchini shunday qo'shiluvchilarga ajratamizki, ularning har biri bo'luvchiga oson bo'linsin:
\[ (a+b):c = a:c + b:c. \]
Avval o'nliklardan bo'luvchiga bo'linadiganini olamiz, qolganini birliklar bilan birga bo'lamiz.
\end{rule}
\begin{example}
$84:3=(60+24):3=60:3+24:3=20+8=28$. \quad Tekshirish: $28\cdot 3=84$ ✓.

$96:4=(80+16):4=20+4=24$. \quad Tekshirish: $24\cdot 4=96$ ✓.
\end{example}
\begin{remark}[qoldiq]
Agar son teng bo'linmasa, qoldiq qoladi. Qoldiq doim \textbf{bo'luvchidan kichik}: $50:6=8$ (qoldiq $2$), chunki $8\cdot 6=48$ va $50-48=2<6$.
\end{remark}`,
      steps: [
        {
          say: r`Endi daftarlar: sakson to'rtni uchga bo'lamiz. Sakson to'rtni sakson va to'rtga ajratsak, sakson uchga bo'linmaydi. Shuning uchun boshqacha ajratamiz: oltmish va yigirma to'rt — ikkalasi ham uchga oson bo'linadi! Oltmish bo'lish uch — yigirma, yigirma to'rt bo'lish uch — sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Qulay qo'shiluvchilarga ajratamiz", color: BLUE },
            { type: 'write', text: r`$84 : 3 = (60 + 24) : 3$` },
            { type: 'write', text: r`$= 60 : 3 + 24 : 3$` },
            { type: 'write', text: r`$= 20 + 8 = 28$`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $28 \cdot 3 = 84$ ✓` },
            { type: 'formula', latex: r`(a + b) : c = a : c + b : c` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Yana bitta: to'qson oltini to'rtga bo'lamiz. To'qson to'rtga bo'linmaydi, saksonni olamiz — u to'rtga bo'linadi. Qolgani o'n olti. Sakson bo'lish to'rt — yigirma, o'n olti bo'lish to'rt — to'rt. Javob: yigirma to'rt.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$96 : 4 = (80 + 16) : 4$` },
            { type: 'write', text: r`$= 20 + 4 = 24$`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $24 \cdot 4 = 96$ ✓` },
          ],
        },
        {
          say: r`Ba'zan son teng bo'linmaydi. Ellikni oltiga bo'lsak: olti karra sakkiz — qirq sakkiz, ikki ortib qoladi. Ellik bo'lish olti — sakkiz, qoldiq ikki. Esda tuting: qoldiq doim bo'luvchidan kichik bo'ladi. Endi siz: yetmish sakkizni uchga bo'ling.`,
          board: [
            { type: 'write', text: r`$50 : 6 = 8$ (qoldiq $2$)` },
            { type: 'write', text: r`$8 \cdot 6 = 48$, $50 - 48 = 2 < 6$` },
            { type: 'write', text: "Qoldiq < bo'luvchi", color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$78 : 3 = \ ?$`, color: RED },
          ],
          check: {
            question: r`$78 : 3$ nechaga teng?`,
            choices: ['$26$', '$23$', '$36$', '$24$'],
            answerIndex: 0,
            explanation: r`$78=60+18$: $60:3=20$, $18:3=6$, $20+6=26$. Tekshirish: $26\cdot 3=78$ ✓.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$32\cdot 3$.
\end{example}
\begin{solution}
$2\cdot 3=6$, $3\cdot 3=9$ — yodda saqlash kerak emas. $32\cdot 3=96$.
\end{solution}
\begin{example}
$58\cdot 4$.
\end{example}
\begin{solution}
$8\cdot 4=32$: $2$ ni yozamiz, $3$ yodda. $5\cdot 4=20$, $20+3=23$. Javob: $232$. Taxmin: $60\cdot 4=240$ ✓.
\end{solution}
\begin{example}
$72:4$.
\end{example}
\begin{solution}
$72=40+32$: $40:4=10$, $32:4=8$. $72:4=18$. Tekshirish: $18\cdot 4=72$ ✓.
\end{solution}
\begin{example}[qayiqlar]
Qayiqqa $6$ kishi sig'adi. $50$ kishini daryodan o'tkazish uchun nechta qayiq kerak?
\end{example}
\begin{solution}
$50:6=8$ (qoldiq $2$). $8$ ta qayiq $48$ kishini oladi, qolgan $2$ kishi uchun yana bitta qayiq kerak: $8+1=9$. Javob: $9$ ta qayiq.
\end{solution}
\begin{example}[to'plar]
Maktabga $6$ ta qutida $15$ tadan to'p keltirildi. Ularni $5$ ta sinfga teng bo'lishdi. Har bir sinfga nechta to'p tegdi?
\end{example}
\begin{solution}
$1)$ $15\cdot 6=90$ (ta) — hammasi. $2)$ $90:5=(50+40):5=10+8=18$ (ta). Javob: $18$ ta to'p.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar — osondan qiyinga. Birinchisi: o'ttiz ikki karra uch. Birliklar: ikki karra uch — olti. O'nliklar: uch karra uch — to'qqiz. Yodda saqlash kerak bo'lmadi. Javob: to'qson olti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $32 \cdot 3$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & 3 & 2 \\ \times & & 3 \\ \hline & 9 & 6 \end{array}`,
            },
            { type: 'write', text: r`$32 \cdot 3 = 96$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: ellik sakkiz karra to'rt. Birliklar: sakkiz karra to'rt — o'ttiz ikki. Ikkini yozamiz, uchni yodda saqlaymiz. O'nliklar: besh karra to'rt — yigirma, qo'shuv uch — yigirma uch. Javob: ikki yuz o'ttiz ikki. Taxmin: oltmish karra to'rt — ikki yuz qirq, yaqin!`,
          board: [
            { type: 'write', text: r`2) $58 \cdot 4$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & & {\color{#e03131}\scriptstyle 3} & \\ & & 5 & 8 \\ \times & & & 4 \\ \hline & 2 & 3 & 2 \end{array}`,
            },
            { type: 'write', text: r`Taxmin: $60 \cdot 4 = 240$ ✓` },
          ],
        },
        {
          say: r`Uchinchisi — bo'lish: yetmish ikkini to'rtga. Yetmishdan to'rtga bo'linadigan qulay o'nliklarni olamiz — qirq. Qolgani o'ttiz ikki. Qirq bo'lish to'rt — o'n, o'ttiz ikki bo'lish to'rt — sakkiz. Javob: o'n sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $72 : 4 = (40 + 32) : 4$`, color: BLUE },
            { type: 'write', text: r`$= 10 + 8 = 18$`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $18 \cdot 4 = 72$ ✓` },
          ],
          check: {
            question: r`$64 : 4$ nechaga teng?`,
            choices: ['$16$', '$12$', '$21$', '$14$'],
            answerIndex: 0,
            explanation: r`$64=40+24$: $40:4=10$, $24:4=6$, javob $16$. Tekshirish: $16\cdot 4=64$ ✓.`,
          },
        },
        {
          say: r`To'rtinchisi — ayyor masala. Qayiqqa olti kishi sig'adi, ellik kishini o'tkazish kerak. Ellik bo'lish olti — sakkiz, qoldiq ikki. Sakkizta qayiq deb javob bersak, ikki kishi qirg'oqda qolib ketadi! Ular uchun yana bitta qayiq kerak: to'qqizta.`,
          board: [
            { type: 'write', text: '4) 6 kishilik qayiq, 50 kishi', color: BLUE },
            { type: 'write', text: r`$50 : 6 = 8$ (qoldiq $2$)` },
            { type: 'write', text: r`2 kishi uchun yana 1 ta: $8 + 1 = 9$` },
            { type: 'write', text: 'Javob: 9 ta qayiq.', color: GREEN },
          ],
          check: {
            question: "Taksiga 4 kishi sig'adi. 30 kishi uchun nechta taksi kerak?",
            choices: ['$8$', '$7$', '$6$'],
            answerIndex: 0,
            explanation: r`$30:4=7$ (qoldiq $2$). Qolgan $2$ kishi uchun yana bitta taksi: $7+1=8$.`,
          },
        },
        {
          say: r`Va oxirgisi — ikki amalli masala. Oltita qutida o'n beshtadan to'p, ularni beshta sinfga teng bo'lishdi. Avval hammasini topamiz: o'n besh karra olti — to'qson. Keyin to'qsonni beshga: ellik va qirqqa ajratamiz — o'n qo'shuv sakkiz, o'n sakkiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "5) 6 quti × 15 to'p, 5 sinfga teng", color: BLUE },
            { type: 'write', text: r`1) $15 \cdot 6 = 60 + 30 = 90$ (ta)` },
            { type: 'write', text: r`2) $90 : 5 = (50 + 40) : 5$` },
            { type: 'write', text: r`$= 10 + 8 = 18$ (ta)` },
            { type: 'write', text: "Javob: har sinfga 18 ta to'p.", color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Yodda saqlangan o'nlikni unutish: $47\cdot 6=242$ — \emph{noto'g'ri}. $4\cdot 6=24$ ga yoddagi $4$ ni qo'shish kerak edi: $28$. To'g'risi: $282$. Taxmin ($300$) ham $242$ uzoq ekanini ko'rsatadi.
\end{remark}
\begin{remark}[2-xato]
Raqamlarni alohida bo'lish: $84:3$ ni «$8:3=2$, $4:3=1$» deb, $21$ yozish — \emph{noto'g'ri}. Tekshiramiz: $21\cdot 3=63\ne 84$. Raqamlarni emas, qulay qo'shiluvchilarni bo'lamiz: $84=60+24$, javob $28$.
\end{remark}
\begin{remark}[3-xato]
Qoldiq bo'luvchidan katta: $50:6=7$ (qoldiq $8$) — \emph{noto'g'ri}, chunki $8>6$: yana bitta oltilik sig'adi. To'g'risi: $50:6=8$ (qoldiq $2$).
\end{remark}`,
      steps: [
        {
          say: r`Endi ehtiyot bo'ladigan joylar. Birinchi xato: qirq yetti karra olti — ikki yuz qirq ikki. Qayerda xato? O'nliklarni ko'paytirib, yoddagi to'rtni qo'shishni unutishgan! Taxmin ham ogohlantiradi: javob uch yuzga yaqin bo'lishi kerak edi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$47 \cdot 6 = 242$ ✗`, color: RED },
            { type: 'write', text: 'Yoddagi 4 unutilgan!', color: RED },
            { type: 'write', text: r`$24 + 4 = 28$ → $47 \cdot 6 = 282$ ✓`, color: GREEN },
            { type: 'write', text: r`Taxmin: $50 \cdot 6 = 300$` },
          ],
        },
        {
          say: r`Ikkinchi xato: sakson to'rtni uchga raqamlab bo'lish — sakkiz bo'lish uch taxminan ikki, to'rt bo'lish uch taxminan bir, javob yigirma bir. Tekshiramiz: yigirma bir karra uch — oltmish uch, sakson to'rt emas! Uchinchi xato: qoldiq bo'luvchidan katta bo'lib qolishi.`,
          board: [
            { type: 'write', text: r`$84 : 3 = 21$ ✗ (raqamlab)`, color: RED },
            { type: 'write', text: r`$21 \cdot 3 = 63 \ne 84$`, color: RED },
            { type: 'write', text: r`$84 : 3 = (60 + 24) : 3 = 28$ ✓`, color: GREEN },
            { type: 'write', text: r`$50 : 6 = 7$ (q. $8$) ✗ — $8 > 6$`, color: RED },
            { type: 'write', text: r`$50 : 6 = 8$ (q. $2$) ✓`, color: GREEN },
          ],
        },
        {
          say: r`Xatolarni tanidingiz, endi o'zingizni sinang. Yigirma to'qqiz karra uch. Yoddagi sonni unutmang va javobni taxmin bilan tekshiring: yigirma to'qqiz taxminan o'ttiz.`,
          board: [{ type: 'write', text: r`$29 \cdot 3 = \ ?$`, color: RED }],
          check: {
            question: r`$29 \cdot 3$ nechaga teng?`,
            choices: ['$87$', '$67$', '$627$', '$77$'],
            answerIndex: 0,
            explanation: r`$9\cdot 3=27$: $7$ ni yozamiz, $2$ yodda. $2\cdot 3=6$, $6+2=8$. Javob: $87$. Taxmin: $30\cdot 3=90$ ✓.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ko'paytirish: $(a+b)\cdot c=a\cdot c+b\cdot c$; \quad $47\cdot 6=240+42=282$.
\item Ustunda avval birliklar, keyin o'nliklar; yodda saqlangan o'nlikni qo'shamiz.
\item Bo'lish: $(a+b):c=a:c+b:c$; \quad $84:3=(60+24):3=28$.
\item Tekshirish: $28\cdot 3=84$. Qoldiq $<$ bo'luvchi.
\item Taxmin: $47\cdot 6\approx 50\cdot 6=300$.
\end{itemize}`,
      steps: [
        {
          say: r`Xulosa qilamiz. Ko'paytirishda sonni o'nlik va birliklarga ajratamiz, har birini ko'paytirib qo'shamiz. Ustun shaklida avval birliklar, keyin o'nliklar — va yoddagi sonni unutmaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`47 \cdot 6 = 240 + 42 = 282` },
            { type: 'formula', latex: r`84 : 3 = (60 + 24) : 3 = 28` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Bo'lishda bo'linuvchini qulay qo'shiluvchilarga ajratamiz va javobni ko'paytirish bilan tekshiramiz. Qoldiq doim bo'luvchidan kichik. Endi qalamlar va daftarlar masalasini o'zingiz yecha olasiz: ikki yuz sakson ikki qalam va har sinfga yigirma sakkiz daftar!`,
          board: [
            { type: 'write', text: r`Tekshirish: $28 \cdot 3 = 84$ ✓` },
            { type: 'write', text: "Qoldiq < bo'luvchi", color: RED },
            { type: 'write', text: r`Taxmin: $47 \cdot 6 \approx 300$` },
          ],
        },
      ],
    },
  ],
};
