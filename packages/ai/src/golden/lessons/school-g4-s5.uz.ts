import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** Ustunli diagramma ustuni: chap chekka x0, kengligi 2, asosi y = −4, balandligi h (1 katak = 5 bet). */
const bar = (x0: number, h: number, name: string, value: string) => ({
  type: 'polygon' as const,
  points: [
    [x0, -4],
    [x0 + 2, -4],
    [x0 + 2, -4 + h],
    [x0, -4 + h],
  ] as P[],
  labels: [name, '', value, ''],
});
/** Diagramma o'qi va shkalasi: 0, 10, 20, 30, 40 bet. */
const scale = () => [
  { type: 'line' as const, from: [-7, -4] as P, to: [-7, 5] as P },
  { type: 'line' as const, from: [-7, -4] as P, to: [6, -4] as P },
  ...[0, 10, 20, 30, 40].map((v, k) => ({
    type: 'point' as const,
    at: [-7, -4 + 2 * k] as P,
    label: String(v),
  })),
];
/** Kitob o'qish diagrammasi: Du 20, Se 30, Ch 10, Pa 40 bet. */
const pagesChart = () => [
  ...scale(),
  bar(-6, 4, 'Du', '20'),
  bar(-3, 6, 'Se', '30'),
  bar(0, 2, 'Ch', '10'),
  bar(3, 8, 'Pa', '40'),
];

/** 4-sinf. Kattaliklar birliklarini almashtirish, ustunli diagramma va o'rta qiymat — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s5',
  locale: 'uz',
  grade: 4,
  plan: {
    title: "Kattaliklar va ma'lumotlar",
    objectives: [
      "Uzunlik, massa va vaqt birliklari orasidagi bog'lanishlarni biladi",
      "Katta birlikdan kichikka ko'paytirib, kichikdan kattaga bo'lib o'ta oladi",
      "Murakkab kattalikni (2 soat 15 min) bitta birlikka keltirib, solishtira va qo'sha oladi",
      "Ustunli diagrammadan ma'lumotlarni o'qiy oladi",
      "Sonlarning o'rta qiymatini topa oladi va teskari masalani yecha oladi",
    ],
    prerequisites: [
      'Uzunlik, massa va vaqt birliklari (3-sinf)',
      "Ko'p xonali sonlarni ko'paytirish va bo'lish",
      "Jadvaldan ma'lumot o'qish",
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: birliklar',
        goal: 'Uzunlik, massa va vaqt birliklarini yangilash',
        keyPoints: [
          '1 m = 100 sm, 1 km = 1000 m',
          '1 kg = 1000 g, 1 t = 1000 kg',
          '1 soat = 60 min',
        ],
        exampleIdeas: ['1 km = ? m'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: 'Ikki hayotiy savol: kim ko‘p o‘ynadi va o‘rtacha nechta bet',
        keyPoints: [
          "Ali 1 soat 20 min, Vali 75 min o'ynadi — kim ko'p?",
          "To'rt kunda o'qilgan betlar — kuniga o'rtacha nechta?",
        ],
        exampleIdeas: ['1 soat 20 min va 75 min', '20, 30, 10, 40 bet'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Metr va santimetr: qachon ko‘paytiramiz?',
        goal: "Katta birlikdan kichikka ko'paytirish, kichikdan kattaga bo'lish qoidasini kashf qilish",
        keyPoints: [
          '3 m = 100 + 100 + 100 = 300 sm',
          '300 sm da nechta 100 bor — 3 m',
          "Katta → kichik: ko'paytiramiz; kichik → katta: bo'lamiz",
        ],
        exampleIdeas: ['3 m = 300 sm', '5 kg = 5000 g'],
      },
      {
        id: 'convert',
        kind: 'method',
        title: 'Murakkab kattaliklar',
        goal: 'Ikki birlikli kattalikni bitta birlikka keltirish va solishtirish',
        keyPoints: [
          '2 soat 15 min = 2·60 + 15 = 135 min',
          '240 min = 240 : 60 = 4 soat',
          'Solishtirishdan oldin bir xil birlikka keltiramiz',
        ],
        exampleIdeas: ['5 kg 300 g = 5300 g', '1 soat 20 min = 80 min > 75 min', '3 m 5 sm'],
      },
      {
        id: 'chart',
        kind: 'define',
        title: 'Ustunli diagramma',
        goal: "Diagrammani o'qish: eng ko'p, eng kam, farq, jami",
        keyPoints: [
          'Har bir kunga ustun, balandligi — betlar soni',
          'Shkalaga qarab sonni o‘qiymiz',
          "Eng ko'p, eng kam, qanchaga ko'p, jami",
        ],
        exampleIdeas: ['Du 20, Se 30, Ch 10, Pa 40', 'jami 100'],
      },
      {
        id: 'mean',
        kind: 'define',
        title: "O'rta qiymat",
        goal: "O'rta qiymatni ustunlarni tekislash orqali tushunish va formulasini yozish",
        keyPoints: [
          'Baland ustunlardan pastlariga «ulashib» tekislaymiz',
          "O'rta qiymat = yig'indi : sonlar soni",
          "O'rta qiymat eng kichik va eng katta son orasida",
        ],
        exampleIdeas: ['100 : 4 = 25', '12, 15, 18 → 15'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Zinapoya: almashtirish → qo'shish → o'rta qiymat → teskari masala → aralash",
        keyPoints: [
          '4 t, 3 sutka',
          '2 m 40 sm + 1 m 85 sm',
          "Haftalik havo harorati o'rtachasi",
          "O'rtacha 20, to'rtinchi son?",
          "Yugurish vaqtlarining o'rtachasi (min va s)",
        ],
        exampleIdeas: ['4000 kg, 72 soat', '4 m 25 sm', '20°', '22', '1 min 10 s'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, tuzatish",
        keyPoints: [
          'Soatda 100 minut deb hisoblash',
          "Har xil birlikdagi sonlarni to'g'ridan-to'g'ri qo'shish",
          "O'rta qiymatda noto'g'ri songa bo'lish yoki nolni tashlab ketish",
        ],
        exampleIdeas: ['2 soat 30 min ≠ 230 min', '3 m + 40 sm ≠ 43', '6, 9, 0, 5 → 5'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy qoidalarni jamlash',
        keyPoints: [
          "Katta birlikdan kichigiga o'tishda ko'paytiramiz, kichigidan kattasiga o'tishda bo'lamiz; soatda 60 minut bor.",
          "Kattaliklarni qo'shish yoki solishtirishdan oldin ularni bir xil birlikka keltiramiz.",
          "O'rta qiymat — barcha sonlar yig'indisini ularning soniga bo'lish natijasi, u eng kichik va eng katta son orasida bo'ladi.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Asosiy birliklarni eslaymiz.
\begin{itemize}
\item \textbf{Uzunlik:} $1$ km $= 1000$ m, $\ 1$ m $= 10$ dm $= 100$ sm, $\ 1$ dm $= 10$ sm, $\ 1$ sm $= 10$ mm.
\item \textbf{Massa:} $1$ t $= 1000$ kg, $\ 1$ kg $= 1000$ g.
\item \textbf{Vaqt:} $1$ sutka $= 24$ soat, $\ 1$ soat $= 60$ min, $\ 1$ min $= 60$ s, $\ 1$ hafta $= 7$ sutka.
\end{itemize}`,
      steps: [
        {
          say: r`Salom! Bugun biz o'lchovlar va ma'lumotlar bilan ishlaymiz. Avval birliklarni eslaylik. Uzunlik: bir metrda yuz santimetr, bir kilometrda ming metr. Massa: bir kilogrammda ming gramm. Vaqt: bir soatda oltmish minut.`,
          board: [
            { type: 'write', text: 'Birliklar', color: BLUE },
            { type: 'write', text: '1 km = 1000 m, 1 m = 100 sm, 1 sm = 10 mm' },
            { type: 'write', text: '1 t = 1000 kg, 1 kg = 1000 g' },
            { type: 'write', text: '1 sutka = 24 soat, 1 soat = 60 min, 1 min = 60 s' },
          ],
        },
        {
          say: r`Diqqat qiling: vaqtda o'nlik yoki yuzlik emas, oltmishlik bog'lanish bor. Endi tez savol: maktabdan uyingizgacha bir kilometr. Bu necha metr?`,
          board: [
            { type: 'write', text: 'Vaqt: 60 lab sanaymiz!', color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: '$1$ km necha metr?',
            choices: ['$1000$ m', '$100$ m', '$10$ m', '$60$ m'],
            answerIndex: 0,
            explanation: r`$1$ km $= 1000$ m.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[o'yin vaqti]
Ali kompyuterda $1$ soat $20$ minut, Vali $75$ minut o'ynadi. Kim ko'proq o'ynadi?
\end{example}
\begin{example}[kitob]
Madina dushanba kuni $20$ bet, seshanba $30$ bet, chorshanba $10$ bet, payshanba $40$ bet kitob o'qidi. U kuniga o'rtacha nechta bet o'qigan?
\end{example}
Birinchi savolga javob berish uchun kattaliklarni \textbf{bir xil birlikka} keltirishni, ikkinchisiga — \textbf{diagramma} va \textbf{o'rta qiymatni} o'rganamiz.`,
      steps: [
        {
          say: r`Bir savol. Ali kompyuterda bir soat yigirma minut o'ynadi, Vali esa yetmish besh minut. Kim ko'proq o'ynadi? Yetmish besh — katta son, lekin shoshilmang!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Ali: 1 soat 20 min, Vali: 75 min', color: BLUE },
            { type: 'write', text: "Kim ko'p o'ynadi?" },
          ],
        },
        {
          say: r`Ikkinchi savol. Madina to'rt kun kitob o'qidi: yigirma, o'ttiz, o'n va qirq bet. U kuniga o'rtacha nechta bet o'qigan? Bugun ikkala savolga ham javob topamiz.`,
          board: [
            { type: 'write', text: '2) 20, 30, 10, 40 bet. Kuniga o‘rtacha?', color: BLUE },
            { type: 'write', text: "Birliklar, diagramma, o'rta qiymat", color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Uch metrli arqonni olaylik. Har bir metrda $100$ sm bor, shuning uchun
\[ 3 \text{ m} = 100 + 100 + 100 = 3\cdot 100 = 300 \text{ sm}. \]
Teskarisi: $300$ sm da nechta $100$ sm bor? $300 : 100 = 3$, demak $300$ sm $= 3$ m.
\begin{rule}
Katta birlikdan kichik birlikka o'tishda \textbf{ko'paytiramiz}, kichik birlikdan katta birlikka o'tishda \textbf{bo'lamiz}.
\end{rule}`,
      steps: [
        {
          say: r`Keling, kashf qilamiz. Doskada uch metrli arqon, men uni metrlarga bo'ldim. Har bir metrda yuz santimetr. Jami: yuz qo'shuv yuz qo'shuv yuz — uch yuz santimetr. Ya'ni uchni yuzga ko'paytirdik!`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-6, 0], to: [6, 0] },
            { type: 'line', from: [-6, -0.4], to: [-6, 0.4] },
            { type: 'line', from: [-2, -0.4], to: [-2, 0.4] },
            { type: 'line', from: [2, -0.4], to: [2, 0.4] },
            { type: 'line', from: [6, -0.4], to: [6, 0.4] },
            { type: 'point', at: [-4, 1], label: '100 sm' },
            { type: 'point', at: [0, 1], label: '100 sm' },
            { type: 'point', at: [4, 1], label: '100 sm' },
            { type: 'write', text: r`$3$ m $= 3\cdot 100 = 300$ sm`, color: GREEN },
          ],
        },
        {
          say: r`Teskarisi: uch yuz santimetr necha metr? Uch yuzda nechta yuz bor — uchta. Demak bo'lamiz. Qoida: katta birlikdan kichikka — ko'paytiramiz, kichikdan kattaga — bo'lamiz. Mayda birlik ko'p bo'ladi, shuning uchun son kattalashadi.`,
          board: [
            { type: 'write', text: r`$300$ sm $= 300 : 100 = 3$ m` },
            { type: 'write', text: "Katta → kichik: ko'paytiramiz", color: RED },
            { type: 'write', text: "Kichik → katta: bo'lamiz", color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi siz bajaring. Bozordan besh kilogramm olma oldik. Bu necha gramm? Katta birlikdan kichikka o'tyapmizmi yoki aksincha?`,
          board: [{ type: 'write', text: r`$5$ kg $= \ ?$ g`, color: RED }],
          check: {
            question: '$5$ kg necha gramm?',
            choices: ['$5000$ g', '$500$ g', '$50$ g', '$5$ g'],
            answerIndex: 0,
            explanation: r`Kilogramm katta birlik, shuning uchun ko'paytiramiz: $5\cdot 1000 = 5000$ g.`,
          },
        },
      ],
    },
    /* 4. convert (method) */
    {
      materialLatex: r`Ikki birlikda yozilgan kattalikni bitta (kichik) birlikka keltiramiz:
\[ 2 \text{ soat } 15 \text{ min} = 2\cdot 60 + 15 = 135 \text{ min}, \qquad 5 \text{ kg } 300 \text{ g} = 5000 + 300 = 5300 \text{ g}. \]
Kichikdan kattaga: $240$ min $= 240 : 60 = 4$ soat; $\ 250$ sm $= 2$ m $50$ sm.
\begin{rule}
Kattaliklarni solishtirish yoki qo'shishdan oldin ularni \textbf{bir xil birlikka} keltiring.
\end{rule}
\begin{example}
Ali $1$ soat $20$ min $= 60 + 20 = 80$ min o'ynadi. $80 > 75$, demak Ali ko'proq o'ynadi.
\end{example}`,
      steps: [
        {
          say: r`Endi murakkab kattaliklar. Ikki soat o'n besh minut — bu necha minut? Har bir soatda oltmish minut: ikki karra oltmish — bir yuz yigirma, yana o'n beshni qo'shamiz — bir yuz o'ttiz besh minut.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '2 soat 15 min = ? min', color: BLUE },
            { type: 'write', text: r`$2\cdot 60 + 15 = 120 + 15 = 135$ min`, color: GREEN },
            { type: 'write', text: '5 kg 300 g = 5000 + 300 = 5300 g', color: GREEN },
            { type: 'write', text: r`$240$ min $= 240 : 60 = 4$ soat` },
          ],
        },
        {
          say: r`Endi Ali va Vali masalasiga qaytamiz. Alining vaqtini minutga o'tkazamiz: bir soat — oltmish minut, qo'shuv yigirma — sakson minut. Sakson yetmish beshdan katta. Demak Ali ko'proq o'ynagan! Solishtirishdan oldin doim bir xil birlikka keltiramiz.`,
          board: [
            { type: 'write', text: r`Ali: $60 + 20 = 80$ min, Vali: $75$ min`, color: BLUE },
            { type: 'write', text: r`$80 > 75$ — Ali ko'p o'ynadi`, color: GREEN },
            { type: 'write', text: 'Avval bir xil birlikka keltiramiz!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Sinab ko'ring: stolning uzunligi uch metr besh santimetr. Bu necha santimetr? Ehtiyot bo'ling, besh santimetrni to'g'ri qo'shing.`,
          board: [{ type: 'write', text: '3 m 5 sm = ? sm', color: RED }],
          check: {
            question: '$3$ m $5$ sm necha santimetr?',
            choices: ['$305$ sm', '$35$ sm', '$350$ sm', '$3005$ sm'],
            answerIndex: 0,
            explanation: r`$3$ m $= 300$ sm, $\ 300 + 5 = 305$ sm.`,
          },
        },
      ],
    },
    /* 5. chart (define) */
    {
      materialLatex: r`\begin{definition}
\textbf{Ustunli diagramma} — ma'lumotlarni ustunlar yordamida tasvirlash. Har bir narsaga (kunga, odamga) bitta ustun to'g'ri keladi, ustunning balandligi esa uning miqdorini bildiradi. Miqdorni chap tomondagi \textbf{shkaladan} o'qiymiz.
\end{definition}
\begin{example}
Madinaning diagrammasi: dushanba $20$, seshanba $30$, chorshanba $10$, payshanba $40$ bet.
\begin{itemize}
\item eng ko'p — payshanba ($40$ bet), eng kam — chorshanba ($10$ bet);
\item payshanba chorshanbadan $40 - 10 = 30$ bet ko'p;
\item jami: $20 + 30 + 10 + 40 = 100$ bet.
\end{itemize}
\end{example}`,
      steps: [
        {
          say: r`Endi ma'lumotlarni rasmga aylantiramiz. Madinaning to'rt kuni uchun to'rtta ustun chizdim. Chapdagi shkalaga qarang: har bir katak besh bet. Ustun qancha baland bo'lsa, o'sha kuni shuncha ko'p o'qilgan.`,
          board: [{ type: 'newPage' }, ...pagesChart()],
        },
        {
          say: r`Diagrammani o'qiymiz. Eng baland ustun — payshanba, qirq bet. Eng past ustun — chorshanba, o'n bet. Payshanba chorshanbadan qancha ko'p? Qirq minus o'n — o'ttiz bet. Hammasini qo'shsak — yuz bet.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Eng ko'p: Pa — 40, eng kam: Ch — 10", color: BLUE },
            { type: 'write', text: r`Farq: $40 - 10 = 30$ bet` },
            { type: 'write', text: r`Jami: $20 + 30 + 10 + 40 = 100$ bet`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz diagrammadan o'qing. Seshanba kuni dushanbadagidan necha bet ko'p o'qilgan? Ikki ustunning qiymatini toping va ayiring.`,
          board: [],
          check: {
            question: 'Seshanba ($30$ bet) dushanbadan ($20$ bet) necha bet ko‘p?',
            choices: ['$10$', '$50$', '$20$', '$30$'],
            answerIndex: 0,
            explanation: r`$30 - 20 = 10$ bet.`,
          },
        },
      ],
    },
    /* 6. mean (define) */
    {
      materialLatex: r`\begin{definition}
Bir nechta sonning \textbf{o'rta qiymati} (o'rtachasi) — ularning yig'indisini sonlar soniga bo'lish natijasi:
\[ \text{o'rtacha} = (a_1 + a_2 + \dots + a_n) : n. \]
\end{definition}
\begin{example}
Madina kuniga o'rtacha $(20 + 30 + 10 + 40) : 4 = 100 : 4 = 25$ bet o'qigan.
\end{example}
Diagrammada buni «tekislash» deb tasavvur qilish mumkin: baland ustunlardan ortiqchasini olib, past ustunlarga berib chiqsak, hamma ustunlar bir xil — $25$ ga teng bo'ladi.
\begin{remark}
O'rta qiymat har doim eng kichik va eng katta son orasida bo'ladi.
\end{remark}`,
      steps: [
        {
          say: r`Endi o'rtacha nimaligini ko'ramiz. Tasavvur qiling, baland ustunlar pastlariga «ulashadi». Payshanba chorshanbaga o'n besh bet beradi, seshanba dushanbaga besh bet beradi. Qarang, hamma ustunlar yigirma besh bo'ldi — qizil chiziq!`,
          board: [
            { type: 'newPage' },
            ...pagesChart(),
            { type: 'line', from: [-7, 1], to: [6, 1], color: RED },
            { type: 'point', at: [6.5, 1], label: '25' },
          ],
        },
        {
          say: r`Hisob bilan ham shunday chiqadi: hamma betlarni qo'shamiz — yuz, kunlar soniga bo'lamiz — to'rtga. Yuz bo'lingan to'rt — yigirma besh. Bu o'rta qiymat: yig'indi bo'lingan sonlar soni.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\text{o'rtacha} = \text{yig'indi} : \text{soni}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$(20 + 30 + 10 + 40) : 4 = 100 : 4 = 25$`, color: GREEN },
            { type: 'write', text: "O'rtacha 10 va 40 orasida ✓" },
          ],
        },
        {
          say: r`Endi siz hisoblang. Uch kunda o'n ikki, o'n besh va o'n sakkiz daraxt ekildi. Kuniga o'rtacha nechta daraxt ekilgan?`,
          board: [{ type: 'write', text: "12, 15, 18 — o'rtacha?", color: RED }],
          check: {
            question: r`$12$, $15$ va $18$ sonlarining o'rta qiymati nechaga teng?`,
            choices: ['$15$', '$45$', '$14$', '$22$'],
            answerIndex: 0,
            explanation: r`Yig'indi $12 + 15 + 18 = 45$, sonlar $3$ ta: $45 : 3 = 15$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$4$ t necha kg? $\ 3$ sutka necha soat?
\end{example}
\begin{solution}
$4\cdot 1000 = 4000$ kg; $\ 3\cdot 24 = 72$ soat.
\end{solution}
\begin{example}
Ikki lentaning uzunligi $2$ m $40$ sm va $1$ m $85$ sm. Ular birga qancha?
\end{example}
\begin{solution}
$240 + 185 = 425$ sm $= 4$ m $25$ sm.
\end{solution}
\begin{example}
Besh kun havo harorati: $18^\circ$, $21^\circ$, $24^\circ$, $17^\circ$, $20^\circ$. O'rtacha harorat qancha?
\end{example}
\begin{solution}
$(18 + 21 + 24 + 17 + 20) : 5 = 100 : 5 = 20^\circ$.
\end{solution}
\begin{example}[teskari masala]
To'rtta sonning o'rtachasi $20$. Ulardan uchtasi $18$, $25$ va $15$. To'rtinchi sonni toping.
\end{example}
\begin{solution}
Yig'indi: $4\cdot 20 = 80$. Ma'lum sonlar yig'indisi: $18 + 25 + 15 = 58$. To'rtinchisi: $80 - 58 = 22$.
\end{solution}
\begin{example}[qiyinroq]
Aziz $100$ m ni uch marta yugurdi: $1$ min $10$ s, $1$ min $20$ s va $1$ min. O'rtacha vaqtni toping.
\end{example}
\begin{solution}
Sekundga o'tkazamiz: $70$ s, $80$ s, $60$ s. O'rtacha: $(70 + 80 + 60) : 3 = 210 : 3 = 70$ s $= 1$ min $10$ s.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi oson: to'rt tonna necha kilogramm? Katta birlikdan kichikka — ko'paytiramiz: to'rt ming kilogramm. Uch sutka necha soat? Uch karra yigirma to'rt — yetmish ikki soat.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $4$ t $= 4\cdot 1000 = 4000$ kg`, color: GREEN },
            { type: 'write', text: r`$\ \ \ 3$ sutka $= 3\cdot 24 = 72$ soat`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: ikki metr qirq santimetr va bir metr sakson besh santimetr lentani qo'shamiz. Avval santimetrga o'tkazamiz: ikki yuz qirq va bir yuz sakson besh. Yig'indi to'rt yuz yigirma besh santimetr, ya'ni to'rt metr yigirma besh santimetr.`,
          board: [
            { type: 'write', text: '2) 2 m 40 sm + 1 m 85 sm', color: BLUE },
            { type: 'write', text: r`$240 + 185 = 425$ sm` },
            { type: 'write', text: '425 sm = 4 m 25 sm', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi: besh kunlik havo harorati. Hammasini qo'shamiz — yuz, kunlar beshta. Yuz bo'lingan besh — yigirma gradus. Qarang, yigirma eng sovuq o'n yetti va eng issiq yigirma to'rt orasida.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`3) $18^\circ, 21^\circ, 24^\circ, 17^\circ, 20^\circ$`,
              color: BLUE,
            },
            { type: 'write', text: r`$18 + 21 + 24 + 17 + 20 = 100$` },
            { type: 'write', text: r`$100 : 5 = 20^\circ$`, color: GREEN },
          ],
          check: {
            question: r`Uch kunda $8$, $11$ va $14$ ta qush sanaldi. Kuniga o'rtacha nechta?`,
            choices: ['$11$', '$33$', '$10$', '$12$'],
            answerIndex: 0,
            explanation: r`$(8 + 11 + 14) : 3 = 33 : 3 = 11$.`,
          },
        },
        {
          say: r`To'rtinchisi — teskari masala. To'rtta sonning o'rtachasi yigirma. Demak ularning yig'indisi to'rt karra yigirma — sakson. Uchta son ma'lum: o'n sakkiz, yigirma besh, o'n besh, jami ellik sakkiz. To'rtinchisi: sakson minus ellik sakkiz — yigirma ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "4) O'rtacha 20, sonlar: 18, 25, 15, ?", color: BLUE },
            { type: 'write', text: r`Yig'indi: $4\cdot 20 = 80$` },
            { type: 'write', text: r`$18 + 25 + 15 = 58$` },
            { type: 'write', text: r`$80 - 58 = 22$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Va eng qiyini. Aziz yuz metrni uch marta yugurdi: bir minut o'n sekund, bir minut yigirma sekund va bir minut. Avval hammasini sekundga o'tkazamiz: yetmish, sakson, oltmish. O'rtachasi: ikki yuz o'n bo'lingan uch — yetmish sekund, ya'ni bir minut o'n sekund.`,
          board: [
            { type: 'write', text: '5) 1 min 10 s, 1 min 20 s, 1 min', color: BLUE },
            { type: 'write', text: '70 s, 80 s, 60 s' },
            { type: 'write', text: r`$(70 + 80 + 60) : 3 = 210 : 3 = 70$ s` },
            { type: 'write', text: '70 s = 1 min 10 s', color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Uch sonning o'rtachasi $30$. Ikkitasi $25$ va $40$. Uchinchisi nechaga teng?`,
            choices: ['$25$', '$30$', '$65$', '$90$'],
            answerIndex: 0,
            explanation: r`Yig'indi $3\cdot 30 = 90$; $\ 90 - 25 - 40 = 25$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Soatda $100$ minut deb hisoblash: $2$ soat $30$ min $= 230$ min — \emph{noto'g'ri}. To'g'risi: $2\cdot 60 + 30 = 150$ min.
\end{remark}
\begin{remark}[2-xato]
Har xil birlikdagi sonlarni qo'shish: $3$ m $+ 40$ sm $= 43$ — \emph{noto'g'ri}. Avval bir xil birlikka: $300 + 40 = 340$ sm.
\end{remark}
\begin{remark}[3-xato]
O'rta qiymatda noto'g'ri songa bo'lish yoki $0$ ni tashlab ketish. $6$, $9$, $0$, $5$ ning o'rtachasi $20 : 4 = 5$, chunki sonlar to'rtta ($0$ ham son!).
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: ikki soat o'ttiz minutni ikki yuz o'ttiz minut deb yozish. Bunday qilganlar soatda yuz minut bor deb o'ylashadi. Yo'q — oltmish! Ikki karra oltmish qo'shuv o'ttiz — bir yuz ellik.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '2 soat 30 min = 230 min ✗', color: RED },
            { type: 'write', text: r`$2\cdot 60 + 30 = 150$ min ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: uch metr qo'shuv qirq santimetrni qirq uch deb yozish. Qirq uch nima — metrmi, santimetrmi? Avval bir xil birlikka keltiramiz: uch yuz qirq santimetr. Uchinchi xato: o'rtachada sonlarni noto'g'ri sanash.`,
          board: [
            { type: 'write', text: '3 m + 40 sm = 43 ✗', color: RED },
            { type: 'write', text: r`$300 + 40 = 340$ sm ✓`, color: GREEN },
            { type: 'write', text: "O'rtacha: hamma sonlarni sanaymiz!", color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Tekshiramiz. To'rt kunda Bobur olti, to'qqiz, nol va besh ta masala yechdi. Uchinchi kuni u kasal bo'lgan. Kuniga o'rtacha nechta masala yechgan? Nolni unutmang!`,
          board: [{ type: 'write', text: "6, 9, 0, 5 — o'rtacha?", color: RED }],
          check: {
            question: r`$6$, $9$, $0$, $5$ sonlarining o'rta qiymati nechaga teng?`,
            choices: ['$5$', r`$6\frac{2}{3}$`, '$20$', '$4$'],
            answerIndex: 0,
            explanation: r`Yig'indi $6 + 9 + 0 + 5 = 20$, sonlar to'rtta ($0$ ham hisoblanadi): $20 : 4 = 5$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Katta birlikdan kichikka — ko'paytiramiz, kichikdan kattaga — bo'lamiz.
\item $1$ soat $= 60$ min, $1$ min $= 60$ s, $1$ sutka $= 24$ soat (yuzlik emas!).
\item Solishtirish va qo'shishdan oldin kattaliklarni bir xil birlikka keltiramiz.
\item Ustunli diagrammada ustun balandligi — miqdor, uni shkaladan o'qiymiz.
\item O'rtacha $=$ yig'indi $:$ sonlar soni; yig'indi $=$ o'rtacha $\cdot$ soni.
\end{itemize}
\textbf{Keyingi mavzular:} o'nli kasrlar, doiraviy diagramma va o'rta arifmetik (5-sinf).`,
      steps: [
        {
          say: r`Xulosa qilamiz. Katta birlikdan kichigiga o'tishda ko'paytiramiz, kichigidan kattasiga — bo'lamiz. Vaqtda oltmishlik bog'lanishni unutmang. Solishtirishdan oldin doim bir xil birlikka keltiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: "Katta → kichik: ko'paytiramiz; aksincha: bo'lamiz" },
            { type: 'write', text: '1 soat = 60 min (100 emas!)', color: RED },
          ],
        },
        {
          say: r`Diagrammada ustun balandligi miqdorni ko'rsatadi. O'rta qiymat — yig'indi bo'lingan sonlar soni, u eng kichik va eng katta son orasida bo'ladi. Endi uy vazifasini bajaring — omad!`,
          board: [
            { type: 'formula', latex: r`\text{o'rtacha} = \text{yig'indi} : \text{soni}` },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
  ],
};
