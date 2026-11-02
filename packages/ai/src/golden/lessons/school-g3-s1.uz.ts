import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
const sq = (x: number, y: number, w: number, h: number) => ({
  type: 'polygon' as const,
  points: [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ] as P[],
});
/**
 * Sonni xona bloklari bilan chizish: yuzlik — katta kvadrat, o'nlik — ingichka tayoqcha,
 * birlik — kichik doiracha (uchtadan qatorda).
 */
const blocks = (h: number, t: number, o: number) => {
  const tx = -8 + h * 2.1 + (h ? 0.3 : 0);
  const ox = tx + t * 0.8 + 0.3;
  return [
    ...Array.from({ length: h }, (_, i) => sq(-8 + i * 2.1, -6.5, 1.8, 1.8)),
    ...Array.from({ length: t }, (_, i) => sq(tx + i * 0.8, -6.5, 0.5, 1.8)),
    ...Array.from({ length: o }, (_, i) => ({
      type: 'circle' as const,
      center: [ox + (i % 3) * 0.8 + 0.3, -4.9 - Math.floor(i / 3) * 0.8] as P,
      r: 0.28,
    })),
  ];
};

/** 3-sinf. 1000 gacha sonlar, ustun shaklida qo'shish va ayirish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s1',
  locale: 'uz',
  grade: 3,
  plan: {
    title: '1000 gacha sonlar',
    objectives: [
      "Uch xonali sonni yuzlik, o'nlik va birliklarga ajrata oladi: 375 = 300 + 70 + 5",
      "Bo'sh xonaga 0 qo'yib, sonni to'g'ri yoza oladi: 406",
      'Uch xonali sonlarni taqqoslay oladi',
      "Uch xonali sonlarni ustun shaklida qo'sha oladi (yodda saqlash bilan)",
      'Uch xonali sonlarni ustun shaklida ayira oladi (qarz olish bilan) va javobni tekshira oladi',
    ],
    prerequisites: [
      "100 gacha sonlar: o'nlik va birlik",
      "100 ichida qo'shish va ayirish",
      "Bir xonali sonlarni qo'shish va ayirish",
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: o'nlik va birlik",
        goal: 'Ikki xonali sonlarning tuzilishini va 100 sonini eslash',
        keyPoints: [
          "47 = 40 + 7: 4 o'nlik va 7 birlik",
          "10 ta o'nlik = 100",
          '99 dan keyin 100 keladi',
        ],
        exampleIdeas: ['47 = 40 + 7', '99 + 1 = 100'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: '100 dan katta sonlar',
        goal: "Hayotdagi katta sonlar va ularni qo'shish zarurati",
        keyPoints: [
          "Maktabda 375 nafar o'quvchi — bu son qanday tuzilgan?",
          "Kutubxonaga 358 va 267 ta kitob keltirildi — jami nechta? Og'zaki qiyin",
        ],
        exampleIdeas: ['375', '358 + 267'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Yuzliklar bilan tanishamiz',
        goal: 'Yuzlik tushunchasini bloklar orqali kashf qilish',
        keyPoints: [
          '100, 200, ..., 1000 — yuzliklab sanash',
          '10 ta yuzlik = 1000 (ming)',
          "3 yuzlik, 7 o'nlik, 5 birlik = 375",
        ],
        exampleIdeas: ['375 bloklarda', "2 yuzlik 4 o'nlik 6 birlik = 246"],
      },
      {
        id: 'place-value',
        kind: 'define',
        title: "Uch xonali son: yuzliklar, o'nliklar, birliklar",
        goal: "Xonalarni, bo'sh xonaga 0 yozishni va taqqoslash qoidasini aniq aytish",
        keyPoints: [
          '375 = 300 + 70 + 5',
          "Xonada raqam bo'lmasa, 0 yoziladi: 406",
          "Taqqoslash: avval yuzliklar, keyin o'nliklar, keyin birliklar",
          '399 + 1 = 400',
        ],
        exampleIdeas: ['406', '512 > 498', '401 > 398 > 389 > 299'],
      },
      {
        id: 'column',
        kind: 'method',
        title: "Ustun shaklida qo'shish va ayirish",
        goal: "Ustun shaklida hisoblash tartibini ikki namunada ko'rsatish",
        keyPoints: [
          'Xona xona ostida yoziladi',
          "Hisob birliklardan — o'ngdan boshlanadi",
          "Qo'shishda 10 dan oshsa, 1 yodda saqlanadi",
          "Ayirishda yetmasa, qo'shni xonadan 1 qarz olinadi",
          "Ayirishni qo'shish bilan tekshiramiz",
        ],
        exampleIdeas: ['358 + 267 = 625', '512 − 187 = 325'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Zinapoya: yodsiz qo'shish → ikki marta yodda saqlash → noldan qarz → ikki bosqichli masala → raqam topishmoq",
        keyPoints: [
          "Yodda saqlamasdan qo'shish",
          "Ikki marta yodda saqlab qo'shish",
          "O'nliklari 0 bo'lgan sondan ayirish",
          'Kutubxona masalasi',
          "Yo'qolgan raqamlarni topish",
        ],
        exampleIdeas: [
          '423 + 256 = 679',
          '476 + 258 = 734',
          '704 − 238 = 466',
          '650 − 275 + 148 = 523',
          '3□7 + 24□ = 612',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          "406 ni 46 deb yozish — bo'sh xonaga 0 qo'yilmagan",
          '399 dan keyin 3910 deb yozish',
          'Yodda saqlangan 1 ni unutish: 358 + 267 = 515',
          'Qarz olingan xonani kamaytirmaslik: 512 − 187 = 335',
        ],
        exampleIdeas: ['406', '400', '625', '325'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy g'oyalarni jamlash va keyingi mavzuga bog'lash",
        keyPoints: [
          "Uch xonali son yuzliklar, o'nliklar va birliklardan tuziladi: 375 = 300 + 70 + 5, bo'sh xonaga esa 0 yoziladi.",
          "Sonlarni taqqoslashda avval yuzliklarni, keyin o'nliklarni, keyin birliklarni solishtiramiz.",
          "Ustun shaklida xona xona ostida yoziladi, hisob birliklardan boshlanadi: qo'shishda 1 ni yodda saqlaymiz, ayirishda qo'shni xonadan qarz olamiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Ikki xonali son o'nliklar va birliklardan tuziladi: $47 = 40 + 7$ — $4$ ta o'nlik va $7$ ta birlik.
\[ 10 \text{ ta birlik} = 1 \text{ ta o'nlik}, \qquad 10 \text{ ta o'nlik} = 100. \]
Eng katta ikki xonali son — $99$. Unga $1$ qo'shsak, birinchi uch xonali son hosil bo'ladi: $99 + 1 = 100$.`,
      steps: [
        {
          say: r`Salom, do'stim! Bugun mingacha bo'lgan sonlar bilan tanishamiz. Avval eslaylik: qirq yetti — bu to'rtta o'nlik va yettita birlik. Qarang, o'nliklar — tayoqchalar, birliklar — doirachalar.`,
          board: [
            { type: 'write', text: r`$47 = 40 + 7$`, color: BLUE },
            { type: 'write', text: r`$4$ o'nlik va $7$ birlik` },
            ...blocks(0, 4, 7),
          ],
        },
        {
          say: r`O'nta o'nlik birga — yuz. Eng katta ikki xonali son — to'qson to'qqiz. Siz qanday o'ylaysiz, to'qson to'qqizga bitta qo'shsak, qaysi son chiqadi?`,
          board: [
            { type: 'write', text: r`$10$ ta o'nlik $= 100$`, color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$99 + 1 = \ ?$`, color: RED },
          ],
          check: {
            question: r`$99 + 1$ nechaga teng?`,
            choices: ['$100$', '$910$', '$990$', '$98$'],
            answerIndex: 0,
            explanation: r`$9 + 1 = 10$ birlik — yangi o'nlik; endi $9 + 1 = 10$ o'nlik — bu $100$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[maktab]
Maktabimizda $375$ nafar o'quvchi o'qiydi. Bu son qanday tuzilgan va qanday o'qiladi?
\end{example}
\begin{example}[kutubxona]
Kutubxonaga birinchi kuni $358$ ta, ikkinchi kuni $267$ ta kitob keltirildi. Jami nechta kitob keltirildi?
\end{example}
Bunday katta sonlarni og'zaki qo'shish qiyin. Bugun buning uchun qulay usul — \textbf{ustun shaklida} hisoblashni o'rganamiz.`,
      steps: [
        {
          say: r`Bir savol: maktabimizda uch yuz yetmish besh nafar o'quvchi bor. Bu son yuzdan katta! U qanday tuzilgan? Unda nechta yuz, nechta o'n bor? Bugun buni bilib olamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Maktabda $375$ nafar o'quvchi", color: BLUE },
            { type: 'write', text: 'Bu son qanday tuzilgan?' },
          ],
        },
        {
          say: r`Ikkinchi savol: kutubxonaga uch yuz ellik sakkizta va ikki yuz oltmish yettita kitob keltirildi. Jami nechta? Og'zaki hisoblash qiyin, adashib ketish oson. Buning uchun ustun shaklida hisoblashni o'rganamiz.`,
          board: [
            { type: 'write', text: r`Kitoblar: $358 + 267 = \ ?$`, color: BLUE },
            { type: 'write', text: "Og'zaki qiyin — ustunda hisoblaymiz!", color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Yuzta birlikni bitta katta kvadratga yig'amiz — bu \textbf{yuzlik}. Yuzliklab sanaymiz:
\[ 100,\ 200,\ 300,\ 400,\ 500,\ 600,\ 700,\ 800,\ 900,\ 1000. \]
$10$ ta yuzlik — bu \textbf{ming}: $1000$.
\begin{example}
$3$ ta yuzlik, $7$ ta o'nlik va $5$ ta birlik — bu $375$ (uch yuz yetmish besh).
\end{example}`,
      steps: [
        {
          say: r`Yuzta birlikni bitta katta kvadratga yig'amiz — bu yuzlik. Endi yuzliklab sanaymiz: yuz, ikki yuz, uch yuz... to'qqiz yuz. O'ntasi bo'lsa — ming! O'nta yuzlik — bitta ming.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Yuzliklab sanaymiz:', color: BLUE },
            { type: 'write', text: r`$100,\ 200,\ 300,\ 400,\ 500,$` },
            { type: 'write', text: r`$600,\ 700,\ 800,\ 900,\ 1000$` },
            { type: 'write', text: r`$10$ ta yuzlik $= 1000$ (ming)`, color: RED },
            { type: 'box', color: RED },
            ...Array.from({ length: 5 }, (_, i) => sq(-8 + i * 3.3, -2, 2.6, 2.6)),
            ...Array.from({ length: 5 }, (_, i) => sq(-8 + i * 3.3, -6, 2.6, 2.6)),
          ],
        },
        {
          say: r`Endi o'quvchilar sonini bloklardan yig'amiz. Uchta katta kvadrat — uch yuz. Yettita tayoqcha — yetmish. Beshta doiracha — besh. Hammasi birga — uch yuz yetmish besh!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$3$ yuzlik, $7$ o'nlik, $5$ birlik` },
            { type: 'write', text: r`$300 + 70 + 5 = 375$`, color: GREEN },
            { type: 'underline', color: GREEN },
            ...blocks(3, 7, 5),
          ],
        },
        {
          say: r`Endi o'zingiz yig'ing. Ikkita yuzlik, to'rtta o'nlik va oltita birlik. Qaysi son hosil bo'ladi? Yuzliklardan boshlang.`,
          board: [
            { type: 'write', text: r`$2$ yuzlik, $4$ o'nlik, $6$ birlik $= \ ?$`, color: RED },
          ],
          check: {
            question: r`$2$ ta yuzlik, $4$ ta o'nlik va $6$ ta birlikdan qaysi son hosil bo'ladi?`,
            choices: ['$246$', '$642$', '$12$', '$2046$'],
            answerIndex: 0,
            explanation: r`$200 + 40 + 6 = 246$. Yuzliklar chapda, birliklar o'ngda yoziladi.`,
          },
        },
      ],
    },
    /* 4. place value (define) */
    {
      materialLatex: r`\begin{definition}
Uch xonali sonda uchta xona bor: o'ngdan birinchi — \textbf{birliklar}, ikkinchi — \textbf{o'nliklar}, uchinchi — \textbf{yuzliklar} xonasi:
\[ 375 = 300 + 70 + 5. \]
\end{definition}
\[ 10 \text{ ta birlik} = 1 \text{ o'nlik}, \quad 10 \text{ ta o'nlik} = 1 \text{ yuzlik}, \quad 10 \text{ ta yuzlik} = 1000. \]
\begin{rule}[bo'sh xona]
Xonada birlik bo'lmasa, o'sha xonaga $0$ yoziladi: $4$ ta yuzlik va $6$ ta birlik — $406$ ($400 + 0 + 6$).
\end{rule}
\begin{rule}[taqqoslash]
Avval yuzliklar, ular teng bo'lsa — o'nliklar, ular ham teng bo'lsa — birliklar solishtiriladi: $512 > 498$, chunki $5 > 4$ (yuzliklar).
\end{rule}
\begin{remark}
$399$ dan keyin $400$ keladi: $9$ birlikka $1$ qo'shilsa — yangi o'nlik, $9$ o'nlikka $1$ qo'shilsa — yangi yuzlik.
\end{remark}`,
      steps: [
        {
          say: r`Endi xonalarni nomlaymiz. Uch yuz yetmish beshda o'ngdagi besh — birliklar, o'rtadagi yetti — o'nliklar, chapdagi uch — yuzliklar xonasida. Shuning uchun uch yuz yetmish besh — bu uch yuz, yetmish va besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xonalar', color: BLUE },
            { type: 'write', text: r`$375$: $3$ — yuzliklar, $7$ — o'nliklar, $5$ — birliklar` },
            { type: 'formula', latex: r`375 = 300 + 70 + 5` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Agar biror xona bo'sh bo'lsa-chi? To'rtta yuzlik va oltita birlik bor, o'nliklar yo'q. O'nliklar xonasiga albatta nol yozamiz: to'rt yuz olti. Qarang, bloklarda tayoqcha yo'q — shuning uchun nol.`,
          board: [
            { type: 'write', text: r`$4$ yuzlik, $0$ o'nlik, $6$ birlik` },
            { type: 'write', text: r`$400 + 0 + 6 = 406$`, color: GREEN },
            { type: 'write', text: "Bo'sh xonaga — 0!", color: RED },
            { type: 'underline', color: RED },
            ...blocks(4, 0, 6),
          ],
        },
        {
          say: r`Sonlarni qanday taqqoslaymiz? Avval yuzliklarga qaraymiz: besh yuz o'n ikkida beshta yuzlik, to'rt yuz to'qson sakkizda to'rtta. Demak besh yuz o'n ikki katta, garchi uning o'nliklari kam bo'lsa ham. Endi siz eng katta sonni toping!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Avval yuzliklar, keyin o'nliklar, birliklar", color: BLUE },
            { type: 'write', text: r`$512 > 498$, chunki $5 > 4$` },
            { type: 'write', text: r`$399 + 1 = 400$`, color: GREEN },
            { type: 'write', text: r`$389,\ 398,\ 401,\ 299$ — eng kattasi?`, color: RED },
          ],
          check: {
            question: r`Eng katta sonni toping: $389,\ 398,\ 401,\ 299$.`,
            choices: ['$401$', '$398$', '$389$', '$299$'],
            answerIndex: 0,
            explanation: r`Yuzliklarni solishtiramiz: faqat $401$ da $4$ ta yuzlik bor, qolganlarida $3$ yoki $2$ ta. Demak $401$ eng katta.`,
          },
        },
      ],
    },
    /* 5. column (method) */
    {
      materialLatex: r`\begin{rule}[ustun shaklida hisoblash]
\begin{enumerate}
\item Sonlarni \textbf{xona xona ostida} yozamiz: birliklar birliklar ostida, o'nliklar o'nliklar ostida, yuzliklar yuzliklar ostida.
\item Hisobni \textbf{birliklardan} (o'ngdan) boshlaymiz.
\item Qo'shishda xona yig'indisi $10$ yoki undan ko'p bo'lsa, birliklarini yozamiz, $1$ ni \textbf{yodda saqlab}, keyingi xonaga qo'shamiz.
\item Ayirishda xonada yetmasa, qo'shni xonadan $1$ ni \textbf{qarz olamiz} (u $10$ ga aylanadi), qo'shni xona esa $1$ ga kamayadi.
\item Ayirishni qo'shish bilan tekshiramiz.
\end{enumerate}
\end{rule}
\begin{example}
\[ \begin{array}{r} 358 \\ +\,267 \\ \hline 625 \end{array} \]
$8 + 7 = 15$: $5$ yozamiz, $1$ yodda. $5 + 6 + 1 = 12$: $2$ yozamiz, $1$ yodda. $3 + 2 + 1 = 6$. Javob: $625$.
\end{example}
\begin{example}
\[ \begin{array}{r} 512 \\ -\,187 \\ \hline 325 \end{array} \]
$2$ dan $7$ ayrilmaydi: o'nliklardan $1$ qarz olamiz, $12 - 7 = 5$. O'nliklarda $0$ qoldi, $0$ dan $8$ ayrilmaydi: yuzliklardan qarz olamiz, $10 - 8 = 2$. Yuzliklarda $4$ qoldi: $4 - 1 = 3$. Javob: $325$. Tekshirish: $325 + 187 = 512$.
\end{example}`,
      steps: [
        {
          say: r`Endi ustun shaklida qo'shamiz. Uch yuz ellik sakkiz ostiga ikki yuz oltmish yettini yozaman — birlik birlik ostida. Birliklardan boshlaymiz: sakkiz qo'shuv yetti — o'n besh. Beshni yozamiz, birni yodda saqlaymiz — qizil bilan tepaga yozib qo'yaman.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ustun shaklida qo'shish", color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & {\color{#e03131}\scriptstyle 1} & {\color{#e03131}\scriptstyle 1} & \\ & 3 & 5 & 8 \\ + & 2 & 6 & 7 \\ \hline & 6 & 2 & 5 \end{array}`,
            },
            { type: 'write', text: r`Birliklar: $8 + 7 = 15$ — $5$ yozamiz, $1$ yodda` },
          ],
        },
        {
          say: r`O'nliklar: besh qo'shuv olti — o'n bir, yana yoddagi bir — o'n ikki. Ikkini yozamiz, birni yodda saqlaymiz. Yuzliklar: uch qo'shuv ikki qo'shuv bir — olti. Javob — olti yuz yigirma besh kitob!`,
          board: [
            { type: 'write', text: r`O'nliklar: $5 + 6 + 1 = 12$ — $2$ yozamiz, $1$ yodda` },
            { type: 'write', text: r`Yuzliklar: $3 + 2 + 1 = 6$` },
            { type: 'write', text: r`$358 + 267 = 625$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Ustun shaklida hisoblang: $246 + 135$.`,
            choices: ['$381$', '$371$', '$3711$', '$481$'],
            answerIndex: 0,
            explanation: r`$6 + 5 = 11$: $1$ yozamiz, $1$ yodda. $4 + 3 + 1 = 8$. $2 + 1 = 3$. Javob: $381$.`,
          },
        },
        {
          say: r`Endi ayirish: besh yuz o'n ikkidan bir yuz sakson yetti. Ikkidan yetti ayrilmaydi — o'nliklardan bitta qarz olamiz: o'n ikki minus yetti — besh. O'nliklarda nol qoldi, sakkiz ayrilmaydi — yuzliklardan qarz: o'n minus sakkiz — ikki. Yuzliklarda to'rt qoldi: to'rt minus bir — uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Ustun shaklida ayirish', color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & 5 & 1 & 2 \\ - & 1 & 8 & 7 \\ \hline & 3 & 2 & 5 \end{array}`,
            },
            { type: 'write', text: r`Birliklar: $12 - 7 = 5$ (o'nlikdan qarz)` },
            { type: 'write', text: r`O'nliklar: $10 - 8 = 2$ (yuzlikdan qarz)` },
            { type: 'write', text: r`Yuzliklar: $4 - 1 = 3$` },
            { type: 'write', text: r`Tekshiramiz: $325 + 187 = 512$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$423 + 256$.
\end{example}
\begin{solution}
$3 + 6 = 9$, $2 + 5 = 7$, $4 + 2 = 6$. Javob: $679$.
\end{solution}
\begin{example}
$476 + 258$.
\end{example}
\begin{solution}
$6 + 8 = 14$: $4$ yozamiz, $1$ yodda. $7 + 5 + 1 = 13$: $3$ yozamiz, $1$ yodda. $4 + 2 + 1 = 7$. Javob: $734$.
\end{solution}
\begin{example}
$704 - 238$.
\end{example}
\begin{solution}
$4$ dan $8$ ayrilmaydi, o'nliklarda esa $0$. Yuzlikdan qarz olamiz: $704 = 6$ yuzlik, $9$ o'nlik, $14$ birlik. $14 - 8 = 6$, $9 - 3 = 6$, $6 - 2 = 4$. Javob: $466$. Tekshirish: $466 + 238 = 704$.
\end{solution}
\begin{example}[kutubxona]
Kutubxonada $650$ ta kitob bor edi. O'quvchilarga $275$ ta kitob berildi, keyin $148$ ta kitob qaytarildi. Endi kutubxonada nechta kitob bor?
\end{example}
\begin{solution}
$650 - 275 = 375$ ta qoldi. $375 + 148 = 523$ ta kitob bo'ldi.
\end{solution}
\begin{example}[topishmoq]
Yo'qolgan raqamlarni toping: $3\square 7 + 24\square = 612$.
\end{example}
\begin{solution}
Birliklar: $7 + \square$ ning oxiri $2$ bo'lishi kerak, demak $7 + 5 = 12$ — raqam $5$, $1$ yodda. O'nliklar: $\square + 4 + 1$ ning oxiri $1$ — demak $6 + 4 + 1 = 11$, raqam $6$, $1$ yodda. Yuzliklar: $3 + 2 + 1 = 6$ ✓. Javob: $367 + 245 = 612$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi oson: to'rt yuz yigirma uch qo'shuv ikki yuz ellik olti. Hech qaysi xonada o'ndan oshmaydi: to'qqiz, yetti, olti. Javob — olti yuz yetmish to'qqiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $423 + 256$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & 4 & 2 & 3 \\ + & 2 & 5 & 6 \\ \hline & 6 & 7 & 9 \end{array}`,
            },
            { type: 'write', text: r`$3 + 6 = 9$, $\ 2 + 5 = 7$, $\ 4 + 2 = 6$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisida ikki marta yodda saqlaymiz. Olti qo'shuv sakkiz — o'n to'rt, to'rtni yozamiz va bir yodda; yetti qo'shuv besh qo'shuv bir — o'n uch, uchni yozamiz va yana bir yodda. Yuzliklarda to'rt qo'shuv ikki qo'shuv bir — yetti, javob yetti yuz o'ttiz to'rt.`,
          board: [
            { type: 'write', text: r`2) $476 + 258$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & {\color{#e03131}\scriptstyle 1} & {\color{#e03131}\scriptstyle 1} & \\ & 4 & 7 & 6 \\ + & 2 & 5 & 8 \\ \hline & 7 & 3 & 4 \end{array}`,
            },
            { type: 'write', text: r`$476 + 258 = 734$`, color: GREEN },
          ],
          check: {
            question: r`$589 + 211$ nechaga teng?`,
            choices: ['$800$', '$790$', '$700$', '$7910$'],
            answerIndex: 0,
            explanation: r`$9 + 1 = 10$: $0$, $1$ yodda. $8 + 1 + 1 = 10$: $0$, $1$ yodda. $5 + 2 + 1 = 8$. Javob: $800$.`,
          },
        },
        {
          say: r`Uchinchisi — qiyinroq ayirish: yetti yuz to'rtdan ikki yuz o'ttiz sakkiz. To'rtdan sakkiz ayrilmaydi, o'nliklarda esa nol! Shuning uchun yuzlikdan qarz olamiz: yetti yuz to'rt — bu olti yuzlik, to'qqiz o'nlik va o'n to'rt birlik. Endi oson: olti, olti, to'rt.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $704 - 238$`, color: BLUE },
            { type: 'write', text: r`$704 = 6$ yuzlik $+ \ 9$ o'nlik $+ \ 14$ birlik` },
            { type: 'write', text: r`$14 - 8 = 6$, $\ 9 - 3 = 6$, $\ 6 - 2 = 4$` },
            { type: 'write', text: r`$704 - 238 = 466$`, color: GREEN },
            { type: 'write', text: r`Tekshiramiz: $466 + 238 = 704$ ✓` },
          ],
          check: {
            question: r`$800 - 356$ nechaga teng?`,
            choices: ['$444$', '$556$', '$544$', '$454$'],
            answerIndex: 0,
            explanation: r`$800 = 7$ yuzlik, $9$ o'nlik, $10$ birlik: $10 - 6 = 4$, $9 - 5 = 4$, $7 - 3 = 4$. Tekshirish: $444 + 356 = 800$.`,
          },
        },
        {
          say: r`To'rtinchisi — masala. Kutubxonada olti yuz ellik kitob bor edi, ikki yuz yetmish beshtasi o'quvchilarga berildi. Avval qancha qolganini topamiz: ayirish. Uch yuz yetmish besh kitob qoldi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) Bor edi $650$; berildi $275$; qaytdi $148$`, color: BLUE },
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & 6 & 5 & 0 \\ - & 2 & 7 & 5 \\ \hline & 3 & 7 & 5 \end{array}`,
            },
            { type: 'write', text: r`Qoldi: $650 - 275 = 375$ ta` },
          ],
        },
        {
          say: r`Keyin yuz qirq sakkizta kitob qaytarildi — endi qo'shamiz. Besh qo'shuv sakkiz — o'n uch, yetti qo'shuv to'rt qo'shuv bir — o'n ikki, uch qo'shuv bir qo'shuv bir — besh. Kutubxonada besh yuz yigirma uch kitob bo'ldi.`,
          board: [
            {
              type: 'formula',
              latex: r`\begin{array}{cccc} & {\color{#e03131}\scriptstyle 1} & {\color{#e03131}\scriptstyle 1} & \\ & 3 & 7 & 5 \\ + & 1 & 4 & 8 \\ \hline & 5 & 2 & 3 \end{array}`,
            },
            { type: 'write', text: r`Javob: $523$ ta kitob`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Va oxirgisi — topishmoq: ba'zi raqamlar o'chib ketgan. Birliklarda yetti qo'shuv besh — o'n ikki, shuning uchun birinchi yo'qolgan raqam besh, bir yodda. O'nliklarda olti qo'shuv to'rt qo'shuv bir — o'n bir, demak ikkinchi raqam olti. Yuzliklarni tekshiramiz: uch qo'shuv ikki qo'shuv bir — olti, hammasi to'g'ri!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`5) $3\square 7 + 24\square = 612$`, color: BLUE },
            { type: 'write', text: r`Birliklar: $7 + 5 = 12$ — raqam $5$, $1$ yodda` },
            { type: 'write', text: r`O'nliklar: $6 + 4 + 1 = 11$ — raqam $6$, $1$ yodda` },
            { type: 'write', text: r`Yuzliklar: $3 + 2 + 1 = 6$ ✓` },
            { type: 'write', text: r`$367 + 245 = 612$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$4$ yuzlik va $6$ birlikni $46$ deb yozish \emph{noto'g'ri}: bu $4$ o'nlik va $6$ birlik bo'lib qoladi. Bo'sh xonaga $0$ yozamiz: $406$.
\end{remark}
\begin{remark}[2-xato]
$399$ dan keyin $3910$ deb yozish \emph{noto'g'ri}. $399 + 1$: birliklardan yangi o'nlik, o'nliklardan yangi yuzlik hosil bo'ladi — $400$.
\end{remark}
\begin{remark}[3-xato]
Yoddagi $1$ ni unutish: $358 + 267 = 515$ \emph{noto'g'ri}. To'g'risi $625$.
\end{remark}
\begin{remark}[4-xato]
Qarz olingan xonani kamaytirmaslik: $512 - 187 = 335$ \emph{noto'g'ri}. Tekshirish xatoni ochib beradi: $335 + 187 = 522 \ne 512$. To'g'risi $325$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi: to'rtta yuzlik va oltita birlikni qirq olti deb yozish. Lekin qirq olti — bu to'rtta o'nlik! Bo'sh xonaga nol qo'yishni unutmang. Ikkinchisi: uch yuz to'qson to'qqizdan keyin "uch ming to'qqiz yuz o'n" deb yozish — to'g'risi to'rt yuz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4$ yuzlik $6$ birlik $= 46$ ✗`, color: RED },
            { type: 'write', text: r`$4$ yuzlik $6$ birlik $= 406$ ✓`, color: GREEN },
            { type: 'write', text: r`$399$ dan keyin $3910$ ✗`, color: RED },
            { type: 'write', text: r`$399 + 1 = 400$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato: yoddagi birni unutish. Kimdir sakkiz qo'shuv yettidan beshni yozib, birni unutadi; keyin ham shunday. Natijada besh yuz o'n besh chiqadi. To'g'risi — olti yuz yigirma besh. Yoddagi sonni tepaga kichkina qilib yozib qo'ying!`,
          board: [
            { type: 'write', text: r`$358 + 267 = 515$ ✗`, color: RED },
            { type: 'write', text: r`$358 + 267 = 625$ ✓ (ikki marta $1$ yodda)`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`To'rtinchi xato: qarz olingan xonani kamaytirmaslik. Besh yuz o'n ikkidan bir yuz sakson yettini ayirib, uch yuz o'ttiz besh chiqardi. Tekshiramiz: uch yuz o'ttiz besh qo'shuv bir yuz sakson yetti — besh yuz yigirma ikki, besh yuz o'n ikki emas! Demak xato bor. Tekshirish — eng yaxshi yordamchi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$512 - 187 = 335$ ✗`, color: RED },
            { type: 'write', text: r`Tekshiramiz: $335 + 187 = 522 \ne 512$`, color: RED },
            { type: 'write', text: r`$512 - 187 = 325$ ✓`, color: GREEN },
            { type: 'write', text: 'Qarz bergan xona 1 ga kamayadi!', color: RED },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$7$ ta yuzlik va $5$ ta birlikdan iborat sonni yozing.`,
            choices: ['$705$', '$75$', '$750$', '$7005$'],
            answerIndex: 0,
            explanation: r`O'nliklar xonasi bo'sh — u yerga $0$ yozamiz: $700 + 0 + 5 = 705$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Uch xonali son: yuzliklar, o'nliklar, birliklar; $375 = 300 + 70 + 5$; bo'sh xonaga $0$ yoziladi.
\item $10$ ta birlik $= 1$ o'nlik, $10$ ta o'nlik $= 1$ yuzlik, $10$ ta yuzlik $= 1000$.
\item Taqqoslash: avval yuzliklar, keyin o'nliklar, keyin birliklar.
\item Ustun shaklida: xona xona ostida, birliklardan boshlaymiz; qo'shishda $1$ yodda, ayirishda qarz olamiz; ayirishni qo'shish bilan tekshiramiz.
\end{itemize}
\textbf{Keyingi mavzu:} ko'paytirish jadvali va uch xonali sonlarni bir xonali songa ko'paytirish.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Uch xonali son yuzliklar, o'nliklar va birliklardan tuziladi, bo'sh xonaga nol yozamiz. Taqqoslashda avval yuzliklarga qaraymiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`375 = 300 + 70 + 5` },
            { type: 'write', text: r`Bo'sh xona — $0$: $406$` },
            { type: 'write', text: "Avval yuzliklar, keyin o'nliklar, birliklar" },
          ],
        },
        {
          say: r`Ustun shaklida hisoblashda xona xona ostida yoziladi va birliklardan boshlaymiz. Qo'shishda birni yodda saqlaymiz, ayirishda qarz olamiz va javobni qo'shish bilan tekshiramiz. Bugun juda katta sonlar bilan ishladingiz — barakalla!`,
          board: [
            { type: 'write', text: "Qo'shish: $1$ yodda; ayirish: qarz olamiz", color: RED },
            { type: 'box', color: RED },
            { type: 'write', text: r`$358 + 267 = 625$, $\ 512 - 187 = 325$`, color: GREEN },
          ],
        },
      ],
    },
  ],
};
