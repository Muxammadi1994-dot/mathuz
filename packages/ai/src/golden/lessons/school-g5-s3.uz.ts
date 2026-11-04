import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type Pt = [number, number];
/** y balandlikdagi, n ta teng bo'lakka bo'lingan lenta (x: −6 dan 6 gacha). */
const strip = (y: number, n: number) => [
  {
    type: 'polygon' as const,
    points: [[-6, y] as Pt, [6, y] as Pt, [6, y + 1] as Pt, [-6, y + 1] as Pt],
  },
  ...Array.from({ length: n - 1 }, (_, i) => ({
    type: 'line' as const,
    from: [-6 + (12 * (i + 1)) / n, y] as Pt,
    to: [-6 + (12 * (i + 1)) / n, y + 1] as Pt,
  })),
];

/** 5-sinf. Oddiy kasrlar: qisqartirish, taqqoslash, qo'shish va ayirish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g5-s3',
  locale: 'uz',
  grade: 5,
  plan: {
    title: "Oddiy kasrlar: qisqartirish, taqqoslash, qo'shish va ayirish",
    objectives: [
      'Kasrning asosiy xossasini tushuntira oladi',
      'Kasrni EKUB yordamida qisqarmas holga keltira oladi',
      'Kasrlarni umumiy maxrajga (EKUK) keltirib taqqoslay oladi',
      "Maxrajlari har xil kasrlarni qo'sha va ayira oladi",
      'Pitsa, kitob, lenta kabi hayotiy masalalarni kasrlar yordamida yecha oladi',
    ],
    prerequisites: ['Oddiy kasr: surat va maxraj', 'EKUB va EKUK', 'Sonning ulushini topish'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: kasr, EKUB va EKUK',
        goal: 'Surat, maxraj, EKUB va EKUK tushunchalarini yangilash',
        keyPoints: [
          "Maxraj — butun nechta teng bo'lakka bo'lingan, surat — nechta bo'lak olingan",
          'EKUB(24; 36) = 12, EKUK(4; 6) = 12',
        ],
        exampleIdeas: ['3/8 — lentaning 8 bo‘lagidan 3 tasi'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Kim ko'proq yedi?",
        goal: "Har xil maxrajli kasrlarni solishtirish va qo'shish zarurati",
        keyPoints: ['Ali 3/4, Vali 5/7 qism — kim ko‘p?', 'Yarim va uchdan bir qo‘shilsa?'],
        exampleIdeas: ['3/4 va 5/7', '1/2 + 1/3'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Teng kasrlar',
        goal: "Bir xil miqdorni turli kasrlar bilan yozish mumkinligini ko'rish",
        keyPoints: ['1/2 = 2/4 = 4/8 lentalarda', 'Surat va maxraj bir xil songa ko‘paytirildi'],
        exampleIdeas: ['1/2 = 5/10'],
      },
      {
        id: 'reduce',
        kind: 'define',
        title: 'Asosiy xossa va qisqartirish',
        goal: 'Kasrning asosiy xossasi, EKUB bilan qisqartirish, yangi maxrajga keltirish',
        keyPoints: [
          'a/b = (a·k)/(b·k)',
          'Qisqartirish — surat va maxrajni umumiy bo‘luvchiga bo‘lish',
          'EKUBga bo‘lsak, bir qadamda qisqarmas kasr',
          'Yangi maxrajga keltirish: 3/4 = 15/20',
        ],
        exampleIdeas: ['24/36 = 2/3', '24/36 = 12/18 = 6/9 = 2/3'],
      },
      {
        id: 'compare',
        kind: 'method',
        title: 'Kasrlarni taqqoslash',
        goal: 'Uch holat: maxrajlar teng, suratlar teng, ikkalasi har xil',
        keyPoints: [
          'Maxrajlar teng — surati katta kasr katta',
          'Suratlar teng — maxraji kichik kasr katta',
          'Har xil — umumiy maxraj (EKUK)',
        ],
        exampleIdeas: ['5/9 > 4/9', '3/5 > 3/8', '3/4 > 5/7 (21/28 > 20/28)'],
      },
      {
        id: 'add',
        kind: 'method',
        title: "Qo'shish va ayirish",
        goal: "Maxrajlari har xil kasrlarni qo'shish va ayirish algoritmi",
        keyPoints: [
          'Umumiy maxraj — maxrajlarning EKUKi',
          "Qo'shimcha ko'paytuvchilar",
          "Suratlarni qo'shamiz/ayiramiz, maxraj o'zgarmaydi",
          'Javobni qisqartiramiz',
        ],
        exampleIdeas: ['1/2 + 1/3 = 5/6', '5/6 − 1/4 = 7/12'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Zinapoya: qisqartirish → taqqoslash → qo‘shish → uch kasr → matnli masala',
        keyPoints: [
          'Qisqartirish',
          'Taqqoslash',
          'Qo‘shish va qisqartirish',
          'Uch kasrli ifoda',
          'Kitob masalasi',
        ],
        exampleIdeas: [
          '18/24 = 3/4',
          '5/8 > 7/12',
          '3/10 + 7/15 = 23/30',
          '5/6 + 3/10 − 2/15 = 1',
          '2/5 va 1/3 o‘qildi → 4/15 qoldi, 150 betdan 40 bet',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          "Suratlarni suratlarga, maxrajlarni maxrajlarga qo'shish",
          '1/5 > 1/3 deb o‘ylash',
          'Surat va maxrajdan bir xil sonni ayirish',
        ],
        exampleIdeas: ['1/2 + 1/3 ≠ 2/5', '1/5 < 1/3', '5/7 ≠ 3/5'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy qoidalarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          "Surat va maxrajni bir xil noldan farqli songa ko'paytirsak yoki bo'lsak, kasr o'zgarmaydi; EKUBga bo'lib, kasrni bir qadamda qisqartiramiz.",
          "Maxrajlar teng bo'lsa, surati katta kasr katta; aks holda kasrlarni maxrajlarning EKUKiga keltirib taqqoslaymiz.",
          "Maxrajlari har xil kasrlarni qo'shish va ayirishda avval umumiy maxrajga keltiramiz, so'ng suratlarni qo'shamiz yoki ayiramiz va javobni qisqartiramiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`$\frac{3}{8}$ kasrda $8$ — \textbf{maxraj}: butun nechta teng bo'lakka bo'linganini ko'rsatadi; $3$ — \textbf{surat}: nechta bo'lak olinganini ko'rsatadi.
\begin{remark}
Surati maxrajidan kichik kasr \textbf{to'g'ri kasr} ($\frac{3}{8} < 1$), surati maxrajidan katta yoki unga teng kasr \textbf{noto'g'ri kasr} ($\frac{9}{8} > 1$) deyiladi.
\end{remark}
Bugungi dars uchun yana ikki tushuncha kerak: $\text{EKUB}(24; 36) = 12$ — ikkala sonni bo'ladigan eng katta son; $\text{EKUK}(4; 6) = 12$ — ikkalasiga bo'linadigan eng kichik son.`,
      steps: [
        {
          say: r`Salom! Bugun kasrlar bilan ishlashning uchta muhim qurolini o'rganamiz. Avval eslaymiz: lentani sakkizta teng bo'lakka bo'lib, uchtasini olsak — sakkizdan uch. Pastdagi son — maxraj, yuqoridagisi — surat.`,
          board: [
            { type: 'write', text: r`$\frac{3}{8}$: $8$ ta teng bo'lakdan $3$ tasi`, color: BLUE },
            ...strip(-3, 8),
            { type: 'line', from: [-6, -2], to: [-1.5, -2], color: RED },
            { type: 'write', text: '$3$ — surat, $8$ — maxraj' },
          ],
        },
        {
          say: r`Yana ikkita eski do'stimiz kerak bo'ladi: EKUB va EKUK. Yigirma to'rt va o'ttiz oltining EKUBi o'n ikki. To'rt va oltining EKUKi ham o'n ikki. Bugun EKUB kasrni qisqartiradi, EKUK esa umumiy maxraj beradi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\text{EKUB}(24; 36) = 12$`, color: BLUE },
            { type: 'write', text: r`$\text{EKUK}(4; 6) = 12$`, color: BLUE },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Sakkiz va o'n ikkining EKUKi nechaga teng? Sakkizning karralilarini yozing: sakkiz, o'n olti, yigirma to'rt...`,
          board: [{ type: 'write', text: r`$\text{EKUK}(8; 12) = \ ?$`, color: RED }],
          check: {
            question: r`$\text{EKUK}(8; 12)$ ni toping.`,
            choices: ['$24$', '$96$', '$4$', '$48$'],
            answerIndex: 0,
            explanation: r`$8$ ning karralilari: $8, 16, 24, \dots$; $24$ birinchi bo'lib $12$ ga bo'linadi. $96 = 8 \cdot 12$ — umumiy karrali, lekin eng kichigi emas.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[pitsa]
Ali bir xil pitsalardan birining $\frac{3}{4}$ qismini, Vali ikkinchisining $\frac{5}{7}$ qismini yedi. Kim ko'proq yedi?
\end{example}
\begin{example}[tort]
Onam tortning $\frac{1}{2}$ qismini mehmonlarga, $\frac{1}{3}$ qismini qo'shnilarga berdi. Tortning qancha qismi berildi?
\end{example}
Maxrajlar har xil — bo'laklar o'lchami har xil. Bunday kasrlarni taqqoslash va qo'shish uchun avval ularni \textbf{bir xil bo'laklarga} keltirish kerak.`,
      steps: [
        {
          say: r`Endi hayotiy savol. Ali pitsaning to'rtdan uch qismini, Vali xuddi shunday pitsaning yettidan besh qismini yedi. Kim ko'proq yedi? Bo'laklar har xil o'lchamda — choraklar va yettidan birlar. Shunchaki qarab aytish qiyin!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`Ali: $\frac{3}{4}$, Vali: $\frac{5}{7}$. Kim ko'p?`,
              color: BLUE,
            },
            { type: 'circle', center: [-4, -2], r: 3 },
            { type: 'line', from: [-7, -2], to: [-1, -2] },
            { type: 'line', from: [-4, -5], to: [-4, 1] },
            { type: 'circle', center: [4, -2], r: 3 },
          ],
        },
        {
          say: r`Ikkinchi savol: tortning yarmi mehmonlarga, uchdan biri qo'shnilarga berildi. Jami qancha berildi? Yarim va uchdan birni to'g'ridan-to'g'ri qo'shib bo'lmaydi. Bugun buni qanday qilishni o'rganamiz.`,
          board: [
            { type: 'write', text: r`$\frac{1}{2} + \frac{1}{3} = \ ?$`, color: RED },
            { type: 'write', text: 'Avval bir xil bo‘laklarga keltirish kerak!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Uchta bir xil lentani olamiz. Birinchisini $2$ ta, ikkinchisini $4$ ta, uchinchisini $8$ ta teng bo'lakka bo'lamiz. Birinchisining $1$ bo'lagi, ikkinchisining $2$ bo'lagi, uchinchisining $4$ bo'lagi — aynan bir xil uzunlik:
\[ \frac{1}{2} = \frac{2}{4} = \frac{4}{8}. \]
Qarang: $\frac{2}{4}$ ni olish uchun $\frac{1}{2}$ ning surati va maxrajini $2$ ga, $\frac{4}{8}$ uchun esa $4$ ga ko'paytirdik. Bo'laklar mayda bo'ldi, lekin ularning soni ham shuncha marta ko'paydi — miqdor o'zgarmadi.`,
      steps: [
        {
          say: r`Keling, qonuniyatni o'zimiz topamiz. Uchta bir xil lenta chizaman. Birinchisini ikkiga, ikkinchisini to'rtga, uchinchisini sakkizga bo'laman. Har birida yarmini qizil bilan belgilayman.`,
          board: [
            { type: 'newPage' },
            ...strip(3, 2),
            { type: 'line', from: [-6, 4], to: [0, 4], color: RED },
            ...strip(0, 4),
            { type: 'line', from: [-6, 1], to: [0, 1], color: RED },
            ...strip(-3, 8),
            { type: 'line', from: [-6, -2], to: [0, -2], color: RED },
          ],
        },
        {
          say: r`Qarang, qizil qismlar bir xil uzunlikda! Ikkidan bir, to'rtdan ikki, sakkizdan to'rt — bitta miqdor. Surat va maxraj ikki marta, to'rt marta ko'paydi, lekin kasr o'zgarmadi. Bo'laklar maydalashdi, soni esa ko'paydi.`,
          board: [
            { type: 'formula', latex: r`\frac{1}{2} = \frac{2}{4} = \frac{4}{8}` },
            {
              type: 'write',
              text: r`$\frac{1 \cdot 2}{2 \cdot 2} = \frac{2}{4}$, $\ \frac{1 \cdot 4}{2 \cdot 4} = \frac{4}{8}$`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz. Ikkidan bir — o'ndan nechaga teng? Maxraj necha marta ko'paydi, surat ham shuncha marta ko'payishi kerak.`,
          board: [{ type: 'write', text: r`$\frac{1}{2} = \frac{?}{10}$`, color: RED }],
          check: {
            question: r`$\frac{1}{2} = \frac{?}{10}$. So'roq o'rniga qaysi son yoziladi?`,
            choices: ['$5$', '$1$', '$9$', '$2$'],
            answerIndex: 0,
            explanation: r`Maxraj $5$ marta ko'paydi ($2 \cdot 5 = 10$), surat ham: $1 \cdot 5 = 5$. Demak $\frac{1}{2} = \frac{5}{10}$.`,
          },
        },
      ],
    },
    /* 4. reduce */
    {
      materialLatex: r`\begin{property}[kasrning asosiy xossasi]
Kasrning surati va maxrajini bir xil noldan farqli songa ko'paytirsak yoki bo'lsak, kasrning qiymati o'zgarmaydi:
\[ \frac{a}{b} = \frac{a \cdot k}{b \cdot k}. \]
\end{property}
\begin{definition}
Surat va maxrajni ularning $1$ dan farqli umumiy bo'luvchisiga bo'lish \textbf{kasrni qisqartirish} deyiladi. Surat va maxraj o'zaro tub bo'lsa, kasr \textbf{qisqarmas} deyiladi.
\end{definition}
\begin{example}
$\frac{24}{36}$: $\text{EKUB}(24; 36) = 12$, demak $\frac{24}{36} = \frac{24 : 12}{36 : 12} = \frac{2}{3}$.

Bosqichma-bosqich ham mumkin: $\frac{24}{36} = \frac{12}{18} = \frac{6}{9} = \frac{2}{3}$.
\end{example}
\begin{remark}
Xuddi shu xossa bilan kasrni \textbf{yangi maxrajga keltiramiz}: $\frac{3}{4} = \frac{3 \cdot 5}{4 \cdot 5} = \frac{15}{20}$. $5$ — qo'shimcha ko'paytuvchi.
\end{remark}`,
      steps: [
        {
          say: r`Endi topganimizni qoida qilib yozamiz. Surat va maxrajni bir xil songa ko'paytirsak yoki bo'lsak, kasr o'zgarmaydi. Bu kasrning asosiy xossasi — bugungi darsning poydevori.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Kasrning asosiy xossasi', color: BLUE },
            { type: 'formula', latex: r`\frac{a}{b} = \frac{a \cdot k}{b \cdot k}, \quad k \ne 0` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Bo'lish yo'nalishida bu qisqartirish deyiladi. Yigirma to'rtdan o'ttiz oltini bosqichma-bosqich qisqartirish mumkin: ikkiga, yana ikkiga, uchga. Lekin EKUB — o'n ikki, unga bo'lsak, bir qadamda uchdan ikki chiqadi!`,
          board: [
            { type: 'write', text: r`$\frac{24}{36} = \frac{12}{18} = \frac{6}{9} = \frac{2}{3}$` },
            {
              type: 'write',
              text: r`EKUB bilan: $\frac{24 : 12}{36 : 12} = \frac{2}{3}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ko'paytirish yo'nalishida esa kasrni yangi maxrajga keltiramiz. To'rtdan uchni yigirma maxrajga keltirish uchun surat va maxrajni beshga ko'paytiramiz: yigirmadan o'n besh. Endi qisqartirishni sinab ko'ring!`,
          board: [
            {
              type: 'write',
              text: r`$\frac{3}{4} = \frac{3 \cdot 5}{4 \cdot 5} = \frac{15}{20}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\frac{30}{45} = \ ?$`, color: RED },
          ],
          check: {
            question: r`$\frac{30}{45}$ ni qisqarmas kasr ko'rinishida yozing.`,
            choices: [r`$\frac{2}{3}$`, r`$\frac{6}{9}$`, r`$\frac{3}{5}$`, r`$\frac{10}{15}$`],
            answerIndex: 0,
            explanation: r`$\text{EKUB}(30; 45) = 15$: $\frac{30 : 15}{45 : 15} = \frac{2}{3}$. $\frac{6}{9}$ va $\frac{10}{15}$ ham teng, lekin ular hali qisqaradi.`,
          },
        },
      ],
    },
    /* 5. compare */
    {
      materialLatex: r`\begin{rule}[kasrlarni taqqoslash]
\begin{enumerate}
\item \textbf{Maxrajlar bir xil:} surati katta kasr katta: $\frac{5}{9} > \frac{4}{9}$.
\item \textbf{Suratlar bir xil:} maxraji kichik kasr katta: $\frac{3}{5} > \frac{3}{8}$ — butun kamroq bo'lakka bo'lingan, har bir bo'lak kattaroq.
\item \textbf{Ikkalasi har xil:} kasrlarni umumiy maxrajga (maxrajlarning EKUKiga) keltiramiz va 1-holatga o'tamiz.
\end{enumerate}
\end{rule}
\begin{example}
$\frac{3}{4}$ va $\frac{5}{7}$: $\text{EKUK}(4; 7) = 28$. $\frac{3}{4} = \frac{21}{28}$, $\frac{5}{7} = \frac{20}{28}$. $\frac{21}{28} > \frac{20}{28}$, demak $\frac{3}{4} > \frac{5}{7}$ — Ali ko'proq yedi.
\end{example}`,
      steps: [
        {
          say: r`Endi taqqoslash. Uch holat bor. Maxrajlar bir xil bo'lsa — bo'laklar bir xil, ko'p bo'lak olgan katta: to'qqizdan besh katta. Suratlar bir xil bo'lsa — maxraji kichigi katta, chunki beshga bo'lingan pitsaning bo'lagi sakkizga bo'lingandan kattaroq.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Taqqoslash', color: BLUE },
            { type: 'write', text: r`1) $\frac{5}{9} > \frac{4}{9}$ — maxrajlar teng` },
            { type: 'write', text: r`2) $\frac{3}{5} > \frac{3}{8}$ — suratlar teng` },
            { type: 'write', text: '3) har xil → umumiy maxraj (EKUK)', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi Ali va Vali. To'rt va yettining EKUKi — yigirma sakkiz. To'rtdan uchni yettiga, yettidan beshni to'rtga kengaytiramiz: yigirma sakkizdan yigirma bir va yigirma sakkizdan yigirma. Yigirma bir katta — Ali ko'proq yedi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\text{EKUK}(4; 7) = 28$` },
            {
              type: 'write',
              text: r`$\frac{3}{4} = \frac{21}{28}$, $\ \frac{5}{7} = \frac{20}{28}$`,
            },
            {
              type: 'write',
              text: r`$\frac{21}{28} > \frac{20}{28} \Rightarrow \frac{3}{4} > \frac{5}{7}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Uchta kasrning suratlari bir xil. Qaysi biri eng katta? Qaysi maxrajda bo'laklar eng katta bo'ladi?`,
          board: [
            {
              type: 'write',
              text: r`$\frac{3}{7}$, $\frac{3}{5}$, $\frac{3}{10}$ — eng kattasi?`,
              color: RED,
            },
          ],
          check: {
            question: r`$\frac{3}{7}$, $\frac{3}{5}$, $\frac{3}{10}$ kasrlardan qaysi biri eng katta?`,
            choices: [r`$\frac{3}{5}$`, r`$\frac{3}{10}$`, r`$\frac{3}{7}$`],
            answerIndex: 0,
            explanation: r`Suratlar teng bo'lsa, maxraji kichik kasr katta: $5$ eng kichik maxraj, demak $\frac{3}{5}$ eng katta.`,
          },
        },
      ],
    },
    /* 6. add */
    {
      materialLatex: r`Maxrajlari bir xil kasrlarni qo'shishda suratlar qo'shiladi, maxraj o'zgarmaydi: $\frac{2}{7} + \frac{3}{7} = \frac{5}{7}$.
\begin{rule}[maxrajlari har xil kasrlar]
\begin{enumerate}
\item Maxrajlarning EKUKini toping — bu umumiy maxraj.
\item Har bir kasr uchun qo'shimcha ko'paytuvchini toping: umumiy maxraj $:$ kasr maxraji.
\item Kasrlarni umumiy maxrajga keltiring.
\item Suratlarni qo'shing (ayiring), maxrajni o'zgartirmang.
\item Javobni qisqartiring.
\end{enumerate}
\end{rule}
\begin{example}
$\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$ — tortning $\frac{5}{6}$ qismi berildi.
\end{example}
\begin{example}
$\frac{5}{6} - \frac{1}{4}$: $\text{EKUK}(6; 4) = 12$. $\frac{10}{12} - \frac{3}{12} = \frac{7}{12}$.
\end{example}`,
      steps: [
        {
          say: r`Endi qo'shish. Maxrajlar bir xil bo'lsa, oson: yettidan ikki qo'shuv yettidan uch — yettidan besh. Bo'laklar bir xil, ularni sanaymiz xolos. Maxrajlar har xil bo'lsa, avval bir xil bo'laklarga keltiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{2}{7} + \frac{3}{7} = \frac{5}{7}$`, color: BLUE },
            { type: 'write', text: "Qo'shish tartibi", color: BLUE },
            { type: 'write', text: '1) umumiy maxraj = EKUK' },
            { type: 'write', text: "2) qo'shimcha ko'paytuvchilar" },
            { type: 'write', text: "3) suratlarni qo'shamiz, maxraj o'zgarmaydi" },
            { type: 'write', text: '4) javobni qisqartiramiz' },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Tort masalasi: yarim qo'shuv uchdan bir. Ikki va uchning EKUKi — olti. Yarim — oltidan uch, uchdan bir — oltidan ikki. Qo'shamiz: oltidan besh. Ayirish ham xuddi shunday: oltidan besh ayiruv to'rtdan bir — umumiy maxraj o'n ikki, javob o'n ikkidan yetti.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$\frac{5}{6} - \frac{1}{4} = \frac{10}{12} - \frac{3}{12}$` },
            { type: 'write', text: r`$= \frac{7}{12}$`, color: GREEN },
          ],
        },
        {
          say: r`Endi siz. Uchdan ikki ayiruv to'rtdan bir. Uch va to'rtning EKUKi qancha? Har bir kasrni shu maxrajga keltiring.`,
          board: [{ type: 'write', text: r`$\frac{2}{3} - \frac{1}{4} = \ ?$`, color: RED }],
          check: {
            question: r`$\frac{2}{3} - \frac{1}{4}$ ni hisoblang.`,
            choices: [r`$\frac{5}{12}$`, r`$\frac{11}{12}$`, r`$\frac{1}{12}$`, r`$\frac{3}{7}$`],
            answerIndex: 0,
            explanation: r`$\text{EKUK}(3; 4) = 12$: $\frac{8}{12} - \frac{3}{12} = \frac{5}{12}$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
$\frac{18}{24}$ ni qisqartiring.
\end{example}
\begin{solution}
$\text{EKUB}(18; 24) = 6$: $\frac{18 : 6}{24 : 6} = \frac{3}{4}$.
\end{solution}
\begin{example}
$\frac{5}{8}$ va $\frac{7}{12}$ ni taqqoslang.
\end{example}
\begin{solution}
$\text{EKUK}(8; 12) = 24$. $\frac{5}{8} = \frac{15}{24}$, $\frac{7}{12} = \frac{14}{24}$. Demak $\frac{5}{8} > \frac{7}{12}$.
\end{solution}
\begin{example}
Hisoblang: $\frac{3}{10} + \frac{7}{15}$.
\end{example}
\begin{solution}
$\text{EKUK}(10; 15) = 30$: $\frac{9}{30} + \frac{14}{30} = \frac{23}{30}$ (qisqarmas).
\end{solution}
\begin{example}
Hisoblang: $\frac{5}{6} + \frac{3}{10} - \frac{2}{15}$.
\end{example}
\begin{solution}
$\text{EKUK}(6; 10; 15) = 30$: $\frac{25}{30} + \frac{9}{30} - \frac{4}{30} = \frac{30}{30} = 1$.
\end{solution}
\begin{example}[kitob]
Birinchi kuni kitobning $\frac{2}{5}$ qismi, ikkinchi kuni $\frac{1}{3}$ qismi o'qildi. Kitobning qancha qismi qoldi? Kitob $150$ bet bo'lsa, necha bet qoldi?
\end{example}
\begin{solution}
O'qilgan: $\frac{2}{5} + \frac{1}{3} = \frac{6}{15} + \frac{5}{15} = \frac{11}{15}$. Qoldi: $1 - \frac{11}{15} = \frac{15}{15} - \frac{11}{15} = \frac{4}{15}$. Betlar: $150 : 15 \cdot 4 = 40$ bet.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: yigirma to'rtdan o'n sakkizni qisqartiramiz. EKUB — olti. Surat va maxrajni oltiga bo'lamiz: to'rtdan uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\frac{18}{24}$: $\text{EKUB}(18; 24) = 6$`, color: BLUE },
            { type: 'write', text: r`$\frac{18 : 6}{24 : 6} = \frac{3}{4}$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: sakkizdan besh va o'n ikkidan yettini taqqoslaymiz. EKUK — yigirma to'rt. Yigirma to'rtdan o'n besh va yigirma to'rtdan o'n to'rt. Demak sakkizdan besh katta. Endi o'zingiz bittasini taqqoslang!`,
          board: [
            {
              type: 'write',
              text: r`2) $\frac{5}{8}$ va $\frac{7}{12}$: EKUK $= 24$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\frac{15}{24} > \frac{14}{24} \Rightarrow \frac{5}{8} > \frac{7}{12}$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`$\frac{7}{9}$ va $\frac{5}{6}$ ni taqqoslang.`,
            choices: [
              r`$\frac{7}{9} < \frac{5}{6}$`,
              r`$\frac{7}{9} > \frac{5}{6}$`,
              r`$\frac{7}{9} = \frac{5}{6}$`,
            ],
            answerIndex: 0,
            explanation: r`$\text{EKUK}(9; 6) = 18$: $\frac{7}{9} = \frac{14}{18}$, $\frac{5}{6} = \frac{15}{18}$, $14 < 15$.`,
          },
        },
        {
          say: r`Uchinchisi: o'ndan uch qo'shuv o'n beshdan yetti. O'n va o'n beshning EKUKi o'ttiz. Qo'shimcha ko'paytuvchilar: uch va ikki. O'ttizdan to'qqiz qo'shuv o'ttizdan o'n to'rt — o'ttizdan yigirma uch. Qisqarmaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $\frac{3}{10} + \frac{7}{15}$`, color: BLUE },
            { type: 'write', text: r`$= \frac{9}{30} + \frac{14}{30}$` },
            { type: 'write', text: r`$= \frac{23}{30}$`, color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi — uchta kasr. Olti, o'n va o'n beshning EKUKi — o'ttiz. Oltidan besh — o'ttizdan yigirma besh, o'ndan uch — o'ttizdan to'qqiz, o'n beshdan ikki — o'ttizdan to'rt. Yigirma besh qo'shuv to'qqiz ayiruv to'rt — o'ttiz. Javob roppa-rosa bir!`,
          board: [
            { type: 'write', text: r`4) $\frac{5}{6} + \frac{3}{10} - \frac{2}{15}$`, color: BLUE },
            { type: 'write', text: r`$= \frac{25}{30} + \frac{9}{30} - \frac{4}{30}$` },
            { type: 'write', text: r`$= \frac{30}{30} = 1$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. Kitobning beshdan ikki va uchdan bir qismi o'qildi. O'qilgani — o'n beshdan o'n bir, qolgani — o'n beshdan to'rt. Kitob bir yuz ellik bet bo'lsa, necha bet qoldi? Avval bir bo'lakni toping!`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`5) $\frac{2}{5} + \frac{1}{3} = \frac{6}{15} + \frac{5}{15} = \frac{11}{15}$`,
              color: BLUE,
            },
            { type: 'write', text: r`Qoldi: $1 - \frac{11}{15} = \frac{4}{15}$` },
            { type: 'write', text: r`$150$ betning $\frac{4}{15}$ qismi $= \ ?$`, color: RED },
          ],
          check: {
            question: r`$150$ betli kitobning $\frac{4}{15}$ qismi necha bet?`,
            choices: ['$40$', '$10$', '$60$', '$110$'],
            answerIndex: 0,
            explanation: r`$150 : 15 = 10$ bet — bitta bo'lak, $10 \cdot 4 = 40$ bet qoldi.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Suratlarni suratlarga, maxrajlarni maxrajlarga qo'shish: $\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ — \emph{noto'g'ri}. $\frac{2}{5}$ hatto $\frac{1}{2}$ dan kichik! To'g'risi: $\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$.
\end{remark}
\begin{remark}[2-xato]
$\frac{1}{5} > \frac{1}{3}$ deb o'ylash, chunki $5 > 3$. Aslida maxraj qancha katta bo'lsa, bo'lak shuncha kichik: $\frac{1}{5} < \frac{1}{3}$.
\end{remark}
\begin{remark}[3-xato]
Surat va maxrajdan bir xil sonni ayirish: $\frac{5}{7} = \frac{5 - 2}{7 - 2} = \frac{3}{5}$ — \emph{noto'g'ri}. Asosiy xossa faqat \textbf{ko'paytirish va bo'lish} uchun: $\frac{5}{7} = \frac{25}{35}$, $\frac{3}{5} = \frac{21}{35}$ — teng emas.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Eng mashhuri: yarim qo'shuv uchdan birni beshdan ikki deb yozish — suratlarni va maxrajlarni qo'shib yuborish. Qarang: beshdan ikki yarimdan ham kichik! Qo'shganda kamayib qolmaydi-ku.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$ ✗`, color: RED },
            { type: 'write', text: r`$\frac{2}{5} < \frac{1}{2}$ — bo'lishi mumkin emas!` },
            {
              type: 'write',
              text: r`$\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchi xato: beshdan bir uchdan birdan katta deb o'ylash, chunki besh katta. Pitsani beshga bo'lsangiz, bo'laklar uchga bo'lgandagidan kichikroq bo'ladi. Uchinchi xato: surat va maxrajdan bir xil son ayirish — asosiy xossa faqat ko'paytirish va bo'lish uchun!`,
          board: [
            {
              type: 'write',
              text: r`$\frac{1}{5} > \frac{1}{3}$ ✗ $\quad \frac{1}{5} < \frac{1}{3}$ ✓`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{5}{7} = \frac{5 - 2}{7 - 2} = \frac{3}{5}$ ✗`,
              color: RED,
            },
            { type: 'write', text: r`$\frac{25}{35} \ne \frac{21}{35}$` },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Tekshirib ko'raylik: qaysi yozuv xatosiz? Har birini asosiy xossa va qo'shish qoidasi bilan solishtiring.`,
          board: [{ type: 'newPage' }, { type: 'write', text: 'Qaysi biri to‘g‘ri?', color: RED }],
          check: {
            question: "Qaysi tenglik to'g'ri?",
            choices: [
              r`$\frac{1}{4} + \frac{1}{6} = \frac{5}{12}$`,
              r`$\frac{1}{4} + \frac{1}{6} = \frac{2}{10}$`,
              r`$\frac{6}{8} = \frac{6 - 1}{8 - 1} = \frac{5}{7}$`,
            ],
            answerIndex: 0,
            explanation: r`$\text{EKUK}(4; 6) = 12$: $\frac{3}{12} + \frac{2}{12} = \frac{5}{12}$. Qolgan ikkitasida surat va maxraj noto'g'ri qo'shilgan yoki ayirilgan.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Asosiy xossa: $\frac{a}{b} = \frac{a \cdot k}{b \cdot k}$; qisqartirishda EKUBga bo'lamiz.
\item Taqqoslash: maxrajlar teng — surati katta kasr katta; suratlar teng — maxraji kichik kasr katta; aks holda umumiy maxraj.
\item Qo'shish va ayirish: umumiy maxraj (EKUK) → suratlarni qo'shamiz yoki ayiramiz → qisqartiramiz.
\end{itemize}
\textbf{Keyingi mavzular:} aralash sonlar bilan amallar, kasrlarni ko'paytirish va bo'lish, o'nli kasrlar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Kasrning asosiy xossasi: surat va maxrajni bir xil songa ko'paytirish yoki bo'lish kasrni o'zgartirmaydi. Shu xossa bilan kasrni EKUBga bo'lib qisqartiramiz va EKUK yordamida umumiy maxrajga keltiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`\frac{a}{b} = \frac{a \cdot k}{b \cdot k}` },
            { type: 'write', text: 'Qisqartirish — EKUB, umumiy maxraj — EKUK' },
          ],
        },
        {
          say: r`Taqqoslash, qo'shish va ayirish uchun avval bir xil bo'laklarga keltiramiz, keyin faqat suratlar bilan ishlaymiz. Javobni qisqartirishni unutmang! Keyingi darsda kasrlarni ko'paytirish va bo'lishni o'rganamiz. Barakalla!`,
          board: [
            { type: 'write', text: r`$\frac{a}{n} \pm \frac{b}{n} = \frac{a \pm b}{n}$` },
            { type: 'box', color: RED },
            { type: 'write', text: "Keyin: ko'paytirish va bo'lish", color: GREEN },
          ],
        },
      ],
    },
  ],
};
