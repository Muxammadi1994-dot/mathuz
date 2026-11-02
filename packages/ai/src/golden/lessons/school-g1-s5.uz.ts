import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** A row of n small circles ("apples", "pencils") starting at x0, step dx. */
const row = (n: number, y: number, x0 = -7, dx = 1.2, rad = 0.45) =>
  Array.from({ length: n }, (_, i) => ({
    type: 'circle' as const,
    center: [x0 + i * dx, y] as P,
    r: rad,
  }));
/** A cross over the k-th circle of a row (the thing that was given away / eaten). */
const cross = (k: number, y: number, x0 = -7, dx = 1.2) => ({
  type: 'line' as const,
  from: [x0 + k * dx - 0.5, y - 0.5] as P,
  to: [x0 + k * dx + 0.5, y + 0.5] as P,
  color: RED,
});
/** Small shapes for the patterns: circle, triangle, square centred at (x, y). */
const shape = (kind: 'c' | 't' | 's', x: number, y: number) =>
  kind === 'c'
    ? { type: 'circle' as const, center: [x, y] as P, r: 0.6 }
    : kind === 't'
      ? {
          type: 'polygon' as const,
          points: [
            [x - 0.7, y - 0.6],
            [x + 0.7, y - 0.6],
            [x, y + 0.7],
          ] as P[],
        }
      : {
          type: 'polygon' as const,
          points: [
            [x - 0.6, y - 0.6],
            [x + 0.6, y - 0.6],
            [x + 0.6, y + 0.6],
            [x - 0.6, y + 0.6],
          ] as P[],
        };
/** A row of shapes by a code string such as "ctct", step 1.8 from x = -7. */
const shapes = (code: string, y: number) =>
  [...code].map((ch, i) => shape(ch as 'c' | 't' | 's', -7 + i * 1.8, y));

/** 1-sinf. Bir amalli matnli masalalar, qonuniyatlar va ketma-ketliklar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g1-s5',
  locale: 'uz',
  grade: 1,
  plan: {
    title: 'Matnli masalalar',
    objectives: [
      'Masalada shartni va savolni ajrata oladi',
      "«Yana», «jami» so'zlarida qo'shishni, «berdi», «qoldi» so'zlarida ayirishni tanlay oladi",
      "«Nechta ko'p?» savoliga ayirish bilan javob bera oladi",
      "Javobni so'z bilan yoza oladi: «5 ta qalam qoldi»",
      'Sonlar va shakllar qatoridagi qoidani topib, keyingisini ayta oladi',
    ],
    prerequisites: [
      "20 ichida qo'shish va ayirish",
      '20 gacha sanash',
      'Shakllar: doira, uchburchak, kvadrat',
    ],
    durationMin: 25,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: qo'shish va ayirish",
        goal: "20 ichida qo'shish va ayirishni yangilash",
        keyPoints: [
          "Qo'shish — birlashtirish: 8 + 5 = 13",
          'Ayirish — olib tashlash: 14 − 6 = 8',
          "Ayirishni qo'shish bilan tekshiramiz",
        ],
        exampleIdeas: ['8 + 5 = 13', '14 − 6 = 8'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Hikoya va savol',
        goal: "Masala — savolli kichik hikoya ekanini ko'rsatish",
        keyPoints: [
          'Hikoya: Nodirada 6 ta olma bor edi, buvisi yana 3 ta berdi',
          "Savol: Nodirada nechta olma bo'ldi?",
          'Savolsiz hikoya masala emas',
        ],
        exampleIdeas: ['6 + 3 = 9'],
      },
      {
        id: 'parts',
        kind: 'define',
        title: 'Masalaning qismlari',
        goal: 'Shart, savol, yechim va javobni tanishtirish',
        keyPoints: [
          "Shart — nima ma'lum",
          'Savol — nimani topish kerak',
          "Yechim — amal, javob — so'z bilan",
        ],
        exampleIdeas: ['9 ta qalam, 4 tasini berdi: 9 − 4 = 5'],
      },
      {
        id: 'choose',
        kind: 'method',
        title: 'Qaysi amal kerak?',
        goal: "Kalit so'zlar va «nechta ko'p» savoli orqali amalni tanlash",
        keyPoints: [
          "«Yana», «qo'shildi», «jami», «hammasi» — qo'shish",
          '«Berdi», «yedi», «ketdi», «qoldi» — ayirish',
          "«Nechta ko'p?», «nechta kam?» — farq, ayirish",
          "Narsalar ko'paydimi yoki kamaydimi — shuni o'ylaymiz",
        ],
        exampleIdeas: ["13 ta va 8 ta: 13 − 8 = 5 ta ko'p"],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Masalalar: osondan qiyinga',
        goal: "Zinapoya: qo'shish → ayirish → taqqoslash → «avval nechta edi?»",
        keyPoints: [
          "Yana berishdi — qo'shamiz",
          "Yeb qo'ydi — ayiramiz",
          "Nechta ko'p — ayiramiz",
          "Avval nechta edi — berilgani va qolganini qo'shamiz",
        ],
        exampleIdeas: ['7 + 5 = 12', '15 − 6 = 9', '13 − 8 = 5', '4 + 9 = 13'],
      },
      {
        id: 'patterns',
        kind: 'discover',
        title: 'Qonuniyatlar va ketma-ketliklar',
        goal: 'Shakllar va sonlar qatorida qoidani topish',
        keyPoints: [
          'Shakllar navbatlashadi: doira, uchburchak, doira, uchburchak...',
          "2, 4, 6, 8 — har safar 2 qo'shiladi, keyingisi 10",
          '15, 12, 9 — har safar 3 ayiriladi, keyingisi 6',
          'Qoidani butun qatorda tekshiramiz',
        ],
        exampleIdeas: ['2, 4, 6, 8, 10', '15, 12, 9, 6', '5, 10, □, 20'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: "Ehtiyot bo'ling: tipik xatolar",
        goal: "Amal tanlash va qoida topishdagi xatolarni ko'rib, tuzatish",
        keyPoints: [
          "«Nechta ko'p?» savolida qo'shib yuborish",
          "Javobni so'zsiz yozish",
          "Qoidani faqat ikki son bo'yicha topish",
        ],
        exampleIdeas: ['12 va 7: 19 ✗, 5 ✓', '1, 2, 4, 7: keyingisi 11'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: "Darsda o'rganilganlarni jamlash",
        keyPoints: [
          "Masalada shart va savol bor: avval savolni o'qiymiz, keyin narsalar ko'paydimi yoki kamaydimi — shunga qarab amal tanlaymiz.",
          "«Yana», «jami» — qo'shish; «berdi», «qoldi» va «nechta ko'p?» — ayirish; javobni so'z bilan yozamiz.",
          "Ketma-ketlikda qo'shni hadlarni solishtirib qoidani topamiz va uni butun qatorda tekshiramiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Biz $20$ ichida qo'shish va ayirishni bilamiz.
\begin{rule}
\textbf{Qo'shish} — ikki guruhni birlashtirish: $8+5=13$.

\textbf{Ayirish} — bir qismini olib tashlash: $14-6=8$.

Ayirishni qo'shish bilan tekshiramiz: $8+6=14$.
\end{rule}
Bugun shu amallarni \textbf{masalalar} yechishda ishlatamiz.`,
      steps: [
        {
          say: r`Salom, do'stim! Bugun biz kichkina detektiv bo'lamiz. Avval qurollarimizni tayyorlaymiz — qo'shish va ayirishni eslaymiz. Sakkiz qo'shuv besh — sakkizdan oldinga besh qadam: o'n uch.`,
          board: [
            { type: 'write', text: "Eslaymiz: qo'shish va ayirish", color: BLUE },
            { type: 'write', text: r`$8 + 5 = 13$` },
            { type: 'write', text: r`$14 - 6 = 8$` },
            { type: 'write', text: r`Tekshirish: $8 + 6 = 14$ ✓`, color: GREEN },
            ...row(8, 2, -7),
            ...row(5, 2, 2.6),
          ],
        },
        {
          say: r`Qani, o'zingiz hisoblang. O'n bir ayiruv to'rt nechaga teng? Orqaga sanang: o'n, to'qqiz, sakkiz, yetti. Javobni qo'shish bilan tekshirishni ham unutmang.`,
          board: [{ type: 'write', text: r`$11 - 4 = \ ?$`, color: RED }],
          check: {
            question: r`$11 - 4$ nechaga teng?`,
            choices: ['$7$', '$15$', '$6$'],
            answerIndex: 0,
            explanation: r`Orqaga sanaymiz: «$10, 9, 8, 7$». Tekshirish: $7+4=11$ ✓.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[Nodiraning olmalari]
Nodirada $6$ ta olma bor edi. Buvisi unga yana $3$ ta olma berdi. Nodirada nechta olma bo'ldi?
\end{example}
Bu — \textbf{masala}: unda kichkina hikoya va \textbf{savol} bor. Savolga javob topish uchun hisoblaymiz: $6+3=9$. Javob: $9$ ta olma.

Agar hikoyada savol bo'lmasa (masalan, «Nodirada $6$ ta olma bor»), u masala emas — hech narsa topish kerak emas.`,
      steps: [
        {
          say: r`Endi bir hikoya tinglang. Nodirada oltita olma bor edi. Buvisi unga yana uchta olma berdi. Nodirada nechta olma bo'ldi? Qarang, hikoya savol bilan tugadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Nodiraning olmalari', color: BLUE },
            { type: 'write', text: '6 ta olma bor edi, yana 3 ta berdi' },
            { type: 'write', text: "Nechta olma bo'ldi?", color: RED },
            ...row(6, 1, -7, 1.6, 0.6),
            ...row(3, 1, 3, 1.6, 0.6),
          ],
        },
        {
          say: r`Savolli hikoya matematikada masala deyiladi. Bunday masalalar hayotda har kuni uchraydi: do'konda, maktabda, uyda. Bugun masalani to'g'ri o'qishni va qaysi amal kerakligini topishni o'rganamiz!`,
          board: [
            { type: 'write', text: 'Hikoya + savol = masala', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: r`$6 + 3 = 9$ ta olma`, color: GREEN },
          ],
        },
      ],
    },
    /* 3. parts (define) */
    {
      materialLatex: r`\begin{definition}[masalaning qismlari]
Har bir masalada:
\begin{itemize}
\item \textbf{shart} — nima ma'lum (sonlar va nima bo'lgani);
\item \textbf{savol} — nimani topish kerak.
\end{itemize}
Masalani yechganda \textbf{yechim} (amal) va \textbf{javob} (so'z bilan) yozamiz.
\end{definition}
\begin{example}
Shart: Akmalda $9$ ta qalam bor edi. U $4$ tasini do'stiga berdi.

Savol: Akmalda nechta qalam qoldi?

Yechim: $9-4=5$. \quad Javob: $5$ ta qalam qoldi.
\end{example}`,
      steps: [
        {
          say: r`Har bir masalaning qismlari bor. Shart — biz nimani bilamiz. Savol — nimani topishimiz kerak. Masalan: Akmalda to'qqizta qalam bor edi, u to'rttasini do'stiga berdi. Bu shart. Nechta qalam qoldi? Bu savol.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Masalaning qismlari', color: BLUE },
            { type: 'write', text: 'Shart: 9 ta qalam bor edi, 4 tasini berdi' },
            { type: 'underline', color: GREEN },
            { type: 'write', text: 'Savol: nechta qalam qoldi?', color: RED },
            { type: 'underline', color: RED },
            ...row(9, -2, -7, 1.6, 0.5),
            cross(5, -2, -7, 1.6),
            cross(6, -2, -7, 1.6),
            cross(7, -2, -7, 1.6),
            cross(8, -2, -7, 1.6),
          ],
        },
        {
          say: r`Keyin yechim yozamiz: to'qqiz ayiruv to'rt — besh. Va oxirida javob — albatta so'z bilan: beshta qalam qoldi. Faqat «besh» deyish yetmaydi: besh nima? Olmami, qalammi?`,
          board: [
            { type: 'write', text: r`Yechim: $9 - 4 = 5$` },
            { type: 'write', text: 'Javob: 5 ta qalam qoldi.', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Tekshirib ko'raylik: siz shartni savoldan ajrata olasizmi? Masala: «Savatda o'n ikkita nok bor. Uchtasini yeyishdi. Nechta nok qoldi?» Qaysi gap — savol?`,
          board: [
            { type: 'write', text: '12 ta nok bor. 3 tasini yeyishdi.', color: BLUE },
            { type: 'write', text: 'Nechta nok qoldi?', color: BLUE },
          ],
          check: {
            question:
              '«Savatda 12 ta nok bor. 3 tasini yeyishdi. Nechta nok qoldi?» Qaysi gap — savol?',
            choices: ['Nechta nok qoldi?', 'Savatda 12 ta nok bor.', '3 tasini yeyishdi.'],
            answerIndex: 0,
            explanation: r`Savol — nimani topish kerakligi: «Nechta nok qoldi?». Qolgan ikki gap — shart. Javob: $12-3=9$ ta nok.`,
          },
        },
      ],
    },
    /* 4. choose (method) */
    {
      materialLatex: r`\begin{rule}[amalni tanlash]
O'zimizga savol beramiz: narsalar \textbf{ko'paydimi} yoki \textbf{kamaydimi}?
\begin{itemize}
\item «yana berdi», «qo'shildi», «keldi», «jami», «hammasi» — \textbf{qo'shish};
\item «berdi», «yedi», «ketdi», «sindi», «qoldi» — \textbf{ayirish}.
\end{itemize}
\end{rule}
\begin{rule}[«nechta ko'p?»]
Ikki sonni taqqoslab, «nechta ko'p?» yoki «nechta kam?» deb so'ralsa, \textbf{farqni} topamiz — kattasidan kichigini \textbf{ayiramiz}.
\end{rule}
\begin{example}
Sardorda $13$ ta marka, Lolada $8$ ta marka bor. Sardorda Loladagidan nechta ko'p marka bor?
\end{example}
\begin{solution}
Juft qilib teramiz: $8$ tasining jufti bor, ortiqchasi — farq. $13-8=5$. Javob: $5$ ta ko'p.
\end{solution}`,
      steps: [
        {
          say: r`Endi eng muhim savol: qaysi amal kerak? O'zimizdan so'raymiz: narsalar ko'paydimi yoki kamaydimi? «Yana», «keldi», «jami» degan so'zlar ko'pincha qo'shishni bildiradi. «Berdi», «yedi», «qoldi» — ayirishni.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Ko'paydimi yoki kamaydimi?", color: BLUE },
            { type: 'write', text: "«yana», «keldi», «jami» → qo'shish", color: GREEN },
            { type: 'write', text: '«berdi», «yedi», «qoldi» → ayirish', color: RED },
          ],
        },
        {
          say: r`Yana bitta muhim savol turi bor: «nechta ko'p?». Sardorda o'n uchta marka, Lolada sakkizta. Ularni juft qilib teraman: sakkiztasining jufti bor, beshtasi ortib qoldi. Demak, o'n uch ayiruv sakkiz — besh. Bu yerda qo'shmaymiz, ayiramiz!`,
          board: [
            { type: 'write', text: "Nechta ko'p? — farqni topamiz", color: BLUE },
            ...row(13, 2, -7.2, 1.2),
            ...row(8, 0, -7.2, 1.2),
            { type: 'line', from: [2.4, 3], to: [7.6, 3], color: RED },
            { type: 'write', text: r`$13 - 8 = 5$ ta ko'p`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Qani, siz tanlang. «Hovlida yettita tovuq bor edi. Yana beshta tovuq keldi. Hovlida nechta tovuq bo'ldi?» Tovuqlar ko'paydimi yoki kamaydimi? Qaysi amal kerak?`,
          board: [{ type: 'write', text: '7 ta tovuq, yana 5 ta keldi. Nechta?', color: RED }],
          check: {
            question:
              "«7 ta tovuq bor edi, yana 5 ta tovuq keldi. Nechta bo'ldi?» Qaysi yechim to'g'ri?",
            choices: ['$7 + 5 = 12$', '$7 - 5 = 2$'],
            answerIndex: 0,
            explanation: r`«Yana keldi» — tovuqlar ko'paydi, qo'shamiz: $7+5=12$ ta tovuq.`,
          },
        },
      ],
    },
    /* 5. examples */
    {
      materialLatex: r`\begin{example}
Bekzodda $7$ ta mashinacha bor edi. Unga tug'ilgan kunida yana $5$ ta mashinacha sovg'a qilishdi. Bekzodda nechta mashinacha bo'ldi?
\end{example}
\begin{solution}
«Yana» — ko'paydi, qo'shamiz: $7+5=12$. Javob: $12$ ta mashinacha.
\end{solution}
\begin{example}
Likopchada $15$ ta pechenye bor edi. Bolalar $6$ tasini yeb qo'yishdi. Nechta pechenye qoldi?
\end{example}
\begin{solution}
«Yedi», «qoldi» — kamaydi, ayiramiz: $15-6=9$. Javob: $9$ ta pechenye qoldi.
\end{solution}
\begin{example}
Birinchi tokchada $13$ ta kitob, ikkinchisida $8$ ta kitob bor. Birinchi tokchada nechta ko'p kitob bor?
\end{example}
\begin{solution}
«Nechta ko'p» — farq, ayiramiz: $13-8=5$. Javob: $5$ ta ko'p.
\end{solution}
\begin{example}[«avval nechta edi?»]
Zarina $4$ ta sharni singlisiga berdi. Shundan keyin unda $9$ ta shar qoldi. Zarinada avval nechta shar bo'lgan?
\end{example}
\begin{solution}
Avval bo'lgan sharlar ikki qismga bo'lindi: berilgani va qolgani. Ikkala qismni qo'shamiz: $4+9=13$. Javob: avval $13$ ta shar bo'lgan. Tekshirish: $13-4=9$ ✓.
\end{solution}`,
      steps: [
        {
          say: r`Endi masalalar yechamiz — osondan qiyinga. Birinchisi: Bekzodda yettita mashinacha bor edi, yana beshtasini sovg'a qilishdi. «Yana» — ko'paydi, qo'shamiz. Yetti qo'shuv besh — o'n ikki. Javob: o'n ikkita mashinacha.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) 7 ta mashinacha, yana 5 ta', color: BLUE },
            { type: 'write', text: "«yana» → ko'paydi → qo'shamiz" },
            { type: 'write', text: r`$7 + 5 = 12$` },
            { type: 'write', text: 'Javob: 12 ta mashinacha.', color: GREEN },
            ...row(7, 0, -7, 1.2),
            ...row(5, 0, 2, 1.2),
          ],
        },
        {
          say: r`Ikkinchisi: likopchada o'n beshta pechenye bor edi, bolalar oltitasini yeb qo'yishdi. Yedi — kamaydi, ayiramiz. O'n besh ayiruv olti — to'qqiz. Tekshiramiz: to'qqiz qo'shuv olti — o'n besh. To'g'ri!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '2) 15 ta pechenye, 6 tasini yedi', color: BLUE },
            { type: 'write', text: '«yedi» → kamaydi → ayiramiz' },
            { type: 'write', text: r`$15 - 6 = 9$` },
            { type: 'write', text: r`Tekshirish: $9 + 6 = 15$ ✓` },
            { type: 'write', text: 'Javob: 9 ta pechenye qoldi.', color: GREEN },
          ],
          check: {
            question: '«Daraxtda 12 ta qush bor edi. 5 tasi uchib ketdi.» Nechta qush qoldi?',
            choices: ['$7$', '$17$', '$6$'],
            answerIndex: 0,
            explanation: r`«Uchib ketdi» — qushlar kamaydi, ayiramiz: $12-5=7$. Tekshirish: $7+5=12$ ✓.`,
          },
        },
        {
          say: r`Uchinchisi — taqqoslash. Birinchi tokchada o'n uchta kitob, ikkinchisida sakkizta. Birinchisida nechta ko'p? Ehtiyot bo'ling: «ko'p» so'zi bor, lekin qo'shmaymiz! Farqni topamiz: o'n uch ayiruv sakkiz — besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "3) 13 ta va 8 ta kitob. Nechta ko'p?", color: BLUE },
            { type: 'write', text: "«nechta ko'p» → farq → ayiramiz" },
            { type: 'write', text: r`$13 - 8 = 5$` },
            { type: 'write', text: "Javob: 5 ta ko'p.", color: GREEN },
          ],
          check: {
            question: "Alida 14 ta, Valida 9 ta yong'oq bor. Alida nechta ko'p yong'oq bor?",
            choices: ['$5$', '$23$', '$4$'],
            answerIndex: 0,
            explanation: r`«Nechta ko'p» — farqni topamiz: $14-9=5$. Juft qilib tersak, Alining $5$ ta yong'og'i ortib qoladi.`,
          },
        },
        {
          say: r`To'rtinchisi — ayyor masala! Zarina to'rtta sharni singlisiga berdi va unda to'qqizta qoldi. Avval nechta edi? So'zda «berdi» bor, lekin avval sharlar ko'p bo'lgan-ku! Berilgani va qolganini qo'shamiz: to'rt qo'shuv to'qqiz — o'n uch.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '4) 4 tasini berdi, 9 tasi qoldi', color: BLUE },
            { type: 'write', text: 'Avval nechta edi?', color: RED },
            ...row(9, 1, -7, 1.2),
            ...row(4, 1, 4, 1.2),
            { type: 'line', from: [3.3, 0], to: [3.3, 2], color: RED },
            { type: 'write', text: 'berilgani + qolgani = avvalgi' },
            { type: 'write', text: r`$4 + 9 = 13$` },
            { type: 'write', text: r`Tekshirish: $13 - 4 = 9$ ✓` },
            { type: 'write', text: "Javob: avval 13 ta shar bo'lgan.", color: GREEN },
          ],
        },
      ],
    },
    /* 6. patterns (discover) */
    {
      materialLatex: r`\begin{definition}
Ma'lum \textbf{qoida} bo'yicha tuzilgan sonlar yoki shakllar qatori \textbf{ketma-ketlik} deyiladi.
\end{definition}
\begin{example}[shakllar]
Doira, uchburchak, doira, uchburchak, \dots — ikki shakl navbatlashadi. Keyingisi — doira.
\end{example}
\begin{example}[sonlar]
\[ 2,\ 4,\ 6,\ 8,\ \dots \]
Har safar $2$ qo'shiladi: $4-2=2$, $6-4=2$, $8-6=2$. Keyingi son: $8+2=10$.
\[ 15,\ 12,\ 9,\ \dots \]
Har safar $3$ ayiriladi. Keyingi son: $9-3=6$.
\end{example}
\begin{rule}
Qoidani topish uchun \textbf{qo'shni} sonlarni solishtiramiz va qoida butun qatorda bajarilishini tekshiramiz.
\end{rule}`,
      steps: [
        {
          say: r`Detektivlar faqat masala yechmaydi, ular qonuniyatni ham topadi! Doskaga qarang: doira, uchburchak, doira, uchburchak... Keyingi shakl qaysi? Ha, doira! Ikki shakl navbatma-navbat kelyapti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Qonuniyatni toping!', color: BLUE },
            ...shapes('ctctct', 3),
            { type: 'point', at: [3.8, 3], label: '?' },
            { type: 'write', text: 'Doira, uchburchak... keyingisi — doira', color: GREEN },
          ],
        },
        {
          say: r`Sonlarda ham qonuniyat bo'ladi. Ikki, to'rt, olti, sakkiz. Qo'shni sonlarni solishtiramiz: to'rt ikkidan ikkita ko'p, olti to'rtdan ikkita ko'p. Har safar ikki qo'shilyapti! Demak, keyingisi sakkiz qo'shuv ikki — o'n.`,
          board: [
            { type: 'write', text: r`$2,\ 4,\ 6,\ 8,\ \ ?$`, color: BLUE },
            { type: 'write', text: r`Har safar $+2$` },
            { type: 'write', text: r`$8 + 2 = 10$`, color: GREEN },
          ],
        },
        {
          say: r`Qator kamayishi ham mumkin. O'n besh, o'n ikki, to'qqiz. Bu safar har qadamda uchta kamayyapti. Keyingisi: to'qqiz ayiruv uch — olti. Qoidani butun qatorda tekshiramiz: o'n beshdan uch ayirsak — o'n ikki, ha, to'g'ri.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$15,\ 12,\ 9,\ \ ?$`, color: BLUE },
            { type: 'write', text: r`Har safar $-3$` },
            { type: 'write', text: r`$9 - 3 = 6$`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $15 - 3 = 12$, $12 - 3 = 9$ ✓` },
          ],
        },
        {
          say: r`Endi bo'sh joyni to'ldiring: besh, o'n, bo'sh katak, yigirma. Avval qoidani toping: beshdan o'nga qanday o'tdik? Keyin shu qoidani o'ndan keyin ishlating.`,
          board: [{ type: 'write', text: r`$5,\ 10,\ \square,\ 20$`, color: RED }],
          check: {
            question: r`Bo'sh joyga qaysi son yoziladi: $5,\ 10,\ \square,\ 20$?`,
            choices: ['$15$', '$11$', '$12$'],
            answerIndex: 0,
            explanation: r`Har safar $5$ qo'shiladi: $10+5=15$. Tekshirish: $15+5=20$ ✓.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
«Nechta ko'p?» savolida sonlarni qo'shib yuborish. «Olimda $12$ ta, Botirda $7$ ta qalam. Olimda nechta ko'p?» $12+7=19$ — \emph{noto'g'ri}. Farqni topamiz: $12-7=5$.
\end{remark}
\begin{remark}[2-xato]
Javobni faqat son bilan yozish: «$5$». To'g'risi: «$5$ ta qalam ko'p».
\end{remark}
\begin{remark}[3-xato]
Qoidani faqat birinchi ikki son bo'yicha topish. $1,\ 2,\ 4,\ 7,\ \dots$ da birinchi qadam $+1$, lekin keyin $+2$, $+3$. Farqlar har safar bittaga oshyapti, keyingi qadam $+4$: $7+4=11$, $8$ emas.
\end{remark}`,
      steps: [
        {
          say: r`Endi ehtiyot bo'ladigan joylar. Birinchi xato: Olimda o'n ikkita qalam, Botirda yettita. Olimda nechta ko'p? Ba'zilar «ko'p» so'zini ko'rib, qo'shib yuborishadi — o'n to'qqiz. Yo'q! Farqni topamiz: o'n ikki ayiruv yetti — besh.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "12 ta va 7 ta. Nechta ko'p?", color: BLUE },
            { type: 'write', text: r`$12 + 7 = 19$ ✗`, color: RED },
            { type: 'write', text: r`$12 - 7 = 5$ ✓`, color: GREEN },
            { type: 'write', text: "Javob: 5 ta qalam ko'p.", color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — javobni so'zsiz yozish. «Besh» deb yozsak, besh nima ekani noma'lum. Doim to'liq yozamiz: beshta qalam ko'p. Uchinchi xato qonuniyatda: bir, ikki, to'rt, yetti. Birinchi qadamni ko'rib «har safar bitta qo'shiladi» desak — xato!`,
          board: [
            { type: 'write', text: r`$1,\ 2,\ 4,\ 7,\ \ ?$`, color: BLUE },
            { type: 'write', text: r`«Har safar $+1$» → $8$ ✗`, color: RED },
            { type: 'write', text: r`Qadamlar: $+1,\ +2,\ +3,\ +4$` },
            { type: 'write', text: r`$7 + 4 = 11$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Bu qatorda qadamlar har safar bittaga kattalashyapti: avval bir, keyin ikki, keyin uch. Demak keyingi qadam — to'rt. Qoidani doim butun qatorda tekshiring! Endi bitta savol: siz xatoni topa olasizmi?`,
          board: [
            { type: 'write', text: '«Mohida 15 ta, Dilda 9 ta gul.»', color: BLUE },
            { type: 'write', text: "«Mohida nechta ko'p?»", color: BLUE },
          ],
          check: {
            question: "Mohida 15 ta, Dilda 9 ta gul bor. Mohida nechta ko'p gul bor?",
            choices: ['$6$', '$24$', '$9$'],
            answerIndex: 0,
            explanation: r`«Nechta ko'p» — qo'shmaymiz, farqni topamiz: $15-9=6$. Javob: $6$ ta gul ko'p.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Masalada \textbf{shart} (nima ma'lum) va \textbf{savol} (nimani topish kerak) bor.
\item «Yana», «jami» — qo'shish; «berdi», «yedi», «qoldi» — ayirish.
\item «Nechta ko'p?», «nechta kam?» — farq, ayirish: $13-8=5$.
\item Javobni so'z bilan yozamiz: «$5$ ta ko'p».
\item Ketma-ketlikda qo'shni hadlarni solishtirib qoidani topamiz: $2,\ 4,\ 6,\ 8,\ 10$.
\end{itemize}`,
      steps: [
        {
          say: r`Xulosa qilamiz. Masalada shart va savol bor. Avval savolni o'qiymiz, keyin o'ylaymiz: narsalar ko'paydimi yoki kamaydimi? «Nechta ko'p» savolida esa doim ayiramiz. Javobni so'z bilan yozamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'write', text: 'Shart + savol → yechim → javob' },
            { type: 'write', text: "Ko'paydi → qo'shish", color: GREEN },
            { type: 'write', text: "Kamaydi, nechta ko'p → ayirish", color: RED },
            { type: 'box', color: BLUE },
          ],
        },
        {
          say: r`Qonuniyat topishda qo'shni sonlarni solishtiramiz va qoidani butun qatorda tekshiramiz. Bugun siz haqiqiy detektiv bo'ldingiz! Keyingi darslarda ikki amalli masalalarni ham yecha boshlaymiz.`,
          board: [
            { type: 'write', text: r`$2,\ 4,\ 6,\ 8,\ 10$ — har safar $+2$` },
            { type: 'write', text: 'Qoidani butun qatorda tekshiramiz!', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
  ],
};
