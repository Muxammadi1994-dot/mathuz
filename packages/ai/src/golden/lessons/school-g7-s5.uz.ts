import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Nuqtali diagrammadagi bitta "nuqta" (kichik doiracha). */
const dot = (x: number, y: number) => ({
  type: 'circle' as const,
  center: [x, y] as [number, number],
  r: 0.4,
});

/** Ustunli diagrammaning bitta ustuni: asosi y = -5 da, kengligi 2. */
const bar = (x: number, h: number) => ({
  type: 'polygon' as const,
  points: [
    [x, -5],
    [x + 2, -5],
    [x + 2, -5 + h],
    [x, -5 + h],
  ] as [number, number][],
});

/** 7-sinf. Statistika: o'rta arifmetik, mediana, moda, kenglik va diagrammalarni o'qish — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g7-s5',
  locale: 'uz',
  grade: 7,
  plan: {
    title: "Statistika: o'rta arifmetik, mediana, moda va kenglik",
    objectives: [
      "Ma'lumotlar qatorining o'rta arifmetigini, medianasini, modasini va kengligini topa oladi",
      "Juft sondagi qatorda medianani to'g'ri hisoblay oladi",
      "Yig'indi = o'rtacha × soni formulasidan yo'qolgan qiymatni topa oladi",
      "Nuqtali va ustunli diagrammadan ma'lumotlarni o'qib, ko'rsatkichlarni hisoblay oladi",
      "Keskin farq qiluvchi qiymat o'rta arifmetik va medianaga qanday ta'sir qilishini tushuntira oladi",
    ],
    prerequisites: [
      'Sonlarni tartiblash',
      "Qo'shish va bo'lish, o'nli kasrlar",
      'Bir noma’lumli chiziqli tenglama',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: "Eslaymiz: ma'lumotlar va tartiblash",
        goal: "Ma'lumotlar qatori, uning hajmi va o'sish tartibida yozishni yangilash",
        keyPoints: [
          "Ma'lumotlar qatori — kuzatishda olingan sonlar",
          'Qator hajmi — sonlar soni',
          "O'sish tartibida yozish",
        ],
        exampleIdeas: ['5, 2, 9, 2, 7 → 2, 2, 5, 7, 9'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: "Nega kerak? «O'rtacha maosh» hiylasi",
        goal: "Bitta son qatorni turlicha ta'riflashi mumkinligini ko'rsatish",
        keyPoints: [
          "Firmada maoshlar: 3, 3, 4, 4, 26 mln so'm",
          "O'rtacha 8 mln — lekin hech kim 8 olmaydi",
          'Qaysi son «odatiy» maoshni ko‘rsatadi?',
        ],
        exampleIdeas: ["yig'indi 40, o'rtacha 8, o'rtadagi 4"],
      },
      {
        id: 'measures',
        kind: 'define',
        title: "O'rta arifmetik, mediana, moda, kenglik",
        goal: "To'rt ko'rsatkichning ta'rifi va bitta qatorda hisoblanishi",
        keyPoints: [
          "O'rta arifmetik = yig'indi : soni",
          'Mediana — tartiblangan qatorning o‘rtasidagi son',
          "Moda — eng ko'p uchraydigan qiymat",
          'Kenglik = eng katta − eng kichik',
        ],
        exampleIdeas: ['2, 7, 4, 7, 5: 5, 5, 7, 5'],
      },
      {
        id: 'method',
        kind: 'method',
        title: "Juft sondagi mediana va yo'qolgan qiymat",
        goal: "Juft hajmda medianani topish va yig'indi = o'rtacha × soni formulasini qo'llash",
        keyPoints: [
          "Juft sonda mediana — ikki o'rtadagisining o'rtachasi",
          "Yig'indi = o'rtacha × soni",
          "Yo'qolgan son = kerakli yig'indi − ma'lum yig'indi",
        ],
        exampleIdeas: [
          '3, 8, 5, 10, 6, 4 → 5,5',
          "5 ta son, o'rtacha 8; to'rttasi 6, 9, 7, 10 → 8",
        ],
      },
      {
        id: 'charts',
        kind: 'discover',
        title: "Diagrammadan o'qiymiz",
        goal: "Nuqtali va ustunli diagrammadan chastotalarni o'qib, ko'rsatkichlarni topish",
        keyPoints: [
          'Nuqtali diagramma: har bir nuqta — bitta kuzatish',
          'Ustunli diagramma: ustun balandligi — chastota',
          "Moda — eng baland ustun; mediana — tartib bo'yicha o'rtadagi",
        ],
        exampleIdeas: [
          'Kitoblar soni: 0,1,1,2,2,2,2,3,3,5',
          'Baholar: 2 — 2 ta, 3 — 5, 4 — 8, 5 — 5',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: "Zinapoya: o'rtacha → mediana va moda → kerakli ball → olib tashlangan son",
        keyPoints: [
          "To'rt sonning o'rta arifmetigi",
          'Juft qatorda mediana, moda, kenglik',
          'Beshinchi testda nechta ball kerak',
          'Bitta son olib tashlangan',
        ],
        exampleIdeas: [
          '12, 15, 9, 14 → 12,5',
          '7, 3, 9, 3, 6, 8 → 6,5; 3; 6',
          '82 → 85: 97',
          '6 ta, o‘rtacha 10 → 5 ta, 9: 15',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: "Ko'p uchraydigan xatolarni ko'rib, nega noto'g'riligini tushunish",
        keyPoints: [
          'Medianani tartiblamasdan topish',
          'Modani chastota bilan adashtirish',
          "Keskin farqli qiymatda faqat o'rtachaga ishonish",
        ],
        exampleIdeas: ['9, 2, 5: mediana 2 ✗, 5 ✓', 'moda 8 ✗, 4 ✓'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash va keyingi mavzularga bog‘lash',
        keyPoints: [
          "O'rta arifmetik — yig'indini soniga bo'lish, mediana — tartiblangan qatorning o'rtasi, moda — eng ko'p uchraydigan qiymat, kenglik — eng katta va eng kichik qiymat farqi.",
          "Yig'indi = o'rtacha × soni formulasi yo'qolgan yoki olib tashlangan qiymatni topishga yordam beradi.",
          "Keskin farqli qiymat o'rta arifmetikni kuchli o'zgartiradi, medianani esa deyarli o'zgartirmaydi; keyingi mavzular — ehtimollik va ikki o'zgaruvchili ma'lumotlar.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Statistika ma'lumotlarni yig'ish, tartibga solish va tahlil qilish bilan shug'ullanadi.
\begin{definition}
Kuzatish natijasida olingan sonlar \textbf{ma'lumotlar qatori} deyiladi, qatordagi sonlar soni esa qatorning \textbf{hajmi} deyiladi.
\end{definition}
Tahlilni boshlashdan oldin qatorni \emph{o'sish tartibida} yozib olish qulay.
\begin{example}
O'quvchilarning test natijalari: $5, 2, 9, 2, 7$. Hajmi $n = 5$. O'sish tartibida: $2, 2, 5, 7, 9$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun sonlar to'plamini bitta son bilan qanday ta'riflashni o'rganamiz — bu statistika. Avval asosiy so'zlar: kuzatishda olingan sonlar ma'lumotlar qatori, ularning soni esa qator hajmi deyiladi.`,
          board: [
            { type: 'write', text: "Ma'lumotlar qatori: $5, 2, 9, 2, 7$", color: BLUE },
            { type: 'write', text: 'Hajmi: $n = 5$' },
          ],
        },
        {
          say: r`Tahlilni har doim tartiblashdan boshlaymiz. Qarang, sonlarni kichigidan kattasiga qarab qayta yozaman. Endi qator ancha tushunarli: eng kichigi 2, eng kattasi 9.`,
          board: [
            { type: 'write', text: "O'sish tartibida: $2, 2, 5, 7, 9$", color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Keling, mashq qilamiz. Quyidagi qatorni o'sish tartibida to'g'ri yozilganini toping. Hech bir sonni tushirib qoldirmang!`,
          board: [],
          check: {
            question: r`$6, 1, 8, 3, 6$ qatorining o'sish tartibidagi ko'rinishi qaysi?`,
            choices: ['$1, 3, 6, 6, 8$', '$1, 3, 6, 8$', '$8, 6, 6, 3, 1$'],
            answerIndex: 0,
            explanation: r`Barcha beshta son kichigidan kattasiga qarab: $1, 3, 6, 6, 8$. Takrorlangan $6$ ham ikki marta yoziladi.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Kichik firmada beshta xodim bor. Ularning oylik maoshlari (mln so'm): $3, 3, 4, 4, 26$ (oxirgisi — direktor). Firma e'lonida: «O'rtacha maosh — 8 mln so'm». Bu to'g'rimi va «odatiy» xodim qancha oladi?
\end{example}
Yig'indi $3+3+4+4+26 = 40$, o'rtacha $40 : 5 = 8$ — hisob to'g'ri. Lekin besh kishidan to'rttasi $4$ mln yoki undan kam oladi. Demak bitta son har doim ham to'liq manzarani bermaydi; bizga bir nechta ko'rsatkich kerak.`,
      steps: [
        {
          say: r`Endi hayotiy hiyla. Firma e'lon beradi: «Bizda o'rtacha maosh 8 million so'm!» Qarang, maoshlar: 3, 3, 4, 4 va direktorniki 26 million. Yig'indi 40, beshga bo'lsak, haqiqatan 8.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Maoshlar (mln): $3, 3, 4, 4, 26$', color: BLUE },
            { type: 'write', text: '$3 + 3 + 4 + 4 + 26 = 40$' },
            { type: 'write', text: "$40 : 5 = 8$ — «o'rtacha»", color: RED },
          ],
        },
        {
          say: r`Hisob to'g'ri, lekin besh kishidan to'rttasi 4 milliondan ko'p olmaydi! Odatiy xodimni qator o'rtasidagi son — 4 yaxshiroq ko'rsatadi. Bugun shunday ko'rsatkichlarni o'rganamiz va qachon qaysi biri halol ekanini bilib olamiz.`,
          board: [
            { type: 'write', text: "O'rtadagi son: $4$", color: GREEN },
            { type: 'write', text: 'Bitta son — har doim ham butun haqiqat emas', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. measures */
    {
      materialLatex: r`$x_1, x_2, \ldots, x_n$ qator berilgan bo'lsin.
\begin{definition}
\textbf{O'rta arifmetik} — barcha qiymatlar yig'indisining ularning soniga nisbati:
\[ \bar{x} = \frac{x_1 + x_2 + \ldots + x_n}{n}. \]
\end{definition}
\begin{definition}
\textbf{Mediana} — o'sish tartibida yozilgan qatorning o'rtasida turgan qiymat. \textbf{Moda} — qatorda eng ko'p uchraydigan qiymat. \textbf{Kenglik} — eng katta va eng kichik qiymatlar ayirmasi.
\end{definition}
\begin{example}
$2, 7, 4, 7, 5$ qatori uchun ko'rsatkichlarni toping.
\end{example}
\begin{solution}
Tartiblaymiz: $2, 4, 5, 7, 7$. O'rta arifmetik $\frac{25}{5} = 5$; mediana — uchinchi son, $5$; moda — $7$ (ikki marta uchraydi); kenglik $7 - 2 = 5$.
\end{solution}`,
      steps: [
        {
          say: r`Birinchi ko'rsatkich — o'rta arifmetik: hamma sonlarni qo'shib, ularning soniga bo'lamiz. Uni $\bar{x}$ deb belgilaymiz, «iks chiziqcha» deb o'qiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "O'rta arifmetik", color: BLUE },
            { type: 'formula', latex: r`\bar{x} = \frac{x_1 + x_2 + \ldots + x_n}{n}` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ikkinchisi — mediana: qatorni tartiblab, o'rtadagi sonni olamiz. Uchinchisi — moda: eng ko'p uchraydigan qiymat. To'rtinchisi — kenglik: eng kattasidan eng kichigini ayiramiz, u qator qanchalik «yoyilgan»ini ko'rsatadi.`,
          board: [
            { type: 'write', text: "Mediana — tartiblangan qatorning o'rtasi" },
            { type: 'write', text: "Moda — eng ko'p uchraydigan qiymat" },
            { type: 'write', text: 'Kenglik = eng katta − eng kichik' },
          ],
        },
        {
          say: r`Hammasini bitta qatorda hisoblaymiz: 2, 7, 4, 7, 5. Tartiblaymiz: 2, 4, 5, 7, 7. Yig'indi 25, beshga bo'lsak, o'rtacha 5. O'rtadagi uchinchi son ham 5 — mediana. 7 ikki marta uchraydi — moda 7. Kenglik 7 ayiruv 2, ya'ni 5.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Qator: $2, 7, 4, 7, 5$', color: BLUE },
            { type: 'write', text: 'Tartiblangan: $2, 4, 5, 7, 7$' },
            { type: 'write', text: r`$\bar{x} = 25 : 5 = 5$` },
            { type: 'write', text: 'Mediana $= 5$, moda $= 7$' },
            { type: 'write', text: 'Kenglik $= 7 - 2 = 5$', color: GREEN },
          ],
        },
        {
          say: r`Endi o'zingiz sinab ko'ring. Qatorni avval tartiblashni unutmang, keyin o'rtadagi sonni toping.`,
          board: [{ type: 'write', text: 'Qator: $4, 9, 1, 9, 2$', color: BLUE }],
          check: {
            question: r`$4, 9, 1, 9, 2$ qatorining medianasi nechaga teng?`,
            choices: ['$4$', '$1$', '$5$', '$9$'],
            answerIndex: 0,
            explanation: r`Tartiblaymiz: $1, 2, 4, 9, 9$. O'rtadagi (uchinchi) son — $4$. ($5$ — bu o'rta arifmetik, $9$ — moda.)`,
          },
        },
      ],
    },
    /* 4. method */
    {
      materialLatex: r`\begin{rule}
Qator hajmi juft bo'lsa, o'rtada ikkita son turadi; mediana ularning o'rta arifmetigiga teng.
\end{rule}
\begin{example}
$3, 8, 5, 10, 6, 4$ qatorining medianasi.
\end{example}
\begin{solution}
Tartiblaymiz: $3, 4, 5, 6, 8, 10$. O'rtadagilar $5$ va $6$: mediana $= \frac{5 + 6}{2} = 5{,}5$.
\end{solution}
O'rta arifmetik ta'rifidan muhim formula kelib chiqadi:
\[ \text{yig'indi} = \bar{x} \cdot n. \]
\begin{example}
Beshta sonning o'rta arifmetigi $8$. Ulardan to'rttasi $6, 9, 7, 10$. Beshinchisini toping.
\end{example}
\begin{solution}
Hamma sonlar yig'indisi $8 \cdot 5 = 40$, ma'lum to'rttasiniki $32$. Beshinchi son $40 - 32 = 8$.
\end{solution}`,
      steps: [
        {
          say: r`Qator hajmi juft bo'lsa nima qilamiz? Masalan, 3, 8, 5, 10, 6, 4 — oltita son. Tartiblaymiz: 3, 4, 5, 6, 8, 10. Qarang, o'rtada bitta emas, ikkita son turibdi: 5 va 6.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Juft hajm: $3, 8, 5, 10, 6, 4$', color: BLUE },
            { type: 'write', text: 'Tartiblangan: $3, 4, 5, 6, 8, 10$' },
          ],
        },
        {
          say: r`Bunday holda mediana o'rtadagi ikki sonning o'rta arifmetigi bo'ladi: 5 qo'shuv 6, ikkiga bo'lamiz — 5,5. Mediana qatorda bo'lmagan son ham bo'lishi mumkin, bu normal holat.`,
          board: [
            { type: 'formula', latex: r`\text{Mediana} = \frac{5 + 6}{2} = 5{,}5` },
            { type: 'box', color: RED },
          ],
          check: {
            question: r`$2, 8, 4, 6$ qatorining medianasi nechaga teng?`,
            choices: ['$5$', '$6$', '$4$'],
            answerIndex: 0,
            explanation: r`Tartiblaymiz: $2, 4, 6, 8$. O'rtadagilar $4$ va $6$: $\frac{4 + 6}{2} = 5$.`,
          },
        },
        {
          say: r`Endi juda foydali formula. O'rtacha — yig'indini soniga bo'lish bo'lsa, unda yig'indi o'rtacha ko'paytirish soniga teng. Bu formula yo'qolgan sonni topishda sehrli kalit!`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\text{yig'indi} = \bar{x} \cdot n` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: beshta sonning o'rtachasi 8, to'rttasi 6, 9, 7 va 10. Butun yig'indi 8 ko'paytirish 5, ya'ni 40. Ma'lum to'rttasining yig'indisi 32. Demak beshinchi son 40 ayiruv 32 — 8.`,
          board: [
            { type: 'write', text: r`$n = 5$, $\bar{x} = 8$: yig'indi $= 40$` },
            { type: 'write', text: '$6 + 9 + 7 + 10 = 32$' },
            { type: 'write', text: '$x_5 = 40 - 32 = 8$', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 5. charts */
    {
      materialLatex: r`Ma'lumotlar ko'pincha diagramma shaklida beriladi.
\begin{definition}
\textbf{Nuqtali diagrammada} son o'qidagi har bir qiymat ustiga har bir kuzatish uchun bitta nuqta qo'yiladi. \textbf{Ustunli diagrammada} har bir qiymat uchun ustun chiziladi, uning balandligi — shu qiymatning \textbf{chastotasi} (necha marta uchragani).
\end{definition}
\begin{example}
10 nafar o'quvchi bir oyda o'qigan kitoblar soni nuqtali diagrammada: $0$ — 1 ta, $1$ — 2 ta, $2$ — 4 ta, $3$ — 2 ta, $5$ — 1 ta nuqta.
\end{example}
\begin{solution}
Qator: $0, 1, 1, 2, 2, 2, 2, 3, 3, 5$. Yig'indi $0 + 2 + 8 + 6 + 5 = 21$, $\bar{x} = 2{,}1$. Mediana — 5- va 6-sonlar o'rtachasi: $\frac{2+2}{2} = 2$. Moda $2$, kenglik $5 - 0 = 5$.
\end{solution}
\begin{example}
20 o'quvchining baholari ustunli diagrammada: «2» — 2 ta, «3» — 5 ta, «4» — 8 ta, «5» — 5 ta.
\end{example}
\begin{solution}
O'rtacha: $\frac{2\cdot 2 + 3\cdot 5 + 4\cdot 8 + 5\cdot 5}{20} = \frac{76}{20} = 3{,}8$. Moda — eng baland ustun, $4$. Mediana — 10- va 11-baholar: ikkalasi ham $4$ (chunki «2» va «3» jami $7$ ta, «4» lar 8- dan 15- gacha).
\end{solution}`,
      steps: [
        {
          say: r`Endi diagrammalarni o'qishni o'rganamiz. Bu — nuqtali diagramma: o'nta o'quvchi bir oyda nechta kitob o'qiganini ko'rsatadi. Har bir doiracha — bitta o'quvchi. Qarang, 2 ning ustida to'rtta doiracha, demak to'rt kishi 2 tadan kitob o'qigan.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "Kitoblar soni (10 o'quvchi)", color: BLUE },
            { type: 'line', from: [-7, -4], to: [7, -4] },
            { type: 'point', at: [-5, -4], label: '0' },
            { type: 'point', at: [-3, -4], label: '1' },
            { type: 'point', at: [-1, -4], label: '2' },
            { type: 'point', at: [1, -4], label: '3' },
            { type: 'point', at: [3, -4], label: '4' },
            { type: 'point', at: [5, -4], label: '5' },
            dot(-5, -3),
            dot(-3, -3),
            dot(-3, -2),
            dot(-1, -3),
            dot(-1, -2),
            dot(-1, -1),
            dot(-1, 0),
            dot(1, -3),
            dot(1, -2),
            dot(5, -3),
          ],
        },
        {
          say: r`Diagrammadan qatorni tiklaymiz: 0, 1, 1, 2, 2, 2, 2, 3, 3, 5. Yig'indi 21, o'rtacha 2,1. Hajm 10 — juft, shuning uchun mediana beshinchi va oltinchi sonlarning o'rtachasi: ikkalasi 2, mediana 2. Eng baland ustuncha 2 da — moda ham 2.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$0, 1, 1, 2, 2, 2, 2, 3, 3, 5$', color: BLUE },
            { type: 'write', text: r`$\bar{x} = 21 : 10 = 2{,}1$` },
            { type: 'write', text: 'Mediana $= 2$, moda $= 2$' },
            { type: 'write', text: 'Kenglik $= 5 - 0 = 5$', color: GREEN },
          ],
        },
        {
          say: r`Endi ustunli diagramma: 20 o'quvchining baholari. Ustun balandligi — chastota, ya'ni shu bahoni nechta o'quvchi olgani. «2» — 2 ta, «3» — 5 ta, «4» — 8 ta, «5» — 5 ta. Eng baland ustun — 4, demak moda 4.`,
          board: [
            { type: 'newPage' },
            { type: 'line', from: [-7, -5], to: [6, -5] },
            { type: 'line', from: [-7, -5], to: [-7, 4] },
            bar(-6, 2),
            bar(-3, 5),
            bar(0, 8),
            bar(3, 5),
            { type: 'point', at: [-5, -5], label: '2' },
            { type: 'point', at: [-2, -5], label: '3' },
            { type: 'point', at: [1, -5], label: '4' },
            { type: 'point', at: [4, -5], label: '5' },
            { type: 'point', at: [-5, -3], label: '2 ta' },
            { type: 'point', at: [-2, 0], label: '5 ta' },
            { type: 'point', at: [1, 3], label: '8 ta' },
            { type: 'point', at: [4, 0], label: '5 ta' },
          ],
        },
        {
          say: r`O'rtachani hisoblashda har bir bahoni chastotasiga ko'paytirib qo'shamiz: 4 qo'shuv 15 qo'shuv 32 qo'shuv 25 — 76. Yigirmaga bo'lsak, 3,8. Mediana — 10- va 11-baholar. Birinchi yettitasi «2» va «3», keyingi sakkiztasi «4», demak mediana 4.`,
          board: [
            { type: 'newPage' },
            {
              type: 'formula',
              latex: r`\bar{x} = \frac{2\cdot 2 + 3\cdot 5 + 4\cdot 8 + 5\cdot 5}{20}`,
            },
            { type: 'write', text: r`$\bar{x} = \frac{76}{20} = 3{,}8$`, color: GREEN },
            { type: 'write', text: 'Mediana $= 4$, moda $= 4$, kenglik $= 3$', color: GREEN },
          ],
          check: {
            question: "Diagrammaga ko'ra nechta o'quvchi «4» dan past baho olgan?",
            choices: ['$7$', '$5$', '$15$'],
            answerIndex: 0,
            explanation: r`«4» dan past — «2» va «3»: $2 + 5 = 7$ nafar o'quvchi.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$12, 15, 9, 14$ sonlarining o'rta arifmetigini toping.
\end{example}
\begin{solution}
$\bar{x} = \frac{12 + 15 + 9 + 14}{4} = \frac{50}{4} = 12{,}5$.
\end{solution}
\begin{example}
$7, 3, 9, 3, 6, 8$ qatorining medianasi, modasi va kengligini toping.
\end{example}
\begin{solution}
Tartiblaymiz: $3, 3, 6, 7, 8, 9$. Mediana $\frac{6 + 7}{2} = 6{,}5$; moda $3$; kenglik $9 - 3 = 6$.
\end{solution}
\begin{example}
To'rtta testdan o'rtacha ball $82$. Beshinchi testda nechta ball olsa, besh test bo'yicha o'rtacha $85$ bo'ladi?
\end{example}
\begin{solution}
Kerakli yig'indi $85 \cdot 5 = 425$, mavjud yig'indi $82 \cdot 4 = 328$. Beshinchi test: $425 - 328 = 97$ ball.
\end{solution}
\begin{example}[imtihon darajasi]
Oltita sonning o'rta arifmetigi $10$. Ulardan bittasi olib tashlansa, qolgan beshtasining o'rta arifmetigi $9$ bo'ladi. Qaysi son olib tashlangan?
\end{example}
\begin{solution}
Avvalgi yig'indi $6 \cdot 10 = 60$, keyingisi $5 \cdot 9 = 45$. Olib tashlangan son $60 - 45 = 15$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi oson: 12, 15, 9, 14 ning o'rta arifmetigi. Yig'indi 50, sonlar to'rtta, demak o'rtacha 12,5.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) $12, 15, 9, 14$', color: BLUE },
            { type: 'write', text: r`$\bar{x} = 50 : 4 = 12{,}5$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: 7, 3, 9, 3, 6, 8. Avval tartiblaymiz: 3, 3, 6, 7, 8, 9. Hajm juft — o'rtadagilar 6 va 7, mediana 6,5. Moda — ikki marta uchragan 3, kenglik 9 ayiruv 3, ya'ni 6.`,
          board: [
            { type: 'write', text: '2) $7, 3, 9, 3, 6, 8$', color: BLUE },
            { type: 'write', text: 'Tartiblangan: $3, 3, 6, 7, 8, 9$' },
            { type: 'write', text: 'Mediana $= (6 + 7) : 2 = 6{,}5$' },
            { type: 'write', text: 'Moda $= 3$, kenglik $= 6$', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi hayotiy. To'rtta testda o'rtacha 82 ball. Beshinchi testda qancha olsak, o'rtacha 85 bo'ladi? Yig'indi formulasini qo'llaymiz: kerakli yig'indi 425, hozirgisi 328. Farqi — 97 ball kerak.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`3) 4 test: $\bar{x} = 82$ → 5 test: $85$`, color: BLUE },
            { type: 'write', text: r`Kerak: $85 \cdot 5 = 425$` },
            { type: 'write', text: r`Bor: $82 \cdot 4 = 328$` },
            { type: 'write', text: '$425 - 328 = 97$ ball', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
          check: {
            question: r`Uchta sonning o'rta arifmetigi $7$. Ulardan ikkitasi $5$ va $6$. Uchinchisi nechaga teng?`,
            choices: ['$10$', '$7$', '$8$', '$21$'],
            answerIndex: 0,
            explanation: r`Yig'indi $7 \cdot 3 = 21$. Uchinchi son: $21 - 5 - 6 = 10$.`,
          },
        },
        {
          say: r`Va imtihon darajasi. Oltita sonning o'rtachasi 10, bittasi olib tashlansa, qolgan beshtasiniki 9. Qaysi son ketgan? Yig'indilar 60 va 45 — olib tashlangan son 15. Ko'rdingizmi, sonlarning o'zini bilmasak ham javob topildi!`,
          board: [
            {
              type: 'write',
              text: r`4) 6 ta son: $\bar{x} = 10$; 5 ta: $\bar{x} = 9$`,
              color: BLUE,
            },
            { type: 'write', text: r`$6 \cdot 10 = 60$, $5 \cdot 9 = 45$` },
            { type: 'write', text: '$60 - 45 = 15$', color: GREEN },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Beshta sonning o'rtachasi $12$. Yana bitta son qo'shilgach, oltitasining o'rtachasi $13$ bo'ldi. Qo'shilgan son?`,
            choices: ['$18$', '$13$', '$1$', '$25$'],
            answerIndex: 0,
            explanation: r`$13 \cdot 6 - 12 \cdot 5 = 78 - 60 = 18$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Medianani tartiblamasdan topish. $9, 2, 5$ qatorida o'rtada $2$ turibdi, lekin mediana $2$ emas: tartiblangan qator $2, 5, 9$, mediana $5$.
\end{remark}
\begin{remark}[2-xato]
Modani chastota bilan adashtirish. Baholar diagrammasida eng baland ustun «4» ustida, balandligi $8$. Moda — \textbf{qiymat} $4$, chastota $8$ emas.
\end{remark}
\begin{remark}[3-xato]
Keskin farqli qiymat bo'lganda faqat o'rta arifmetikka ishonish. $3, 3, 4, 4, 26$ uchun $\bar{x} = 8$, mediana $4$. Keskin farqli qiymat o'rtachani kuchli siljitadi, medianani deyarli o'zgartirmaydi.
\end{remark}`,
      steps: [
        {
          say: r`Endi ko'p uchraydigan xatolar. Birinchisi: medianani tartiblamasdan olish. 9, 2, 5 qatorida o'rtada 2 turibdi, ko'pchilik shuni yozadi. Lekin avval tartiblash kerak: 2, 5, 9 — mediana 5.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '$9, 2, 5$: mediana $= 2$ ✗', color: RED },
            { type: 'write', text: '$2, 5, 9$: mediana $= 5$ ✓', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: modani chastota bilan adashtirish. Baholar diagrammasida eng baland ustun «4» ustida, balandligi 8. Moda — bu 8 emas, balki qiymatning o'zi, ya'ni 4.`,
          board: [
            { type: 'write', text: 'Moda $= 8$ ✗ (bu chastota)', color: RED },
            { type: 'write', text: 'Moda $= 4$ ✓ (bu qiymat)', color: GREEN },
          ],
        },
        {
          say: r`Uchinchi xato: keskin farqli qiymat bo'lsa ham faqat o'rtachaga ishonish. Maoshlar misolini eslang: o'rtacha 8, mediana 4. Bitta katta son o'rtachani yuqoriga tortib ketadi, mediana esa joyida qoladi. Tekshiramiz!`,
          board: [
            { type: 'write', text: r`$3, 3, 4, 4, 26$: $\bar{x} = 8$, mediana $= 4$`, color: BLUE },
            { type: 'write', text: "Keskin farqli son o'rtachani siljitadi", color: RED },
            { type: 'underline', color: RED },
          ],
          check: {
            question: r`$2, 3, 4, 5, 6$ qatoridagi $6$ ni $56$ ga almashtirsak, nima o'zgaradi?`,
            choices: [
              "O'rta arifmetik oshadi, mediana o'zgarmaydi",
              "Mediana oshadi, o'rta arifmetik o'zgarmaydi",
              'Ikkalasi ham o‘zgarmaydi',
            ],
            answerIndex: 0,
            explanation: r`Mediana hamon $4$. O'rtacha esa $\frac{20}{5} = 4$ dan $\frac{70}{5} = 14$ ga oshadi.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item O'rta arifmetik: $\bar{x} = \frac{x_1 + \ldots + x_n}{n}$; yig'indi $= \bar{x} \cdot n$.
\item Mediana — tartiblangan qatorning o'rtasi; juft hajmda ikki o'rtadagi son o'rtachasi.
\item Moda — eng ko'p uchraydigan qiymat; kenglik — eng katta va eng kichik qiymat ayirmasi.
\item Diagrammada ustun balandligi yoki nuqtalar soni — chastota.
\item Keskin farqli qiymat o'rta arifmetikka kuchli, medianaga kuchsiz ta'sir qiladi.
\end{itemize}
\textbf{Keyingi mavzular:} ehtimollik, ikki o'zgaruvchili ma'lumotlar va tarqalish diagrammalari.`,
      steps: [
        {
          say: r`Xulosa qilamiz. O'rta arifmetik — yig'indini soniga bo'lamiz. Mediana — tartiblangan qatorning o'rtasi, moda — eng ko'p uchragan qiymat, kenglik — eng katta va eng kichikning farqi. Yo'qolgan son topishda yig'indi formulasini eslang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`\bar{x} = \frac{\text{yig'indi}}{n}` },
            { type: 'write', text: 'Mediana · moda · kenglik — tartiblab topamiz' },
            { type: 'write', text: r`yig'indi $= \bar{x} \cdot n$`, color: RED },
          ],
        },
        {
          say: r`Bitta son har doim ham butun manzarani bermaydi: keskin farqli qiymat bo'lsa, medianaga qarang. Keyingi darslarda ehtimollik va ma'lumotlar orasidagi bog'lanishni o'rganamiz. Uy vazifasini bajaring — omad!`,
          board: [
            { type: 'write', text: 'Keskin farqli son → mediana ishonchliroq', color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
  ],
};
