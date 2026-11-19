import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';
const GRAY = '#868e96';

type A = GoldenLesson['segments'][number]['steps'][number]['board'][number];
const range = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i);
const round = (x: number) => Math.round(x * 100) / 100;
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
 * A bar chart: axes from (-7, y0); one bar per value (k grid units per unit of value), its label under it;
 * grey grid lines every `step` units of value up to `top`, with the scale written on the left.
 */
const chart = (
  vals: number[],
  labels: string[],
  k: number,
  step: number,
  top: number,
  y0 = -5,
): A[] => {
  const w = 12 / vals.length;
  return [
    { type: 'line', from: [-6.5, y0], to: [6.5, y0] },
    { type: 'line', from: [-6.5, y0], to: [-6.5, round(y0 + top * k + 0.4)] },
    ...range(1, Math.floor(top / step) + 1).flatMap((j): A[] => [
      {
        type: 'line',
        from: [-6.5, round(y0 + j * step * k)],
        to: [6.5, round(y0 + j * step * k)],
        color: GRAY,
      },
      { type: 'point', at: [-7.9, round(y0 + j * step * k - 0.2)], label: String(j * step) },
    ]),
    ...vals.flatMap((v, i): A[] => {
      const x = -6 + w * i + w * 0.2;
      return [
        rect(round(x), y0, round(x + w * 0.6), round(y0 + v * k)),
        { type: 'point', at: [round(x), y0 - 1], label: labels[i]! },
      ];
    }),
  ];
};
/** a horizontal red line at the level of the mean m on a chart drawn with chart() */
const level = (m: number, k: number, y0 = -5): A => ({
  type: 'line',
  from: [-6.5, round(y0 + m * k)],
  to: [6.5, round(y0 + m * k)],
  color: RED,
});

/** 4-sinf. Tushuncha darsi: ustunli diagrammalar va o'rta arifmetik qiymat — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g4-s5',
  conceptId: 'g4-data-mean',
  locale: 'uz',
  grade: 4,
  plan: {
    title: 'Diagrammalar va o‘rta qiymat',
    objectives: [
      'Jadval va ustunli diagrammadan ma’lumotni o‘qiy oladi, shkalani hisobga oladi',
      'O‘rta arifmetik qiymat — «hammaga teng bo‘lib berilgan» qiymat ekanini tushuntira oladi',
      'O‘rta arifmetik qiymatni hisoblaydi: yig‘indi : sonlar soni',
      'O‘rta qiymat eng kichik va eng katta son orasida bo‘lishini tekshiradi',
      'O‘rta qiymat va sonlar soni bo‘yicha noma’lum sonni topa oladi',
    ],
    prerequisites: ['Ko‘p xonali sonlarni qo‘shish', 'Bo‘lish', 'Jadvalni o‘qish'],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: jadvalni o‘qish',
        goal: 'Jadvaldan qiymatlarni o‘qish va jamini topishni yangilash',
        keyPoints: ['Du 7, Se 3, Ch 5, Pa 5', 'Jami: 20'],
        exampleIdeas: ['Jami nechta kitob?'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Olmalarni adolatli bo‘lamiz',
        goal: 'Teng taqsimlash g‘oyasi orqali o‘rta qiymatga qiziqish uyg‘otish',
        keyPoints: ['Uch do‘st: 2, 5 va 8 ta olma', 'Hammaga teng bo‘lsin'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Ustunlarni tekislaymiz',
        goal: 'Baland ustundan pastiga olib, tekislash orqali o‘rta qiymatni kashf qilish',
        keyPoints: ['8 dan 3 tasini 2 ga: 5, 5, 5', '(2 + 5 + 8) : 3 = 5'],
        exampleIdeas: ['4 va 10 → 7'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Diagramma va o‘rta arifmetik qiymat',
        goal: 'Ustunli diagramma va o‘rta arifmetik qiymat ta’rifi',
        keyPoints: ['Ustun balandligi — qiymat', 'O‘rta qiymat = yig‘indi : soni'],
        exampleIdeas: ['3, 5, 7, 9 → 6'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Diagrammadan o‘qib, o‘rtachani topamiz',
        goal: 'Shkalali diagrammani o‘qish, o‘rtachani hisoblash va tekshirish',
        keyPoints: [
          'Shkala: har chiziq — 2',
          '6, 8, 4, 10, 2 → 30 : 5 = 6',
          'Eng kichik ≤ o‘rtacha ≤ eng katta',
        ],
        exampleIdeas: ['O‘rtacha 6'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan qiyinga',
        goal: 'Harorat → baholar → diagramma → o‘rtacha tezlik → noma’lum son',
        keyPoints: [
          '12°, 15°, 18°',
          '5, 4, 3, 5, 3',
          '20, 35, 25, 40',
          '14, 12, 16 km',
          'o‘rtacha 10: 8, 12, 9, ?',
        ],
        exampleIdeas: ['15°', '4', '30', '14 km', '11'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Nolni sanamaslik, noto‘g‘ri songa bo‘lish, shkalani noto‘g‘ri o‘qish',
        keyPoints: [
          '4, 0, 8: 12 : 3 = 4, 12 : 2 emas',
          'O‘rtacha chegaradan chiqmaydi',
          'Shkala — har chiziq nechaga teng?',
        ],
        exampleIdeas: ['To‘g‘ri yozuvni tanlash'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: ['Yig‘indi : soni', 'Tekshiruv: chegaralar orasida'],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Jadvalda sinf kutubxonasidan olingan kitoblar soni berilgan:
\begin{center}
\begin{tabular}{|c|c|c|c|c|}
\hline
Kun & Du & Se & Ch & Pa \\
\hline
Kitoblar & $7$ & $3$ & $5$ & $5$ \\
\hline
\end{tabular}
\end{center}
Jami: $7 + 3 + 5 + 5 = 20$ ta kitob.`,
      steps: [
        {
          say: r`Salom, do'stim! Bugun sonlar bilan detektiv bo'lamiz. Avval jadvalni eslaylik. Sinfimiz kutubxonadan kitob oldi: dushanba — yettita, seshanba — uchta, chorshanba — beshta, payshanba — beshta. Jadval ma'lumotni tartibli saqlaydi.`,
          board: [
            { type: 'write', text: 'Du 7, Se 3, Ch 5, Pa 5', color: BLUE },
            rect(-6, -3, 6, -1),
            ...range(1, 4).map(
              (k): A => ({ type: 'line', from: [-6 + 3 * k, -3], to: [-6 + 3 * k, -1] }),
            ),
            ...['Du 7', 'Se 3', 'Ch 5', 'Pa 5'].map(
              (t, k): A => ({ type: 'point', at: [-5.2 + 3 * k, -2.2], label: t }),
            ),
          ],
        },
        {
          say: r`Jadvaldan ko'p narsa bilish mumkin. Eng ko'p kitob qaysi kuni olingan? Dushanba — yettita. Eng kam? Seshanba — uchta. Qaysi kunlar teng? Chorshanba va payshanba.`,
          board: [
            { type: 'write', text: 'Eng ko‘p: Du (7), eng kam: Se (3)', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Qani, hisoblang: to'rt kunda jami nechta kitob olingan?`,
          board: [{ type: 'write', text: r`$7 + 3 + 5 + 5 = \ ?$`, color: RED }],
          check: {
            question: 'Jami nechta kitob olingan?',
            choices: ['$20$', '$15$', '$7$', '$4$'],
            answerIndex: 0,
            explanation: r`$7 + 3 + 5 + 5 = 20$. ($15$ — bitta $5$ unutilgan; $7$ — bu eng ko'p olingan kun; $4$ — bu kunlar soni.)`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Uch do'stda $2$ ta, $5$ ta va $8$ ta olma bor. Ular olmalarni hammaga teng bo'lishmoqchi. Har biriga nechtadan tegadi?
\end{example}
Teng bo'lib berilganda har biriga tegadigan son — \textbf{o'rta qiymat}.`,
      steps: [
        {
          say: r`Uch do'st bog'dan olma terdi. Alida ikkita, Valida beshta, Saidda sakkizta olma bor. Ali xafa: «Menda kam!» Ular adolatli bo'lishga, ya'ni hammada teng bo'lishiga kelishdi. Har biriga nechtadan olma tegadi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Ali 2, Vali 5, Said 8', color: BLUE },
            { type: 'write', text: 'Hammaga teng bo‘lsa — nechtadan?', color: RED },
            ...chart([2, 5, 8], ['Ali', 'Vali', 'Said'], 0.7, 2, 8),
          ],
        },
        {
          say: r`Bunday «adolatli» son sport, maktab, ob-havo — hamma joyda kerak: o'rtacha baho, o'rtacha harorat, o'rtacha tezlik. Bugun uni topishni va ma'lumotlarni chiroyli rasm — diagramma bilan ko'rsatishni o'rganamiz.`,
          board: [
            { type: 'write', text: 'O‘rtacha baho, harorat, tezlik', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Saidning $8$ ta olmasidan $3$ tasini Aliga beramiz: $2 + 3 = 5$, $\ 8 - 3 = 5$. Endi hammada $5$ tadan — ustunlar tekislandi.

Boshqacha: hamma olmalarni yig'amiz va teng bo'lamiz: $(2 + 5 + 8) : 3 = 15 : 3 = 5$. Ikkala usulda ham $5$.`,
      steps: [
        {
          say: r`Diagrammaga qaraymiz: har bir ustun — bitta bolaning olmalari. Saidning ustuni baland, Aliniki past. Saiddan uchta olmani olib, Aliga beramiz. Said: sakkiz ayiruv uch — besh. Ali: ikki qo'shuv uch — besh. Vali — besh. Ustunlar tekislandi: hammada beshtadan!`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$8 - 3 = 5$, $\ 2 + 3 = 5$`, color: GREEN },
            ...chart([2, 5, 8], ['Ali', 'Vali', 'Said'], 0.7, 2, 8),
            level(5, 0.7),
          ],
        },
        {
          say: r`Buni tezroq qilish ham mumkin: hamma olmalarni bitta savatga yig'amiz — ikki qo'shuv besh qo'shuv sakkiz, o'n beshta. Uch kishiga teng bo'lamiz: o'n besh bo'lingan uch — besh. Javob o'sha! Mana shu besh — o'rta qiymat.`,
          board: [
            { type: 'formula', latex: r`(2 + 5 + 8) : 3 = 15 : 3 = 5` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi siz. Ikki bolada to'rtta va o'nta yong'oq bor. Ular teng bo'lishsa, har biriga nechtadan tegadi?`,
          board: [{ type: 'write', text: r`$4$ va $10$ — teng bo'lsak?`, color: RED }],
          check: {
            question: 'Har biriga nechtadan tegadi?',
            choices: ['$7$', '$14$', '$6$', '$3$'],
            answerIndex: 0,
            explanation: r`$(4 + 10) : 2 = 14 : 2 = 7$; tekshiruv: $10$ dan $3$ tasini olib, $4$ ga bersak, $7$ va $7$. ($14$ — bu jami; $6 = 10 - 4$ — farq; $3$ — berilgan yong'oqlar.)`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
\textbf{Ustunli diagramma} — ma'lumotni ustunlar bilan ko'rsatadigan rasm: har bir ustunning balandligi bitta qiymatni bildiradi. Chap tomondagi \textbf{shkala} har bir chiziq nechaga tengligini ko'rsatadi.
\end{definition}
\begin{definition}
Bir nechta sonning \textbf{o'rta arifmetik qiymati} — ularning yig'indisini sonlar soniga bo'lishdan chiqqan son:
\[\text{o'rta qiymat} = (\text{sonlar yig'indisi}) : (\text{sonlar soni}).\]
\end{definition}
Masalan: $3, 5, 7, 9$ ning o'rta qiymati $(3 + 5 + 7 + 9) : 4 = 24 : 4 = 6$.`,
      steps: [
        {
          say: r`Endi aniq qilib aytamiz. Ustunli diagramma — ma'lumotni ustunlar bilan ko'rsatadigan rasm. Har bir ustunning balandligi bitta sonni bildiradi. Chap tomondagi shkala har bir chiziq nechaga tengligini ko'rsatadi. Bir qarashda qaysi biri ko'p, qaysi biri kam — ko'rinib turadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Ustun balandligi — qiymat', color: BLUE },
            ...chart([7, 3, 5, 5], ['Du', 'Se', 'Ch', 'Pa'], 0.7, 1, 8),
          ],
        },
        {
          say: r`O'rta arifmetik qiymat — bir nechta sonning yig'indisini ularning soniga bo'lishdan chiqqan son. Ikki qadam: avval hammasini qo'shamiz, keyin nechta son bo'lsa, shunchaga bo'lamiz. Masalan, uch, besh, yetti, to'qqiz: yig'indi yigirma to'rt, sonlar to'rtta, yigirma to'rt bo'lingan to'rt — olti.`,
          board: [
            { type: 'formula', latex: r`\text{o'rta qiymat} = \text{yig'indi} : \text{soni}` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$(3 + 5 + 7 + 9) : 4 = 24 : 4 = 6$`, color: GREEN },
          ],
        },
        {
          say: r`Kitoblar jadvaliga qaytamiz: to'rt kunda yigirmata kitob. O'rtacha kuniga nechta? Yigirma bo'lingan to'rt — besh. Bu degani: agar har kuni bir xil olinganida, kuniga beshtadan bo'lardi. Diagrammada qizil chiziq — o'rta qiymat darajasi.`,
          board: [
            { type: 'write', text: r`$20 : 4 = 5$ — kuniga o'rtacha`, color: GREEN },
            ...chart([7, 3, 5, 5], ['Du', 'Se', 'Ch', 'Pa'], 0.7, 1, 8),
            level(5, 0.7),
          ],
        },
        {
          say: r`Tekshirib ko'raylik. Uch, besh, yetti va to'qqiz sonlarining o'rta arifmetik qiymati qancha? Yuqorida hisobladik — endi o'zingiz tanlang.`,
          board: [{ type: 'write', text: r`$3, 5, 7, 9$: o'rta qiymat $= \ ?$`, color: RED }],
          check: {
            question: 'O‘rta arifmetik qiymat:',
            choices: ['$6$', '$24$', '$4$', '$8$'],
            answerIndex: 0,
            explanation: r`$(3 + 5 + 7 + 9) : 4 = 24 : 4 = 6$. ($24$ — faqat yig'indi; $4$ — sonlar soni; $8 = 24 : 3$ — noto'g'ri songa bo'lingan.)`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\textbf{Diagrammadan o'qish.} Avval shkalaga qaraymiz: bu diagrammada har bir chiziq $2$ ga teng. Ustunlar: Du $6$, Se $8$, Ch $4$, Pa $10$, Ju $2$.

\textbf{O'rtacha:} $(6 + 8 + 4 + 10 + 2) : 5 = 30 : 5 = 6$.

\textbf{Tekshiruv:} o'rta qiymat har doim eng kichik va eng katta son orasida bo'ladi: $2 \le 6 \le 10$ ✓.`,
      steps: [
        {
          say: r`Endi diagrammadan o'qiymiz. Avval shkalaga qarang: bu yerda har bir chiziq bir emas, ikki! Bir haftada sinfimizga kelgan xatlar: dushanba — olti, seshanba — sakkiz, chorshanba — to'rt, payshanba — o'n, juma — ikki.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Shkala: har chiziq — 2', color: RED },
            ...chart([6, 8, 4, 10, 2], ['Du', 'Se', 'Ch', 'Pa', 'Ju'], 0.6, 2, 10),
          ],
        },
        {
          say: r`O'rtacha kuniga nechta xat? Qo'shamiz: olti, sakkiz, to'rt, o'n va ikki — o'ttiz. Beshta kun — o'ttiz bo'lingan besh, olti. Tekshiramiz: olti eng kichik son — ikki va eng katta son — o'n orasida. O'rtacha hech qachon chegaradan chiqmaydi.`,
          board: [
            { type: 'write', text: r`$(6 + 8 + 4 + 10 + 2) : 5 = 30 : 5 = 6$`, color: GREEN },
            { type: 'write', text: r`Tekshiruv: $2 \le 6 \le 10$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
            ...chart([6, 8, 4, 10, 2], ['Du', 'Se', 'Ch', 'Pa', 'Ju'], 0.6, 2, 10),
            level(6, 0.6),
          ],
        },
        {
          say: r`Endi siz. Agar xatlar soni boshqacha bo'lsa: dushanba — to'rt, seshanba — o'n, chorshanba — sakkiz, payshanba — ikki, juma — olti. O'rtacha kuniga nechta xat?`,
          board: [{ type: 'write', text: r`$4, 10, 8, 2, 6$: o'rtacha $= \ ?$`, color: RED }],
          check: {
            question: 'O‘rtacha kuniga nechta xat?',
            choices: ['$6$', '$30$', '$10$', '$8$'],
            answerIndex: 0,
            explanation: r`$(4 + 10 + 8 + 2 + 6) : 5 = 30 : 5 = 6$. Sonlar o'rni almashdi, lekin yig'indi va soni o'zgarmadi. ($30$ — yig'indi; $10$ — eng katta; $8$ — o'rtadagi kun, chorshanba.)`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Uch kunlik harorat: $12^\circ$, $15^\circ$, $18^\circ$. O'rtacha haroratni toping.
\end{example}
\begin{solution}
$(12 + 15 + 18) : 3 = 45 : 3 = 15^\circ$.
\end{solution}
\begin{example}
Baholar: $5, 4, 3, 5, 3$. O'rtacha bahoni toping.
\end{example}
\begin{solution}
$(5 + 4 + 3 + 5 + 3) : 5 = 20 : 5 = 4$.
\end{solution}
\begin{example}
Do'kon to'rt kunda $20$, $35$, $25$, $40$ kg apelsin sotdi. Kuniga o'rtacha qancha sotilgan?
\end{example}
\begin{solution}
$(20 + 35 + 25 + 40) : 4 = 120 : 4 = 30$ kg.
\end{solution}
\begin{example}
Velosipedchi $3$ soat yurdi: birinchi soatda $14$ km, ikkinchisida $12$ km, uchinchisida $16$ km. O'rtacha tezligini toping.
\end{example}
\begin{solution}
$(14 + 12 + 16) : 3 = 42 : 3 = 14$ km/soat.
\end{solution}
\begin{example}
To'rtta sonning o'rta qiymati $10$. Uchtasi: $8$, $12$, $9$. To'rtinchisini toping.
\end{example}
\begin{solution}
Yig'indi: $10 \cdot 4 = 40$; $\ 40 - (8 + 12 + 9) = 40 - 29 = 11$.
\end{solution}`,
      steps: [
        {
          say: r`Misollarga o'tamiz. Birinchisi: uch kunlik harorat — o'n ikki, o'n besh va o'n sakkiz gradus. O'rtacha harorat qancha? Qo'shamiz: qirq besh. Uch kun — qirq besh bo'lingan uch, o'n besh gradus. Tekshiruv: o'n besh o'n ikki bilan o'n sakkiz orasida.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $(12 + 15 + 18) : 3 = 45 : 3 = 15^\circ$`, color: GREEN },
            ...chart([12, 15, 18], ['1-kun', '2-kun', '3-kun'], 0.3, 3, 18),
            level(15, 0.3),
          ],
        },
        {
          say: r`Ikkinchisi: Laylo bir haftada beshta baho oldi: besh, to'rt, uch, besh, uch. Uning o'rtacha bahosi qancha?`,
          board: [{ type: 'write', text: r`2) $5, 4, 3, 5, 3$: o'rtacha baho?`, color: BLUE }],
          check: {
            question: 'O‘rtacha baho:',
            choices: ['$4$', '$20$', '$5$', '$3$'],
            answerIndex: 0,
            explanation: r`$(5 + 4 + 3 + 5 + 3) : 5 = 20 : 5 = 4$. ($20$ — yig'indi; $5$ — eng katta va eng ko'p uchragan baho; $3$ — eng kichigi.)`,
          },
        },
        {
          say: r`Uchinchisi: diagrammada do'kon to'rt kunda sotgan apelsinlar ko'rsatilgan. Shkalaga qarang: har bir chiziq — besh kilogramm. Kuniga o'rtacha necha kilogramm sotilgan?`,
          board: [
            { type: 'write', text: '3) Shkala: har chiziq — 5 kg', color: BLUE },
            ...chart([20, 35, 25, 40], ['Du', 'Se', 'Ch', 'Pa'], 0.15, 5, 40),
          ],
          check: {
            question: 'Kuniga o‘rtacha necha kilogramm?',
            choices: ['$30$ kg', '$120$ kg', '$40$ kg', '$24$ kg'],
            answerIndex: 0,
            explanation: r`Diagrammadan: $20, 35, 25, 40$. $\ (20 + 35 + 25 + 40) : 4 = 120 : 4 = 30$ kg. ($120$ — jami; $40$ — eng ko'p sotilgan kun; $24 = 120 : 5$ — noto'g'ri songa bo'lingan.)`,
          },
        },
        {
          say: r`To'rtinchisi: velosipedchi uch soat yurdi. Birinchi soatda o'n to'rt, ikkinchisida o'n ikki, uchinchisida o'n olti kilometr bosdi. Uning o'rtacha tezligi qancha?`,
          board: [
            { type: 'write', text: r`4) $14$, $12$, $16$ km — o'rtacha tezlik?`, color: BLUE },
          ],
          check: {
            question: 'O‘rtacha tezlik:',
            choices: ['$14$ km/soat', '$42$ km/soat', '$16$ km/soat', '$21$ km/soat'],
            answerIndex: 0,
            explanation: r`$(14 + 12 + 16) : 3 = 42 : 3 = 14$ km/soat — butun yo'l bo'lingan vaqt. ($42$ — jami yo'l; $16$ — eng tez soat; $21 = 42 : 2$ — noto'g'ri songa bo'lingan.)`,
          },
        },
        {
          say: r`Beshinchisi — detektiv masala. To'rtta sonning o'rta qiymati o'n. Ulardan uchtasi ma'lum: sakkiz, o'n ikki va to'qqiz. To'rtinchi son qancha? Ishora: o'rta qiymatdan yig'indini topish mumkin.`,
          board: [
            { type: 'write', text: r`5) o'rtacha $10$, sonlar: $8, 12, 9, \ ?$`, color: BLUE },
            { type: 'write', text: r`Yig'indi $= 10 \cdot 4 = \ ?$` },
          ],
          check: {
            question: 'To‘rtinchi son:',
            choices: ['$11$', '$10$', '$40$', '$29$'],
            answerIndex: 0,
            explanation: r`Yig'indi $= 10 \cdot 4 = 40$; uchtasining yig'indisi $8 + 12 + 9 = 29$; to'rtinchisi $40 - 29 = 11$. Tekshiruv: $(8 + 12 + 9 + 11) : 4 = 40 : 4 = 10$ ✓.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Nolni sanamaslik. Uch kunda $4$, $0$, $8$ ta xat keldi: o'rtacha $(4 + 0 + 8) : 3 = 4$. «$12 : 2 = 6$» — \emph{noto'g'ri}: nol ham bitta kunning qiymati.
\end{remark}
\begin{remark}[2-xato]
Javobni tekshirmaslik. O'rta qiymat eng kichik va eng katta son orasida bo'ladi; yig'indini o'rta qiymat deb yozish ($24$ ni) darhol ko'rinadi.
\end{remark}
\begin{remark}[3-xato]
Shkalani o'qimaslik: har bir chiziq $2$ yoki $5$ ga teng bo'lishi mumkin. Avval shkalaga qaraymiz.
\end{remark}`,
      steps: [
        {
          say: r`Endi tez-tez uchraydigan xatolar. Birinchisi — nolni sanamaslik. Uch kunda to'rtta, nolta va sakkizta xat keldi. Yig'indi — o'n ikki. Ba'zilar ikkiga bo'lishadi, chunki nolni «hech narsa» deb o'ylashadi. Yo'q, kunlar uchta! O'n ikki bo'lingan uch — to'rt.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$4, 0, 8$: $\ 12 : 2 = 6$ ✗`, color: RED },
            { type: 'write', text: r`$4, 0, 8$: $\ 12 : 3 = 4$ ✓`, color: GREEN },
            { type: 'box', color: GREEN },
            ...chart([4, 0, 8], ['1-kun', '2-kun', '3-kun'], 0.6, 2, 8),
          ],
        },
        {
          say: r`Ikkinchi xato — javobni tekshirmaslik. O'rtacha har doim eng kichik va eng katta son orasida. Agar o'rtacha baho yigirma chiqsa — demak, bo'lish unutilgan! Uchinchi xato — shkalani o'qimaslik. Har bir chiziq bir, ikki yoki beshga teng bo'lishi mumkin. Avval shkalaga qarang.`,
          board: [
            { type: 'write', text: 'Eng kichik ≤ o‘rtacha ≤ eng katta', color: GREEN },
            { type: 'write', text: 'Avval shkalaga qara!', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Siz hakam bo'ling. Uch kunda to'rtta, nolta va sakkizta xat keldi. To'rtta o'quvchi o'rtachani to'rt xil hisobladi. Qaysi biri to'g'ri?`,
          board: [{ type: 'write', text: r`$4, 0, 8$ — kim to'g'ri?`, color: RED }],
          check: {
            question: 'Qaysi hisob to‘g‘ri?',
            choices: [
              r`$(4 + 8) : 2 = 6$`,
              r`$4 + 0 + 8 = 12$, o'rtacha $12$`,
              r`$(8 - 4) : 2 = 2$`,
              r`$(4 + 0 + 8) : 3 = 4$`,
            ],
            answerIndex: 3,
            explanation: r`Uch kun — uchta son, nol ham: $(4 + 0 + 8) : 3 = 4$ ✓. Birinchisida nol tashlab ketilgan; ikkinchisida bo'lish unutilgan ($12 > 8$ — chegaradan chiqdi); uchinchisi — o'rtacha emas, farqning yarmi.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item Ustunli diagramma: ustun balandligi — qiymat; avval shkalaga qaraymiz.
\item O'rta arifmetik qiymat $=$ yig'indi $:$ sonlar soni (nollar ham sanaladi).
\item Tekshiruv: eng kichik son $\le$ o'rta qiymat $\le$ eng katta son.
\item Teskari masala: yig'indi $=$ o'rta qiymat $\cdot$ soni.
\end{itemize}
\textbf{Keyingi mavzular:} 5-sinfda — o'nli kasrli o'rta qiymat; 7-sinfda — moda va mediana.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Diagrammada ustun balandligi qiymatni ko'rsatadi, avval shkalaga qaraymiz. O'rta qiymat — hammaga teng bo'lib berilgandagi son: yig'indini sonlar soniga bo'lamiz, nollarni ham sanaymiz. Tekshiruv: o'rtacha eng kichik va eng katta son orasida bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`\text{o'rta qiymat} = \text{yig'indi} : \text{soni}` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Eng kichik ≤ o‘rtacha ≤ eng katta', color: GREEN },
            { type: 'write', text: 'Avval shkala, nollarni ham sana' },
          ],
        },
        {
          say: r`Uyda bir hafta davomida har kuni necha minut kitob o'qiganingizni yozib boring. Hafta oxirida diagramma chizing va kuniga o'rtacha necha minut o'qiganingizni hisoblang. Barakalla, ajoyib ishladingiz!`,
          board: [{ type: 'write', text: 'Uyga: o‘qish diagrammasi', color: GRAY }],
        },
      ],
    },
  ],
};
