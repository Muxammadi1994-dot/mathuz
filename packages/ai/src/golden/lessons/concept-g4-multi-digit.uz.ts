import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
const rect = (x1: number, y1: number, x2: number, y2: number): A => ({
  type: 'polygon',
  points: [
    [x1, y1],
    [x2, y1],
    [x2, y2],
    [x1, y2],
  ],
});
const HEAD = ['y.m', "o'.m", 'm', 'y', "o'", 'b'];
/**
 * A place-value table of 6 places (yuz minglar … birlar), cell width 2.2, top row = place names, bottom row = the
 * digits of n (right-aligned); a red line separates the class of thousands from the class of units.
 */
const table = (n: number | null, y = -1.5): A[] => {
  const x0 = -6.6;
  const w = 2.2;
  const digits = n === null ? [] : String(n).split('');
  const first = 6 - digits.length;
  return [
    rect(x0, y - 1.4, x0 + 6 * w, y + 1.4),
    { type: 'line', from: [x0, y], to: [x0 + 6 * w, y], color: GRAY },
    ...range(1, 6).map(
      (c): A => ({
        type: 'line',
        from: [x0 + c * w, y - 1.4],
        to: [x0 + c * w, y + 1.4],
        ...(c === 3 ? { color: RED } : { color: GRAY }),
      }),
    ),
    ...HEAD.map((h, c): A => ({ type: 'point', at: [x0 + c * w + 0.5, y + 0.4], label: h })),
    ...digits.map(
      (d, k): A => ({ type: 'point', at: [x0 + (first + k) * w + 0.8, y - 1], label: d }),
    ),
  ];
};

/** 4-sinf. Tushuncha darsi: ko'p xonali sonlar (millongacha) — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s1',
  conceptId: 'g4-multi-digit',
  locale: 'uz',
  grade: 4,
  plan: {
    title: "Ko'p xonali sonlar: o'qish, yozish, taqqoslash",
    objectives: [
      "Ko'p xonali sonni sinflarga ajratib o'qiy va yoza oladi (millongacha)",
      'Xonalar va sinflarni ataydi: birliklar sinfi va minglar sinfi',
      "Raqamning qiymati uning turgan xonasiga bog'liqligini tushuntira oladi",
      "Ko'p xonali sonlarni taqqoslay va tartiblay oladi",
      'Sonni minglargacha va o‘nlargacha yaxlitlay oladi',
    ],
    prerequisites: ['Mingacha sonlar', "Xona birliklari: yuzlik, o'nlik, birlik"],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: uch xonali sonlar',
        goal: 'Yuzlik, o‘nlik, birlikni va 10 ta xona birligi keyingisini hosil qilishini eslash',
        keyPoints: [
          '345 = 3 yuzlik 4 o‘nlik 5 birlik',
          '10 birlik = 1 o‘nlik, 10 o‘nlik = 1 yuzlik',
        ],
        exampleIdeas: ['507 — o‘nlar xonasida 0'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Stadionda nechta o‘rin bor?',
        goal: 'Mingdan katta sonlar hayotda kerakligini ko‘rsatish',
        keyPoints: ['Stadion: 34 000 o‘rin', 'Shahar aholisi: millionlar'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'O‘ntadan to‘playmiz',
        goal: 'Ming, o‘n ming, yuz ming va million qanday hosil bo‘lishini kashf qilish',
        keyPoints: [
          '10 yuzlik = 1 ming',
          '10 ming = 1 o‘n ming, 10 o‘n ming = 1 yuz ming',
          '10 yuz ming = 1 000 000',
        ],
        exampleIdeas: ['Nechta yuzlik bir ming bo‘ladi?'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Xonalar va sinflar',
        goal: "Sonni o'ngdan uchtadan sinflarga ajratib o'qish va yozish",
        keyPoints: [
          'Birliklar sinfi: birlar, o‘nlar, yuzlar',
          'Minglar sinfi: minglar, o‘n minglar, yuz minglar',
          'Bo‘sh xonaga 0 yoziladi',
        ],
        exampleIdeas: ['245 307', '12 504'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Taqqoslash va yaxlitlash',
        goal: 'Xonalar soni va yuqori xonadan boshlab taqqoslash; minglargacha yaxlitlash',
        keyPoints: [
          'Xonasi ko‘p son katta',
          'Xonalar soni teng — chapdan solishtiramiz',
          'Yaxlitlash: keyingi raqam 5 yoki undan katta — yuqoriga',
        ],
        exampleIdeas: ['45 309 > 45 290', '47 680 ≈ 48 000', '98 765 < 102 345'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "O'qish → xona birliklaridan yozish → eng katta son → yaxlitlash → qiziq savol",
        keyPoints: [
          '305 040',
          '7 yuz ming 3 ming 6 o‘nlik',
          '4 son',
          '384 520',
          '100 000 − 99 999',
        ],
        exampleIdeas: ['703 060', '65 012', '385 000', '1'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Nollarni tushirib qoldirish, birinchi raqamga qarab taqqoslash, yaxlitlashda xato',
        keyPoints: ['12 ming 5 ≠ 125', '9 876 > 12 345 ✗', '47 680 ≈ 47 000 ✗'],
        exampleIdeas: ['To‘g‘ri yozuvni tanlash'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: ['Sinflar — uchtadan', 'Taqqoslash — chapdan', 'Yaxlitlash qoidasi'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Uch xonali sonda uchta xona bor: \textbf{yuzlar}, \textbf{o'nlar} va \textbf{birlar}. Masalan, $345 = 3$ yuzlik $4$ o'nlik $5$ birlik $= 300 + 40 + 5$.

O'nta birlik — bitta o'nlik, o'nta o'nlik — bitta yuzlik. Xonada birlik bo'lmasa, $0$ yoziladi: $507 = 5$ yuzlik $0$ o'nlik $7$ birlik.`,
      steps: [
        {
          say: r`Salom, do'stim! Avval uch xonali sonlarni eslaylik. Uch yuz qirq besh — bu uchta yuzlik, to'rtta o'nlik va beshta birlik. Uni uch yuz qo'shuv qirq qo'shuv besh deb ham yozamiz. Har bir raqamning o'z uyi — xonasi bor.`,
          board: [
            { type: 'write', text: r`$345 = 300 + 40 + 5$`, color: BLUE },
            { type: 'write', text: '3 yuzlik, 4 o‘nlik, 5 birlik' },
            ...table(345),
          ],
        },
        {
          say: r`Yana bir narsani eslaylik: o'nta birlik birga bitta o'nlikni beradi, o'nta o'nlik esa bitta yuzlikni. Xonada hech narsa bo'lmasa, u yerga nol yozamiz — nol bo'sh uyni saqlab turadi.`,
          board: [
            { type: 'write', text: r`$10$ birlik $= 1$ o'nlik`, color: GREEN },
            { type: 'write', text: r`$10$ o'nlik $= 1$ yuzlik`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Qani, eslaylik: besh yuz yetti sonining o'nlar xonasida qaysi raqam turibdi?`,
          board: [{ type: 'write', text: r`$507$: o'nlar xonasida qaysi raqam?`, color: RED }],
          check: {
            question: r`$507$ sonining o'nlar xonasidagi raqam:`,
            choices: ['$0$', '$5$', '$7$', '$50$'],
            answerIndex: 0,
            explanation: r`$507 = 5$ yuzlik $0$ o'nlik $7$ birlik. ($5$ — yuzlar xonasida, $7$ — birlar xonasida; $50$ — bu raqam emas, son.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Hayotda mingdan katta sonlar ko'p uchraydi: stadionda $34\,000$ o'rin bor, kitobda $250\,000$ ta harf, shaharda bir necha million odam yashaydi. Bunday sonlarni to'g'ri o'qish, yozish va taqqoslashni o'rganamiz.`,
      steps: [
        {
          say: r`Futbolga borgansizmi? Katta stadionda o'ttiz to'rt ming o'rin bor. Shaharda esa millionlab odam yashaydi. Bunday sonlarni qanday yozamiz? Uch xonali sonlar endi yetmaydi — bizga yangi xonalar kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Stadion: $34\,000$ o'rin`, color: BLUE },
            { type: 'write', text: r`Shahar: $3\,000\,000$ dan ortiq odam`, color: BLUE },
            rect(-5, -3, 5, 1),
            { type: 'line', from: [0, -3], to: [0, 1], color: GRAY },
            { type: 'circle', center: [0, -1], r: 1 },
          ],
        },
        {
          say: r`Yana bir savol: o'ttiz to'rt ming kattami yoki to'qqiz ming to'qqiz yuz to'qson to'qqizmi? Bunga javob berish uchun sonning tuzilishini bilish kerak. Bugun shuni o'rganamiz.`,
          board: [
            { type: 'write', text: r`$34\,000 \ ? \ 9\,999$`, color: RED },
            { type: 'write', text: 'Sonning tuzilishini bilamiz — javob topamiz', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`O'nta yuzlik — bitta \textbf{ming}: $\ 100 \cdot 10 = 1\,000$. Xuddi shunday:
\begin{itemize}
\item $10$ ming $=$ bitta o'n ming: $10\,000$;
\item $10$ ta o'n ming $=$ bitta yuz ming: $100\,000$;
\item $10$ ta yuz ming $=$ bitta \textbf{million}: $1\,000\,000$.
\end{itemize}
Har safar o'ntasi yig'ilsa, chapda yangi xona paydo bo'ladi.`,
      steps: [
        {
          say: r`Keling, qutilar bilan o'ylaymiz. Bitta qutida yuzta qalam. O'nta shunday quti — ming qalam. O'nta ming — o'n ming, o'nta o'n ming — yuz ming. Va o'nta yuz ming — bir million! Har safar o'ntasi yig'ilsa, chapda yangi xona paydo bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$10 \cdot 100 = 1\,000$`, color: BLUE },
            { type: 'write', text: r`$10 \cdot 1\,000 = 10\,000$`, color: BLUE },
            { type: 'write', text: r`$10 \cdot 10\,000 = 100\,000$`, color: BLUE },
            { type: 'write', text: r`$10 \cdot 100\,000 = 1\,000\,000$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi xonalar jadvalini kengaytiramiz. O'ngda tanish uchta xona: birlar, o'nlar, yuzlar. Ularning chap tomonida yana uchta: minglar, o'n minglar va yuz minglar. Jadvalga o'ttiz to'rt mingni yozamiz: o'n minglar xonasida uch, minglar xonasida to'rt, qolganlarida nol.`,
          board: [{ type: 'write', text: r`$34\,000$ jadvalda`, color: BLUE }, ...table(34000)],
        },
        {
          say: r`Endi siz o'ylab ko'ring: nechta yuzlik birga bitta mingni hosil qiladi?`,
          board: [{ type: 'write', text: r`$? \cdot 100 = 1\,000$`, color: RED }],
          check: {
            question: 'Bir mingda nechta yuzlik bor?',
            choices: ['$10$', '$100$', r`$1\,000$`, '$1$'],
            answerIndex: 0,
            explanation: r`$10 \cdot 100 = 1\,000$. ($100$ ta yuzlik — bu $10\,000$; $1\,000$ ta — $100\,000$; bitta yuzlik — $100$.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
Sonni o'ngdan chapga \textbf{uchtadan} guruhlarga ajratamiz — bular \textbf{sinflar}.
\begin{itemize}
\item \textbf{Birliklar sinfi}: birlar, o'nlar, yuzlar xonasi;
\item \textbf{Minglar sinfi}: minglar, o'n minglar, yuz minglar xonasi.
\end{itemize}
\end{definition}
\begin{rule}
Ko'p xonali sonni o'qish: avval minglar sinfidagi sonni o'qib, «ming» deymiz, keyin birliklar sinfini o'qiymiz. Yozuvda sinflar orasida kichik bo'sh joy qoldiriladi. Bo'sh xonaga $0$ yoziladi.
\end{rule}
Masalan, $245\,307$ — «ikki yuz qirq besh ming uch yuz yetti». $\ 12\,504$ — «o'n ikki ming besh yuz to'rt».`,
      steps: [
        {
          say: r`Endi qoidani aytamiz. Katta sonni o'ngdan chapga uchtadan guruhlarga ajratamiz — bu guruhlar sinflar deyiladi. O'ngdagi birinchi sinf — birliklar sinfi: birlar, o'nlar, yuzlar. Ikkinchisi — minglar sinfi: minglar, o'n minglar, yuz minglar.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Sinf = 3 ta xona (o'ngdan chapga)", color: BLUE },
            { type: 'box', color: BLUE },
            ...table(null, -1),
            { type: 'point', at: [-5.6, -3.6], label: 'minglar sinfi' },
            { type: 'point', at: [1.2, -3.6], label: 'birliklar sinfi' },
          ],
        },
        {
          say: r`O'qish oson: avval minglar sinfini o'qiymiz va «ming» deymiz, keyin birliklar sinfini. Ikki yuz qirq besh ming uch yuz yetti. Qarang: o'nlar xonasi bo'sh, u yerda nol turibdi. Nolni o'qimaymiz, lekin yozishda albatta qo'yamiz.`,
          board: [
            { type: 'write', text: r`$245\,307$`, color: GREEN },
            { type: 'write', text: '«ikki yuz qirq besh ming uch yuz yetti»' },
            ...table(245307, -2),
          ],
        },
        {
          say: r`Yozishda ham shunday. O'n ikki ming besh yuz to'rt: minglar sinfiga o'n ikki, birliklar sinfiga besh yuz to'rt. Har bir sinfda uchta joy bo'lishi kerak. Birliklar sinfida besh yuz to'rt — uchta raqam, joy to'la.`,
          board: [
            { type: 'write', text: r`«o'n ikki ming | besh yuz to'rt»`, color: BLUE },
            { type: 'write', text: r`$12\,504$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. «O'n ikki ming besh yuz to'rt» sonini raqamlar bilan qanday yozamiz? Birliklar sinfida uchta joy bo'lishini unutmang.`,
          board: [{ type: 'write', text: r`«o'n ikki ming besh yuz to'rt» = ?`, color: RED }],
          check: {
            question: r`«O'n ikki ming besh yuz to'rt» raqamlar bilan:`,
            choices: [r`$12\,504$`, r`$12\,540$`, r`$120\,504$`, r`$1\,254$`],
            answerIndex: 0,
            explanation: r`Minglar sinfi — $12$, birliklar sinfi — $504$: $12\,504$. ($12\,540$ — «besh yuz qirq»; $120\,504$ — «bir yuz yigirma ming»; $1\,254$ — nol tushib qolgan, bu bir ming.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Taqqoslash.}
\begin{enumerate}
\item Xonalari ko'p son katta: $102\,345 > 98\,765$ (olti xonali va besh xonali).
\item Xonalar soni teng bo'lsa, chapdan — eng katta xonadan boshlab solishtiramiz: $45\,309$ va $45\,290$ da minglar teng, yuzlar xonasida $3 > 2$, demak $45\,309 > 45\,290$.
\end{enumerate}
\textbf{Yaxlitlash.} Sonni minglargacha yaxlitlash uchun yuzlar xonasidagi raqamga qaraymiz: u $0, 1, 2, 3, 4$ bo'lsa — minglar o'zgarmaydi, $5, 6, 7, 8, 9$ bo'lsa — minglar bittaga ortadi. O'ngdagi xonalar nolga aylanadi: $47\,680 \approx 48\,000$, $\ 47\,280 \approx 47\,000$.`,
      steps: [
        {
          say: r`Endi sonlarni taqqoslaymiz. Birinchi qoida: xonasi ko'p son katta. To'qson sakkiz ming yetti yuz oltmish besh — besh xonali, bir yuz ikki ming uch yuz qirq besh — olti xonali. Demak, ikkinchisi katta! Xonalar soni teng bo'lsa, chapdan, eng katta xonadan boshlab solishtiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$98\,765 < 102\,345$ (5 xona < 6 xona)`, color: BLUE },
            { type: 'write', text: r`$45\,309$ va $45\,290$:` },
            {
              type: 'write',
              text: r`$45 = 45$, yuzlar: $3 > 2$ $\Rightarrow 45\,309 > 45\,290$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Endi yaxlitlash. Ba'zan aniq son kerak emas, taxminiy son yetadi. Qirq yetti ming olti yuz saksonni minglargacha yaxlitlaymiz: yuzlar xonasiga qaraymiz — olti. Olti beshdan katta yoki teng, shuning uchun minglar bittaga ortadi: qirq sakkiz ming.`,
          board: [
            {
              type: 'write',
              text: r`$47\,680 \approx 48\,000$ (yuzlar: $6 \geq 5$)`,
              color: GREEN,
            },
            { type: 'write', text: r`$47\,280 \approx 47\,000$ (yuzlar: $2 < 5$)`, color: BLUE },
            { type: 'line', from: [-7, -2], to: [7, -2] },
            { type: 'line', from: [-6, -2.4], to: [-6, -1.6] },
            { type: 'line', from: [6, -2.4], to: [6, -1.6] },
            { type: 'line', from: [0, -2.4], to: [0, -1.6], color: GRAY },
            { type: 'point', at: [-7, -3.4], label: '47 000' },
            { type: 'point', at: [5, -3.4], label: '48 000' },
            { type: 'line', from: [2.2, -2.4], to: [2.2, -1.6], color: RED },
            { type: 'point', at: [1.4, -1], label: '47 680' },
          ],
        },
        {
          say: r`Endi siz. To'qson sakkiz ming yetti yuz oltmish besh va bir yuz ikki ming uch yuz qirq beshni solishtiring. Qaysi yozuv to'g'ri?`,
          board: [{ type: 'write', text: r`$98\,765 \ ? \ 102\,345$`, color: RED }],
          check: {
            question: 'Qaysi yozuv to‘g‘ri?',
            choices: [
              r`$98\,765 < 102\,345$`,
              r`$98\,765 > 102\,345$`,
              r`$98\,765 = 102\,345$`,
              'Taqqoslab bo‘lmaydi',
            ],
            answerIndex: 0,
            explanation: r`$98\,765$ — besh xonali, $102\,345$ — olti xonali; xonasi ko'p son katta. Birinchi raqam $9 > 1$ ekaniga qarash noto'g'ri.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$305\,040$ sonini o'qing.
\end{example}
\begin{solution}
Minglar sinfi — $305$, birliklar sinfi — $040$: «uch yuz besh ming qirq».
\end{solution}
\begin{example}
$7$ ta yuz ming, $3$ ta ming va $6$ ta o'nlikdan iborat sonni yozing.
\end{example}
\begin{solution}
$700\,000 + 3\,000 + 60 = 703\,060$.
\end{solution}
\begin{example}
Eng katta sonni toping: $56\,210$, $\ 56\,120$, $\ 65\,012$, $\ 60\,521$.
\end{example}
\begin{solution}
O'n minglar xonasida $6$ turgan sonlar: $65\,012$ va $60\,521$; minglarda $5 > 0$. Eng kattasi — $65\,012$.
\end{solution}
\begin{example}
$384\,520$ ni minglargacha yaxlitlang.
\end{example}
\begin{solution}
Yuzlar xonasida $5$: $\ 384\,520 \approx 385\,000$.
\end{solution}
\begin{example}
Eng kichik olti xonali son eng katta besh xonali sondan qanchaga katta?
\end{example}
\begin{solution}
$100\,000 - 99\,999 = 1$.
\end{solution}`,
      steps: [
        {
          say: r`Misollarga o'tamiz. Birinchisi: uch yuz besh ming qirq sonini o'qiymiz. Sinflarga ajratamiz: minglar sinfida uch yuz besh, birliklar sinfida nol, to'rt, nol — ya'ni qirq. O'qiymiz: uch yuz besh ming qirq.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $305\,040$ — «uch yuz besh ming qirq»`, color: GREEN },
            ...table(305040, -2),
          ],
        },
        {
          say: r`Ikkinchisi: sonda yettita yuz ming, uchta ming va oltita o'nlik bor. Bu sonni raqamlar bilan yozing. Bo'sh xonalarni unutmang!`,
          board: [{ type: 'write', text: r`2) $7$ yuz ming, $3$ ming, $6$ o'nlik`, color: BLUE }],
          check: {
            question: 'Bu son:',
            choices: [r`$703\,060$`, r`$736\,000$`, r`$7\,360$`, r`$730\,060$`],
            answerIndex: 0,
            explanation: r`$700\,000 + 3\,000 + 60 = 703\,060$. ($736\,000$ va $7\,360$ — bo'sh xonalarga nol qo'yilmagan; $730\,060$ da $3$ o'n minglar xonasiga tushib qolgan.)`,
          },
        },
        {
          say: r`Uchinchisi: to'rtta son berilgan. Eng kattasini toping. Avval xonalar sonini solishtiring, keyin chapdan boshlab raqamlarni.`,
          board: [
            {
              type: 'write',
              text: r`3) $56\,210$, $\ 56\,120$, $\ 65\,012$, $\ 60\,521$`,
              color: BLUE,
            },
          ],
          check: {
            question: 'Eng katta son:',
            choices: [r`$65\,012$`, r`$60\,521$`, r`$56\,210$`, r`$56\,120$`],
            answerIndex: 0,
            explanation: r`Hammasi besh xonali. O'n minglarda $6$ — $65\,012$ va $60\,521$; minglarda $5 > 0$, demak $65\,012$ eng katta. Oxirgi raqamlarga ($2$ yoki $1$) qarash noto'g'ri.`,
          },
        },
        {
          say: r`To'rtinchisi: uch yuz sakson to'rt ming besh yuz yigirmani minglargacha yaxlitlang. Qaysi xonaga qarash kerakligini eslang.`,
          board: [
            { type: 'write', text: r`4) $384\,520 \approx \ ?$ (minglargacha)`, color: BLUE },
          ],
          check: {
            question: r`$384\,520$ ni minglargacha yaxlitlang:`,
            choices: [r`$385\,000$`, r`$384\,000$`, r`$380\,000$`, r`$384\,500$`],
            answerIndex: 0,
            explanation: r`Yuzlar xonasida $5$, shuning uchun minglar bittaga ortadi: $385\,000$. ($384\,000$ — qoida teskari qo'llangan; $380\,000$ — o'n minglargacha yaxlitlangandek; $384\,500$ — yuzlargacha.)`,
          },
        },
        {
          say: r`Beshinchisi — qiziq savol. Eng kichik olti xonali son eng katta besh xonali sondan qanchaga katta? Avval ikkala sonni yozib oling.`,
          board: [
            { type: 'write', text: r`5) Eng kichik olti xonali: $100\,000$`, color: BLUE },
            { type: 'write', text: r`Eng katta besh xonali: $99\,999$`, color: BLUE },
          ],
          check: {
            question: 'Farqi qancha?',
            choices: ['$1$', '$10$', r`$100\,000$`, '$0$'],
            answerIndex: 0,
            explanation: r`$100\,000 - 99\,999 = 1$: ular qo'shni sonlar. $99\,999$ ga bitta qo'shsak, hamma xonalar to'lib, yangi xona paydo bo'ladi.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Nollarni tushirib qoldirish: «o'n ikki ming besh» ni $125$ yoki $1\,205$ deb yozish. To'g'ri: $12\,005$ — birliklar sinfida uchta joy: $005$.
\end{remark}
\begin{remark}[2-xato]
Birinchi raqamga qarab taqqoslash: «$9\,876 > 12\,345$, chunki $9 > 1$» — \emph{noto'g'ri}. Avval xonalar sonini solishtiramiz.
\end{remark}
\begin{remark}[3-xato]
Yaxlitlashda kerakli xonaga qaramaslik: $47\,680 \approx 47\,000$ — \emph{noto'g'ri}, yuzlar xonasida $6$, demak $48\,000$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — nollarni tushirib qoldirish. O'n ikki ming beshni bir yuz yigirma besh deb yozishadi. Yo'q! Birliklar sinfida uchta joy bor: nol, nol, besh. To'g'risi — o'n ikki ming besh: bir, ikki, nol, nol, besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`«o'n ikki ming besh» $= 125$ ✗`, color: RED },
            { type: 'write', text: r`«o'n ikki ming besh» $= 12\,005$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — birinchi raqamga qarab taqqoslash: to'qqiz birdan katta, demak to'qqiz ming sakkiz yuz yetmish olti katta, deyishadi. Yo'q, avval xonalarni sanaymiz! Uchinchi xato — yaxlitlashda kerakli xonaga qaramaslik. Minglargacha yaxlitlasak, yuzlar xonasiga qaraymiz.`,
          board: [
            { type: 'write', text: r`$9\,876 > 12\,345$ ✗ (4 xona < 5 xona)`, color: RED },
            { type: 'write', text: r`$47\,680 \approx 47\,000$ ✗ $\quad 48\,000$ ✓`, color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Siz hakam bo'ling. To'rtta yozuvdan faqat bittasi to'g'ri. Qaysi biri? Har birini xonalar jadvali bilan tekshiring.`,
          board: [{ type: 'write', text: 'Qaysi yozuv to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi yozuv to‘g‘ri?',
            choices: [
              r`$9\,876 > 12\,345$`,
              r`$40\,500 > 40\,050$`,
              r`«uch ming yetti» $= 3\,700$`,
              r`$47\,680 \approx 47\,000$ (minglargacha)`,
            ],
            answerIndex: 1,
            explanation: r`$40\,500 > 40\,050$ ✓: minglar teng, yuzlarda $5 > 0$. Qolganlari xato: $9\,876$ — to'rt xonali, u kichik; «uch ming yetti» $= 3\,007$; $\ 47\,680 \approx 48\,000$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Sonni o'ngdan uchtadan sinflarga ajratamiz: birliklar sinfi va minglar sinfi.
\item $10$ ta yuz ming $= 1\,000\,000$ (million).
\item Bo'sh xonaga $0$ yoziladi.
\item Taqqoslash: avval xonalar soni, keyin chapdan raqamlar.
\item Minglargacha yaxlitlash: yuzlar raqami $5$ va undan katta bo'lsa — yuqoriga.
\end{itemize}
\textbf{Keyingi mavzular:} ko'p xonali sonlarni yozma qo'shish, ayirish, ko'paytirish va bo'lish.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Katta sonni o'ngdan uchtadan sinflarga ajratamiz: birliklar sinfi va minglar sinfi. O'nta yuz ming — bir million. Bo'sh xonaga nol yozamiz. Taqqoslashda avval xonalarni sanaymiz, keyin chapdan solishtiramiz. Yaxlitlashda keyingi xonaga qaraymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: 'Sinf = 3 xona: birliklar, minglar' },
            { type: 'write', text: r`$10 \cdot 100\,000 = 1\,000\,000$`, color: GREEN },
            { type: 'write', text: 'Taqqoslash: xonalar soni → chapdan', color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: 'Yaxlitlash: 5 va undan katta — yuqoriga' },
          ],
        },
        {
          say: r`Uyda gazeta yoki internetdan katta sonlarni toping — shahar aholisi, tog' balandligi — va ularni ovoz chiqarib o'qing. Keyingi darsda katta sonlarni ustun shaklida qo'shish va ko'paytirishni o'rganamiz. Barakalla, ajoyib ishladingiz!`,
          board: [{ type: 'write', text: 'Keyingi: yozma hisoblash', color: GRAY }],
        },
      ],
    },
  ],
};
