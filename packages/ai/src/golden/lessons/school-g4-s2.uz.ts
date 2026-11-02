import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 4-sinf. Masalalar: tezlik, vaqt, masofa; oddiy tenglamalar; sonning ulushini topish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s2',
  locale: 'uz',
  grade: 4,
  plan: {
    title: 'Masalalar',
    objectives: [
      "Tezlik, vaqt va masofa orasidagi bog'lanishdan foydalanib, harakat masalalarini yecha oladi",
      "Noma'lum qo'shiluvchi, kamayuvchi, ko'paytuvchi va bo'linuvchini topib, oddiy tenglamalarni yecha oladi",
      'Tenglama javobini tekshira oladi',
      "Sonning bir va bir nechta ulushini, ulushi bo'yicha esa sonning o'zini topa oladi",
      "Masala shartini o'qib, qaysi amal kerakligini tanlay oladi",
    ],
    prerequisites: [
      "Ko'p xonali sonlar ustida amallar",
      "Amallar komponentlari: qo'shiluvchi, ko'paytuvchi, bo'linuvchi",
      'Ulush tushunchasi',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: amallar va ulush',
        goal: 'Amallar komponentlari nomlari va sonning ulushini yangilash',
        keyPoints: [
          "25 + 15 = 40: qo'shiluvchilar va yig'indi",
          "6 · 9 = 54: ko'paytuvchilar va ko'paytma",
          "Sonning ulushi: sonni maxrajga bo'lamiz",
        ],
        exampleIdeas: ['12 ning 1/3 qismi = 4', '20 ning 1/4 qismi = 5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: "Uch xil hayotiy savol: yo'l vaqti, o'ylangan son, kitobning qismi",
        keyPoints: [
          "Avtobus 60 km/soat tezlikda 300 km yo'lni necha soatda bosadi?",
          "O'ylangan songa 15 qo'shsak 40 chiqdi — qaysi son?",
          'Kitobning 2/5 qismi 40 bet — kitob necha bet?',
        ],
        exampleIdeas: ['300 : 60', 'x + 15 = 40', '2/5 → 40 bet'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: "Yo'lni soatlab chizamiz",
        goal: "Masofa = tezlik · vaqt ekanini o'quvchi rasmdan payqashi",
        keyPoints: ['Har soatda 60 km — tezlik', '3 soatda 60 + 60 + 60 = 60 · 3 = 180 km'],
        exampleIdeas: ['60 · 3 = 180 km'],
      },
      {
        id: 'speed',
        kind: 'define',
        title: 'Tezlik, vaqt, masofa',
        goal: 'Uchta formula va birliklar haqida qoida',
        keyPoints: [
          "Tezlik — vaqt birligida bosib o'tilgan masofa",
          's = v · t, v = s : t, t = s : v',
          "Birliklar bir xil bo'lishi kerak",
        ],
        exampleIdeas: ['300 : 60 = 5 soat', '240 : 4 = 60 km/soat'],
      },
      {
        id: 'equations',
        kind: 'method',
        title: 'Oddiy tenglamalar',
        goal: "Noma'lum komponentni topish qoidalari va tekshirish",
        keyPoints: [
          "Noma'lum qo'shiluvchi = yig'indi − ma'lum qo'shiluvchi",
          "Noma'lum kamayuvchi = ayirma + ayriluvchi",
          "Noma'lum ko'paytuvchi = ko'paytma : ma'lum ko'paytuvchi",
          "Noma'lum bo'linuvchi = bo'linma · bo'luvchi",
          "Topilgan sonni x o'rniga qo'yib tekshiramiz",
        ],
        exampleIdeas: ['x + 15 = 40 → 25', 'x − 8 = 12 → 20', 'x · 6 = 54 → 9', 'x : 4 = 7 → 28'],
      },
      {
        id: 'fraction',
        kind: 'method',
        title: 'Sonning ulushini topish',
        goal: "Sonning m/n qismini va ulushi bo'yicha sonni topish",
        keyPoints: [
          "m/n qism: n ga bo'lib, m ga ko'paytiramiz",
          "Ulushi bo'yicha son: bitta ulushni topib, maxrajga ko'paytiramiz",
        ],
        exampleIdeas: ['40 ning 3/5 qismi = 24', "2/3 qismi 18 bo'lsa, son 27"],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Zinapoya: masofa → vaqt → tenglama-masala → ulush → uchrashuv → ulushi bo'yicha son",
        keyPoints: [
          'Masofani topish',
          'Vaqtni topish',
          "O'ylangan son masalasi tenglama bilan",
          'Sinfdagi qizlar soni (ulush)',
          'Bir-biriga qarab harakat',
          "Kitob masalasi (ulushi bo'yicha son)",
        ],
        exampleIdeas: [
          '70 · 3 = 210 km',
          '36 : 12 = 3 soat',
          'x : 3 = 12 → 36',
          '32 ning 3/8 qismi = 12',
          '81 : (12 + 15) = 3 soat',
          '2/5 qismi 40 bet → 100 bet',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, to'g'risini topish",
        keyPoints: [
          'x − 8 = 12 da 12 − 8 ni hisoblash',
          "3/5 qismni topishda 3 ga bo'lish",
          'Soat va minutni aralashtirish',
        ],
        exampleIdeas: [
          'x − 8 = 12 → x = 4 ✗',
          '40 ning 3/5 qismi: 40 : 3 ✗',
          '60 km/soat · 30 min = 1800 km ✗',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          "Masofa tezlik bilan vaqtning ko'paytmasiga teng: s = v · t, tezlik va vaqt esa bo'lish orqali topiladi, birliklar bir xil bo'lishi shart.",
          "Tenglamada noma'lum komponentni amallar orasidagi bog'lanish orqali topamiz va javobni x o'rniga qo'yib tekshiramiz.",
          "Sonning m/n qismini topish uchun uni n ga bo'lib, m ga ko'paytiramiz; ulushi bo'yicha sonni topishda esa teskari ish qilamiz.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Amallarning qismlari (komponentlari) nomlarini eslaymiz:
\begin{itemize}
\item $25 + 15 = 40$: $25$ va $15$ — \textbf{qo'shiluvchilar}, $40$ — \textbf{yig'indi};
\item $20 - 8 = 12$: $20$ — \textbf{kamayuvchi}, $8$ — \textbf{ayriluvchi}, $12$ — \textbf{ayirma};
\item $6\cdot 9 = 54$: $6$ va $9$ — \textbf{ko'paytuvchilar}, $54$ — \textbf{ko'paytma};
\item $28 : 4 = 7$: $28$ — \textbf{bo'linuvchi}, $4$ — \textbf{bo'luvchi}, $7$ — \textbf{bo'linma}.
\end{itemize}
Sonning ulushini topish uchun sonni maxrajga bo'lamiz: $12$ ning $\frac{1}{3}$ qismi $12 : 3 = 4$.`,
      steps: [
        {
          say: r`Salom! Bugun biz haqiqiy masala yechuvchilarga aylanamiz: harakat, tenglama va ulush masalalarini yechamiz. Avval amallar qismlarining nomlarini eslaymiz. Qo'shishda — qo'shiluvchilar va yig'indi, ko'paytirishda — ko'paytuvchilar va ko'paytma.`,
          board: [
            { type: 'write', text: 'Amallar qismlari', color: BLUE },
            { type: 'write', text: r`$25 + 15 = 40$: qo'shiluvchilar, yig'indi` },
            { type: 'write', text: r`$20 - 8 = 12$: kamayuvchi, ayriluvchi, ayirma` },
            { type: 'write', text: r`$6\cdot 9 = 54$: ko'paytuvchilar, ko'paytma` },
            { type: 'write', text: r`$28 : 4 = 7$: bo'linuvchi, bo'luvchi, bo'linma` },
          ],
        },
        {
          say: r`Ulushni ham eslaymiz: sonning ulushini topish uchun uni maxrajga bo'lamiz. O'n ikkining uchdan biri — to'rt. Endi siz ayting: yigirmaning to'rtdan bir qismi nechaga teng?`,
          board: [
            { type: 'write', text: r`12 ning $\frac{1}{3}$ qismi $= 12 : 3 = 4$`, color: GREEN },
            { type: 'write', text: r`20 ning $\frac{1}{4}$ qismi $= \ ?$`, color: RED },
          ],
          check: {
            question: r`$20$ ning $\frac{1}{4}$ qismi nechaga teng?`,
            choices: ['$5$', '$4$', '$80$', '$16$'],
            answerIndex: 0,
            explanation: r`Sonni maxrajga bo'lamiz: $20 : 4 = 5$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}[yo'l]
Avtobus $60$ km/soat tezlik bilan yurib, $300$ km yo'lni bosib o'tishi kerak. Yo'lga necha soat ketadi?
\end{example}
\begin{example}[o'ylangan son]
Men bir son o'yladim. Unga $15$ ni qo'shsam, $40$ chiqdi. Qaysi sonni o'yladim?
\end{example}
\begin{example}[kitob]
Aziza kitobning $\frac{2}{5}$ qismini o'qidi — bu $40$ bet. Kitob necha betli?
\end{example}
Bu uch masalani yechish uchun bugun uchta usulni o'rganamiz: \textbf{harakat formulalari}, \textbf{tenglama} va \textbf{sonning ulushi}.`,
      steps: [
        {
          say: r`Uchta qiziq savol. Birinchisi: avtobus soatiga oltmish kilometr yuradi, Samarqandgacha uch yuz kilometr. Yo'lga necha soat ketadi? Ikkinchisi: men bir son o'yladim, unga o'n beshni qo'shsam, qirq chiqdi. Qaysi son?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) 60 km/soat, 300 km. Necha soat?', color: BLUE },
            { type: 'write', text: "2) O'ylangan son + 15 = 40. Son?", color: BLUE },
          ],
        },
        {
          say: r`Uchinchisi: Aziza kitobning beshdan ikki qismini o'qidi — bu qirq bet. Kitob necha betli? Uchala savolga ham dars oxirida javob beramiz. Diqqat bilan kuzatib boring!`,
          board: [
            {
              type: 'write',
              text: r`3) Kitobning $\frac{2}{5}$ qismi — 40 bet. Kitob?`,
              color: BLUE,
            },
            { type: 'write', text: 'Harakat, tenglama, ulush', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Avtobus har soatda $60$ km yo'l bosadi. Bu son avtobusning \textbf{tezligi}: $60$ km/soat.

Yo'lni soatlab chizamiz: $1$-soatda $60$ km, $2$-soatda yana $60$ km, $3$-soatda yana $60$ km. Jami:
\[ 60 + 60 + 60 = 60\cdot 3 = 180 \text{ km}. \]
Demak, bosib o'tilgan masofani topish uchun tezlikni vaqtga ko'paytiramiz.`,
      steps: [
        {
          say: r`Keling, avtobusning yo'lini chizamiz. Bu chiziq — yo'l. Har bir bo'lagi — bir soatda bosilgan yo'l, ya'ni oltmish kilometr. Avtobus uch soat yurdi — uchta bo'lak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Har soatda 60 km', color: BLUE },
            { type: 'line', from: [-6, -3], to: [6, -3] },
            { type: 'line', from: [-6, -3.5], to: [-6, -2.5] },
            { type: 'line', from: [-2, -3.5], to: [-2, -2.5] },
            { type: 'line', from: [2, -3.5], to: [2, -2.5] },
            { type: 'line', from: [6, -3.5], to: [6, -2.5] },
            { type: 'point', at: [-4, -2], label: '60 km' },
            { type: 'point', at: [0, -2], label: '60 km' },
            { type: 'point', at: [4, -2], label: '60 km' },
          ],
        },
        {
          say: r`Jami qancha yo'l? Oltmish qo'shuv oltmish qo'shuv oltmish — bir yuz sakson. Bir xil son uch marta qo'shildi, demak bu oltmish karra uch. Qarang: tezlikni vaqtga ko'paytirdik va masofa chiqdi!`,
          board: [
            { type: 'write', text: r`$60 + 60 + 60 = 60\cdot 3 = 180$ km`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi teskarisini o'ylaymiz. Agar masofa bir yuz sakson kilometr va tezlik oltmish bo'lsa, vaqtni qanday topamiz? Yuz saksonda nechta oltmish bor — uchta. Demak vaqtni topish uchun masofani tezlikka bo'lamiz.`,
          board: [
            { type: 'write', text: r`$180 : 60 = 3$ soat` },
            { type: 'write', text: r`$180 : 3 = 60$ km/soat` },
          ],
        },
      ],
    },
    /* 4. speed (define) */
    {
      materialLatex: r`\begin{definition}
\textbf{Tezlik} — vaqt birligida bosib o'tilgan masofa. $60$ km/soat — bir soatda $60$ km.
\end{definition}
\begin{rule}
Masofa ($s$), tezlik ($v$) va vaqt ($t$) quyidagicha bog'langan:
\[ s = v\cdot t, \qquad v = s : t, \qquad t = s : v. \]
Tezlik, vaqt va masofa birliklari bir-biriga mos bo'lishi kerak (km/soat, soat, km).
\end{rule}
\begin{example}
Avtobus masalasi: $t = s : v = 300 : 60 = 5$ soat.
\end{example}`,
      steps: [
        {
          say: r`Endi qoidani yozamiz. Masofani s harfi bilan, tezlikni v, vaqtni t bilan belgilaymiz. Masofa teng tezlik karra vaqt. Tezlikni topish uchun masofani vaqtga, vaqtni topish uchun masofani tezlikka bo'lamiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Harakat formulalari', color: BLUE },
            { type: 'formula', latex: r`s = v\cdot t` },
            { type: 'formula', latex: r`v = s : t \qquad t = s : v` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi avtobus masalasiga javob beramiz. Uch yuz kilometr, tezlik oltmish. Vaqt — masofani tezlikka bo'lamiz: uch yuz bo'lingan oltmish — besh soat. Birinchi savol hal bo'ldi!`,
          board: [
            { type: 'write', text: r`$t = 300 : 60 = 5$ soat`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz hisoblang. Poyezd to'rt soatda ikki yuz qirq kilometr yo'l bosdi. Uning tezligi qancha? Qaysi formula kerakligini o'ylang.`,
          board: [{ type: 'write', text: r`$s = 240$ km, $t = 4$ soat, $v = \ ?$`, color: RED }],
          check: {
            question: r`Poyezd $4$ soatda $240$ km yo'l bosdi. Uning tezligi qancha?`,
            choices: ['$60$ km/soat', '$960$ km/soat', '$236$ km/soat', '$40$ km/soat'],
            answerIndex: 0,
            explanation: r`$v = s : t = 240 : 4 = 60$ km/soat.`,
          },
        },
      ],
    },
    /* 5. equations (method) */
    {
      materialLatex: r`\begin{definition}
Noma'lum son (odatda $x$) qatnashgan tenglik \textbf{tenglama} deyiladi. Tenglamani yechish — tenglik to'g'ri bo'ladigan $x$ ni topish.
\end{definition}
\begin{rule}[noma'lum komponentni topish]
\begin{itemize}
\item noma'lum qo'shiluvchi $=$ yig'indi $-$ ma'lum qo'shiluvchi: $x + 15 = 40$, $x = 40 - 15 = 25$;
\item noma'lum kamayuvchi $=$ ayirma $+$ ayriluvchi: $x - 8 = 12$, $x = 12 + 8 = 20$;
\item noma'lum ko'paytuvchi $=$ ko'paytma $:$ ma'lum ko'paytuvchi: $x\cdot 6 = 54$, $x = 54 : 6 = 9$;
\item noma'lum bo'linuvchi $=$ bo'linma $\cdot$ bo'luvchi: $x : 4 = 7$, $x = 7\cdot 4 = 28$.
\end{itemize}
\end{rule}
\textbf{Tekshirish:} topilgan sonni $x$ o'rniga qo'yamiz: $25 + 15 = 40$ — to'g'ri.`,
      steps: [
        {
          say: r`Endi ikkinchi savol — o'ylangan son. Uni x deb belgilaymiz: x qo'shuv o'n besh teng qirq. Bu tenglama! Chizmaga qarang: butun lenta qirq, uning bir bo'lagi o'n besh, qolgan bo'lagi — x.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x + 15 = 40$`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [6, -2],
                [-6, -2],
              ],
            },
            { type: 'line', from: [1.5, -4], to: [1.5, -2], color: RED },
            { type: 'point', at: [-2.25, -3], label: 'x' },
            { type: 'point', at: [3.75, -3], label: '15' },
            { type: 'line', from: [-6, -5], to: [6, -5], color: GREEN },
            { type: 'point', at: [0, -5.5], label: '40' },
          ],
        },
        {
          say: r`Qirqdan o'n beshni olib tashlasak, x qoladi: yigirma besh. Bu qoida: noma'lum qo'shiluvchi teng yig'indi minus ma'lum qo'shiluvchi. Tekshiramiz: yigirma besh qo'shuv o'n besh — qirq. To'g'ri!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x = 40 - 15$` },
            { type: 'write', text: r`$x = 25$`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $25 + 15 = 40$ ✓` },
          ],
        },
        {
          say: r`Boshqa tenglamalar ham shunday yechiladi. Noma'lum kamayuvchini topish uchun ayirmaga ayriluvchini qo'shamiz. Noma'lum ko'paytuvchini topish uchun ko'paytmani bo'lamiz. Noma'lum bo'linuvchi — bo'linma karra bo'luvchi.`,
          board: [
            { type: 'write', text: r`$x - 8 = 12$, $\ x = 12 + 8 = 20$` },
            { type: 'write', text: r`$x\cdot 6 = 54$, $\ x = 54 : 6 = 9$` },
            { type: 'write', text: r`$x : 4 = 7$, $\ x = 7\cdot 4 = 28$` },
            { type: 'write', text: 'Doim tekshiramiz!', color: RED },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Qani, sinab ko'raylik. x karra yetti teng ellik olti. Noma'lum ko'paytuvchini qanday topamiz? Javobni topib, tekshirishni ham unutmang.`,
          board: [{ type: 'write', text: r`$x\cdot 7 = 56$, $\ x = \ ?$`, color: RED }],
          check: {
            question: r`$x\cdot 7 = 56$ tenglamani yeching.`,
            choices: ['$8$', '$49$', '$63$', '$392$'],
            answerIndex: 0,
            explanation: r`Noma'lum ko'paytuvchi $=$ ko'paytma $:$ ma'lum ko'paytuvchi: $x = 56 : 7 = 8$. Tekshirish: $8\cdot 7 = 56$.`,
          },
        },
      ],
    },
    /* 6. fraction (method) */
    {
      materialLatex: r`\begin{rule}[sonning qismini topish]
Sonning $\frac{m}{n}$ qismini topish uchun sonni $n$ ga bo'lib, natijani $m$ ga ko'paytiramiz:
\[ 40 \text{ ning } \frac{3}{5} \text{ qismi} = 40 : 5\cdot 3 = 8\cdot 3 = 24. \]
\end{rule}
\begin{rule}[ulushi bo'yicha sonni topish]
Agar sonning $\frac{m}{n}$ qismi ma'lum bo'lsa, avval bitta ulushni topamiz (ma'lum sonni $m$ ga bo'lamiz), keyin uni $n$ ga ko'paytiramiz.
\end{rule}
\begin{example}
Sonning $\frac{2}{3}$ qismi $18$ ga teng. Sonni toping.
\end{example}
\begin{solution}
Bitta ulush ($\frac{1}{3}$): $18 : 2 = 9$. Butun son: $9\cdot 3 = 27$.
\end{solution}`,
      steps: [
        {
          say: r`Endi ulushlar. Qirqning beshdan uch qismini topamiz. Qirqni lenta deb chizamiz va beshta teng bo'lakka bo'lamiz. Bitta bo'lak — qirq bo'lingan besh, sakkiz. Bizga uchta bo'lak kerak: sakkiz karra uch — yigirma to'rt.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`40 ning $\frac{3}{5}$ qismi`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-5, -4],
                [5, -4],
                [5, -2],
                [-5, -2],
              ],
            },
            { type: 'line', from: [-3, -4], to: [-3, -2] },
            { type: 'line', from: [-1, -4], to: [-1, -2] },
            { type: 'line', from: [1, -4], to: [1, -2] },
            { type: 'line', from: [3, -4], to: [3, -2] },
            { type: 'line', from: [-5, -4.4], to: [1, -4.4], color: RED },
            { type: 'write', text: r`$40 : 5 = 8$, $\ 8\cdot 3 = 24$`, color: GREEN },
          ],
        },
        {
          say: r`Teskari masala: sonning uchdan ikki qismi o'n sakkiz. Son nechaga teng? Ikki bo'lak o'n sakkiz bo'lsa, bitta bo'lak — to'qqiz. Butun son uchta bo'lak: to'qqiz karra uch — yigirma yetti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$\frac{2}{3}$ qismi $= 18$. Son $= \ ?$`, color: BLUE },
            { type: 'write', text: r`Bitta ulush: $18 : 2 = 9$` },
            { type: 'write', text: r`Son: $9\cdot 3 = 27$`, color: GREEN },
            { type: 'write', text: "Qism: maxrajga bo'lamiz, suratga ko'paytiramiz", color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Endi siz hisoblang: o'ttizning uchdan ikki qismi qancha? Avval maxrajga bo'ling, keyin suratga ko'paytiring.`,
          board: [{ type: 'write', text: r`30 ning $\frac{2}{3}$ qismi $= \ ?$`, color: RED }],
          check: {
            question: r`$30$ ning $\frac{2}{3}$ qismi nechaga teng?`,
            choices: ['$20$', '$15$', '$10$', '$45$'],
            answerIndex: 0,
            explanation: r`$30 : 3 = 10$ — bitta ulush, $10\cdot 2 = 20$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}
Mashina $70$ km/soat tezlikda $3$ soat yurdi. U qancha yo'l bosdi?
\end{example}
\begin{solution}
$s = v\cdot t = 70\cdot 3 = 210$ km.
\end{solution}
\begin{example}
Velosipedchi $12$ km/soat tezlikda $36$ km yo'l bosdi. U necha soat yurdi?
\end{example}
\begin{solution}
$t = s : v = 36 : 12 = 3$ soat.
\end{solution}
\begin{example}[o'ylangan son]
O'ylangan sonni $3$ ga bo'lsak, $12$ chiqadi. Qaysi son o'ylangan?
\end{example}
\begin{solution}
$x : 3 = 12$, $\ x = 12\cdot 3 = 36$. Tekshirish: $36 : 3 = 12$.
\end{solution}
\begin{example}[sinf]
Sinfda $32$ nafar o'quvchi bor, ularning $\frac{3}{8}$ qismi qizlar. Sinfda nechta qiz va nechta o'g'il bola bor?
\end{example}
\begin{solution}
Qizlar: $32 : 8\cdot 3 = 4\cdot 3 = 12$. O'g'il bolalar: $32 - 12 = 20$.
\end{solution}
\begin{example}[uchrashuv]
Oralaridagi masofa $81$ km bo'lgan ikki qishloqdan bir vaqtda bir-biriga qarab ikki velosipedchi yo'lga chiqdi. Birinchisining tezligi $12$ km/soat, ikkinchisiniki $15$ km/soat. Ular necha soatdan keyin uchrashadi?
\end{example}
\begin{solution}
Har soatda ular $12 + 15 = 27$ km ga yaqinlashadi. Vaqt: $81 : 27 = 3$ soat. Tekshirish: $12\cdot 3 + 15\cdot 3 = 36 + 45 = 81$ km.
\end{solution}
\begin{example}[kitob]
Aziza kitobning $\frac{2}{5}$ qismini o'qidi — bu $40$ bet. Kitob necha betli?
\end{example}
\begin{solution}
Bitta ulush ($\frac{1}{5}$): $40 : 2 = 20$ bet. Butun kitob: $20\cdot 5 = 100$ bet.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: mashina soatiga yetmish kilometr tezlikda uch soat yurdi. Masofa — tezlik karra vaqt: yetmish karra uch, ikki yuz o'n kilometr. Ikkinchisi: velosipedchi o'n ikki tezlikda o'ttiz olti kilometr yurdi — vaqt o'ttiz olti bo'lingan o'n ikki, uch soat.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $v = 70$ km/soat, $t = 3$ soat`, color: BLUE },
            { type: 'write', text: r`$s = 70\cdot 3 = 210$ km`, color: GREEN },
            { type: 'write', text: r`2) $v = 12$ km/soat, $s = 36$ km`, color: BLUE },
            { type: 'write', text: r`$t = 36 : 12 = 3$ soat`, color: GREEN },
          ],
          check: {
            question: r`Piyoda $5$ km/soat tezlikda $4$ soat yurdi. U qancha yo'l bosdi?`,
            choices: ['$20$ km', '$9$ km', '$1$ km', '$54$ km'],
            answerIndex: 0,
            explanation: r`$s = v\cdot t = 5\cdot 4 = 20$ km.`,
          },
        },
        {
          say: r`Uchinchisi — o'ylangan son: uni uchga bo'lsak, o'n ikki chiqadi. Tenglama tuzamiz: x bo'lingan uch teng o'n ikki. Noma'lum bo'linuvchi — bo'linma karra bo'luvchi: o'n ikki karra uch, o'ttiz olti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) $x : 3 = 12$`, color: BLUE },
            { type: 'write', text: r`$x = 12\cdot 3 = 36$`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $36 : 3 = 12$ ✓` },
          ],
        },
        {
          say: r`To'rtinchisi — sinf. O'ttiz ikki o'quvchining sakkizdan uch qismi qizlar. Avval sakkizga bo'lamiz — to'rt, keyin uchga ko'paytiramiz — o'n ikki qiz. Qolganlari o'g'il bolalar: o'ttiz ikki minus o'n ikki — yigirma.`,
          board: [
            { type: 'write', text: r`4) 32 o'quvchi, $\frac{3}{8}$ qismi qizlar`, color: BLUE },
            { type: 'write', text: r`Qizlar: $32 : 8\cdot 3 = 4\cdot 3 = 12$` },
            { type: 'write', text: r`O'g'illar: $32 - 12 = 20$`, color: GREEN },
          ],
        },
        {
          say: r`Beshinchisi qiyinroq — uchrashuv. Ikki qishloq orasi sakson bir kilometr, ikki velosipedchi bir-biriga qarab yo'lga chiqdi. Biri soatiga o'n ikki, ikkinchisi o'n besh kilometr yuradi. Qarang: har soatda ular orasidagi masofa o'n ikki qo'shuv o'n besh, ya'ni yigirma yetti kilometrga qisqaradi!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '5) 81 km, 12 km/soat va 15 km/soat', color: BLUE },
            { type: 'line', from: [-6, -3], to: [6, -3] },
            { type: 'point', at: [-6, -3], label: 'A' },
            { type: 'point', at: [6, -3], label: 'B' },
            { type: 'point', at: [-0.67, -3], label: 'C' },
            { type: 'line', from: [-6, -4], to: [-0.67, -4], color: BLUE },
            { type: 'line', from: [-0.67, -5], to: [6, -5], color: RED },
            { type: 'write', text: r`Har soatda: $12 + 15 = 27$ km` },
          ],
        },
        {
          say: r`Sakson birda nechta yigirma yetti bor? Uchta! Demak ular uch soatdan keyin uchrashadi. Tekshiramiz: birinchisi o'ttiz olti, ikkinchisi qirq besh kilometr yuradi — jami sakson bir.`,
          board: [
            { type: 'write', text: r`$t = 81 : 27 = 3$ soat`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $36 + 45 = 81$ km ✓` },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Va oxirgisi — darsning boshidagi kitob savoli. Kitobning beshdan ikki qismi qirq bet. Ikki ulush qirq bo'lsa, bitta ulush — yigirma bet. Butun kitob — besh ulush: yigirma karra besh, yuz bet. Endi o'zingiz shunday masala yeching!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`6) $\frac{2}{5}$ qismi — 40 bet. Kitob?`, color: BLUE },
            { type: 'write', text: r`Bitta ulush: $40 : 2 = 20$ bet` },
            { type: 'write', text: r`Kitob: $20\cdot 5 = 100$ bet`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`Sonning $\frac{3}{4}$ qismi $27$ ga teng. Sonni toping.`,
            choices: ['$36$', '$20$', '$9$', '$108$'],
            answerIndex: 0,
            explanation: r`Bitta ulush: $27 : 3 = 9$. Butun son: $9\cdot 4 = 36$. Tekshirish: $36 : 4\cdot 3 = 27$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
$x - 8 = 12$ da $x = 12 - 8 = 4$ \emph{noto'g'ri}. Tekshiramiz: $4 - 8$ — bu $12$ emas! Noma'lum kamayuvchi $=$ ayirma $+$ ayriluvchi: $x = 12 + 8 = 20$.
\end{remark}
\begin{remark}[2-xato]
$40$ ning $\frac{3}{5}$ qismini topishda $40$ ni $3$ ga bo'lish \emph{noto'g'ri}. Maxrajga bo'lib, suratga ko'paytiramiz: $40 : 5\cdot 3 = 24$.
\end{remark}
\begin{remark}[3-xato]
Birliklarni aralashtirish: $60$ km/soat tezlikda $30$ minut yurgan mashina $60\cdot 30 = 1800$ km yurdi — \emph{noto'g'ri}. $30$ minut — yarim soat, shuning uchun mashina $60 : 2 = 30$ km yuradi.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: x minus sakkiz teng o'n ikki tenglamada o'n ikkidan sakkizni ayirib, to'rt deyish. Tekshiramiz: to'rtdan sakkizni ayirib bo'lmaydi-ku! To'g'risi: o'n ikki qo'shuv sakkiz — yigirma.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x - 8 = 12$, $\ x = 12 - 8 = 4$ ✗`, color: RED },
            { type: 'write', text: r`$x = 12 + 8 = 20$ ✓`, color: GREEN },
            { type: 'write', text: r`Tekshirish: $20 - 8 = 12$` },
          ],
        },
        {
          say: r`Ikkinchi xato: qirqning beshdan uch qismini topishda qirqni uchga bo'lish. Qirq uchga bo'linmaydi ham! Esda tuting: maxrajga bo'lamiz, suratga ko'paytiramiz — yigirma to'rt.`,
          board: [
            { type: 'write', text: r`40 ning $\frac{3}{5}$ qismi: $40 : 3$ ✗`, color: RED },
            { type: 'write', text: r`$40 : 5\cdot 3 = 24$ ✓`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato: soat va minutni aralashtirish. Mashina oltmish kilometr tezlikda o'ttiz minut yurdi, deb oltmishni o'ttizga ko'paytirishadi — bir ming sakkiz yuz kilometr! O'ttiz minut — yarim soat, demak o'ttiz kilometr. Qani, siz ham sinab ko'ring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$60\cdot 30 = 1800$ km ✗`, color: RED },
            { type: 'write', text: r`30 min = yarim soat: $60 : 2 = 30$ km ✓`, color: GREEN },
            { type: 'write', text: 'Avval birliklarni bir xil qiling!', color: RED },
          ],
          check: {
            question: r`Avtobus $80$ km/soat tezlikda $15$ minut yurdi. U qancha yo'l bosdi? ($15$ minut — chorak soat.)`,
            choices: ['$20$ km', '$1200$ km', '$95$ km', '$65$ km'],
            answerIndex: 0,
            explanation: r`$15$ minut — soatning $\frac{1}{4}$ qismi. Bir soatda $80$ km, chorak soatda $80 : 4 = 20$ km.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Harakat: $s = v\cdot t$, $\ v = s : t$, $\ t = s : v$; birliklar bir xil bo'lishi kerak. Bir-biriga qarab harakatda tezliklar qo'shiladi.
\item Tenglama: noma'lum komponentni amallar orasidagi bog'lanishdan topamiz va albatta tekshiramiz.
\item Sonning $\frac{m}{n}$ qismi: $n$ ga bo'lib, $m$ ga ko'paytiramiz. Ulushi bo'yicha son: $m$ ga bo'lib, $n$ ga ko'paytiramiz.
\end{itemize}
\textbf{Keyingi mavzular:} kasrlar bilan amallar, murakkabroq harakat masalalari, tenglamalar bilan masala yechish.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Masofa — tezlik karra vaqt, qolgan ikkitasi bo'lish bilan topiladi. Tenglamada noma'lumni amallar bog'lanishidan topamiz va tekshiramiz. Sonning qismini topish uchun maxrajga bo'lib, suratga ko'paytiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`s = v\cdot t` },
            { type: 'write', text: r`$x + 15 = 40$, $\ x = 25$` },
            { type: 'write', text: r`40 ning $\frac{3}{5}$ qismi $= 40 : 5\cdot 3 = 24$` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Dars boshidagi uchala savolga javob berdik: avtobus besh soatda yetadi, o'ylangan son yigirma besh, kitob esa yuz betli. Endi siz ham haqiqiy masala yechuvchisiz. Barakalla, ajoyib ishladingiz!`,
          board: [
            { type: 'write', text: '5 soat, 25, 100 bet', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
  ],
};
