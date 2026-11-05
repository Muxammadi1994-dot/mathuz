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
/** a magnified ruler 0..2 cm: 1 mm = 0.6 grid units */
const ruler: A[] = [
  rect(-6.5, -1, 6.5, 1.2),
  ...range(0, 21).map(
    (k): A => ({
      type: 'line',
      from: [-6 + 0.6 * k, 1.2],
      to: [-6 + 0.6 * k, k % 10 === 0 ? 0 : k % 5 === 0 ? 0.4 : 0.6],
    }),
  ),
  { type: 'point', at: [-6, -2.8], label: '0' },
  { type: 'point', at: [0, -2.8], label: '1 sm' },
  { type: 'point', at: [6, -2.8], label: '2 sm' },
];
/** a balance scale: 1 kg on the left pan, 500 g + 500 g on the right pan */
const scale: A[] = [
  {
    type: 'polygon',
    points: [
      [-1.5, -5],
      [1.5, -5],
      [0, -3.5],
    ],
  },
  { type: 'line', from: [0, -3.5], to: [0, 1.5] },
  { type: 'line', from: [-5, 1.5], to: [5, 1.5] },
  { type: 'line', from: [-5, 1.5], to: [-6.5, -1] },
  { type: 'line', from: [-5, 1.5], to: [-3.5, -1] },
  { type: 'line', from: [-7, -1], to: [-3, -1] },
  { type: 'line', from: [5, 1.5], to: [3.5, -1] },
  { type: 'line', from: [5, 1.5], to: [6.5, -1] },
  { type: 'line', from: [3, -1], to: [7, -1] },
  rect(-6, -1, -4, 0.4),
  { type: 'point', at: [-5.8, -2.6], label: '1 kg' },
  rect(3.4, -1, 4.8, 0),
  rect(5.2, -1, 6.6, 0),
  { type: 'point', at: [2.6, -2.6], label: '500 g × 2' },
];

/** 3-sinf. Tushuncha darsi: uzunlik, massa va sig'im birliklari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g3-s3',
  conceptId: 'g3-units',
  locale: 'uz',
  grade: 3,
  plan: {
    title: "Uzunlik, massa va sig'im birliklari",
    objectives: [
      "Uzunlik (mm, sm, dm, m, km), massa (g, kg) va sig'im (l) birliklarini biladi",
      "Birliklar orasidagi bog'lanishlarni ayta oladi: 1 m = 100 sm, 1 kg = 1000 g, 1 km = 1000 m",
      "Kattaroq birlikdan kichigiga o'tishda ko'paytiradi, kichigidan kattasiga — bo'ladi",
      "Har xil birlikda berilgan kattaliklarni bir xil birlikka keltirib taqqoslaydi va qo'shadi",
      'Narsa uchun mos birlikni tanlay oladi',
    ],
    prerequisites: [
      "Chizg'ich bilan o'lchash, 1 dm = 10 sm",
      "10, 100, 1000 ga ko'paytirish va bo'lish",
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: santimetr va detsimetr',
        goal: "Chizg'ich va 1 dm = 10 sm bog'lanishini yangilash",
        keyPoints: ['1 dm = 10 sm', 'Daftar katagi — 5 mm'],
        exampleIdeas: ['1 dm = ? sm'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Bozordagi bahs',
        goal: "Har xil birliklardagi kattaliklarni solishtirish muammosini ko'rsatish",
        keyPoints: ['2 kg va 1500 g — qaysi og‘ir?', '1500 > 2, lekin…'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Birliklar zinapoyasi',
        goal: "Chizg'ichda millimetrni ko'rish, metr va kilogrammni kichik birliklardan yig'ish",
        keyPoints: ['1 sm = 10 mm', '1 m = 10 dm = 100 sm', '1 kg = 500 g + 500 g = 1000 g'],
        exampleIdeas: ['1 m = 100 sm'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Jadval va almashtirish qoidasi',
        goal: "Birliklar jadvali va nega kattadan kichikka o'tishda ko'paytiramiz",
        keyPoints: [
          '1 km = 1000 m, 1 m = 100 sm, 1 sm = 10 mm',
          '1 kg = 1000 g; 1 l',
          "Katta → kichik: ko'paytiramiz; kichik → katta: bo'lamiz",
          '3 m 25 sm = 325 sm',
        ],
        exampleIdeas: ['4 kg = 4000 g'],
      },
      {
        id: 'method',
        kind: 'method',
        title: "Taqqoslash, qo'shish, ayirish",
        goal: 'Avval bir xil birlikka keltirib, keyin amal bajarish',
        keyPoints: [
          '2 kg = 2000 g > 1500 g',
          '1 kg − 300 g = 700 g',
          '2 m 40 sm + 1 m 70 sm = 4 m 10 sm',
        ],
        exampleIdeas: ['1 m − 35 sm = 65 sm'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: "Birlik tanlash → km va m → un → choynak → lenta bo'laklari",
        keyPoints: [
          'Qalam uzunligi',
          '3 km va 2900 m',
          '1 kg dan 2 · 250 g',
          '6 l, choynak 2 l',
          '2 m lenta, 25 sm',
        ],
        exampleIdeas: ['sm', '3 km', '500 g', '3 marta', '8 bo‘lak'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Noto'g'ri ko'paytuvchi, birliksiz taqqoslash, murakkab yozuvni noto'g'ri almashtirish",
        keyPoints: ['1 m = 10 sm ✗', '1500 g > 2 kg ✗', '2 m 5 sm = 25 sm ✗'],
        exampleIdeas: ['To‘g‘ri yozuvni tanlash'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Jadvalni va qoidani jamlash',
        keyPoints: ['Jadval', "Katta → kichik: ko'paytir", 'Avval bir xil birlik'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Kesma uzunligini chizg'ich bilan santimetrlarda o'lchaymiz. $10$ santimetr — $1$ \textbf{detsimetr}: $\ 1 \text{ dm} = 10 \text{ sm}$. Daftardagi bitta katakning tomoni — yarim santimetr.`,
      steps: [
        {
          say: r`Salom, do'stim! Bugun o'lchov birliklari bilan do'stlashamiz. Avval eslaylik: chizg'ichdagi katta chiziqlar orasi — bir santimetr. O'nta santimetr birga — bir detsimetr. Kaftingizning kengligi taxminan bir detsimetr.`,
          board: [
            { type: 'write', text: r`$1 \text{ dm} = 10 \text{ sm}$`, color: GREEN },
            rect(-7, -1, 7, 1),
            ...range(0, 11).map(
              (k): A => ({ type: 'line', from: [-6.5 + 1.3 * k, 1], to: [-6.5 + 1.3 * k, 0.2] }),
            ),
            { type: 'point', at: [-6.5, -2.6], label: '0' },
            { type: 'point', at: [6.5, -2.6], label: '10 sm = 1 dm' },
          ],
        },
        {
          say: r`Biz uzunlikni o'lchaymiz, lekin hayotda boshqa narsalarni ham o'lchaymiz: qovun qancha og'ir — bu massa, chelakka qancha suv sig'adi — bu sig'im. Har birining o'z birliklari bor. Bugun ularning hammasini bir tartibga keltiramiz.`,
          board: [
            { type: 'write', text: 'Uzunlik: mm, sm, dm, m, km', color: BLUE },
            { type: 'write', text: 'Massa: g, kg', color: BLUE },
            { type: 'write', text: "Sig'im: l (litr)", color: BLUE },
          ],
        },
        {
          say: r`Qani, eslaylik: bir detsimetrda necha santimetr bor?`,
          board: [{ type: 'write', text: r`$1 \text{ dm} = \ ? \text{ sm}$`, color: RED }],
          check: {
            question: 'Bir detsimetrda necha santimetr bor?',
            choices: ['$10$', '$100$', '$1$', '$1000$'],
            answerIndex: 0,
            explanation: r`$1 \text{ dm} = 10 \text{ sm}$. ($100$ sm — bu $1$ metr; $1000$ — bu $1$ km dagi metrlar yoki $1$ kg dagi grammlar.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Bozorda Sardor $2$ kg olma, Dilnoza esa $1500$ g olma oldi. Dilnoza: «Mening sonim katta, demak menda ko'p!» — dedi. U haqmi?
\end{example}
Sonlarni taqqoslashdan oldin ular \emph{bir xil birlikda} ekanini tekshirish kerak.`,
      steps: [
        {
          say: r`Bozorda bahs bo'ldi. Sardor ikki kilogramm olma oldi, Dilnoza esa bir ming besh yuz gramm. Dilnoza: «Bir ming besh yuz ikkidan ko'p-ku, demak mening olmam og'irroq!» — dedi. Siz nima deysiz?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Sardor: $2$ kg, $\quad$ Dilnoza: $1500$ g`, color: BLUE },
            { type: 'write', text: r`$1500 > 2$ — demak, Dilnozada ko'pmi?`, color: RED },
          ],
        },
        {
          say: r`Kilogramm va gramm — har xil «o'lchagichlar». Bu xuddi «ikki qop» va «bir ming besh yuz dona» ni solishtirishga o'xshaydi. Avval ikkalasini bir xil birlikka keltirish kerak. Buni qanday qilishni bugun o'rganamiz — keyin bahsni hal qilamiz.`,
          board: [
            { type: 'write', text: 'Avval — bir xil birlik!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`\begin{itemize}
\item Chizg'ichda har bir santimetr $10$ ta mayda bo'lakka bo'lingan — \textbf{millimetr}: $1 \text{ sm} = 10 \text{ mm}$.
\item Metrli lentada $10$ ta detsimetr yoki $100$ ta santimetr bor: $1 \text{ m} = 10 \text{ dm} = 100 \text{ sm}$.
\item Tarozida $1$ kg toshni ikkita $500$ g li tosh muvozanatlaydi: $1 \text{ kg} = 1000 \text{ g}$.
\end{itemize}`,
      steps: [
        {
          say: r`Chizg'ichga lupa bilan qaraymiz. Har bir santimetr o'nta mayda bo'lakka bo'lingan. Bunday bo'lak — millimetr, eng kichik birligimiz. Chumolining uzunligi bir necha millimetr. Bir santimetrda o'n millimetr.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1 \text{ sm} = 10 \text{ mm}$`, color: GREEN },
            ...ruler,
          ],
        },
        {
          say: r`Endi katta birliklar. Metr — katta qadamingizdek. Metrli lentada o'nta detsimetr, ya'ni yuzta santimetr bor. Massada ham shunday: tarozining bir pallasida bir kilogrammli tosh, ikkinchisida ikkita besh yuz grammli tosh — tarozi teng turibdi! Demak, bir kilogramm — ming gramm.`,
          board: [
            { type: 'write', text: r`$1 \text{ m} = 10 \text{ dm} = 100 \text{ sm}$`, color: BLUE },
            {
              type: 'write',
              text: r`$1 \text{ kg} = 500 \text{ g} + 500 \text{ g} = 1000 \text{ g}$`,
              color: GREEN,
            },
            ...scale,
          ],
        },
        {
          say: r`Endi siz: bir metrda necha santimetr bor? Bir metrda o'nta detsimetr, har birida o'nta santimetr.`,
          board: [{ type: 'write', text: r`$1 \text{ m} = \ ? \text{ sm}$`, color: RED }],
          check: {
            question: 'Bir metrda necha santimetr bor?',
            choices: ['$100$', '$10$', '$1000$', '$110$'],
            answerIndex: 0,
            explanation: r`$1 \text{ m} = 10 \text{ dm}$, har bir dm da $10$ sm: $10 \cdot 10 = 100$ sm. ($10$ — metrdagi detsimetrlar; $1000$ — metrdagi millimetrlar; $110 = 100 + 10$.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{center}
\begin{tabular}{ll}
Uzunlik: & $1 \text{ km} = 1000 \text{ m}$, $\ 1 \text{ m} = 10 \text{ dm} = 100 \text{ sm}$, $\ 1 \text{ dm} = 10 \text{ sm}$, $\ 1 \text{ sm} = 10 \text{ mm}$ \\
Massa: & $1 \text{ kg} = 1000 \text{ g}$ \\
Sig'im: & $1$ litr ($1$ l) — katta sut paketi
\end{tabular}
\end{center}
\begin{rule}
Kattaroq birlikdan kichigiga o'tishda \textbf{ko'paytiramiz}: $\ 4 \text{ kg} = 4 \cdot 1000 = 4000 \text{ g}$. Kichigidan kattasiga o'tishda \textbf{bo'lamiz}: $\ 300 \text{ sm} = 300 : 100 = 3 \text{ m}$.
\end{rule}
\textbf{Nega ko'paytiramiz?} Birlik kichik bo'lsa, u kattalikka ko'p marta «sig'adi»: $1$ metrga $100$ ta santimetr joylashadi, $4$ metrga esa $4 \cdot 100 = 400$ ta.

Murakkab yozuv: $\ 3 \text{ m } 25 \text{ sm} = 300 \text{ sm} + 25 \text{ sm} = 325 \text{ sm}$.`,
      steps: [
        {
          say: r`Endi hammasini bitta jadvalga yig'amiz. Uzunlik: bir kilometr — ming metr, bir metr — yuz santimetr, bir detsimetr — o'n santimetr, bir santimetr — o'n millimetr. Massa: bir kilogramm — ming gramm. Sig'im: litr — katta sut paketidek.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$1 \text{ km} = 1000 \text{ m}$`, color: BLUE },
            { type: 'write', text: r`$1 \text{ m} = 10 \text{ dm} = 100 \text{ sm}$`, color: BLUE },
            {
              type: 'write',
              text: r`$1 \text{ dm} = 10 \text{ sm}$, $\ 1 \text{ sm} = 10 \text{ mm}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$1 \text{ kg} = 1000 \text{ g}$`, color: GREEN },
            { type: 'write', text: r`Sig'im: $1$ l (litr)`, color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Qoida. Kattaroq birlikdan kichigiga o'tsak, ko'paytiramiz. To'rt kilogramm — to'rt karra ming, to'rt ming gramm. Nega ko'paytiramiz? Kichik birlik kattasiga ko'p marta sig'adi: bir metrga yuzta santimetr, to'rt metrga — to'rt yuzta. Teskarisi: kichikdan kattaga o'tsak, bo'lamiz: uch yuz santimetr — uch metr.`,
          board: [
            { type: 'write', text: "Katta → kichik: ko'paytiramiz", color: RED },
            { type: 'write', text: r`$4 \text{ kg} = 4 \cdot 1000 = 4000 \text{ g}$` },
            { type: 'write', text: "Kichik → katta: bo'lamiz", color: RED },
            { type: 'write', text: r`$300 \text{ sm} = 300 : 100 = 3 \text{ m}$` },
          ],
        },
        {
          say: r`Ba'zan kattalik ikki birlikda yoziladi: uch metr yigirma besh santimetr. Uni bitta birlikka keltiramiz: uch metr — uch yuz santimetr, yana yigirma besh — uch yuz yigirma besh santimetr. Sizning bo'yingizni ham shunday yozish mumkin: bir metr o'ttiz santimetr — bir yuz o'ttiz santimetr.`,
          board: [
            {
              type: 'write',
              text: r`$3 \text{ m } 25 \text{ sm} = 300 + 25 = 325 \text{ sm}$`,
              color: GREEN,
            },
            { type: 'underline', color: GREEN },
            { type: 'write', text: r`$1 \text{ m } 30 \text{ sm} = 130 \text{ sm}$` },
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Tarvuzning massasi to'rt kilogramm. Bu necha gramm?`,
          board: [{ type: 'write', text: r`$4 \text{ kg} = \ ? \text{ g}$`, color: RED }],
          check: {
            question: r`$4$ kg necha gramm?`,
            choices: ['$4000$ g', '$400$ g', '$40$ g', '$1004$ g'],
            answerIndex: 0,
            explanation: r`$1 \text{ kg} = 1000 \text{ g}$, katta birlikdan kichigiga — ko'paytiramiz: $4 \cdot 1000 = 4000$ g. ($400$ va $40$ — noto'g'ri ko'paytuvchi; $1004 = 1000 + 4$.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}
Taqqoslash, qo'shish yoki ayirishdan oldin kattaliklarni \textbf{bir xil birlikka} keltiramiz.
\end{rule}
\begin{itemize}
\item $2 \text{ kg}$ va $1500 \text{ g}$: $\ 2 \text{ kg} = 2000 \text{ g} > 1500 \text{ g}$. Sardorning olmasi og'irroq.
\item $1 \text{ kg} - 300 \text{ g} = 1000 \text{ g} - 300 \text{ g} = 700 \text{ g}$.
\item $2 \text{ m } 40 \text{ sm} + 1 \text{ m } 70 \text{ sm} = 3 \text{ m } 110 \text{ sm} = 4 \text{ m } 10 \text{ sm}$ (chunki $110 \text{ sm} = 1 \text{ m } 10 \text{ sm}$).
\end{itemize}`,
      steps: [
        {
          say: r`Endi bozordagi bahsni hal qilamiz. Ikki kilogramm — bu ikki ming gramm. Ikki ming bir ming besh yuzdan katta. Demak, Sardorning olmasi og'irroq! Dilnoza sonlarni to'g'ri solishtirdi, lekin birliklarni unutdi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$2 \text{ kg} = 2000 \text{ g}$`, color: BLUE },
            { type: 'write', text: r`$2000 \text{ g} > 1500 \text{ g}$`, color: GREEN },
            { type: 'write', text: "Sardorniki og'irroq!", color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Qo'shish va ayirishda ham shunday. Bir kilogramm undan uch yuz gramm ishlatildi: ming gramm ayiruv uch yuz — yetti yuz gramm qoldi. Ikki metr qirq santimetr qo'shuv bir metr yetmish santimetr: metrlar — uch, santimetrlar — bir yuz o'n. Bir yuz o'n santimetr — bu bir metr o'n santimetr. Jami — to'rt metr o'n santimetr.`,
          board: [
            { type: 'write', text: r`$1 \text{ kg} - 300 \text{ g} = 1000 - 300 = 700 \text{ g}$` },
            {
              type: 'write',
              text: r`$2 \text{ m } 40 \text{ sm} + 1 \text{ m } 70 \text{ sm} = 3 \text{ m } 110 \text{ sm}$`,
            },
            { type: 'write', text: r`$= 4 \text{ m } 10 \text{ sm}$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz: bir metrli lentadan o'ttiz besh santimetr qirqib olindi. Qancha lenta qoldi? Avval metrni santimetrga aylantiring.`,
          board: [{ type: 'write', text: r`$1 \text{ m} - 35 \text{ sm} = \ ?$`, color: RED }],
          check: {
            question: r`$1 \text{ m} - 35 \text{ sm}$ nechaga teng?`,
            choices: ['$65$ sm', '$75$ sm', '$135$ sm', '$965$ sm'],
            answerIndex: 0,
            explanation: r`$1 \text{ m} = 100 \text{ sm}$: $100 - 35 = 65$ sm. ($75$ — hisobda adashilgan, $75 + 35 = 110$; $135 = 100 + 35$ — qo'shilgan; $965 = 1000 - 35$ — metr $1000$ sm deb olingan.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Qalamning uzunligi taxminan $15 \ \dots$ Qaysi birlik mos?
\end{example}
\begin{solution}
$15$ sm. ($15$ mm — juda kichik, $15$ m — sinfdan uzun.)
\end{solution}
\begin{example}
Qaysi masofa uzunroq: $3$ km mi yoki $2900$ m mi?
\end{example}
\begin{solution}
$3 \text{ km} = 3000 \text{ m} > 2900 \text{ m}$.
\end{solution}
\begin{example}
Paketda $1$ kg un bor edi. Oyim ikki marta $250$ g dan un oldi. Qancha un qoldi?
\end{example}
\begin{solution}
$250 + 250 = 500$ g; $\ 1000 - 500 = 500$ g.
\end{solution}
\begin{example}
Choynakka $2$ l suv sig'adi. Chelakda $6$ l suv bor. Choynakni necha marta to'ldirish mumkin?
\end{example}
\begin{solution}
$6 : 2 = 3$ marta.
\end{solution}
\begin{example}
$2$ m lentadan har biri $25$ sm bo'lgan bo'laklar qirqildi. Nechta bo'lak chiqdi?
\end{example}
\begin{solution}
$2 \text{ m} = 200 \text{ sm}$. $\ 1$ m da $4$ ta bo'lak ($4 \cdot 25 = 100$), $2$ m da $8$ ta: $200 : 25 = 8$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar. Birinchisi: qalamning uzunligi taxminan o'n besh… qanday birlik? Millimetr, santimetr, metr yoki kilometr? Qo'lingizdagi qalamni tasavvur qiling.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) Qalam uzunligi $\approx 15 \ \dots$`, color: BLUE },
          ],
          check: {
            question: 'Qalamning uzunligi taxminan:',
            choices: ['$15$ sm', '$15$ mm', '$15$ m', '$15$ km'],
            answerIndex: 0,
            explanation: r`Qalam kaftdan biroz uzun — taxminan $15$ sm. $15$ mm — tirnoqdan sal katta; $15$ m — sinf xonasidan uzun; $15$ km — shahar bo'ylab yo'l.`,
          },
        },
        {
          say: r`Ikkinchisi: maktabga ikki yo'l bor. Birinchisi uch kilometr, ikkinchisi ikki ming to'qqiz yuz metr. Qaysi biri uzunroq?`,
          board: [{ type: 'write', text: r`2) $3$ km yoki $2900$ m?`, color: BLUE }],
          check: {
            question: 'Qaysi yo‘l uzunroq?',
            choices: [r`$3$ km`, r`$2900$ m`, 'Teng', 'Solishtirib bo‘lmaydi'],
            answerIndex: 0,
            explanation: r`$3 \text{ km} = 3000 \text{ m} > 2900 \text{ m}$, farqi $100$ m. ($2900 > 3$ deb o'ylash — birliklarni unutish.)`,
          },
        },
        {
          say: r`Uchinchisi: paketda bir kilogramm un bor edi. Oyim somsa uchun ikki marta ikki yuz elliktadan gramm un oldi. Paketda qancha un qoldi?`,
          board: [{ type: 'write', text: r`3) $1$ kg, ikki marta $250$ g olindi`, color: BLUE }],
          check: {
            question: 'Paketda qancha un qoldi?',
            choices: ['$500$ g', '$750$ g', '$998$ g', '$1500$ g'],
            answerIndex: 0,
            explanation: r`$250 \cdot 2 = 500$ g olindi; $1 \text{ kg} = 1000 \text{ g}$, $\ 1000 - 500 = 500$ g. ($750$ — bir marta olingani; $998 = 1000 - 2$; $1500$ — qo'shib yuborilgan.)`,
          },
        },
        {
          say: r`To'rtinchisi: choynakka ikki litr suv sig'adi. Chelakda olti litr suv bor. Choynakni necha marta to'ldirish mumkin?`,
          board: [
            { type: 'write', text: r`4) Chelak $6$ l, choynak $2$ l`, color: BLUE },
            {
              type: 'polygon',
              points: [
                [-6, 2],
                [-2, 2],
                [-2.6, -3],
                [-5.4, -3],
              ],
            },
            { type: 'point', at: [-4.6, -4.4], label: '6 l' },
            { type: 'circle', center: [3, -1], r: 2 },
            { type: 'line', from: [5, -0.5], to: [6.5, 0.8] },
            { type: 'point', at: [2.4, -4.4], label: '2 l' },
          ],
          check: {
            question: 'Choynakni necha marta to‘ldirish mumkin?',
            choices: ['$3$', '$12$', '$4$', '$8$'],
            answerIndex: 0,
            explanation: r`$6 : 2 = 3$ marta. ($12 = 6 \cdot 2$; $4 = 6 - 2$; $8 = 6 + 2$.)`,
          },
        },
        {
          say: r`Va eng qiyini. Ikki metrli lentadan har biri yigirma besh santimetr bo'lgan bo'laklar qirqildi. Nechta bo'lak chiqdi? Maslahat: bir metrda nechta yigirma besh santimetr bor?`,
          board: [
            { type: 'write', text: r`5) $2$ m lenta, bo'lak $25$ sm`, color: BLUE },
            { type: 'write', text: r`$1 \text{ m} = 100 \text{ sm} = 4 \cdot 25 \text{ sm}$` },
          ],
          check: {
            question: 'Nechta bo‘lak chiqdi?',
            choices: ['$8$', '$4$', '$50$', '$175$'],
            answerIndex: 0,
            explanation: r`$2 \text{ m} = 200 \text{ sm}$, $\ 200 : 25 = 8$ (har metrda $4$ ta). ($4$ — bir metrdagi bo'laklar; $50 = 2 \cdot 25$; $175 = 200 - 25$ — bu bitta bo'lak qirqilgandan keyin qolgan lenta, bo'laklar soni emas.)`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Noto'g'ri ko'paytuvchi: «$1 \text{ m} = 10 \text{ sm}$» — \emph{noto'g'ri}. $1 \text{ m} = 10 \text{ dm} = 100 \text{ sm}$. Jadvalni yaxshi yodlang!
\end{remark}
\begin{remark}[2-xato]
Birliklarga qaramay taqqoslash: «$1500 \text{ g} > 2 \text{ kg}$, chunki $1500 > 2$» — \emph{noto'g'ri}. $2 \text{ kg} = 2000 \text{ g}$.
\end{remark}
\begin{remark}[3-xato]
Murakkab yozuvni noto'g'ri almashtirish: «$2 \text{ m } 5 \text{ sm} = 25 \text{ sm}$» — \emph{noto'g'ri}. $2 \text{ m} = 200 \text{ sm}$: $\ 200 + 5 = 205 \text{ sm}$.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — bir metrni o'n santimetr deb o'ylash. Yo'q, bir metrda o'nta detsimetr, ya'ni yuzta santimetr! Ikkinchisi — birliklarga qaramasdan taqqoslash: bir ming besh yuz gramm ikki kilogrammdan ko'p emas, kam. Har doim avval bir xil birlikka keltiring.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$1 \text{ m} = 10 \text{ sm}$ ✗ $\quad 1 \text{ m} = 100 \text{ sm}$ ✓`,
              color: RED,
            },
            { type: 'write', text: r`$1500 \text{ g} > 2 \text{ kg}$ ✗`, color: RED },
            { type: 'write', text: r`$1500 \text{ g} < 2000 \text{ g}$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato — murakkab yozuvda raqamlarni yonma-yon qo'yib yuborish: ikki metr besh santimetr — yigirma besh santimetr deyish. Ikki metr — bu ikki yuz santimetr! Ikki yuz qo'shuv besh — ikki yuz besh santimetr. Bo'yi yigirma besh santimetr odam bo'lmaydi-ku!`,
          board: [
            { type: 'write', text: r`$2 \text{ m } 5 \text{ sm} = 25 \text{ sm}$ ✗`, color: RED },
            {
              type: 'write',
              text: r`$2 \text{ m } 5 \text{ sm} = 200 + 5 = 205 \text{ sm}$ ✓`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Siz hakam bo'ling. To'rtta yozuvdan qaysi biri to'g'ri? Jadvalni eslang va har birini tekshiring.`,
          board: [{ type: 'write', text: 'Qaysi yozuv to‘g‘ri?', color: RED }],
          check: {
            question: 'Qaysi yozuv to‘g‘ri?',
            choices: [
              r`$3 \text{ m} = 30 \text{ sm}$`,
              r`$2 \text{ m } 5 \text{ sm} = 25 \text{ sm}$`,
              r`$1500 \text{ g} < 2 \text{ kg}$`,
              r`$1 \text{ km} = 100 \text{ m}$`,
            ],
            answerIndex: 2,
            explanation: r`$2 \text{ kg} = 2000 \text{ g} > 1500 \text{ g}$ ✓. Qolganlari xato: $3 \text{ m} = 300 \text{ sm}$; $\ 2 \text{ m } 5 \text{ sm} = 205 \text{ sm}$; $\ 1 \text{ km} = 1000 \text{ m}$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Uzunlik: $1 \text{ km} = 1000 \text{ m}$, $\ 1 \text{ m} = 100 \text{ sm}$, $\ 1 \text{ dm} = 10 \text{ sm}$, $\ 1 \text{ sm} = 10 \text{ mm}$.
\item Massa: $1 \text{ kg} = 1000 \text{ g}$. Sig'im: litr.
\item Katta birlikdan kichigiga — ko'paytiramiz, kichigidan kattasiga — bo'lamiz.
\item Taqqoslash va hisoblashdan oldin — bir xil birlik!
\end{itemize}
\textbf{Keyingi mavzular:} vaqt birliklarini almashtirish; harakat masalalari (km, soat).`,
      steps: [
        {
          say: r`Xulosa qilamiz. Uzunlik birliklari: millimetr, santimetr, detsimetr, metr, kilometr. Massa: gramm va kilogramm. Sig'im: litr. Katta birlikdan kichigiga o'tsak — ko'paytiramiz, kichigidan kattasiga — bo'lamiz. Taqqoslash va hisoblashdan oldin hammasini bir xil birlikka keltiramiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'write',
              text: r`$1 \text{ km} = 1000 \text{ m}$, $\ 1 \text{ m} = 100 \text{ sm}$`,
            },
            {
              type: 'write',
              text: r`$1 \text{ sm} = 10 \text{ mm}$, $\ 1 \text{ kg} = 1000 \text{ g}$`,
            },
            { type: 'write', text: "Katta → kichik: ko'paytir", color: RED },
            { type: 'write', text: 'Avval bir xil birlik!', color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Uyda oshxonadagi narsalarning yorlig'iga qarang: un, shakar, sut — ularda gramm, kilogramm, litr yozilgan. Ularni boshqa birlikka aylantirib ko'ring. Keyingi darslarda vaqt va masofa bilan ishlaymiz. Barakalla!`,
          board: [
            { type: 'write', text: 'Keyingi: vaqt birliklari, harakat masalalari', color: GRAY },
          ],
        },
      ],
    },
  ],
};
