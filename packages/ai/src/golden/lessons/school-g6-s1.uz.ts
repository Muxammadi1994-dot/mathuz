import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 6-sinf. Kasrlar va aralash sonlarni ko'paytirish va bo'lish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g6-s1',
  locale: 'uz',
  grade: 6,
  plan: {
    title: "Kasrlar ustida amallar: ko'paytirish va bo'lish",
    objectives: [
      "Kasrni kasrga va natural songa ko'paytira oladi",
      "Sonning teskarisini topa oladi va kasrni kasrga bo'la oladi",
      "Aralash sonlarni noto'g'ri kasrga aylantirib, ko'paytira va bo'la oladi",
      "Ko'paytirishdan oldin qisqartirib, hisobni osonlashtira oladi",
      'Lenta, shokolad, pitsa kabi hayotiy masalalarni kasrlar yordamida yecha oladi',
    ],
    prerequisites: [
      'Oddiy kasr: surat va maxraj',
      'Kasrni qisqartirish',
      "Aralash son va noto'g'ri kasr",
      "Ko'paytirish jadvali",
    ],
    durationMin: 28,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: kasr va aralash son',
        goal: "Surat, maxraj, qisqartirish va aralash son ↔ noto'g'ri kasr o'tishini yangilash",
        keyPoints: [
          "Kasr — butunning teng bo'laklaridan nechtasi olinganini ko'rsatadi",
          "Aralash sonni noto'g'ri kasrga: butun × maxraj + surat",
          "Noto'g'ri kasrni aralash songa: suratni maxrajga qoldiqli bo'lamiz",
        ],
        exampleIdeas: ['2 3/5 = 13/5', '17/4 = 4 1/4', '6/8 = 3/4'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: "Qo'shish va ayirish yordam bermaydigan ikki hayotiy savol",
        keyPoints: [
          'Shokoladning 3/4 qismining yarmi — butun plitkaning qanchasi?',
          '2 1/2 m lentadan 1/2 m lik bantiklar — nechta chiqadi?',
        ],
        exampleIdeas: ['1/2 · 3/4', '2 1/2 : 1/2'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Rasm orqali qoidani topamiz',
        goal: "Yuza modeli (to'rtburchak) yordamida ko'paytirish qoidasini o'quvchi o'zi payqashi",
        keyPoints: [
          'Pitsa yarmining uchdan biri — 1/6',
          "Kvadratni 4 ustun va 2 qatorga bo'lamiz: 1/2 · 3/4 = 3/8",
          "Suratlar ham, maxrajlar ham ko'paytiriladi",
        ],
        exampleIdeas: ['1/2 · 1/3 = 1/6', '1/2 · 3/4 = 3/8', '2/3 · 4/5 = 8/15'],
      },
      {
        id: 'rule',
        kind: 'define',
        title: "Ko'paytirish va bo'lish qoidalari",
        goal: "Ko'paytirish qoidasi, teskari son tushunchasi va bo'lish qoidasini aniq ifodalash",
        keyPoints: [
          'a/b · c/d = (a·c)/(b·d)',
          "Ko'paytmasi 1 ga teng sonlar o'zaro teskari: 3/4 va 4/3",
          "Bo'lish = teskari songa ko'paytirish: a/b : c/d = a/b · d/c",
          "Natural sonni kasrga ko'paytirishda faqat surat ko'paytiriladi",
        ],
        exampleIdeas: ['3 · 2/5 = 6/5', '2 : 1/2 = 4', '5/2 : 1/2 = 5'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Ish tartibi va qisqartirish',
        goal: "Aralash sonlar bilan ishlash uchun 4 qadamli tartib, ko'paytirishdan oldin qisqartirish",
        keyPoints: [
          "Aralash sonlarni noto'g'ri kasrga aylantiramiz",
          "Bo'lishni teskari songa ko'paytirishga almashtiramiz",
          "Ko'paytirishdan oldin qisqartiramiz",
          "Ko'paytiramiz va javobni aralash son ko'rinishida yozamiz",
        ],
        exampleIdeas: ['4/9 · 3/8 = 1/6', '1 1/2 : 3/4 = 2'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Zinapoya: oddiy ko'paytirish → bo'lish → aralash sonlar → masala → ifoda",
        keyPoints: [
          "Qisqartirib ko'paytirish",
          "Lenta masalasi (bo'lish)",
          "Aralash sonlarni ko'paytirish va bo'lish",
          'Ikki bosqichli lenta masalasi',
          'Imtihon darajasidagi ifoda',
        ],
        exampleIdeas: [
          '2/3 · 9/10 = 3/5',
          '3/4 : 3/8 = 2',
          '2 1/2 · 1 1/5 = 3',
          '3 1/3 : 1 1/9 = 3',
          '4 1/2 m, 2/3 qismi ishlatildi, qolgani 3/8 m dan → 4 ta',
          '(1 3/4 · 2 2/7 − 1/2) : 1 1/6 = 3',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          "Aralash sonda faqat butun qismini ko'paytirish",
          "Aralash sonlarni 'qism-qism' ko'paytirish",
          "Bo'lishda birinchi kasrni ag'darib qo'yish",
          '2 3/5 ni 23/5 deb yozish',
        ],
        exampleIdeas: ['2 1/3 · 3 = 7', '2 1/2 · 3 1/3 = 8 1/3', '3/4 : 2/5 = 1 7/8'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Asosiy qoidalarni jamlash va keyingi mavzularga bog'lash",
        keyPoints: [
          "Kasrlarni ko'paytirishda surat suratga, maxraj maxrajga ko'paytiriladi, va iloji bo'lsa avval qisqartiriladi.",
          "Kasrga bo'lish — shu kasrning teskarisiga ko'paytirish demakdir: a/b : c/d = a/b · d/c.",
          "Aralash sonlarni ko'paytirish va bo'lishdan oldin albatta noto'g'ri kasrga aylantiramiz, javobni esa yana aralash son qilib yozamiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`\textbf{Kasr} butunning teng bo'laklaridan nechtasi olinganini ko'rsatadi. $\frac{3}{4}$ kasrda $4$ — \textbf{maxraj} (butun nechta teng bo'lakka bo'lingan), $3$ — \textbf{surat} (nechta bo'lak olingan).
\begin{definition}
Butun qism va to'g'ri kasrdan iborat son \textbf{aralash son} deyiladi: $2\frac{3}{5} = 2 + \frac{3}{5}$.
\end{definition}
\begin{rule}
Aralash sonni noto'g'ri kasrga aylantirish uchun butun qismni maxrajga ko'paytirib, suratni qo'shamiz; maxraj o'zgarmaydi:
\[ 2\frac{3}{5} = \frac{2\cdot 5 + 3}{5} = \frac{13}{5}. \]
Teskarisi: suratni maxrajga qoldiqli bo'lamiz. $17 = 4\cdot 4 + 1$, shuning uchun $\frac{17}{4} = 4\frac{1}{4}$.
\end{rule}
Eslatma: surat va maxrajni bir xil songa bo'lsak, kasr o'zgarmaydi (qisqartirish): $\frac{6}{8} = \frac{3}{4}$.`,
      steps: [
        {
          say: r`Salom! Bugun kasrlar bilan ikkita yangi amalni o'rganamiz: ko'paytirish va bo'lish. Avval eslab olaylik: kasrning pastki soni — maxraj, butunni nechta teng bo'lakka bo'lganimizni bildiradi. Yuqoridagi son — surat, nechta bo'lak olganimizni bildiradi.`,
          board: [
            { type: 'write', text: 'Kasr nima?', color: BLUE },
            { type: 'write', text: r`$\frac{3}{4}$: 4 ta teng bo'lakdan 3 tasi` },
            { type: 'line', from: [-4, -1], to: [4, -1] },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [4, -3],
                [4, -1],
                [-4, -1],
              ],
            },
            { type: 'line', from: [-2, -3], to: [-2, -1] },
            { type: 'line', from: [0, -3], to: [0, -1] },
            { type: 'line', from: [2, -3], to: [2, -1] },
            { type: 'line', from: [-4, -3], to: [2, -3], color: RED },
          ],
        },
        {
          say: r`Endi aralash son. Ikki butun beshdan uch — bu ikkita butun va yana beshdan uch. Uni noto'g'ri kasrga aylantirish uchun butun qismni maxrajga ko'paytirib, suratni qo'shamiz: ikki karra besh — o'n, qo'shuv uch — o'n uch. Maxraj o'zgarmaydi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Aralash son → noto'g'ri kasr", color: BLUE },
            { type: 'formula', latex: r`2\frac{3}{5} = \frac{2\cdot 5 + 3}{5} = \frac{13}{5}` },
            {
              type: 'write',
              text: r`Teskarisi: $\frac{17}{4} = 4\frac{1}{4}$, chunki $17 = 4\cdot 4 + 1$`,
            },
            { type: 'write', text: r`Qisqartirish: $\frac{6}{8} = \frac{3}{4}$` },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Uch butun to'rtdan bir qanday noto'g'ri kasrga teng? Butun qismni maxrajga ko'paytirishni unutmang!`,
          board: [{ type: 'write', text: r`$3\frac{1}{4} = \ ?$`, color: RED }],
          check: {
            question: r`$3\frac{1}{4}$ ni noto'g'ri kasr ko'rinishida yozing.`,
            choices: [r`$\frac{13}{4}$`, r`$\frac{31}{4}$`, r`$\frac{7}{4}$`, r`$\frac{4}{4}$`],
            answerIndex: 0,
            explanation: r`$3\cdot 4 + 1 = 13$, maxraj o'zgarmaydi: $3\frac{1}{4} = \frac{13}{4}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[shokolad]
Plitkali shokoladning $\frac{3}{4}$ qismi qoldi. Siz qolganining yarmini do'stingizga berdingiz. Do'stingiz \emph{butun} plitkaning qancha qismini oldi?
\end{example}
\begin{example}[lenta]
Uzunligi $2\frac{1}{2}$ m bo'lgan lenta bor. Bitta bantik uchun $\frac{1}{2}$ m lenta kerak. Nechta bantik yasash mumkin?
\end{example}
Bu savollarga qo'shish va ayirish javob bermaydi. Birinchisida \textbf{kasrning qismi} (ko'paytirish), ikkinchisida \textbf{kasrda nechta kasr bor} (bo'lish) so'ralmoqda.`,
      steps: [
        {
          say: r`Endi hayotiy savol. Sizda shokolad plitkasi bor edi, uning to'rtdan uch qismi qoldi. Qolganining yarmini do'stingizga berdingiz. Do'stingiz butun plitkaning qancha qismini oldi? O'ylab ko'ring!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Shokolad masalasi', color: BLUE },
            {
              type: 'polygon',
              points: [
                [-4, -4],
                [4, -4],
                [4, 0],
                [-4, 0],
              ],
            },
            { type: 'line', from: [-2, -4], to: [-2, 0] },
            { type: 'line', from: [0, -4], to: [0, 0] },
            { type: 'line', from: [2, -4], to: [2, 0] },
            { type: 'write', text: r`Qoldi: $\frac{3}{4}$, berildi: uning yarmi. Qancha?` },
          ],
        },
        {
          say: r`Ikkinchi savol. Ikki yarim metr lenta bor, bitta bantikka yarim metr ketadi. Nechta bantik chiqadi? Bu savollarda kasrni ko'paytirish va bo'lish kerak — bugun ularni o'rganamiz.`,
          board: [
            { type: 'write', text: r`Lenta $2\frac{1}{2}$ m, bantik $\frac{1}{2}$ m. Nechta?` },
            { type: 'line', from: [-5, -6], to: [5, -6], color: RED },
            { type: 'write', text: "Kasrni ko'paytirish va bo'lish kerak!", color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\textbf{Pitsa.} Pitsaning yarmini olib, uni uch kishiga teng bo'lsak, har biriga butun pitsaning $\frac{1}{6}$ qismi tegadi: $\frac{1}{2}\cdot\frac{1}{3} = \frac{1}{6}$.

\textbf{Yuza modeli.} Tomoni $1$ bo'lgan kvadratni bo'yi bo'yicha $4$ ta ustunga, eni bo'yicha $2$ ta qatorga bo'lamiz — $2\cdot 4 = 8$ ta teng katakcha hosil bo'ladi. $\frac{3}{4}$ qismi — $3$ ta ustun. Uning yarmi — $1$ ta qatordagi $3$ ta katakcha, ya'ni $\frac{3}{8}$:
\[ \frac{1}{2}\cdot\frac{3}{4} = \frac{1\cdot 3}{2\cdot 4} = \frac{3}{8}. \]
Xuddi shunday $3$ qator va $5$ ustunli to'rtburchakda $\frac{2}{3}\cdot\frac{4}{5}$ — $2$ qator va $4$ ustun kesishmasi, ya'ni $15$ katakchadan $8$ tasi: $\frac{8}{15}$.

Har safar: \textbf{suratlar ko'paytiriladi} (nechta katak olindi), \textbf{maxrajlar ko'paytiriladi} (jami nechta katak).`,
      steps: [
        {
          say: r`Keling, qoidani o'zimiz topamiz. Pitsaning yarmini uch do'st teng bo'lishdi. Pitsani chizaman va yarmini uchga bo'laman. Qarang: butun pitsada shunday bo'laklardan oltitasi sig'adi, demak har biriga oltidan bir tegadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Pitsa: yarmining uchdan biri', color: BLUE },
            { type: 'circle', center: [0, -2], r: 4 },
            { type: 'line', from: [-4, -2], to: [4, -2], color: RED },
            { type: 'line', from: [0, -2], to: [-2, 1.46] },
            { type: 'line', from: [0, -2], to: [2, 1.46] },
            { type: 'write', text: r`$\frac{1}{2}\cdot\frac{1}{3} = \frac{1}{6}$`, color: GREEN },
          ],
        },
        {
          say: r`Endi shokolad masalasiga qaytamiz. Kvadrat chizib, uni to'rtta ustunga bo'laman — uchta ustun bu to'rtdan uch. Endi o'rtasidan gorizontal chiziq tortaman — yarmi. Qizil ramka ichida nechta katakcha bor, jami-chi?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -4],
                [4, -4],
                [4, 4],
                [-4, 4],
              ],
            },
            { type: 'line', from: [-2, -4], to: [-2, 4] },
            { type: 'line', from: [0, -4], to: [0, 4] },
            { type: 'line', from: [2, -4], to: [2, 4] },
            { type: 'line', from: [-4, 0], to: [4, 0] },
            { type: 'line', from: [-4, 0], to: [2, 0], color: RED },
            { type: 'line', from: [2, 0], to: [2, 4], color: RED },
            { type: 'line', from: [2, 4], to: [-4, 4], color: RED },
            { type: 'line', from: [-4, 4], to: [-4, 0], color: RED },
          ],
        },
        {
          say: r`Ramka ichida uchta katakcha, jami sakkizta katakcha. Demak do'stingiz butun plitkaning sakkizdan uch qismini oldi. Qarang: uch — bu bir karra uch, sakkiz esa ikki karra to'rt. Suratlar ko'paydi, maxrajlar ham ko'paydi!`,
          board: [
            {
              type: 'write',
              text: r`$\frac{1}{2}\cdot\frac{3}{4} = \frac{1\cdot 3}{2\cdot 4} = \frac{3}{8}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
            { type: 'write', text: '3 katak olindi, jami 8 katak' },
          ],
        },
        {
          say: r`Yana bir tekshiruv: beshdan uchning uchdan ikki qismi. Qoidani taxmin qilib ko'ring: suratlarni ko'paytiring, maxrajlarni ko'paytiring, keyin qisqartiring.`,
          board: [{ type: 'write', text: r`$\frac{3}{5}\cdot\frac{2}{3} = \ ?$`, color: RED }],
          check: {
            question: r`$\frac{3}{5}\cdot\frac{2}{3}$ nimaga teng?`,
            choices: [r`$\frac{2}{5}$`, r`$\frac{5}{8}$`, r`$\frac{5}{15}$`, r`$\frac{9}{10}$`],
            answerIndex: 0,
            explanation: r`$\frac{3\cdot 2}{5\cdot 3} = \frac{6}{15} = \frac{2}{5}$ (surat va maxrajni $3$ ga qisqartirdik).`,
          },
        },
      ],
    },
    /* 4. rule (define) */
    {
      materialLatex: r`\begin{rule}[kasrlarni ko'paytirish]
Ikki kasrni ko'paytirish uchun suratni suratga, maxrajni maxrajga ko'paytiramiz:
\[ \frac{a}{b}\cdot\frac{c}{d} = \frac{a\cdot c}{b\cdot d}. \]
Natural sonni kasrga ko'paytirishda faqat surat ko'paytiriladi: $3\cdot\frac{2}{5} = \frac{6}{5} = 1\frac{1}{5}$.
\end{rule}
\begin{definition}
Ko'paytmasi $1$ ga teng bo'lgan ikki son \textbf{o'zaro teskari sonlar} deyiladi. $\frac{a}{b}$ ning teskarisi $\frac{b}{a}$: masalan $\frac{3}{4}\cdot\frac{4}{3} = 1$, $5\cdot\frac{1}{5} = 1$.
\end{definition}
\begin{rule}[kasrga bo'lish]
Kasrga bo'lish — uning teskarisiga ko'paytirish:
\[ \frac{a}{b} : \frac{c}{d} = \frac{a}{b}\cdot\frac{d}{c}. \]
\end{rule}
Nega shunday? $2$ ta pitsada nechta yarim pitsa bor? $4$ ta: $2 : \frac{1}{2} = 2\cdot 2 = 4$. Lenta masalasi: $2\frac{1}{2} : \frac{1}{2} = \frac{5}{2}\cdot\frac{2}{1} = 5$ ta bantik.`,
      steps: [
        {
          say: r`Endi qoidani aniq yozamiz. Ikki kasrni ko'paytirish uchun suratni suratga, maxrajni maxrajga ko'paytiramiz. Buni ramkaga olamiz — bu darsning birinchi asosiy qoidasi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ko'paytirish qoidasi", color: BLUE },
            { type: 'formula', latex: r`\frac{a}{b}\cdot\frac{c}{d} = \frac{a\cdot c}{b\cdot d}` },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`Natural son: $3\cdot\frac{2}{5} = \frac{6}{5} = 1\frac{1}{5}$`,
            },
          ],
        },
        {
          say: r`Bo'lish uchun bitta yangi so'z kerak: teskari son. Ko'paytmasi birga teng bo'lgan sonlar o'zaro teskari. Kasrni ag'darsak, teskarisi chiqadi: to'rtdan uchning teskarisi — uchdan to'rt.`,
          board: [
            { type: 'write', text: "Teskari sonlar: ko'paytmasi 1", color: BLUE },
            {
              type: 'write',
              text: r`$\frac{3}{4}\cdot\frac{4}{3} = 1$, $\quad 5\cdot\frac{1}{5} = 1$`,
            },
            { type: 'underline', color: BLUE },
          ],
        },
        {
          say: r`Endi bo'lish. Ikkita pitsada nechta yarim pitsa bor? To'rtta! Qarang, ikkiga bo'lish o'rniga ikkiga ko'paytirdik. Demak kasrga bo'lish — uning teskarisiga ko'paytirish. Lenta masalasi ham hal bo'ldi: beshta bantik.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Bo'lish qoidasi", color: BLUE },
            { type: 'formula', latex: r`\frac{a}{b} : \frac{c}{d} = \frac{a}{b}\cdot\frac{d}{c}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$2 : \frac{1}{2} = 2\cdot 2 = 4$ ta yarim pitsa` },
            {
              type: 'write',
              text: r`$2\frac{1}{2} : \frac{1}{2} = \frac{5}{2}\cdot\frac{2}{1} = 5$ ta bantik`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Bir butun beshdan ikkining teskarisi qanday son? Avval aralash sonni noto'g'ri kasrga aylantiring, keyin ag'daring.`,
          board: [{ type: 'write', text: r`$1\frac{2}{5}$ ning teskarisi $= \ ?$`, color: RED }],
          check: {
            question: r`$1\frac{2}{5}$ ga teskari sonni toping.`,
            choices: [r`$\frac{5}{7}$`, r`$\frac{7}{5}$`, r`$1\frac{5}{2}$`, r`$\frac{5}{2}$`],
            answerIndex: 0,
            explanation: r`$1\frac{2}{5} = \frac{7}{5}$, teskarisi $\frac{5}{7}$. Tekshiramiz: $\frac{7}{5}\cdot\frac{5}{7} = 1$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[ish tartibi]
\begin{enumerate}
\item Aralash sonlarni \textbf{noto'g'ri kasrga} aylantiring.
\item Bo'lish bo'lsa, ikkinchi kasrni \textbf{ag'daring} va ko'paytirishga o'ting.
\item Ko'paytirishdan \textbf{oldin qisqartiring}: istalgan surat va istalgan maxrajni bir xil songa bo'lish mumkin.
\item Ko'paytiring va javob noto'g'ri kasr bo'lsa, aralash son ko'rinishida yozing.
\end{enumerate}
\end{rule}
\begin{example}
$\frac{4}{9}\cdot\frac{3}{8} = \frac{4\cdot 3}{9\cdot 8}$. $4$ va $8$ ni $4$ ga, $3$ va $9$ ni $3$ ga qisqartiramiz: $\frac{1\cdot 1}{3\cdot 2} = \frac{1}{6}$.
\end{example}
\begin{example}
$1\frac{1}{2} : \frac{3}{4} = \frac{3}{2} : \frac{3}{4} = \frac{3}{2}\cdot\frac{4}{3} = \frac{3\cdot 4}{2\cdot 3} = 2$.
\end{example}`,
      steps: [
        {
          say: r`Endi ish tartibini to'rt qadamda yozamiz. Birinchi: aralash sonlarni noto'g'ri kasrga aylantiramiz. Ikkinchi: bo'lishni teskari songa ko'paytirishga almashtiramiz. Uchinchi: avval qisqartiramiz. To'rtinchi: ko'paytiramiz va javobni chiroyli yozamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Ish tartibi', color: BLUE },
            { type: 'write', text: "1) Aralash son → noto'g'ri kasr" },
            { type: 'write', text: "2) Bo'lish → teskarisiga ko'paytirish" },
            { type: 'write', text: '3) Avval qisqartiramiz' },
            { type: 'write', text: "4) Ko'paytiramiz, javobni aralash son qilamiz" },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Qisqartirish nega kerak? Qarang: to'qqizdan to'rtni sakkizdan uchga ko'paytiramiz. To'rt va sakkizni to'rtga, uch va to'qqizni uchga qisqartiramiz. Katta sonlarsiz darrov oltidan bir chiqdi!`,
          board: [
            {
              type: 'write',
              text: r`$\frac{4}{9}\cdot\frac{3}{8} = \frac{4\cdot 3}{9\cdot 8} = \frac{1\cdot 1}{3\cdot 2} = \frac{1}{6}$`,
            },
            { type: 'underline', color: GREEN },
            {
              type: 'write',
              text: r`$1\frac{1}{2} : \frac{3}{4} = \frac{3}{2}\cdot\frac{4}{3} = 2$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`$\frac{5}{6}\cdot\frac{3}{10}$ ni qisqartirib hisoblang.`,
            choices: [r`$\frac{1}{4}$`, r`$\frac{8}{16}$`, r`$\frac{15}{16}$`, r`$\frac{1}{2}$`],
            answerIndex: 0,
            explanation: r`$5$ va $10$ ni $5$ ga, $3$ va $6$ ni $3$ ga qisqartiramiz: $\frac{1\cdot 1}{2\cdot 2} = \frac{1}{4}$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Hisoblang: $\frac{2}{3}\cdot\frac{9}{10}$.
\end{example}
\begin{solution}
$\frac{2\cdot 9}{3\cdot 10}$: $2$ va $10$ ni $2$ ga, $9$ va $3$ ni $3$ ga qisqartiramiz: $\frac{1\cdot 3}{1\cdot 5} = \frac{3}{5}$.
\end{solution}
\begin{example}[lenta]
$\frac{3}{4}$ m lentani $\frac{3}{8}$ m lik bo'laklarga kesishdi. Nechta bo'lak chiqdi?
\end{example}
\begin{solution}
$\frac{3}{4} : \frac{3}{8} = \frac{3}{4}\cdot\frac{8}{3} = \frac{3\cdot 8}{4\cdot 3} = 2$ ta bo'lak.
\end{solution}
\begin{example}
Hisoblang: $2\frac{1}{2}\cdot 1\frac{1}{5}$ va $3\frac{1}{3} : 1\frac{1}{9}$.
\end{example}
\begin{solution}
$2\frac{1}{2}\cdot 1\frac{1}{5} = \frac{5}{2}\cdot\frac{6}{5} = \frac{5\cdot 6}{2\cdot 5} = 3$.
$3\frac{1}{3} : 1\frac{1}{9} = \frac{10}{3} : \frac{10}{9} = \frac{10}{3}\cdot\frac{9}{10} = 3$.
\end{solution}
\begin{example}[ikki bosqichli masala]
$4\frac{1}{2}$ m lentaning $\frac{2}{3}$ qismi sovg'a o'rashga ketdi. Qolgan lentadan $\frac{3}{8}$ m lik bantiklar yasaldi. Nechta bantik chiqdi?
\end{example}
\begin{solution}
Ketgan qism: $\frac{9}{2}\cdot\frac{2}{3} = 3$ m. Qoldi: $4\frac{1}{2} - 3 = 1\frac{1}{2} = \frac{3}{2}$ m. Bantiklar: $\frac{3}{2} : \frac{3}{8} = \frac{3}{2}\cdot\frac{8}{3} = 4$ ta.
\end{solution}
\begin{example}[imtihon darajasi]
Hisoblang: $\left(1\frac{3}{4}\cdot 2\frac{2}{7} - \frac{1}{2}\right) : 1\frac{1}{6}$.
\end{example}
\begin{solution}
$1\frac{3}{4}\cdot 2\frac{2}{7} = \frac{7}{4}\cdot\frac{16}{7} = 4$. $4 - \frac{1}{2} = \frac{7}{2}$. $\frac{7}{2} : \frac{7}{6} = \frac{7}{2}\cdot\frac{6}{7} = 3$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi — osondan qiyinga. Birinchisi: uchdan ikkini o'ndan to'qqizga ko'paytiramiz. Ikki va o'nni ikkiga, to'qqiz va uchni uchga qisqartiramiz. Javob — beshdan uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\frac{2}{3}\cdot\frac{9}{10}$`, color: BLUE },
            { type: 'write', text: r`$= \frac{2\cdot 9}{3\cdot 10} = \frac{1\cdot 3}{1\cdot 5}$` },
            { type: 'write', text: r`$= \frac{3}{5}$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — lenta. To'rtdan uch metr lentani sakkizdan uch metrlik bo'laklarga kesamiz. Bu bo'lish: ikkinchi kasrni ag'daramiz va ko'paytiramiz. Uchlar qisqaradi, sakkiz bo'lingan to'rt — ikki. Ikkita bo'lak!`,
          board: [
            { type: 'write', text: r`2) $\frac{3}{4} : \frac{3}{8}$`, color: BLUE },
            {
              type: 'write',
              text: r`$= \frac{3}{4}\cdot\frac{8}{3} = \frac{3\cdot 8}{4\cdot 3} = 2$ ta bo'lak`,
              color: GREEN,
            },
            { type: 'line', from: [-6, -6], to: [6, -6] },
            { type: 'line', from: [0, -7], to: [0, -5], color: RED },
          ],
        },
        {
          say: r`Uchinchisi — aralash sonlar. Ikki butun ikkidan birni beshdan ikkiga, bir butun beshdan birni beshdan oltiga aylantiramiz. Beshlar qisqaradi, oltini ikkiga bo'lamiz — uch. Endi siz sinab ko'ring!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $2\frac{1}{2}\cdot 1\frac{1}{5}$`, color: BLUE },
            {
              type: 'write',
              text: r`$= \frac{5}{2}\cdot\frac{6}{5} = \frac{5\cdot 6}{2\cdot 5} = 3$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$3\frac{1}{3} : 1\frac{1}{9} = \frac{10}{3}\cdot\frac{9}{10} = 3$`,
              color: GREEN,
            },
          ],
          check: {
            question: r`$1\frac{1}{3}\cdot 1\frac{1}{2}$ nimaga teng?`,
            choices: ['$2$', r`$1\frac{1}{6}$`, r`$2\frac{1}{6}$`, r`$1\frac{1}{2}$`],
            answerIndex: 0,
            explanation: r`$\frac{4}{3}\cdot\frac{3}{2} = \frac{12}{6} = 2$. $1\frac{1}{6}$ — butun va kasr qismlarni alohida ko'paytirish xatosi.`,
          },
        },
        {
          say: r`To'rtinchisi — ikki bosqichli masala. To'rt yarim metr lentaning uchdan ikki qismi sovg'a o'rashga ketdi. Avval ketgan qismni topamiz: ikkidan to'qqizni uchdan ikkiga ko'paytirsak, uch metr. Qolgani — bir yarim metr.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`4) Lenta $4\frac{1}{2}$ m; $\frac{2}{3}$ qismi ketdi`,
              color: BLUE,
            },
            { type: 'write', text: r`Ketdi: $\frac{9}{2}\cdot\frac{2}{3} = \frac{18}{6} = 3$ m` },
            { type: 'write', text: r`Qoldi: $4\frac{1}{2} - 3 = 1\frac{1}{2} = \frac{3}{2}$ m` },
          ],
        },
        {
          say: r`Qolgan bir yarim metrdan sakkizdan uch metrlik bantiklar yasaymiz. Bo'lamiz: ikkinchi kasrni ag'darib ko'paytiramiz. Uchlar qisqaradi, sakkizni ikkiga bo'lsak — to'rt. To'rtta bantik chiqadi!`,
          board: [
            {
              type: 'write',
              text: r`Bantik: $\frac{3}{2} : \frac{3}{8} = \frac{3}{2}\cdot\frac{8}{3} = 4$ ta`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi ifoda. Avval qavs ichidagi ko'paytirish: to'rtdan yettini yettidan o'n oltiga ko'paytirsak, yettilar qisqaradi — to'rt. To'rtdan yarimni ayirsak, ikkidan yetti. Uni oltidan yettiga bo'lsak — uch chiqadi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\left(1\frac{3}{4}\cdot 2\frac{2}{7} - \frac{1}{2}\right) : 1\frac{1}{6}`,
            },
            {
              type: 'write',
              text: r`$1\frac{3}{4}\cdot 2\frac{2}{7} = \frac{7}{4}\cdot\frac{16}{7} = 4$`,
            },
            { type: 'write', text: r`$4 - \frac{1}{2} = \frac{7}{2}$` },
            {
              type: 'write',
              text: r`$\frac{7}{2} : \frac{7}{6} = \frac{7}{2}\cdot\frac{6}{7} = 3$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`$2\frac{1}{4} : 1\frac{1}{2}$ nimaga teng?`,
            choices: [r`$1\frac{1}{2}$`, r`$3\frac{3}{8}$`, r`$\frac{2}{3}$`, r`$2\frac{1}{2}$`],
            answerIndex: 0,
            explanation: r`$\frac{9}{4} : \frac{3}{2} = \frac{9}{4}\cdot\frac{2}{3} = \frac{18}{12} = \frac{3}{2} = 1\frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Aralash sonda faqat butun qismni ko'paytirish: $2\frac{1}{3}\cdot 3 = 6\frac{1}{3}$ \emph{noto'g'ri}. Kasr qism ham ko'paytirilishi kerak: $\frac{7}{3}\cdot 3 = 7$.
\end{remark}
\begin{remark}[2-xato]
Aralash sonlarni "qism-qism" ko'paytirish: $2\frac{1}{2}\cdot 3\frac{1}{3} = 6\frac{1}{6}$ \emph{noto'g'ri}. To'g'risi: $\frac{5}{2}\cdot\frac{10}{3} = \frac{50}{6} = \frac{25}{3} = 8\frac{1}{3}$.
\end{remark}
\begin{remark}[3-xato]
Bo'lishda birinchi kasrni ag'darish: $\frac{3}{4} : \frac{2}{5} = \frac{4}{3}\cdot\frac{2}{5}$ \emph{noto'g'ri}. Faqat \textbf{bo'luvchi} (ikkinchi kasr) ag'dariladi: $\frac{3}{4}\cdot\frac{5}{2} = \frac{15}{8} = 1\frac{7}{8}$.
\end{remark}
\begin{remark}[4-xato]
$2\frac{3}{5}$ ni $\frac{23}{5}$ deb yozish. Butun qism maxrajga ko'paytiriladi: $\frac{2\cdot 5 + 3}{5} = \frac{13}{5}$.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: ikki butun uchdan birni uchga ko'paytirib, faqat ikkini ko'paytirishadi — olti butun uchdan bir. Bu xato! Uchdan bir ham uchga ko'payadi. To'g'risi: noto'g'ri kasrga aylantiramiz va yetti chiqadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2\frac{1}{3}\cdot 3 = 6\frac{1}{3}$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$2\frac{1}{3}\cdot 3 = \frac{7}{3}\cdot 3 = 7$ ✓`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchi xato: aralash sonlarni bo'laklab ko'paytirish — butunni butunga, kasrni kasrga. Ikki yarimni uch butun uchdan birga ko'paytirsak, olti butun oltidan bir emas! To'g'ri javob — sakkiz butun uchdan bir.`,
          board: [
            {
              type: 'write',
              text: r`$2\frac{1}{2}\cdot 3\frac{1}{3} = 6\frac{1}{6}$ ✗`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{5}{2}\cdot\frac{10}{3} = \frac{50}{6} = \frac{25}{3} = 8\frac{1}{3}$ ✓`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato: bo'lishda birinchi kasrni ag'darib qo'yish. Esda tuting: faqat bo'luvchi, ya'ni ikkinchi kasr ag'dariladi! Qani, endi o'zingiz to'g'ri javobni toping.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\frac{3}{4} : \frac{2}{5} = \frac{4}{3}\cdot\frac{2}{5}$ ✗`,
              color: RED,
            },
            {
              type: 'write',
              text: r`$\frac{3}{4} : \frac{2}{5} = \frac{3}{4}\cdot\frac{5}{2} = \frac{15}{8} = 1\frac{7}{8}$ ✓`,
              color: GREEN,
            },
            { type: 'write', text: "Faqat ikkinchi kasr ag'dariladi!", color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`$\frac{4}{5} : \frac{2}{3}$ nimaga teng?`,
            choices: [r`$1\frac{1}{5}$`, r`$\frac{8}{15}$`, r`$\frac{5}{6}$`, r`$\frac{6}{8}$`],
            answerIndex: 0,
            explanation: r`$\frac{4}{5}\cdot\frac{3}{2} = \frac{12}{10} = \frac{6}{5} = 1\frac{1}{5}$. $\frac{5}{6}$ — birinchi kasrni ag'darish xatosi.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ko'paytirish: $\frac{a}{b}\cdot\frac{c}{d} = \frac{a\cdot c}{b\cdot d}$; ko'paytirishdan oldin qisqartiramiz.
\item Teskari sonlar: ko'paytmasi $1$ ga teng, $\frac{a}{b}$ ning teskarisi $\frac{b}{a}$.
\item Bo'lish: $\frac{a}{b} : \frac{c}{d} = \frac{a}{b}\cdot\frac{d}{c}$ — faqat ikkinchi kasr ag'dariladi.
\item Aralash sonlar avval noto'g'ri kasrga aylantiriladi.
\end{itemize}
\textbf{Keyingi mavzular:} nisbat va proporsiya, foizlar va sonning qismini topish — bularning barchasi kasrlarni ko'paytirish va bo'lishga tayanadi.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Kasrlarni ko'paytirishda surat suratga, maxraj maxrajga ko'paytiriladi, iloji bo'lsa avval qisqartiramiz. Bo'lishda ikkinchi kasrni ag'darib, ko'paytiramiz. Aralash sonlarni esa doim avval noto'g'ri kasrga aylantiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`\frac{a}{b}\cdot\frac{c}{d} = \frac{a\cdot c}{b\cdot d}` },
            { type: 'formula', latex: r`\frac{a}{b} : \frac{c}{d} = \frac{a}{b}\cdot\frac{d}{c}` },
            { type: 'write', text: "Aralash son → avval noto'g'ri kasr", color: RED },
          ],
        },
        {
          say: r`Bugun shokolad, pitsa va lenta masalalarini kasrlar yordamida yechdik. Bu bilimlar keyingi mavzular — nisbat, proporsiya va foizlar uchun poydevor. Endi uy vazifasini bajaring, sizga omad tilayman!`,
          board: [
            { type: 'write', text: 'Keyin: nisbat, proporsiya, foizlar' },
            {
              type: 'write',
              text: r`$\frac{1}{2}\cdot\frac{3}{4} = \frac{3}{8}$ — shokolad`,
              color: GREEN,
            },
          ],
        },
      ],
    },
  ],
};
