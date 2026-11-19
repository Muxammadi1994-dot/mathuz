import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
const rect = (x1: number, y1: number, x2: number, y2: number): A => ({
  type: 'polygon',
  points: [
    [x1, y1],
    [x2, y1],
    [x2, y2],
    [x1, y2],
  ],
});
/**
 * A «ladder» of units: boxes in a row at height y (from big to small units, left to right) with arrows between
 * them; the factor of each step is written above its arrow.
 */
const ladder = (units: string[], factors: string[], y = -2): A[] => {
  const n = units.length;
  const step = 15 / n;
  const x0 = -7.5;
  return units.flatMap((u, k): A[] => {
    const x = x0 + step * k;
    return [
      rect(x + 0.2, y, x + step - 1.2, y + 1.4),
      { type: 'point', at: [x + 0.5, y + 0.3], label: u },
      ...(k < n - 1
        ? [
            {
              type: 'line',
              from: [x + step - 1.1, y + 0.7],
              to: [x + step + 0.1, y + 0.7],
              color: RED,
            } as A,
            {
              type: 'line',
              from: [x + step - 0.3, y + 1.1],
              to: [x + step + 0.1, y + 0.7],
              color: RED,
            } as A,
            {
              type: 'line',
              from: [x + step - 0.3, y + 0.3],
              to: [x + step + 0.1, y + 0.7],
              color: RED,
            } as A,
            { type: 'point', at: [x + step - 1.3, y + 1.9], label: factors[k]! } as A,
          ]
        : []),
    ];
  });
};
/** a clock face (radius 3) at the origin shifted down, hands pointing to the hour and minute given in degrees */
const clock = (hourDeg: number, minDeg: number, cy = -2.5): A[] => {
  const rad = (d: number) => ((90 - d) * Math.PI) / 180;
  const pt = (d: number, len: number): [number, number] => [
    Math.round(len * Math.cos(rad(d)) * 100) / 100,
    Math.round((cy + len * Math.sin(rad(d))) * 100) / 100,
  ];
  return [
    { type: 'circle', center: [0, cy], r: 3 },
    { type: 'line', from: [0, cy], to: pt(hourDeg, 1.6), color: BLUE },
    { type: 'line', from: [0, cy], to: pt(minDeg, 2.6), color: RED },
    { type: 'point', at: [-0.3, cy + 2.2], label: '12' },
    { type: 'point', at: [2.2, cy - 0.2], label: '3' },
    { type: 'point', at: [-0.2, cy - 2.6], label: '6' },
    { type: 'point', at: [-2.6, cy - 0.2], label: '9' },
  ];
};

/** 4-sinf. Tushuncha darsi: vaqt, massa va uzunlik birliklarini almashtirish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s5',
  conceptId: 'g4-unit-conversion',
  locale: 'uz',
  grade: 4,
  plan: {
    title: 'Vaqt, massa va uzunlik birliklarini almashtirish',
    objectives: [
      'Uzunlik (km, m, dm, sm, mm), massa (t, sentner, kg, g) va vaqt (sutka, soat, min, sekund) birliklari orasidagi bog‘lanishlarni biladi',
      'Katta birlikdan kichigiga ko‘paytirib, kichigidan kattasiga bo‘lib o‘tadi',
      'Ikki birlikda yozilgan kattalikni bitta birlikka va aksincha o‘tkaza oladi: 4 m 25 sm = 425 sm',
      'Ikki birlikli kattaliklarni qo‘shadi, ayiradi va taqqoslaydi; vaqtda 1 soat = 60 min ekanini hisobga oladi',
    ],
    prerequisites: ['1 m = 100 sm, 1 kg = 1000 g', "Ko'p xonali sonlar", "Ko'paytirish va bo'lish"],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: tanish birliklar',
        goal: 'Asosiy birliklar orasidagi bog‘lanishni yangilash',
        keyPoints: ['1 m = 100 sm', '1 kg = 1000 g', '1 soat = 60 min'],
        exampleIdeas: ['1 km = 1000 m'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Kim ko‘proq o‘ynadi?',
        goal: 'Har xil birlikdagi kattaliklarni solishtirish uchun almashtirish kerakligini ko‘rsatish',
        keyPoints: ['Bobur: 2 soat 15 min', 'Sardor: 140 min'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Birliklar zinapoyasi',
        goal: 'Uzunlik, massa va vaqt birliklari zinapoyasini tuzish; ko‘paytirish yoki bo‘lishni tanlash',
        keyPoints: [
          'km →·1000→ m →·10→ dm →·10→ sm →·10→ mm',
          't →·10→ sentner →·100→ kg →·1000→ g',
          'sutka →·24→ soat →·60→ min →·60→ sekund',
        ],
        exampleIdeas: ['3 t = 3000 kg'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Qoida: ikki birlikli kattaliklar',
        goal: 'Ikki birlikdagi yozuvni bitta birlikka va aksincha o‘tkazish',
        keyPoints: [
          '4 m 25 sm = 425 sm',
          '2 soat 15 min = 135 min',
          '3250 m = 3 km 250 m',
          '200 min = 3 soat 20 min',
        ],
        exampleIdeas: ['5 kg 40 g = 5040 g'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Qo‘shish va ayirish',
        goal: 'Ikki birlikli kattaliklar ustida amallar: bitta birlikka o‘tib yoki «o‘tkazib» hisoblash',
        keyPoints: [
          '3 m 75 sm + 2 m 50 sm = 6 m 25 sm',
          '5 soat 10 min − 2 soat 40 min = 2 soat 30 min',
        ],
        exampleIdeas: ['1 soat 20 min + 50 min = 2 soat 10 min'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: 'Taqqoslash → km va m → t va kg → sutkada minutlar → arqon masalasi',
        keyPoints: [
          '2 soat 15 min va 140 min',
          '7 km 80 m',
          '4500 kg',
          'Sutka = ? min',
          '5 m − 1 m 35 sm',
        ],
        exampleIdeas: ['135 < 140', '7080 m', '4 t 500 kg', '1440 min', '3 m 65 sm'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: '1 soat = 100 min deb o‘ylash, nollarni tushirib qoldirish, birliksiz solishtirish',
        keyPoints: ['1 soat 70 min ✗', '3 km 5 m = 35 m ✗', '1500 g > 2 kg ✗'],
        exampleIdeas: ['To‘g‘ri yozuvni tanlash'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: ['Katta → kichik: ko‘paytir', 'Kichik → katta: bo‘l', 'Vaqtda 60, 24'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Tanish birliklar: $1 \text{ m} = 100 \text{ sm}$, $\ 1 \text{ dm} = 10 \text{ sm}$, $\ 1 \text{ km} = 1000 \text{ m}$, $\ 1 \text{ kg} = 1000 \text{ g}$, $\ 1$ soat $= 60$ min.`,
      steps: [
        {
          say: r`Salom, do'stim! Avval tanish birliklarni eslaylik. Bir metrda yuz santimetr, bir detsimetrda o'n santimetr. Bir kilogrammda ming gramm. Bir soatda oltmish minut — soat strelkasi bir aylanib chiqquncha.`,
          board: [
            {
              type: 'write',
              text: r`$1 \text{ m} = 100 \text{ sm}$, $\ 1 \text{ dm} = 10 \text{ sm}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$1 \text{ kg} = 1000 \text{ g}$`, color: BLUE },
            { type: 'write', text: r`$1$ soat $= 60$ min`, color: BLUE },
            ...clock(0, 0),
          ],
        },
        {
          say: r`Eslab qoling: uzunlik va massada ko'pincha o'n, yuz, ming bilan almashtiramiz. Vaqt esa boshqacha — u yerda oltmish va yigirma to'rt. Bugun bu ikki dunyoni ham chalkashtirmaslikni o'rganamiz.`,
          board: [
            { type: 'write', text: 'Uzunlik, massa: 10, 100, 1000', color: GREEN },
            { type: 'write', text: 'Vaqt: 60, 24', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Qani, eslaylik: bir kilometrda necha metr bor?`,
          board: [{ type: 'write', text: r`$1 \text{ km} = \ ? \text{ m}$`, color: RED }],
          check: {
            question: 'Bir kilometrda necha metr bor?',
            choices: ['$1000$', '$100$', '$10$', r`$10\,000$`],
            answerIndex: 0,
            explanation: r`«Kilo» — ming: $1 \text{ km} = 1000 \text{ m}$, xuddi $1 \text{ kg} = 1000 \text{ g}$ kabi. ($100$ — metrdagi santimetrlar soni.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Bobur kompyuterda $2$ soat $15$ minut o'tirdi, Sardor esa $140$ minut. Kim ko'proq vaqt o'tirdi?
\end{example}
Kattaliklar har xil birlikda yozilgan — sonlarni to'g'ridan-to'g'ri solishtirib bo'lmaydi. Avval ularni \textbf{bir xil birlikka} keltiramiz.`,
      steps: [
        {
          say: r`Ikki do'st bahslashdi. Bobur kompyuterda ikki soat o'n besh minut o'tiribdi, Sardor esa bir yuz qirq minut. Sardor: «Bir yuz qirq — ikkidan ancha ko'p, men ko'proq o'tirdim!» Bobur: «Yo'q, menda soatlar bor!» Kim haq?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Bobur: $2$ soat $15$ min`, color: BLUE },
            { type: 'write', text: r`Sardor: $140$ min`, color: BLUE },
            { type: 'write', text: 'Kim ko‘proq?', color: RED },
          ],
        },
        {
          say: r`Soat va minut — har xil birliklar. Bu xuddi olmalar va qutilarni solishtirishga o'xshaydi. Avval ikkalasini bir xil birlikka keltirish kerak. Buni qanday qilishni o'rganamiz va bahsni hal qilamiz.`,
          board: [
            { type: 'write', text: 'Avval bir xil birlik!', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{Birliklar zinapoyasi.}
\begin{itemize}
\item Uzunlik: $1 \text{ km} = 1000 \text{ m}$, $\ 1 \text{ m} = 10 \text{ dm}$, $\ 1 \text{ dm} = 10 \text{ sm}$, $\ 1 \text{ sm} = 10 \text{ mm}$.
\item Massa: $1 \text{ t} = 10$ sentner $= 1000 \text{ kg}$, $\ 1$ sentner $= 100 \text{ kg}$, $\ 1 \text{ kg} = 1000 \text{ g}$.
\item Vaqt: $1$ sutka $= 24$ soat, $\ 1$ soat $= 60$ min, $\ 1$ min $= 60$ sekund; $1$ hafta $= 7$ sutka, $1$ yil $= 12$ oy.
\end{itemize}
Zinapoyadan pastga (katta birlikdan kichigiga) tushsak — \textbf{ko'paytiramiz}, yuqoriga chiqsak — \textbf{bo'lamiz}.`,
      steps: [
        {
          say: r`Birliklarni zinapoya qilib teramiz. Uzunlik: kilometr — ming metr, metr — o'n detsimetr, detsimetr — o'n santimetr, santimetr — o'n millimetr. Massa: tonna — ming kilogramm, sentner — yuz kilogramm, kilogramm — ming gramm.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Uzunlik va massa zinapoyasi', color: BLUE },
            ...ladder(['km', 'm', 'dm', 'sm', 'mm'], ['·1000', '·10', '·10', '·10'], 0.5),
            ...ladder(['t', 'sentner', 'kg', 'g'], ['·10', '·100', '·1000'], -3.5),
          ],
        },
        {
          say: r`Vaqt zinapoyasi: sutka — yigirma to'rt soat, soat — oltmish minut, minut — oltmish sekund. Qoida bitta: zinapoyadan pastga tushsak — katta birlikdan kichigiga — ko'paytiramiz, chunki kichik birliklar ko'proq kerak. Yuqoriga chiqsak — bo'lamiz.`,
          board: [
            { type: 'write', text: 'Vaqt zinapoyasi', color: BLUE },
            ...ladder(['sutka', 'soat', 'min', 'sek'], ['·24', '·60', '·60'], 0.5),
            { type: 'write', text: "Katta → kichik: ko'paytir; kichik → katta: bo'l", color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi siz. Yuk mashinasiga uch tonna paxta ortildi. Bu necha kilogramm?`,
          board: [{ type: 'write', text: r`$3 \text{ t} = \ ? \text{ kg}$`, color: RED }],
          check: {
            question: r`$3 \text{ t}$ necha kilogramm?`,
            choices: ['$3000$', '$300$', '$30$', r`$30\,000$`],
            answerIndex: 0,
            explanation: r`$1 \text{ t} = 1000 \text{ kg}$, shuning uchun $3 \cdot 1000 = 3000 \text{ kg}$. ($300$ — tonna sentner bilan adashtirilgan: $3$ sentner $= 300$ kg; $30$ — bu sentnerlar soni.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{rule}
Ikki birlikda yozilgan kattalikni kichik birlikka o'tkazish: katta birlikni kichigiga aylantirib, qo'shamiz:
\[4 \text{ m } 25 \text{ sm} = 400 + 25 = 425 \text{ sm}, \qquad 2 \text{ soat } 15 \text{ min} = 120 + 15 = 135 \text{ min}.\]
Teskarisi — qoldiqli bo'lish:
\[3250 \text{ m} = 3 \text{ km } 250 \text{ m}, \qquad 200 \text{ min} = 3 \text{ soat } 20 \text{ min} \ (200 : 60 = 3, \text{ qoldiq } 20).\]
\end{rule}`,
      steps: [
        {
          say: r`Endi qoida. To'rt metr yigirma besh santimetrni santimetrda yozamiz. To'rt metr — to'rt yuz santimetr, qo'shuv yigirma besh — to'rt yuz yigirma besh santimetr. Vaqtda ham shunday: ikki soat — bir yuz yigirma minut, qo'shuv o'n besh — bir yuz o'ttiz besh minut.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$4 \text{ m } 25 \text{ sm} = 400 + 25 = 425 \text{ sm}$`,
              color: GREEN,
            },
            { type: 'write', text: r`$2$ soat $15$ min $= 120 + 15 = 135$ min`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Teskarisi ham kerak. Uch ming ikki yuz ellik metr — bu necha kilometr va metr? Har ming metr — bir kilometr: uch kilometr va ikki yuz ellik metr. Ikki yuz minut-chi? Ikki yuzni oltmishga qoldiqli bo'lamiz: uch, qoldiq yigirma. Uch soat yigirma minut.`,
          board: [
            { type: 'write', text: r`$3250 \text{ m} = 3 \text{ km } 250 \text{ m}$`, color: BLUE },
            { type: 'write', text: r`$200 : 60 = 3$ (qoldiq $20$)`, color: BLUE },
            { type: 'write', text: r`$200$ min $= 3$ soat $20$ min`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Diqqat qiling: vaqtda soatni minutga o'tkazganda oltmishga ko'paytiramiz, yuzga emas! Ikki soat — bir yuz yigirma minut, ikki yuz minut emas. Soat siferblatini eslang: strelka bir aylanadi — oltmish minut.`,
          board: [
            { type: 'write', text: r`$2$ soat $= 2 \cdot 60 = 120$ min ✓`, color: GREEN },
            { type: 'write', text: r`$2$ soat $= 200$ min ✗`, color: RED },
            ...clock(60, 0, -3.5),
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Besh kilogramm qirq grammni grammda yozing. Nolni unutmang!`,
          board: [
            { type: 'write', text: r`$5 \text{ kg } 40 \text{ g} = \ ? \text{ g}$`, color: RED },
          ],
          check: {
            question: r`$5 \text{ kg } 40 \text{ g}$ necha gramm?`,
            choices: ['$5040$', '$540$', '$5400$', r`$50\,040$`],
            answerIndex: 0,
            explanation: r`$5 \text{ kg} = 5000 \text{ g}$, $\ 5000 + 40 = 5040 \text{ g}$. ($540$ — raqamlar yonma-yon; $5400$ — $40$ o'rniga $400$; $50\,040$ — $1 \text{ kg} = 10\,000 \text{ g}$ deb olingan.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Qo'shish.} $3 \text{ m } 75 \text{ sm} + 2 \text{ m } 50 \text{ sm}$:
\begin{itemize}
\item birliklar alohida: $5 \text{ m } 125 \text{ sm} = 6 \text{ m } 25 \text{ sm}$ ($100$ sm $= 1$ m o'tkazildi);
\item yoki santimetrda: $375 + 250 = 625 \text{ sm} = 6 \text{ m } 25 \text{ sm}$.
\end{itemize}
\textbf{Ayirish.} $5$ soat $10$ min $- \ 2$ soat $40$ min: $\ 10 < 40$, shuning uchun $1$ soatni $60$ minutga aylantiramiz: $4$ soat $70$ min $- \ 2$ soat $40$ min $= 2$ soat $30$ min. Yoki minutda: $310 - 160 = 150$ min $= 2$ soat $30$ min.`,
      steps: [
        {
          say: r`Endi qo'shamiz: uch metr yetmish besh santimetr qo'shuv ikki metr ellik santimetr. Metrlarni alohida, santimetrlarni alohida: besh metr bir yuz yigirma besh santimetr. Lekin yuz santimetr — bir metr! Demak, olti metr yigirma besh santimetr.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$3 \text{ m } 75 \text{ sm} + 2 \text{ m } 50 \text{ sm}$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$= 5 \text{ m } 125 \text{ sm} = 6 \text{ m } 25 \text{ sm}$`,
              color: GREEN,
            },
            { type: 'write', text: r`Tekshiruv: $375 + 250 = 625 \text{ sm}$ ✓` },
          ],
        },
        {
          say: r`Endi ayiramiz: besh soat o'n minut ayiruv ikki soat qirq minut. O'n minutdan qirq minutni ayira olmaymiz. Bir soatni olib, oltmish minutga aylantiramiz: to'rt soat yetmish minut. Endi oson: to'rt ayiruv ikki — ikki soat, yetmish ayiruv qirq — o'ttiz minut.`,
          board: [
            { type: 'write', text: r`$5$ soat $10$ min $- \ 2$ soat $40$ min`, color: BLUE },
            { type: 'write', text: r`$= 4$ soat $70$ min $- \ 2$ soat $40$ min` },
            { type: 'write', text: r`$= 2$ soat $30$ min`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi siz. Bir soat yigirma minut qo'shuv ellik minut qancha bo'ladi? Minutlar oltmishdan oshsa, nima qilish kerakligini eslang.`,
          board: [{ type: 'write', text: r`$1$ soat $20$ min $+ \ 50$ min $= \ ?$`, color: RED }],
          check: {
            question: r`$1$ soat $20$ min $+ \ 50$ min $= \ ?$`,
            choices: [
              r`$2$ soat $10$ min`,
              r`$1$ soat $10$ min`,
              r`$2$ soat $70$ min`,
              r`$3$ soat $10$ min`,
            ],
            answerIndex: 0,
            explanation: r`$20 + 50 = 70$ min $= 1$ soat $10$ min; jami $2$ soat $10$ min. ($1$ soat $10$ min — o'tkazilgan soat qo'shilmagan; $2$ soat $70$ min — soat ham, minut ham hisoblangan; $3$ soat $10$ min — ortiqcha soat.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Bobur $2$ soat $15$ min, Sardor $140$ min o'tirdi. Kim ko'proq?
\end{example}
\begin{solution}
$2$ soat $15$ min $= 135$ min $< 140$ min — Sardor ko'proq.
\end{solution}
\begin{example}
$7 \text{ km } 80 \text{ m}$ ni metrda ifodalang.
\end{example}
\begin{solution}
$7000 + 80 = 7080 \text{ m}$.
\end{solution}
\begin{example}
$4500 \text{ kg}$ ni tonna va kilogrammda ifodalang.
\end{example}
\begin{solution}
$4500 \text{ kg} = 4 \text{ t } 500 \text{ kg}$.
\end{solution}
\begin{example}
Bir sutkada necha minut bor?
\end{example}
\begin{solution}
$24 \cdot 60 = 1440$ min.
\end{solution}
\begin{example}
Arqonning uzunligi $5$ m edi. Undan $1 \text{ m } 35 \text{ sm}$ kesib olindi. Qancha qoldi?
\end{example}
\begin{solution}
$500 - 135 = 365 \text{ sm} = 3 \text{ m } 65 \text{ sm}$.
\end{solution}`,
      steps: [
        {
          say: r`Misollarga o'tamiz. Birinchisi — bahsni hal qilamiz. Ikki soat o'n besh minut — bir yuz yigirma qo'shuv o'n besh, bir yuz o'ttiz besh minut. Sardor bir yuz qirq minut o'tirgan. Bir yuz o'ttiz besh bir yuz qirqdan kichik — Sardor besh minut ko'proq o'tiribdi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $2$ soat $15$ min $= 135$ min`, color: BLUE },
            { type: 'write', text: r`$135 < 140$ — Sardor ko'proq`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: yetti kilometr sakson metrni metrda yozing. Diqqat: sakson metr — ikki xonali son, metrlar uchun esa uchta joy kerak.`,
          board: [
            {
              type: 'write',
              text: r`2) $7 \text{ km } 80 \text{ m} = \ ? \text{ m}$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`$7 \text{ km } 80 \text{ m}$ necha metr?`,
            choices: ['$7080$', '$780$', '$7800$', r`$70\,080$`],
            answerIndex: 0,
            explanation: r`$7000 + 80 = 7080$ m. ($780$ — raqamlar yonma-yon, nol tushib qolgan; $7800$ — $80$ o'rniga $800$; $70\,080$ — $1 \text{ km} = 10\,000 \text{ m}$ deb olingan.)`,
          },
        },
        {
          say: r`Uchinchisi: omborda to'rt ming besh yuz kilogramm un bor. Buni tonna va kilogrammda yozing.`,
          board: [
            {
              type: 'write',
              text: r`3) $4500 \text{ kg} = \ ? \text{ t} \ ? \text{ kg}$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`$4500 \text{ kg}$ — bu:`,
            choices: [
              r`$4 \text{ t } 500 \text{ kg}$`,
              r`$45 \text{ t}$`,
              r`$450 \text{ t}$`,
              r`$4 \text{ t } 50 \text{ kg}$`,
            ],
            answerIndex: 0,
            explanation: r`Har $1000 \text{ kg}$ — $1 \text{ t}$: $4500 = 4 \cdot 1000 + 500$. ($45$ va $450$ — tonna yuz yoki o'n kilogramm deb olingan; $4 \text{ t } 50 \text{ kg} = 4050 \text{ kg}$.)`,
          },
        },
        {
          say: r`To'rtinchisi: bir sutkada necha minut bor? Zinapoyadan ikki pog'ona pastga tushamiz: sutka — soat — minut.`,
          board: [{ type: 'write', text: r`4) $1$ sutka $= 24$ soat $= \ ?$ min`, color: BLUE }],
          check: {
            question: 'Bir sutkada necha minut bor?',
            choices: ['$1440$', '$240$', '$84$', '$2400$'],
            answerIndex: 0,
            explanation: r`$24 \cdot 60 = 1440$ min. ($240 = 24 \cdot 10$; $\ 84 = 24 + 60$; $\ 2400 = 24 \cdot 100$ — soatda $100$ min deb olingan.)`,
          },
        },
        {
          say: r`Beshinchisi: arqonning uzunligi besh metr edi. Undan bir metr o'ttiz besh santimetr kesib olindi. Qancha qoldi? Hammasini santimetrga o'tkazib hisoblash qulay.`,
          board: [
            {
              type: 'write',
              text: r`5) $5 \text{ m} - 1 \text{ m } 35 \text{ sm} = \ ?$`,
              color: BLUE,
            },
            { type: 'line', from: [-6, -3], to: [6, -3] },
            { type: 'line', from: [2.76, -3.4], to: [2.76, -2.6], color: RED },
            { type: 'point', at: [-2, -2.4], label: '?' },
            { type: 'point', at: [3, -2.4], label: '1 m 35 sm' },
          ],
          check: {
            question: 'Qancha qoldi?',
            choices: [
              r`$3 \text{ m } 65 \text{ sm}$`,
              r`$4 \text{ m } 65 \text{ sm}$`,
              r`$3 \text{ m } 35 \text{ sm}$`,
              r`$4 \text{ m } 35 \text{ sm}$`,
            ],
            answerIndex: 0,
            explanation: r`$500 - 135 = 365 \text{ sm} = 3 \text{ m } 65 \text{ sm}$; tekshiruv: $365 + 135 = 500$ ✓. ($4 \text{ m } 65 \text{ sm}$ — santimetrlar uchun olingan metr ayirilmagan; qolgan ikkitasida santimetrlar noto'g'ri ayirilgan.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Vaqtni o'nli sondek hisoblash: $1$ soat $= 100$ min deb, «$1$ soat $20$ min $+ \ 50$ min $= 1$ soat $70$ min» da to'xtash. $70$ min $= 1$ soat $10$ min, javob: $2$ soat $10$ min.
\end{remark}
\begin{remark}[2-xato]
Nollarni tushirib qoldirish: $3 \text{ km } 5 \text{ m} = 35 \text{ m}$ yoki $305 \text{ m}$ — \emph{noto'g'ri}. To'g'risi: $3000 + 5 = 3005 \text{ m}$.
\end{remark}
\begin{remark}[3-xato]
Har xil birlikdagi sonlarni solishtirish: «$1500 \text{ g} > 2 \text{ kg}$, chunki $1500 > 2$» — \emph{noto'g'ri}: $2 \text{ kg} = 2000 \text{ g} > 1500 \text{ g}$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — vaqtni oddiy son kabi hisoblash. Yetmish minutni minutlar joyida qoldirib ketishadi. Lekin bir soatda faqat oltmish minut bor! Yetmish minut — bir soat o'n minut. Ikkinchisi — nollarni yo'qotish: uch kilometr besh metr — o'ttiz besh metr emas, uch ming besh metr.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1$ soat $70$ min ✗ $\quad 2$ soat $10$ min ✓`, color: RED },
            { type: 'write', text: r`$3 \text{ km } 5 \text{ m} = 35 \text{ m}$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$3 \text{ km } 5 \text{ m} = 3005 \text{ m}$ ✓`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — birliklarga qaramasdan solishtirish: bir ming besh yuz gramm ikki kilogrammdan ko'p, chunki ming besh yuz ikkidan katta, deyishadi. Yo'q! Ikki kilogramm — ikki ming gramm. Har doim avval bir xil birlikka keltiramiz.`,
          board: [
            { type: 'write', text: r`$1500 \text{ g} > 2 \text{ kg}$ ✗`, color: RED },
            { type: 'write', text: r`$1500 \text{ g} < 2000 \text{ g}$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Siz hakam bo'ling. To'rtta yozuvdan faqat bittasi to'g'ri. Qaysi biri? Har birini zinapoya bilan tekshiring.`,
          board: [{ type: 'write', text: 'Qaysi yozuv to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi yozuv to‘g‘ri?',
            choices: [
              r`$3 \text{ km } 5 \text{ m} = 305 \text{ m}$`,
              r`$2 \text{ kg} = 200 \text{ g}$`,
              r`$1500 \text{ g} > 2 \text{ kg}$`,
              r`$150$ min $= 2$ soat $30$ min`,
            ],
            answerIndex: 3,
            explanation: r`$150 : 60 = 2$ (qoldiq $30$): $2$ soat $30$ min ✓. Qolganlari: $3 \text{ km } 5 \text{ m} = 3005 \text{ m}$; $\ 2 \text{ kg} = 2000 \text{ g}$; $\ 1500 \text{ g} < 2000 \text{ g}$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Uzunlik: $1 \text{ km} = 1000 \text{ m}$, $\ 1 \text{ m} = 10 \text{ dm} = 100 \text{ sm}$, $\ 1 \text{ sm} = 10 \text{ mm}$.
\item Massa: $1 \text{ t} = 10$ sentner $= 1000 \text{ kg}$, $\ 1 \text{ kg} = 1000 \text{ g}$.
\item Vaqt: $1$ sutka $= 24$ soat, $\ 1$ soat $= 60$ min, $\ 1$ min $= 60$ sekund.
\item Katta birlikdan kichigiga — ko'paytiramiz, kichigidan kattasiga — bo'lamiz (qoldiq — kichik birlik).
\item Solishtirish va hisoblashdan oldin — bir xil birlik.
\end{itemize}
\textbf{Keyingi mavzular:} tezlik, vaqt va masofa; 5-sinfda — o'nli kasrlar bilan birliklar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Uzunlik va massada o'n, yuz, ming bilan almashtiramiz; vaqtda — oltmish va yigirma to'rt. Zinapoyadan pastga tushsak — ko'paytiramiz, yuqoriga chiqsak — bo'lamiz. Qoldiq kichik birlikda qoladi. Solishtirishdan oldin — har doim bir xil birlik.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'write',
              text: r`$1 \text{ km} = 1000 \text{ m}$, $\ 1 \text{ t} = 1000 \text{ kg}$`,
            },
            { type: 'write', text: r`$1$ sutka $= 24$ soat, $\ 1$ soat $= 60$ min` },
            { type: 'write', text: "Katta → kichik: ko'paytir; kichik → katta: bo'l", color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: 'Avval bir xil birlik!', color: GREEN },
          ],
        },
        {
          say: r`Uyda bir kun davomida nima qancha vaqt olishini yozib boring: uyqu, maktab, o'yin. Keyin hammasini minutga o'tkazib, qo'shing — bir sutkadagi bir ming to'rt yuz qirq minut chiqadimi? Barakalla, ajoyib ishladingiz!`,
          board: [{ type: 'write', text: r`Uyga: kun tartibi $= 1440$ min?`, color: GRAY }],
        },
      ],
    },
  ],
};
