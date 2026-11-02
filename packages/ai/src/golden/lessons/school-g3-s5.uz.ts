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
/** Bar chart: vertical axis with labels every `scale`, bars of given heights (in squares) from y = -6. */
const chart = (bars: { name: string; h: number }[], scale: number, maxH: number) => [
  { type: 'line' as const, from: [-6.5, -6] as P, to: [7.5, -6] as P },
  { type: 'line' as const, from: [-6.5, -6] as P, to: [-6.5, -6 + maxH + 0.5] as P },
  ...Array.from({ length: maxH + 1 }, (_, k) => ({
    type: 'point' as const,
    at: [-7.3, -6 + k] as P,
    label: String(k * scale),
  })),
  ...bars.flatMap((b, i) => [
    rect(-5.5 + i * 3.2, -6, 2, b.h),
    { type: 'point' as const, at: [-4.5 + i * 3.2, -6.8] as P, label: b.name },
  ]),
];
const FRUITS = [
  { name: 'olma', h: 6 },
  { name: 'banan', h: 4 },
  { name: 'uzum', h: 7 },
  { name: 'nok', h: 3 },
];

/** 3-sinf. Narx, miqdor, qiymat masalalari; jadval va ustunli diagrammalar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s5',
  locale: 'uz',
  grade: 3,
  plan: {
    title: "Masalalar va ma'lumotlar",
    objectives: [
      "Narx, miqdor va qiymat so'zlarini to'g'ri ishlata oladi",
      "Qiymat = narx · miqdor formulasidan narx va miqdorni bo'lish bilan topa oladi",
      'Bir nechta xarid qiymatini va qaytimni hisoblay oladi',
      'Jadvaldan kerakli sonni topib, solishtira va jamini hisoblay oladi',
      "Ustunli diagrammani masshtab bilan o'qiy oladi",
    ],
    prerequisites: [
      "Ko'paytirish jadvali",
      "Yaxlit yuzliklarni ko'paytirish va bo'lish",
      "1000 gacha qo'shish va ayirish",
    ],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: yuzliklar bilan hisoblash',
        goal: "Yaxlit yuzliklarni ko'paytirish va bo'lishni yangilash",
        keyPoints: [
          '8 · 4 = 32, demak 800 · 4 = 32 yuz = 3200',
          '4500 : 5 = 45 yuz : 5 = 9 yuz = 900',
        ],
        exampleIdeas: ['800 · 4 = 3200', '4500 : 5 = 900'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Do'konda",
        goal: "Narx, qiymat va qaytim kerak bo'ladigan vaziyat",
        keyPoints: [
          "Daftar 800 so'm, 4 ta daftar olamiz",
          "Sotuvchiga 5000 so'm beramiz",
          "Qancha to'laymiz va qancha qaytim olamiz?",
        ],
        exampleIdeas: ['800 · 4 = 3200', '5000 − 3200 = 1800'],
      },
      {
        id: 'price',
        kind: 'define',
        title: 'Narx, miqdor, qiymat',
        goal: "Uch kattalikni va ular orasidagi bog'lanishni tanishtirish",
        keyPoints: [
          'Narx — bitta narsaning puli',
          'Miqdor — nechta narsa olingani',
          "Qiymat — hammasi uchun to'langan pul",
          'Qiymat = narx · miqdor; narx = qiymat : miqdor; miqdor = qiymat : narx',
        ],
        exampleIdeas: ['800 · 4 = 3200', '3200 : 4 = 800', '3200 : 800 = 4'],
      },
      {
        id: 'price-examples',
        kind: 'example',
        title: 'Xarid masalalari',
        goal: 'Zinapoya: qiymat → narx → miqdor → ikki xarid va qaytim',
        keyPoints: [
          "Qiymatni topish — ko'paytiramiz",
          "Narxni topish — qiymatni miqdorga bo'lamiz",
          "Miqdorni topish — qiymatni narxga bo'lamiz",
          'Ikki xarid: har birining qiymati, keyin jami va qaytim',
        ],
        exampleIdeas: [
          '600 · 5 = 3000',
          '4500 : 5 = 900',
          '6000 : 1500 = 4',
          '2100 + 2400 = 4500, 5000 − 4500 = 500',
        ],
      },
      {
        id: 'tables',
        kind: 'define',
        title: 'Jadval',
        goal: "Jadvaldan ma'lumot o'qish: topish, solishtirish, jami",
        keyPoints: [
          'Jadvalda yuqorida nomlar, pastda sonlar',
          "Eng ko'p va eng kam qiymatni topamiz",
          "«Qancha ko'p» — ayirish, «jami» — qo'shish",
        ],
        exampleIdeas: [
          'Du 12, Se 15, Ch 9, Pa 18, Ju 6',
          '18 − 9 = 9',
          '12 + 15 + 9 + 18 + 6 = 60',
        ],
      },
      {
        id: 'charts',
        kind: 'method',
        title: 'Ustunli diagramma va masshtab',
        goal: "Diagrammadagi kataklarni masshtabga ko'paytirib o'qish",
        keyPoints: [
          "Har bir son ustun balandligi bilan ko'rsatiladi",
          "Masshtab: 1 katak = 5 o'quvchi",
          "6 katak — 6 · 5 = 30 o'quvchi",
        ],
        exampleIdeas: ['olma 30, banan 20, uzum 35, nok 15', '35 − 15 = 20'],
      },
      {
        id: 'data-examples',
        kind: 'example',
        title: "Ma'lumotlar bilan masalalar",
        goal: 'Jadvaldagi yetishmagan sonni topish va jadval bilan narx masalasini yechish',
        keyPoints: [
          "Jami ma'lum bo'lsa, yetishmagan son ayirish bilan topiladi",
          'Jadvaldan miqdorni olib, qiymatni hisoblash',
        ],
        exampleIdeas: ['120 − (45 + 38) = 37', '(4 + 6) · 900 = 9000'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: "Ehtiyot bo'ling: tipik xatolar",
        goal: 'Narx va qiymatni adashtirish, masshtabni unutish xatolarini tuzatish',
        keyPoints: [
          "Narxni topishda ko'paytirib yuborish: 3200 · 4",
          "Diagrammada kataklar sonini javob deb yozish: 7 o'rniga 35",
        ],
        exampleIdeas: ['12800 ✗ → 800 ✓', '7 ✗ → 35 ✓'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Darsda o'rganilganlarni jamlash",
        keyPoints: [
          "Qiymat narxning miqdorga ko'paytmasiga teng, narx va miqdor esa qiymatni bo'lish bilan topiladi; qaytim — berilgan puldan qiymatni ayirish.",
          "Jadvaldan kerakli sonni topamiz: «qancha ko'p» — ayiramiz, «jami» — qo'shamiz, jami ma'lum bo'lsa yetishmagan sonni ayirish bilan topamiz.",
          "Ustunli diagrammada kataklar sonini masshtabga ko'paytiramiz, shundagina haqiqiy sonni olamiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Ko'paytirish jadvalidan: $8\cdot 4=32$. Agar $8$ ta \textbf{yuzlik}ni $4$ ga ko'paytirsak, $32$ ta yuzlik chiqadi:
\[ 800\cdot 4 = 3200. \]
Bo'lishda ham shunday: $45$ yuz $:5=9$ yuz, ya'ni
\[ 4500:5=900. \]
Pul masalalarida aynan shunday sonlar ko'p uchraydi.`,
      steps: [
        {
          say: r`Salom! Bugun do'konga boramiz, lekin avval hisobni tayyorlab olamiz. Sakkiz karra to'rt — o'ttiz ikki. Demak, sakkiz yuzni to'rtga ko'paytirsak, o'ttiz ikkita yuz, ya'ni uch ming ikki yuz. Bo'lishda ham shunday: qirq besh yuzni beshga bo'lsak — to'qqiz yuz.`,
          board: [
            { type: 'write', text: 'Eslaymiz: yuzliklar', color: BLUE },
            { type: 'write', text: r`$8 \cdot 4 = 32$` },
            { type: 'write', text: r`$800 \cdot 4 = 3200$ (32 yuz)`, color: GREEN },
            { type: 'write', text: r`$4500 : 5 = 900$ (45 yuz : 5 = 9 yuz)`, color: GREEN },
          ],
        },
        {
          say: r`Qani, o'zingiz hisoblang: olti yuzni beshga ko'paytirsak qancha bo'ladi? Avval olti karra beshni eslang, keyin yuzliklarni qo'shib ayting.`,
          board: [{ type: 'write', text: r`$600 \cdot 5 = \ ?$`, color: RED }],
          check: {
            question: r`$600 \cdot 5$ nechaga teng?`,
            choices: ['$3000$', '$300$', '$605$', '$30000$'],
            answerIndex: 0,
            explanation: r`$6\cdot 5=30$, demak $6$ yuz $\cdot 5=30$ yuz $=3000$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[do'konda]
Bitta daftar $800$ so'm turadi. Aziza $4$ ta daftar oldi va sotuvchiga $5000$ so'm berdi. U qancha to'lashi kerak va qancha qaytim oladi?
\end{example}
Bu masalada uchta muhim so'z bor: bitta daftarning puli, nechta daftar olingani va hammasi uchun to'lanadigan pul. Ularni bugun \textbf{narx}, \textbf{miqdor} va \textbf{qiymat} deb ataymiz.`,
      steps: [
        {
          say: r`Aziza do'konga keldi. Bitta daftar sakkiz yuz so'm turadi, u to'rtta daftar oldi va sotuvchiga besh ming so'm berdi. U hammasi uchun qancha to'laydi? Va sotuvchi unga qancha qaytim beradi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Do'konda", color: BLUE },
            { type: 'write', text: "1 daftar — 800 so'm, 4 ta daftar" },
            { type: 'write', text: "Berdi: 5000 so'm" },
            { type: 'write', text: "To'lov? Qaytim?", color: RED },
            rect(-7, -4, 2.5, 3),
            rect(-3.5, -4, 2.5, 3),
            rect(0, -4, 2.5, 3),
            rect(3.5, -4, 2.5, 3),
            { type: 'point', at: [-5.75, -2.5], label: '800' },
            { type: 'point', at: [-2.25, -2.5], label: '800' },
            { type: 'point', at: [1.25, -2.5], label: '800' },
            { type: 'point', at: [4.75, -2.5], label: '800' },
          ],
        },
        {
          say: r`Bunday hisoblar har kuni kerak: bozorda, do'konda, oshxonada. To'g'ri hisoblay olsak, hech kim bizni aldolmaydi! Buning uchun uchta so'zni yaxshi bilish kerak — narx, miqdor va qiymat. Bugun shularni va ma'lumotlarni jadvalda o'qishni o'rganamiz.`,
          board: [
            { type: 'write', text: 'Narx, miqdor, qiymat', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. price (define) */
    {
      materialLatex: r`\begin{definition}
\textbf{Narx} — bitta narsaning puli. \textbf{Miqdor} — nechta narsa olingani. \textbf{Qiymat} — hammasi uchun to'langan pul.
\end{definition}
\begin{rule}
\[ \text{qiymat} = \text{narx}\cdot\text{miqdor}, \]
\[ \text{narx} = \text{qiymat}:\text{miqdor}, \qquad \text{miqdor} = \text{qiymat}:\text{narx}. \]
\end{rule}
\begin{solution}[do'konda]
Qiymat: $800\cdot 4=3200$ so'm. Qaytim — berilgan puldan qiymatni ayiramiz: $5000-3200=1800$ so'm.
\end{solution}`,
      steps: [
        {
          say: r`Narx — bitta narsaning puli, bizda sakkiz yuz so'm. Miqdor — nechta narsa olingani, bizda to'rtta. Qiymat — hammasi uchun to'lanadigan pul. To'rtta daftarning har biri sakkiz yuz, demak qiymat — sakkiz yuz karra to'rt, uch ming ikki yuz so'm.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Narx — 1 ta narsaning puli: 800 so'm", color: BLUE },
            { type: 'write', text: 'Miqdor — nechta: 4 ta', color: BLUE },
            { type: 'write', text: "Qiymat — hammasi uchun: ? so'm", color: BLUE },
            { type: 'formula', latex: r`\text{qiymat} = \text{narx} \cdot \text{miqdor}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$800 \cdot 4 = 3200$ so'm`, color: GREEN },
          ],
        },
        {
          say: r`Qaytimni topish oson: berilgan puldan qiymatni ayiramiz. Besh ming ayiruv uch ming ikki yuz — bir ming sakkiz yuz so'm. Formuladan yana ikkita qoida chiqadi: narxni topish uchun qiymatni miqdorga bo'lamiz, miqdorni topish uchun qiymatni narxga.`,
          board: [
            { type: 'write', text: r`Qaytim: $5000 - 3200 = 1800$ so'm`, color: GREEN },
            { type: 'formula', latex: r`\text{narx} = \text{qiymat} : \text{miqdor}` },
            { type: 'formula', latex: r`\text{miqdor} = \text{qiymat} : \text{narx}` },
            { type: 'write', text: r`$3200 : 4 = 800$, $\ 3200 : 800 = 4$` },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. «Beshta ruchka uchun to'rt ming besh yuz so'm to'landi». Bu yerda to'rt ming besh yuz — narxmi, miqdormi yoki qiymatmi? Hammasi uchun to'langan pulni nima deymiz?`,
          board: [{ type: 'write', text: "5 ta ruchka uchun 4500 so'm to'landi", color: RED }],
          check: {
            question: "«5 ta ruchka uchun 4500 so'm to'landi». 4500 so'm — bu nima?",
            choices: ['Qiymat', 'Narx', 'Miqdor'],
            answerIndex: 0,
            explanation: r`Hammasi uchun to'langan pul — qiymat. Narx — bitta ruchkaning puli: $4500:5=900$ so'm, miqdor — $5$ ta.`,
          },
        },
      ],
    },
    /* 4. price examples */
    {
      materialLatex: r`\begin{example}
Bitta muzqaymoq $600$ so'm. $5$ ta muzqaymoq qancha turadi?
\end{example}
\begin{solution}
Qiymat $=$ narx $\cdot$ miqdor: $600\cdot 5=3000$ so'm.
\end{solution}
\begin{example}
$5$ ta ruchka $4500$ so'm turadi. Bitta ruchka qancha turadi?
\end{example}
\begin{solution}
Narx $=$ qiymat $:$ miqdor: $4500:5=900$ so'm. Tekshirish: $900\cdot 5=4500$ ✓.
\end{solution}
\begin{example}
Bitta kitob $1500$ so'm. $6000$ so'mga nechta kitob olish mumkin?
\end{example}
\begin{solution}
Miqdor $=$ qiymat $:$ narx. $1500\cdot 4=6000$, demak $6000:1500=4$ ta kitob.
\end{solution}
\begin{example}[ikki xarid]
Jasur $700$ so'mdan $3$ ta daftar va $1200$ so'mdan $2$ ta ruchka oldi. U $5000$ so'm berdi. Qancha qaytim oladi?
\end{example}
\begin{solution}
$1)$ $700\cdot 3=2100$ (so'm) — daftarlar. $2)$ $1200\cdot 2=2400$ (so'm) — ruchkalar. $3)$ $2100+2400=4500$ (so'm) — jami. $4)$ $5000-4500=500$ (so'm). Javob: $500$ so'm qaytim.
\end{solution}`,
      steps: [
        {
          say: r`Endi masalalar — osondan qiyinga. Birinchisi: bitta muzqaymoq olti yuz so'm, beshta muzqaymoq qancha? Narx va miqdor ma'lum, qiymatni topamiz — ko'paytiramiz: olti yuz karra besh, uch ming so'm.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "1) Narx 600 so'm, miqdor 5 ta", color: BLUE },
            { type: 'write', text: r`Qiymat $= 600 \cdot 5 = 3000$ so'm`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: beshta ruchka to'rt ming besh yuz so'm. Bittasi qancha? Endi qiymat va miqdor ma'lum, narxni topamiz — bo'lamiz: to'rt ming besh yuz bo'lish besh — to'qqiz yuz so'm. Ko'paytirish bilan tekshiramiz: to'qqiz yuz karra besh — to'rt ming besh yuz.`,
          board: [
            { type: 'write', text: "2) Qiymat 4500 so'm, miqdor 5 ta", color: BLUE },
            { type: 'write', text: r`Narx $= 4500 : 5 = 900$ so'm`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $900 \cdot 5 = 4500$ ✓` },
          ],
        },
        {
          say: r`Uchinchisi: bitta kitob bir ming besh yuz so'm, olti ming so'mga nechta kitob olamiz? Miqdorni topamiz: qiymatni narxga bo'lamiz. Bir ming besh yuzni necha marta olsak, olti ming bo'ladi? Uch ming, to'rt ming besh yuz, olti ming — to'rt marta!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "3) Narx 1500 so'm, qiymat 6000 so'm", color: BLUE },
            { type: 'write', text: r`$1500 \cdot 4 = 6000$` },
            { type: 'write', text: r`Miqdor $= 6000 : 1500 = 4$ ta`, color: GREEN },
          ],
          check: {
            question: "Bitta qalam 400 so'm. 2800 so'mga nechta qalam olish mumkin?",
            choices: ['$7$', '$6$', '$8$', '$1120$'],
            answerIndex: 0,
            explanation: r`Miqdor $=$ qiymat $:$ narx: $28$ yuz $:4$ yuz $=7$. Tekshirish: $400\cdot 7=2800$ ✓.`,
          },
        },
        {
          say: r`To'rtinchisi — eng qiyini. Jasur yetti yuz so'mdan uchta daftar va bir ming ikki yuz so'mdan ikkita ruchka oldi, besh ming so'm berdi. Avval har bir xaridning qiymatini topamiz, keyin jamini, oxirida qaytimni. To'rt amal — lekin har biri oson!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) 3 daftar × 700, 2 ruchka × 1200', color: BLUE },
            { type: 'write', text: r`1) $700 \cdot 3 = 2100$ (so'm)` },
            { type: 'write', text: r`2) $1200 \cdot 2 = 2400$ (so'm)` },
            { type: 'write', text: r`3) $2100 + 2400 = 4500$ (so'm)` },
            { type: 'write', text: r`4) $5000 - 4500 = 500$ (so'm)` },
            { type: 'write', text: "Javob: 500 so'm qaytim.", color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question:
              "Non 3000 so'm, sut 4000 so'm. 2 ta non va 1 ta sut olib, 10000 so'm berildi. Qaytim qancha?",
            choices: ["$0$ so'm", "$3000$ so'm", "$7000$ so'm"],
            answerIndex: 0,
            explanation: r`$3000\cdot 2=6000$, $6000+4000=10000$, qaytim: $10000-10000=0$ so'm — pul aynan yetdi.`,
          },
        },
      ],
    },
    /* 5. tables (define) */
    {
      materialLatex: r`\begin{definition}
\textbf{Jadval} ma'lumotlarni qatorlar va ustunlarga joylashtiradi: yuqorida nomlar, pastda sonlar.
\end{definition}
\begin{example}[kutubxona]
Bir hafta davomida kutubxonadan olingan kitoblar:
\[ \begin{array}{|c|c|c|c|c|c|} \hline \text{Kun} & \text{Du} & \text{Se} & \text{Ch} & \text{Pa} & \text{Ju} \\ \hline \text{Kitoblar} & 12 & 15 & 9 & 18 & 6 \\ \hline \end{array} \]
\end{example}
\begin{rule}[jadval bilan ishlash]
\begin{itemize}
\item kerakli katakni topamiz: seshanba — $15$ ta;
\item eng ko'p — payshanba ($18$), eng kam — juma ($6$);
\item «qancha ko'p» — ayiramiz: $18-9=9$;
\item «jami» — hammasini qo'shamiz: $12+15+9+18+6=60$.
\end{itemize}
\end{rule}`,
      steps: [
        {
          say: r`Endi darsning ikkinchi qismi — ma'lumotlar. Kutubxonachi bir hafta davomida nechta kitob olinganini jadvalga yozdi. Yuqori qatorda — hafta kunlari, pastki qatorda — kitoblar soni. Seshanba kuni nechta kitob olingan? Ustunni topamiz: o'n besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Jadval: olingan kitoblar', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{|c|c|c|c|c|c|} \hline \text{Kun} & \text{Du} & \text{Se} & \text{Ch} & \text{Pa} & \text{Ju} \\ \hline \text{Kitob} & 12 & 15 & 9 & 18 & 6 \\ \hline \end{array}`,
            },
            { type: 'write', text: 'Seshanba: 15 ta' },
          ],
        },
        {
          say: r`Endi solishtiramiz. Eng ko'p kitob payshanba olingan — o'n sakkizta, eng kam — juma, oltita. Payshanba chorshanbadan qancha ko'p? Ayiramiz: o'n sakkiz ayiruv to'qqiz — to'qqiz. Hafta bo'yi jami nechta? Hammasini qo'shamiz: oltmish.`,
          board: [
            { type: 'write', text: "Eng ko'p: Pa (18), eng kam: Ju (6)", color: GREEN },
            { type: 'write', text: r`Pa − Ch: $18 - 9 = 9$ ta ko'p` },
            { type: 'write', text: r`Jami: $12 + 15 + 9 + 18 + 6 = 60$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz jadvalga qarang. Dushanba kuni juma kunidan nechta ko'p kitob olingan? Avval ikkala sonni toping, keyin qaysi amal kerakligini o'ylang.`,
          board: [{ type: 'write', text: "Du Ju dan nechta ko'p?", color: RED }],
          check: {
            question:
              "Jadval: Du 12, Se 15, Ch 9, Pa 18, Ju 6. Dushanba juma kunidan nechta ko'p kitob olingan?",
            choices: ['$6$', '$18$', '$2$'],
            answerIndex: 0,
            explanation: r`«Nechta ko'p» — ayiramiz: $12-6=6$ ta.`,
          },
        },
      ],
    },
    /* 6. charts (method) */
    {
      materialLatex: r`\begin{definition}
\textbf{Ustunli diagrammada} har bir son ustun balandligi bilan ko'rsatiladi. Diagrammaning \textbf{masshtabi} bitta katak nechani bildirishini aytadi.
\end{definition}
\begin{example}[sevimli meva]
Masshtab: $1$ katak $=5$ o'quvchi. Ustunlar: olma — $6$ katak, banan — $4$, uzum — $7$, nok — $3$.
\end{example}
\begin{solution}
Kataklar sonini masshtabga ko'paytiramiz: olma $6\cdot 5=30$, banan $4\cdot 5=20$, uzum $7\cdot 5=35$, nok $3\cdot 5=15$ o'quvchi. Uzumni nokdan $35-15=20$ ta ko'p o'quvchi yoqtiradi.
\end{solution}`,
      steps: [
        {
          say: r`Ma'lumotni rasm bilan ham ko'rsatish mumkin — bu ustunli diagramma. O'quvchilardan sevimli mevasini so'rashdi. Har bir meva uchun ustun chizildi: ustun qancha baland bo'lsa, o'sha mevani shuncha ko'p bola yoqtiradi. Eng baland ustun — uzum!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Sevimli meva', color: BLUE },
            { type: 'write', text: "1 katak = 5 o'quvchi", color: RED },
            ...chart(FRUITS, 5, 7),
          ],
        },
        {
          say: r`Diqqat: chap tomondagi sonlarga qarang — beshtalab yozilgan. Ya'ni bitta katak — besh o'quvchi. Olma ustuni olti katak, demak olti karra besh — o'ttiz o'quvchi. Banan — to'rt karra besh, yigirma. Uzum — o'ttiz besh, nok — o'n besh.`,
          board: [
            { type: 'write', text: r`Olma: $6 \cdot 5 = 30$` },
            { type: 'write', text: r`Banan: $4 \cdot 5 = 20$` },
            { type: 'write', text: r`Uzum: $7 \cdot 5 = 35$` },
            { type: 'write', text: r`Nok: $3 \cdot 5 = 15$` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi siz: uzumni nokdan nechta ko'p o'quvchi yoqtiradi? Avval har bir ustunni o'quvchilarga aylantiring, keyin solishtiring.`,
          board: [{ type: 'write', text: "Uzum nokdan nechta ko'p?", color: RED }],
          check: {
            question:
              "1 katak = 5 o'quvchi. Uzum — 7 katak, nok — 3 katak. Uzumni nechta ko'p o'quvchi yoqtiradi?",
            choices: ['$20$', '$4$', '$50$'],
            answerIndex: 0,
            explanation: r`Uzum: $7\cdot 5=35$, nok: $3\cdot 5=15$. Farq: $35-15=20$. Yoki: $4$ katak farq $\cdot 5=20$.`,
          },
        },
      ],
    },
    /* 7. data examples */
    {
      materialLatex: r`\begin{example}[yetishmagan son]
Uchta sinf jami $120$ kg makulatura yig'di:
\[ \begin{array}{|c|c|c|c|c|} \hline \text{Sinf} & 3A & 3B & 3V & \text{Jami} \\ \hline \text{kg} & 45 & 38 & ? & 120 \\ \hline \end{array} \]
3V sinf necha kilogramm yig'gan?
\end{example}
\begin{solution}
$1)$ $45+38=83$ (kg) — 3A va 3B. $2)$ $120-83=37$ (kg). Javob: $37$ kg. Tekshirish: $45+38+37=120$ ✓.
\end{solution}
\begin{example}[jadval va narx]
Do'konda ruchka $900$ so'mdan sotiladi. Sotilgan ruchkalar: dushanba — $4$ ta, seshanba — $6$ ta. Ikki kunda qancha pul tushgan?
\end{example}
\begin{solution}
$1)$ $4+6=10$ (ta) — jami ruchka. $2)$ $900\cdot 10=9000$ (so'm). Javob: $9000$ so'm.
\end{solution}`,
      steps: [
        {
          say: r`Endi ma'lumotlar bilan masalalar. Uchta sinf jami bir yuz yigirma kilogramm makulatura yig'di. Jadvalda 3V sinfning soni yo'q. Jami ma'lum bo'lsa, yetishmagan sonni ayirish bilan topamiz: avval ma'lumlarini qo'shamiz — sakson uch, keyin bir yuz yigirmadan ayiramiz — o'ttiz yetti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Yetishmagan son', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{|c|c|c|c|c|} \hline \text{Sinf} & 3A & 3B & 3V & \text{Jami} \\ \hline \text{kg} & 45 & 38 & ? & 120 \\ \hline \end{array}`,
            },
            { type: 'write', text: r`1) $45 + 38 = 83$ (kg)` },
            { type: 'write', text: r`2) $120 - 83 = 37$ (kg)`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $45 + 38 + 37 = 120$ ✓` },
          ],
        },
        {
          say: r`Ikkinchisi — jadval va narx birga. Ruchka to'qqiz yuz so'm, dushanba to'rtta, seshanba oltita sotildi. Avval miqdorni topamiz: to'rt qo'shuv olti — o'nta ruchka. Keyin qiymat: to'qqiz yuz karra o'n — to'qqiz ming so'm.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "2) Ruchka 900 so'm: Du 4 ta, Se 6 ta", color: BLUE },
            { type: 'write', text: r`1) $4 + 6 = 10$ (ta)` },
            { type: 'write', text: r`2) $900 \cdot 10 = 9000$ (so'm)` },
            { type: 'write', text: "Javob: 9000 so'm.", color: GREEN },
          ],
          check: {
            question:
              "To'rt kunda jami 100 ta non sotildi: 28, 25, 22 va ? ta. To'rtinchi kuni nechta non sotilgan?",
            choices: ['$25$', '$75$', '$35$'],
            answerIndex: 0,
            explanation: r`$28+25+22=75$, $100-75=25$ ta. Tekshirish: $75+25=100$ ✓.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Narx va qiymatni adashtirish. «$4$ ta daftar $3200$ so'm. Bittasi qancha?» $3200\cdot 4=12800$ — \emph{noto'g'ri}: bitta daftar hammasidan qimmat bo'lib qoldi! Narx $=$ qiymat $:$ miqdor: $3200:4=800$ so'm.
\end{remark}
\begin{remark}[2-xato]
Diagrammada kataklar sonini javob deb yozish. Uzum ustuni $7$ katak, lekin $1$ katak $=5$ o'quvchi. Javob $7$ emas, $7\cdot 5=35$ o'quvchi.
\end{remark}
\begin{remark}[maslahat]
Javobni mantiq bilan tekshiring: bitta narsaning narxi hammasining qiymatidan katta bo'la olmaydi.
\end{remark}`,
      steps: [
        {
          say: r`Endi ehtiyot bo'ladigan joylar. Birinchi xato: to'rtta daftar uch ming ikki yuz so'm, bittasi qancha? Ba'zilar ko'paytirib, o'n ikki ming sakkiz yuz deyishadi. O'ylab ko'ring: bitta daftar to'rttasidan qimmat bo'lishi mumkinmi? Yo'q! Narxni topish uchun bo'lamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "4 ta daftar — 3200 so'm. 1 tasi?", color: BLUE },
            { type: 'write', text: r`$3200 \cdot 4 = 12800$ ✗`, color: RED },
            { type: 'write', text: '1 ta daftar hammasidan qimmat?!', color: RED },
            { type: 'write', text: r`$3200 : 4 = 800$ so'm ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato diagrammada: «uzumni nechta o'quvchi yoqtiradi?» degan savolga «yetti» deb javob berish. Yetti — bu kataklar soni! Masshtabni unutmaymiz: yetti karra besh — o'ttiz besh o'quvchi.`,
          board: [
            { type: 'write', text: 'Uzum: 7 katak → 7 ✗', color: RED },
            { type: 'write', text: r`$7 \cdot 5 = 35$ o'quvchi ✓`, color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingizni sinang. Uchta bir xil o'yinchoq uchun to'qqiz ming so'm to'landi. Bitta o'yinchoqning narxi qancha? Javob mantiqiy bo'lishini tekshiring.`,
          board: [{ type: 'write', text: "3 ta o'yinchoq — 9000 so'm. Narxi?", color: RED }],
          check: {
            question: "3 ta bir xil o'yinchoq 9000 so'm turadi. Bitta o'yinchoq qancha turadi?",
            choices: ["$3000$ so'm", "$27000$ so'm", "$9003$ so'm"],
            answerIndex: 0,
            explanation: r`Narx $=$ qiymat $:$ miqdor: $9000:3=3000$ so'm. Tekshirish: $3000\cdot 3=9000$ ✓.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\text{qiymat}=\text{narx}\cdot\text{miqdor}$; \ $\text{narx}=\text{qiymat}:\text{miqdor}$; \ $\text{miqdor}=\text{qiymat}:\text{narx}$.
\item Qaytim $=$ berilgan pul $-$ qiymat: $5000-3200=1800$.
\item Jadval: «qancha ko'p» — ayirish, «jami» — qo'shish, yetishmagan son — jamidan ayirish.
\item Diagramma: kataklar soni $\cdot$ masshtab: $7\cdot 5=35$.
\end{itemize}`,
      steps: [
        {
          say: r`Xulosa qilamiz. Qiymat — narx karra miqdor. Narxni yoki miqdorni topish uchun esa qiymatni bo'lamiz. Qaytim — berilgan puldan qiymatni ayirish. Aziza to'rtta daftar uchun uch ming ikki yuz to'ladi va bir ming sakkiz yuz qaytim oldi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`\text{qiymat} = \text{narx} \cdot \text{miqdor}` },
            { type: 'write', text: r`Qaytim: $5000 - 3200 = 1800$ so'm` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Jadvalda kerakli katakni topamiz, solishtirish uchun ayiramiz, jami uchun qo'shamiz. Diagrammada esa kataklarni masshtabga ko'paytirishni unutmaymiz. Endi siz do'konda ham, jadval oldida ham adashmaysiz!`,
          board: [
            { type: 'write', text: "Jadval: ayirish — solishtirish, qo'shish — jami" },
            { type: 'write', text: 'Diagramma: katak · masshtab', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
  ],
};
