import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
/** a road: a line at height y from x = -6 with n equal hourly jumps of length step, each tick labelled */
const road = (n: number, step: number, labels: string[], y = -2): A[] => [
  { type: 'line', from: [-7, y], to: [7, y] },
  ...range(0, n + 1).map(
    (k): A => ({ type: 'line', from: [-6 + k * step, y - 0.4], to: [-6 + k * step, y + 0.4] }),
  ),
  ...range(0, n).flatMap((k): A[] => [
    {
      type: 'line',
      from: [-6 + k * step, y + 0.6],
      to: [-6 + (k + 0.5) * step, y + 1.6],
      color: GREEN,
    },
    {
      type: 'line',
      from: [-6 + (k + 0.5) * step, y + 1.6],
      to: [-6 + (k + 1) * step, y + 0.6],
      color: GREEN,
    },
  ]),
  ...labels.map((t, k): A => ({ type: 'point', at: [-6.4 + k * step, y - 1.4], label: t })),
];
/** two travellers moving towards each other on a segment from -6 to 6 */
const meet = (left: string, right: string, dist: string): A[] => [
  { type: 'line', from: [-6, -2], to: [6, -2] },
  { type: 'circle', center: [-6, -2], r: 0.3 },
  { type: 'circle', center: [6, -2], r: 0.3 },
  { type: 'line', from: [-5.5, -1], to: [-3, -1], color: BLUE },
  { type: 'line', from: [-3.6, -0.6], to: [-3, -1], color: BLUE },
  { type: 'line', from: [-3.6, -1.4], to: [-3, -1], color: BLUE },
  { type: 'line', from: [5.5, -1], to: [3, -1], color: RED },
  { type: 'line', from: [3.6, -0.6], to: [3, -1], color: RED },
  { type: 'line', from: [3.6, -1.4], to: [3, -1], color: RED },
  { type: 'point', at: [-6.5, 0], label: left },
  { type: 'point', at: [2.5, 0], label: right },
  { type: 'point', at: [-1, -3.4], label: dist },
];

/** 4-sinf. Tushuncha darsi: tezlik, vaqt, masofa — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s2',
  conceptId: 'g4-speed',
  locale: 'uz',
  grade: 4,
  plan: {
    title: 'Tezlik, vaqt, masofa',
    objectives: [
      'Tezlik — vaqt birligida bosib o‘tilgan masofa ekanini tushuntira oladi',
      'Tezlik birliklarini o‘qiy va yoza oladi: km/soat, m/min',
      'S = v · t, v = S : t, t = S : v formulalari bilan masala yecha oladi',
      'Qarama-qarshi harakatda yaqinlashish tezligini (v₁ + v₂) topa oladi',
      'Hisoblashdan oldin birliklarni bir xil qiladi',
    ],
    prerequisites: ["Ko'paytirish va bo'lish o'zaro bog'liqligi", 'km, m; soat, minut'],
    durationMin: 35,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: ko'paytirish va bo'lish bog'liqligi",
        goal: "«Har biriga teng» masalalarida ko'paytirish va bo'lishni yangilash",
        keyPoints: ['Kuniga 8 bet, 5 kun → 40 bet', '40 : 5 = 8, 40 : 8 = 5'],
        exampleIdeas: ['40 bet 5 kunda → kuniga 8 bet'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Kim tezroq?',
        goal: 'Masofa va vaqt har xil bo‘lsa, tezlikni solishtirish kerakligini ko‘rsatish',
        keyPoints: ['Velosipedchi: 30 km 2 soatda', 'Piyoda: 12 km 3 soatda'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Har soatda bir xil masofa',
        goal: 'Masofa = tezlik × vaqt ekanini sakrashlar orqali kashf qilish',
        keyPoints: ['60 km har soatda: 60, 120, 180', 'S = 60 · 3'],
        exampleIdeas: ['Piyoda 4 km/soat, 3 soat → 12 km'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Tezlik: ta‘rif va uchta formula',
        goal: 'Tezlik ta‘rifi, birliklari va S, v, t orasidagi bog‘lanish',
        keyPoints: [
          'Tezlik — vaqt birligida bosib o‘tilgan masofa',
          'S = v · t',
          'v = S : t, t = S : v',
        ],
        exampleIdeas: ['240 km 4 soatda → 60 km/soat'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Qarama-qarshi harakat',
        goal: 'Bir-biriga qarab harakatda yaqinlashish tezligi v₁ + v₂',
        keyPoints: [
          '90 km, 20 va 25 km/soat',
          'Yaqinlashish tezligi 45 km/soat',
          't = 90 : 45 = 2 soat',
        ],
        exampleIdeas: ['18 km, 4 va 5 km/soat → 2 soat'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: 'Masofa → tezlik → vaqt → birliklarni almashtirish → uchrashish',
        keyPoints: [
          '80 km/soat, 5 soat',
          '1800 km 2 soatda',
          '45 km, 15 km/soat',
          '5 km/soat, 2 soat → m',
          '360 km, 70 va 50 km/soat',
        ],
        exampleIdeas: ['400 km', '900 km/soat', '3 soat', '10 000 m', '3 soat'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Formulani adashtirish, birliklarni aralashtirish, uchrashishda tezliklarni ayirish',
        keyPoints: ['v = S · t ✗', 'km/soat va minut aralash ✗', 'v₁ − v₂ ✗'],
        exampleIdeas: ['To‘g‘ri formulani tanlash'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: ['S = v · t', 'v = S : t, t = S : v', 'Uchrashish: v₁ + v₂'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Kitobni har kuni $8$ betdan o'qisak, $5$ kunda $8 \cdot 5 = 40$ bet o'qiymiz. Teskari masalalar bo'lish bilan yechiladi: $40 : 5 = 8$ (kuniga necha bet), $\ 40 : 8 = 5$ (necha kunda).`,
      steps: [
        {
          say: r`Salom, do'stim! Avval tanish masalani eslaylik. Kitobni har kuni sakkiz betdan o'qisak, besh kunda nechta bet o'qiymiz? Sakkiz karra besh — qirq bet. Bu yerda uchta kattalik bor: har kungi bet, kunlar soni va jami bet.`,
          board: [
            { type: 'write', text: r`kuniga $8$ bet, $5$ kun: $8 \cdot 5 = 40$ bet`, color: BLUE },
            ...road(5, 2.4, ['0', '8', '16', '24', '32', '40']),
          ],
        },
        {
          say: r`Teskari savollar ham bor. Qirq bet besh kunda o'qilsa, kuniga necha bet? Qirq bo'lingan besh — sakkiz. Kuniga sakkiz betdan o'qisak, qirq betni necha kunda o'qiymiz? Qirq bo'lingan sakkiz — besh kun. Bugun xuddi shu fikr yo'lda ham ishlashini ko'ramiz.`,
          board: [
            { type: 'write', text: r`$40 : 5 = 8$ — kuniga necha bet`, color: GREEN },
            { type: 'write', text: r`$40 : 8 = 5$ — necha kunda`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Qani, o'zingiz hisoblang: usta oltita kunda qirq sakkizta stul yasadi, har kuni bir xil miqdorda. U kuniga nechta stul yasagan?`,
          board: [{ type: 'write', text: r`$6$ kunda $48$ stul, kuniga $= \ ?$`, color: RED }],
          check: {
            question: 'Usta kuniga nechta stul yasagan?',
            choices: ['$8$', '$54$', '$42$', '$288$'],
            answerIndex: 0,
            explanation: r`$48 : 6 = 8$ ta stul. ($54 = 48 + 6$; $\ 42 = 48 - 6$; $\ 288 = 48 \cdot 6$.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Velosipedchi $2$ soatda $30$ km yo'l bosdi, piyoda esa $3$ soatda $12$ km. Kim tezroq harakatlandi?
\end{example}
Masofalar ham, vaqtlar ham har xil — to'g'ridan-to'g'ri solishtirib bo'lmaydi. Har biri \emph{bir soatda} qancha yurganini topamiz: $30 : 2 = 15$ km va $12 : 3 = 4$ km. Velosipedchi tezroq. Bir soatda bosib o'tilgan masofa — \textbf{tezlik}.`,
      steps: [
        {
          say: r`Bir savol. Velosipedchi ikki soatda o'ttiz kilometr yurdi, piyoda esa uch soatda o'n ikki kilometr. Kim tezroq? Masofalar ham har xil, vaqtlar ham har xil. Qanday solishtiramiz?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Velosipedchi: $30$ km, $2$ soat`, color: BLUE },
            { type: 'write', text: r`Piyoda: $12$ km, $3$ soat`, color: BLUE },
            { type: 'write', text: 'Kim tezroq?', color: RED },
          ],
        },
        {
          say: r`Fikr oddiy: har biri bir soatda qancha yurganini topamiz. Velosipedchi: o'ttiz bo'lingan ikki — soatiga o'n besh kilometr. Piyoda: o'n ikki bo'lingan uch — soatiga to'rt kilometr. Velosipedchi tezroq! Bir soatda bosib o'tilgan masofa — bu tezlik. Bugun u bilan tanishamiz.`,
          board: [
            { type: 'write', text: r`$30 : 2 = 15$ km har soatda`, color: GREEN },
            { type: 'write', text: r`$12 : 3 = 4$ km har soatda`, color: GREEN },
            { type: 'write', text: 'Bir soatdagi masofa — tezlik', color: RED },
            { type: 'box', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Avtomobil har soatda $60$ km yuradi. $1$ soatda — $60$ km, $2$ soatda — $120$ km, $3$ soatda — $180$ km. Har soatda bir xil sakrash: masofa $= 60 \cdot$ (soatlar soni).`,
      steps: [
        {
          say: r`Avtomobil har soatda oltmish kilometr yuradi. Bir soatdan keyin — oltmish, ikki soatdan keyin — bir yuz yigirma, uch soatdan keyin — bir yuz sakson kilometr. Har soatda bir xil sakrash! Demak, uch soatda oltmish karra uch kilometr yuradi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Har soatda $60$ km`, color: BLUE },
            { type: 'write', text: r`$3$ soatda: $60 \cdot 3 = 180$ km`, color: GREEN },
            ...road(3, 4, ['0', '60', '120', '180']),
          ],
        },
        {
          say: r`Ko'rdingizmi? Masofani topish uchun bir soatda yurilgan masofani soatlar soniga ko'paytiramiz. Bu kitob o'qish masalasining aynan o'zi: kuniga necha bet — soatiga necha kilometr, kunlar — soatlar, jami bet — jami masofa.`,
          board: [
            { type: 'write', text: 'masofa = (bir soatdagi masofa) × (soatlar)', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi siz. Piyoda har soatda to'rt kilometr yuradi. U uch soatda qancha masofani bosib o'tadi?`,
          board: [{ type: 'write', text: r`har soatda $4$ km, $3$ soat: $\ ?$`, color: RED }],
          check: {
            question: 'Piyoda 3 soatda qancha yuradi?',
            choices: ['$12$ km', '$7$ km', '$34$ km', '$1$ km'],
            answerIndex: 0,
            explanation: r`$4 \cdot 3 = 12$ km. ($7 = 4 + 3$ — qo'shilgan; $34$ — raqamlar yonma-yon; $1 = 4 - 3$.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
\textbf{Tezlik} — vaqt birligida (bir soatda, bir minutda) bosib o'tilgan masofa. Tezlik birliklari: km/soat («kilometr soatiga»), m/min, m/s.
\end{definition}
Masofani $S$, tezlikni $v$, vaqtni $t$ bilan belgilaymiz.
\begin{rule}
\[S = v \cdot t, \qquad v = S : t, \qquad t = S : v.\]
\end{rule}
Masalan, $240$ km ni $4$ soatda bosgan avtobusning tezligi: $v = 240 : 4 = 60$ km/soat.`,
      steps: [
        {
          say: r`Endi aniq qilib aytamiz. Tezlik — vaqt birligida, ya'ni bir soatda yoki bir minutda bosib o'tilgan masofa. Uni «kilometr soatiga» yoki «metr minutiga» deb o'qiymiz. Masofani katta S, tezlikni lotincha v, vaqtni t harfi bilan belgilaymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Tezlik — bir soatda (minutda) bosilgan yo‘l', color: BLUE },
            { type: 'write', text: 'km/soat, m/min' },
            { type: 'write', text: r`$S$ — masofa, $\ v$ — tezlik, $\ t$ — vaqt` },
          ],
        },
        {
          say: r`Asosiy formula: masofa teng tezlik karra vaqt. Undan yana ikkitasi kelib chiqadi, xuddi kitob masalasidagidek. Tezlikni topish uchun masofani vaqtga bo'lamiz. Vaqtni topish uchun masofani tezlikka bo'lamiz. Uchburchak yordam beradi: tepada S, pastda v va t.`,
          board: [
            { type: 'formula', latex: r`S = v \cdot t` },
            { type: 'box', color: RED },
            { type: 'formula', latex: r`v = S : t, \qquad t = S : v` },
            {
              type: 'polygon',
              points: [
                [0, 0.5],
                [-3, -4],
                [3, -4],
              ],
            },
            { type: 'line', from: [-1.5, -1.75], to: [1.5, -1.75] },
            { type: 'line', from: [0, -1.75], to: [0, -4] },
            { type: 'point', at: [-0.3, -1.2], label: 'S' },
            { type: 'point', at: [-1.4, -3.2], label: 'v' },
            { type: 'point', at: [0.9, -3.2], label: 't' },
          ],
        },
        {
          say: r`Bir misol. Avtobus ikki yuz qirq kilometrni to'rt soatda bosib o'tdi. Uning tezligi qancha? Tezlik — masofa bo'lingan vaqt: ikki yuz qirq bo'lingan to'rt — oltmish kilometr soatiga. Tekshiramiz: oltmish karra to'rt — ikki yuz qirq.`,
          board: [
            { type: 'write', text: r`$v = 240 : 4 = 60$ km/soat`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $60 \cdot 4 = 240$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Avtomobil uch yuz kilometrni besh soatda bosib o'tdi. Uning tezligi qancha?`,
          board: [
            { type: 'write', text: r`$S = 300$ km, $\ t = 5$ soat, $\ v = \ ?$`, color: RED },
          ],
          check: {
            question: 'Avtomobilning tezligi:',
            choices: ['$60$ km/soat', r`$1\,500$ km/soat`, '$305$ km/soat', '$295$ km/soat'],
            answerIndex: 0,
            explanation: r`$v = S : t = 300 : 5 = 60$ km/soat. ($1\,500 = 300 \cdot 5$ — ko'paytirilgan; $305$ va $295$ — qo'shilgan va ayirilgan.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Qarama-qarshi harakat.} Ikki kishi bir-biriga qarab yursa, ular orasidagi masofa har soatda ikkala tezlik yig'indisiga qisqaradi — bu \textbf{yaqinlashish tezligi}: $\ v_1 + v_2$.

Masalan, $A$ va $B$ orasidagi masofa $90$ km. Ikki velosipedchi bir vaqtda bir-biriga qarab $20$ km/soat va $25$ km/soat tezlik bilan yo'lga chiqdi. Yaqinlashish tezligi $20 + 25 = 45$ km/soat, uchrashish vaqti $90 : 45 = 2$ soat.`,
      steps: [
        {
          say: r`Endi qiziqroq masala. Ikki qishloq orasi to'qson kilometr. Ikki velosipedchi bir vaqtda bir-biriga qarab yo'lga chiqdi: birinchisi soatiga yigirma, ikkinchisi yigirma besh kilometr tezlikda. Ular qachon uchrashadi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$90$ km; $\ 20$ km/soat va $25$ km/soat`, color: BLUE },
            ...meet('20 km/soat', '25 km/soat', '90 km'),
          ],
        },
        {
          say: r`Bir soatda birinchisi yigirma, ikkinchisi yigirma besh kilometr yuradi. Ular orasidagi masofa bir soatda yigirma qo'shuv yigirma besh — qirq besh kilometrga qisqaradi. Bu — yaqinlashish tezligi. To'qson bo'lingan qirq besh — ikki soat. Ikki soatdan keyin uchrashadi!`,
          board: [
            { type: 'write', text: r`Yaqinlashish: $20 + 25 = 45$ km/soat`, color: GREEN },
            { type: 'write', text: r`$t = 90 : 45 = 2$ soat`, color: GREEN },
            { type: 'box', color: GREEN },
            { type: 'write', text: r`Tekshiruv: $20 \cdot 2 + 25 \cdot 2 = 40 + 50 = 90$ ✓` },
          ],
        },
        {
          say: r`Endi siz. Ikki piyoda orasi o'n sakkiz kilometr. Ular bir vaqtda bir-biriga qarab yo'lga chiqdi: biri soatiga to'rt, ikkinchisi besh kilometr tezlikda. Necha soatdan keyin uchrashadi?`,
          board: [
            { type: 'write', text: r`$18$ km; $\ 4$ va $5$ km/soat; $\ t = \ ?$`, color: RED },
          ],
          check: {
            question: 'Necha soatdan keyin uchrashadi?',
            choices: ['$2$ soat', '$18$ soat', '$9$ soat', '$162$ soat'],
            answerIndex: 0,
            explanation: r`Yaqinlashish tezligi $4 + 5 = 9$ km/soat, $\ t = 18 : 9 = 2$ soat. ($18 = 18 : (5 - 4)$ — tezliklar ayirilgan; $9$ — bu tezlik, vaqt emas; $162 = 18 \cdot 9$.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Poyezd $80$ km/soat tezlik bilan $5$ soat yurdi. U qancha masofani bosib o'tdi?
\end{example}
\begin{solution}
$S = 80 \cdot 5 = 400$ km.
\end{solution}
\begin{example}
Samolyot $1\,800$ km ni $2$ soatda uchib o'tdi. Uning tezligini toping.
\end{example}
\begin{solution}
$v = 1\,800 : 2 = 900$ km/soat.
\end{solution}
\begin{example}
Velosipedchi $15$ km/soat tezlik bilan $45$ km ni necha soatda bosib o'tadi?
\end{example}
\begin{solution}
$t = 45 : 15 = 3$ soat.
\end{solution}
\begin{example}
Piyoda $5$ km/soat tezlik bilan $2$ soat yurdi. U necha metr yurdi?
\end{example}
\begin{solution}
$S = 5 \cdot 2 = 10$ km $= 10\,000$ m.
\end{solution}
\begin{example}
Orasi $360$ km bo'lgan ikki shahardan bir vaqtda bir-biriga qarab ikki avtomobil yo'lga chiqdi: $70$ km/soat va $50$ km/soat. Ular necha soatdan keyin uchrashadi?
\end{example}
\begin{solution}
$70 + 50 = 120$ km/soat; $\ 360 : 120 = 3$ soat.
\end{solution}`,
      steps: [
        {
          say: r`Misollarga o'tamiz. Birinchisi: poyezd soatiga sakson kilometr tezlik bilan besh soat yurdi. Qancha yo'l bosdi? Masofa — tezlik karra vaqt: sakson karra besh — to'rt yuz kilometr.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $S = 80 \cdot 5 = 400$ km`, color: GREEN },
            ...road(5, 2.4, ['0', '80', '160', '240', '320', '400']),
          ],
        },
        {
          say: r`Ikkinchisi: samolyot bir ming sakkiz yuz kilometrni ikki soatda uchib o'tdi. Uning tezligi qancha? Qaysi formulani olish kerakligini o'ylang.`,
          board: [
            {
              type: 'write',
              text: r`2) $S = 1\,800$ km, $\ t = 2$ soat, $\ v = \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: 'Samolyotning tezligi:',
            choices: [
              '$900$ km/soat',
              r`$3\,600$ km/soat`,
              r`$1\,802$ km/soat`,
              r`$1\,798$ km/soat`,
            ],
            answerIndex: 0,
            explanation: r`$v = S : t = 1\,800 : 2 = 900$ km/soat. ($3\,600 = 1\,800 \cdot 2$ — ko'paytirilgan; qolgan ikkitasida $2$ qo'shilgan yoki ayirilgan.)`,
          },
        },
        {
          say: r`Uchinchisi: velosipedchi soatiga o'n besh kilometr tezlik bilan qirq besh kilometrni necha soatda bosib o'tadi?`,
          board: [
            {
              type: 'write',
              text: r`3) $S = 45$ km, $\ v = 15$ km/soat, $\ t = \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: 'Necha soatda?',
            choices: ['$3$ soat', '$30$ soat', '$60$ soat', '$675$ soat'],
            answerIndex: 0,
            explanation: r`$t = S : v = 45 : 15 = 3$ soat; tekshiruv: $15 \cdot 3 = 45$ ✓. ($30 = 45 - 15$; $\ 60 = 45 + 15$; $\ 675 = 45 \cdot 15$.)`,
          },
        },
        {
          say: r`To'rtinchisi — birlikka e'tibor bering! Piyoda soatiga besh kilometr tezlik bilan ikki soat yurdi. U necha metr yurdi? Bir kilometrda ming metr borligini eslang.`,
          board: [
            {
              type: 'write',
              text: r`4) $v = 5$ km/soat, $\ t = 2$ soat, $\ S = \ ?$ m`,
              color: BLUE,
            },
          ],
          check: {
            question: 'Piyoda necha metr yurdi?',
            choices: [r`$10\,000$ m`, '$10$ m', r`$1\,000$ m`, '$100$ m'],
            answerIndex: 0,
            explanation: r`$S = 5 \cdot 2 = 10$ km $= 10 \cdot 1\,000 = 10\,000$ m. ($10$ m — birlik almashtirilmagan; $1\,000$ m — bu faqat $1$ km; $100$ m — $1$ km $= 10$ m deb olingan.)`,
          },
        },
        {
          say: r`Beshinchisi — uchrashish. Ikki shahar orasi uch yuz oltmish kilometr. Ulardan bir vaqtda bir-biriga qarab ikki avtomobil chiqdi: soatiga yetmish va ellik kilometr tezlikda. Necha soatdan keyin uchrashadi?`,
          board: [
            { type: 'write', text: r`5) $360$ km; $\ 70$ va $50$ km/soat`, color: BLUE },
            ...meet('70 km/soat', '50 km/soat', '360 km'),
          ],
          check: {
            question: 'Necha soatdan keyin uchrashadi?',
            choices: ['$3$ soat', '$18$ soat', '$120$ soat', r`$43\,200$ soat`],
            answerIndex: 0,
            explanation: r`$70 + 50 = 120$ km/soat, $\ 360 : 120 = 3$ soat. Tekshiruv: $70 \cdot 3 + 50 \cdot 3 = 210 + 150 = 360$ ✓. ($18 = 360 : 20$ — tezliklar ayirilgan; $120$ — bu tezlik; $43\,200 = 360 \cdot 120$.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Formulalarni adashtirish: «$v = S \cdot t$» — \emph{noto'g'ri}. Tezlikni topish uchun masofani vaqtga \emph{bo'lamiz}: $v = S : t$. Tekshiruv: javobni vaqtga ko'paytirsak, masofa chiqishi kerak.
\end{remark}
\begin{remark}[2-xato]
Birliklarni aralashtirish: tezlik km/soatda, vaqt minutda — avval bir xil birlikka keltiramiz. Masalan, $60$ km/soat bilan $120$ minut $= 2$ soat: $\ 60 \cdot 2 = 120$ km.
\end{remark}
\begin{remark}[3-xato]
Qarama-qarshi harakatda tezliklarni ayirish. Bir-biriga qarab yurganda masofa ikkala tezlik bilan qisqaradi: $v_1 + v_2$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — formulani adashtirish: tezlikni topish uchun masofani vaqtga ko'paytirib yuborish. Tekshiruv yordam beradi: tezlik karra vaqt masofani berishi kerak. Ikkinchisi — birliklarni aralashtirish: tezlik soatiga, vaqt esa minutda berilsa, avval minutni soatga aylantiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$v = S \cdot t$ ✗ $\quad v = S : t$ ✓`, color: RED },
            { type: 'write', text: r`$60$ km/soat, $120$ min $= 2$ soat` },
            { type: 'write', text: r`$S = 60 \cdot 2 = 120$ km ✓`, color: GREEN },
            { type: 'write', text: r`$60 \cdot 120 = 7\,200$ km ✗`, color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — bir-biriga qarab yurganda tezliklarni ayirish. Ikkalasi ham yurmoqda, ikkalasi ham masofani qisqartirmoqda. Shuning uchun tezliklarni qo'shamiz. Rasmni eslang: ikkita strelka bir-biriga qarab turibdi.`,
          board: [
            { type: 'write', text: r`Bir-biriga qarab: $v_1 + v_2$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
            ...meet('v₁', 'v₂', 'S'),
          ],
        },
        {
          say: r`Siz hakam bo'ling. To'rtta o'quvchi formulalarni yozdi. Faqat bittasi to'g'ri. Qaysi biri? Kitob masalasini eslang: jami bet bo'lingan kuniga bet — kunlar soni.`,
          board: [{ type: 'write', text: 'Qaysi formula to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi formula to‘g‘ri?',
            choices: [r`$S = v : t$`, r`$t = S : v$`, r`$v = S \cdot t$`, r`$t = v : S$`],
            answerIndex: 1,
            explanation: r`$t = S : v$ ✓ (masalan, $45 : 15 = 3$ soat). To'g'rilari: $S = v \cdot t$, $\ v = S : t$. Oxirgisi teskari: $15 : 45$ — bo'linmaydi ham.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Tezlik — vaqt birligida bosib o'tilgan masofa (km/soat, m/min).
\item $S = v \cdot t$, $\ v = S : t$, $\ t = S : v$.
\item Bir-biriga qarab harakat: yaqinlashish tezligi $v_1 + v_2$.
\item Hisoblashdan oldin birliklar bir xil bo'lsin.
\end{itemize}
\textbf{Keyingi mavzular:} bir yo'nalishdagi harakat, oqim bo'ylab harakat; 5-sinfda — o'nli kasrli tezliklar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Tezlik — bir soatda yoki bir minutda bosib o'tilgan masofa. Masofa — tezlik karra vaqt; tezlik — masofa bo'lingan vaqt; vaqt — masofa bo'lingan tezlik. Bir-biriga qarab yurganda tezliklar qo'shiladi. Va har doim birliklarga qarang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`S = v \cdot t, \quad v = S : t, \quad t = S : v` },
            { type: 'box', color: RED },
            { type: 'write', text: r`Uchrashish: $v_1 + v_2$`, color: GREEN },
            { type: 'write', text: 'Birliklar bir xil bo‘lsin!' },
          ],
        },
        {
          say: r`Uyda tajriba qiling: maktabdan uyingizgacha necha minut yurishingizni o'lchang va ota-onangizdan masofani so'rang. Tezligingizni hisoblang! Keyingi darsda tenglamalar bilan tanishamiz. Barakalla, ajoyib ishladingiz!`,
          board: [{ type: 'write', text: 'Uyga: o‘z tezligingizni toping', color: GRAY }],
        },
      ],
    },
  ],
};
