import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 8-sinf. Tushuncha darsi: o'xshash uchburchaklar va o'xshashlik alomatlari — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g8-s4',
  conceptId: 'g8-similarity',
  locale: 'uz',
  grade: 8,
  plan: {
    title: "O'xshash uchburchaklar",
    objectives: [
      "O'xshash uchburchaklarning ta'rifini va o'xshashlik koeffitsiyentini tushuntira oladi",
      "Ikki burchak bo'yicha o'xshashlik alomatini asoslay oladi va boshqa alomatlarni biladi",
      'Mos tomonlarni to‘g‘ri juftlab, proporsiya tuza oladi',
      "O'xshash uchburchaklar yuzalari nisbati k² ekanini qo'llay oladi",
      "Soya, parallel kesma, trapetsiya diagonallari va to'g'ri burchakli uchburchak balandligi masalalarini yecha oladi",
    ],
    prerequisites: [
      'Proporsiya va uning asosiy xossasi',
      'Uchburchaklar tengligi alomatlari',
      'Parallel to‘g‘ri chiziqlarda burchaklar, Fales teoremasi',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: proporsiya',
        goal: 'Proporsiyaning asosiy xossasini va teng uchburchaklarni yangilash',
        keyPoints: ['a/b = c/d ⇔ ad = bc', 'x/6 = 4/3 → x = 8'],
        exampleIdeas: ['x/10 = 3/5'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Daraxt balandligini soyadan topamiz',
        goal: 'Chiqib o‘lchab bo‘lmaydigan balandlikni topish zaruratini ko‘rsatish',
        keyPoints: ['1,5 m tayoq — 2 m soya, daraxt soyasi 12 m'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Kattalashtirilgan uchburchak',
        goal: 'Shakl saqlanganda burchaklar teng, tomonlar proporsional ekanini payqash',
        keyPoints: ['3, 4, 5 → 6, 8, 10', 'Burchaklar o‘zgarmaydi', 'Nisbatlar bir xil: k = 2'],
        exampleIdeas: ['4, 6, 8 va eng kichik tomoni 6'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: "Ta'rif va o'xshashlik alomatlari",
        goal: "Ta'rif, ikki burchak alomati isboti bilan, qolgan alomatlar va yuzalar nisbati",
        keyPoints: [
          "Ta'rif: burchaklar teng, tomonlar proporsional",
          'I alomat: ikki burchak (isbot: parallel kesma)',
          'II va III alomatlar',
          'S₁ : S₂ = k²',
        ],
        exampleIdeas: ['Qaysi juftlik o‘xshash?'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Masalani qanday yechamiz',
        goal: 'Mos uchlarni topish va proporsiya tuzish algoritmi; ikki tipik chizma',
        keyPoints: [
          'Teng burchaklarni toping',
          'Uchlarni bir xil tartibda yozing',
          'Proporsiya tuzing',
          'DE ∥ AC va «kapalak» chizmasi',
        ],
        exampleIdeas: ['ΔABC ∼ ΔKLM: AB/KL = ?'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Soya → parallel kesma → trapetsiya → yuzalar → balandlik',
        keyPoints: [
          'Daraxt balandligi',
          'DE ∥ AC: BD = 4, DA = 2, DE = 6',
          'Trapetsiya: asoslar 12 va 4, AC = 8',
          'k = 3, kichik yuz 5',
          'CH ⟂ AB, AH = 4, HB = 9',
        ],
        exampleIdeas: ['9 m', 'AC = 9', 'AO = 6', 'S = 45', 'CH = 6, S = 39'],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Mos tomonlarni adashtirish, kesma o‘rniga butun tomonni olmaslik, yuzalarda k ni ishlatish',
        keyPoints: [
          'Mos bo‘lmagan tomonlarni juftlash',
          'BD/DA = DE/AC deb yozish',
          'S₁ : S₂ = k deb hisoblash',
        ],
        exampleIdeas: ['AC = 3 ?!', 'k = 2 : 5, S = 8 → 50'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Tushunchani jamlash',
        keyPoints: [
          "O'xshash: burchaklar teng, tomonlar proporsional.",
          'Ko‘pincha ikki burchak alomati ishlatiladi.',
          'Perimetrlar nisbati k, yuzalar nisbati k².',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Ikki nisbatning tengligi \textbf{proporsiya} deyiladi: $\frac{a}{b} = \frac{c}{d}$. Proporsiyaning asosiy xossasi: chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng, $ad = bc$.
\begin{example}
$\frac{x}{6} = \frac{4}{3}$: $\ 3x = 24$, $\ x = 8$.
\end{example}
Teng uchburchaklar — shakli ham, o'lchami ham bir xil uchburchaklar. Bugun shakli bir xil, lekin o'lchami har xil bo'lishi mumkin bo'lgan uchburchaklarni o'rganamiz.`,
      steps: [
        {
          say: r`Salom! Bugungi mavzu — o'xshash uchburchaklar. U bilan masofalarni o'lchamasdan topishni o'rganamiz. Avval proporsiyani eslaylik: ikki nisbat teng bo'lsa, chetki hadlar ko'paytmasi o'rta hadlar ko'paytmasiga teng.`,
          board: [
            { type: 'write', text: 'Proporsiya', color: BLUE },
            { type: 'formula', latex: r`\frac{a}{b} = \frac{c}{d} \iff ad = bc` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Masalan, iks bo'lingan olti teng to'rt bo'lingan uch. Ko'paytmalarni tenglaymiz: uch iks teng yigirma to'rt, iks — sakkiz. Teng uchburchaklarni ham eslang: ularning shakli ham, o'lchami ham bir xil. Bugun esa shakli bir xil, o'lchami har xil uchburchaklar haqida gaplashamiz.`,
          board: [
            { type: 'write', text: r`$\frac{x}{6} = \frac{4}{3}$: $\ 3x = 24$, $\ x = 8$` },
            { type: 'write', text: 'Teng: shakl ham, o‘lcham ham bir xil' },
            { type: 'write', text: 'O‘xshash: faqat shakl bir xil', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Iks bo'lingan o'n teng uch bo'lingan besh. Iks nechaga teng?`,
          board: [{ type: 'write', text: r`$\frac{x}{10} = \frac{3}{5}$`, color: RED }],
          check: {
            question: r`$\frac{x}{10} = \frac{3}{5}$ bo'lsa, $x = \ ?$`,
            choices: ['$6$', r`$\frac{3}{50}$`, r`$16\frac{2}{3}$`, '$2$'],
            answerIndex: 0,
            explanation: r`$5x = 30$, $\ x = 6$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
Quyoshli kunda uzunligi $1{,}5$ m bo'lgan tik tayoqning soyasi $2$ m, daraxtning soyasi esa $12$ m. Daraxtning balandligi qancha?
\end{example}
Daraxtga chiqib o'lchash qiyin. Lekin quyosh nurlari parallel tushadi, shuning uchun tayoq va daraxt hosil qilgan ikki to'g'ri burchakli uchburchakda nur bilan yer orasidagi burchak bir xil. Bunday uchburchaklar bir-birining «kattalashtirilgan nusxasi» — ularning tomonlari qanday bog'langan?`,
      steps: [
        {
          say: r`Endi qiziq masala. Hovlida baland daraxt bor, unga chiqib o'lchab bo'lmaydi. Quyoshli kunda bir yarim metrli tayoq tik qo'yildi — uning soyasi ikki metr. Daraxtning soyasi o'n ikki metr. Daraxt qancha baland?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -4],
                [-7, -2.5],
                [-5, -4],
              ],
            },
            {
              type: 'polygon',
              points: [
                [0, -4],
                [0, 0.5],
                [6, -4],
              ],
            },
            { type: 'write', text: r`Tayoq $1{,}5$ m — soya $2$ m`, color: BLUE },
            { type: 'write', text: r`Daraxt $h$ — soya $12$ m`, color: BLUE },
          ],
        },
        {
          say: r`Quyosh nurlari parallel tushadi, shuning uchun ikkala uchburchakda nur bilan yer orasidagi burchak bir xil, ikkalasida to'g'ri burchak ham bor. Ular xuddi bir rasmning kichik va katta nusxasi. Bunday uchburchaklarning tomonlari qanday bog'langan? Shuni bilsak, masala bir qatorda yechiladi.`,
          board: [
            { type: 'write', text: 'Burchaklar bir xil → shakl bir xil' },
            { type: 'write', text: 'Tomonlar qanday bog‘langan?', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Tomonlari $3$, $4$, $5$ bo'lgan uchburchakni har bir tomonini ikki marta uzaytirib qayta chizamiz: $6$, $8$, $10$. Transportir bilan o'lchasak, burchaklar o'zgarmagan. Mos tomonlar nisbati esa bir xil:
\[ \frac{6}{3} = \frac{8}{4} = \frac{10}{5} = 2. \]
Shakl saqlanadi, faqat o'lcham $2$ marta kattalashadi. Teskarisi ham to'g'ri: burchaklari mos ravishda teng uchburchaklarni chizsak, ularning mos tomonlari nisbati bir xil chiqadi.`,
      steps: [
        {
          say: r`Keling, o'zimiz tajriba qilamiz. Tomonlari uch, to'rt, besh bo'lgan uchburchak chizamiz. Endi har bir tomonni ikki marta uzaytiramiz: olti, sakkiz, o'n. Qarang, katta uchburchak kichigining aynan kattalashtirilgan nusxasi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-7, -3],
                [-4, -3],
                [-7, 1],
              ],
              labels: ['A', 'B', 'C'],
            },
            {
              type: 'polygon',
              points: [
                [-1, -3],
                [5, -3],
                [-1, 5],
              ],
              labels: ['A₁', 'B₁', 'C₁'],
            },
            { type: 'write', text: r`$3,\ 4,\ 5 \;\to\; 6,\ 8,\ 10$` },
          ],
        },
        {
          say: r`Burchaklarni transportir bilan o'lchasak, ular o'zgarmagan: A burchak A birinchiga, B burchak B birinchiga teng. Mos tomonlarning nisbati esa hamma joyda ikki: olti bo'lingan uch, sakkiz bo'lingan to'rt, o'n bo'lingan besh. Bu umumiy son — o'xshashlik koeffitsiyenti.`,
          board: [
            {
              type: 'write',
              text: r`$\angle A = \angle A_1$, $\ \angle B = \angle B_1$, $\ \angle C = \angle C_1$`,
            },
            { type: 'formula', latex: r`\frac{6}{3} = \frac{8}{4} = \frac{10}{5} = 2 = k` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi siz: uchburchakning tomonlari to'rt, olti va sakkiz. Unga o'xshash uchburchakning eng kichik tomoni olti. Avval koeffitsiyentni toping, keyin eng katta tomonni.`,
          board: [{ type: 'write', text: r`$4,\ 6,\ 8 \;\to\; 6,\ ?,\ ?$`, color: RED }],
          check: {
            question: r`O'xshash uchburchakning eng katta tomoni nechaga teng?`,
            choices: ['$10$', '$12$', '$9$', '$16$'],
            answerIndex: 1,
            explanation: r`$k = \frac{6}{4} = 1{,}5$; tomonlar $6$, $9$, $12$. Eng kattasi $8 \cdot 1{,}5 = 12$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
Agar $\triangle ABC$ va $\triangle A_1B_1C_1$ da $\angle A = \angle A_1$, $\angle B = \angle B_1$, $\angle C = \angle C_1$ va
\[ \frac{A_1B_1}{AB} = \frac{B_1C_1}{BC} = \frac{A_1C_1}{AC} = k \]
bo'lsa, ular \textbf{o'xshash} deyiladi: $\triangle A_1B_1C_1 \sim \triangle ABC$. $k$ — \textbf{o'xshashlik koeffitsiyenti}.
\end{definition}
\begin{theorem}[I alomat — ikki burchak bo'yicha]
Agar bir uchburchakning ikki burchagi ikkinchisining ikki burchagiga teng bo'lsa, bu uchburchaklar o'xshash.
\end{theorem}
\begin{proof}
$\angle A = \angle A_1$, $\angle B = \angle B_1$ bo'lsin. Uchinchi burchaklar ham teng: $\angle C = 180^\circ - \angle A - \angle B = \angle C_1$. $AB$ nurda $AB_2 = A_1B_1$ kesmani qo'yamiz va $B_2C_2 \parallel BC$ o'tkazamiz. Mos burchaklar: $\angle AB_2C_2 = \angle B = \angle B_1$, shuning uchun $\triangle AB_2C_2 = \triangle A_1B_1C_1$ (tomon va ikki burchak bo'yicha). Parallel to'g'ri chiziqlar burchak tomonlaridan proporsional kesmalar ajratadi:
\[ \frac{AB_2}{AB} = \frac{AC_2}{AC}, \]
xuddi shunday (orqali $C_2$ dan $AB$ ga parallel o'tkazib) $\frac{B_2C_2}{BC}$ ham shu nisbatga teng. Demak, $\triangle A_1B_1C_1$ ning tomonlari $\triangle ABC$ ning tomonlariga proporsional.
\end{proof}
\begin{property}[boshqa alomatlar va yuzalar]
II alomat: ikki tomoni proporsional va ular orasidagi burchaklar teng. III alomat: uchala tomoni proporsional. O'xshash uchburchaklarning perimetrlari nisbati $k$ ga, yuzalari nisbati $k^2$ ga teng: $\frac{S_1}{S} = k^2$.
\end{property}`,
      steps: [
        {
          say: r`Endi aniq ta'rif. Ikki uchburchakning burchaklari mos ravishda teng va mos tomonlari proporsional bo'lsa, ular o'xshash deyiladi. Belgisi — to'lqin chiziq. Mos tomonlarning umumiy nisbati k — o'xshashlik koeffitsiyenti.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: "O'xshash uchburchaklar", color: BLUE },
            {
              type: 'write',
              text: r`$\angle A = \angle A_1$, $\ \angle B = \angle B_1$, $\ \angle C = \angle C_1$`,
            },
            {
              type: 'formula',
              latex: r`\frac{A_1B_1}{AB} = \frac{B_1C_1}{BC} = \frac{A_1C_1}{AC} = k`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Olti shartni tekshirish shart emas — ikkita burchak yetarli! Bu birinchi alomat. Isbot g'oyasi: katta uchburchak tomonida kichik uchburchak tomoniga teng kesma qo'yamiz va uchinchi tomonga parallel chiziq o'tkazamiz. Kesilgan uchburchak kichik uchburchakka teng, parallel chiziq esa tomonlarni proporsional bo'laklarga ajratadi.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-5, -4],
                [5, -4],
                [1, 4],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'line', from: [0, -4], to: [-2, 0], color: RED },
            { type: 'point', at: [0, -4], label: 'B₂' },
            { type: 'point', at: [-2, 0], label: 'C₂' },
            { type: 'write', text: r`$AB_2 = A_1B_1$, $\ B_2C_2 \parallel BC$` },
            { type: 'write', text: r`$\triangle AB_2C_2 = \triangle A_1B_1C_1$` },
            { type: 'formula', latex: r`\frac{AB_2}{AB} = \frac{AC_2}{AC} = \frac{B_2C_2}{BC}` },
          ],
        },
        {
          say: r`Yana ikki alomat bor: ikki tomon proporsional va ular orasidagi burchak teng bo'lsa, yoki uchala tomon proporsional bo'lsa. Va muhim xossa: perimetrlar nisbati k, yuzalar nisbati esa k kvadrat. Chunki yuzada ikki o'lcham — asos ham, balandlik ham — k marta kattalashadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'I: ikki burchak', color: GREEN },
            { type: 'write', text: 'II: ikki tomon proporsional + orasidagi burchak' },
            { type: 'write', text: 'III: uch tomon proporsional' },
            { type: 'formula', latex: r`\frac{P_1}{P} = k,\qquad \frac{S_1}{S} = k^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Tekshiramiz. Birinchi uchburchakning burchaklari ellik va yetmish gradus. Qaysi uchburchak unga albatta o'xshash? Uchinchi burchakni hisoblashni unutmang.`,
          board: [
            {
              type: 'write',
              text: r`$\triangle_1$: $\ 50^\circ$, $\ 70^\circ$, $\ ?$`,
              color: RED,
            },
          ],
          check: {
            question: r`Burchaklari $50^\circ$ va $70^\circ$ bo'lgan uchburchakka qaysi uchburchak albatta o'xshash?`,
            choices: [
              r`Burchaklari $40^\circ$ va $70^\circ$`,
              r`Burchaklari $60^\circ$ va $70^\circ$`,
              r`Burchaklari $50^\circ$ va $80^\circ$`,
              r`Ikki tomoni $2$ marta katta`,
            ],
            answerIndex: 1,
            explanation: r`Uchinchi burchak $180^\circ - 50^\circ - 70^\circ = 60^\circ$. Burchaklari $60^\circ$ va $70^\circ$ bo'lgan uchburchakning uchinchisi $50^\circ$ — ikki burchak teng, demak o'xshash.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[o'xshashlik masalasini yechish]
\begin{enumerate}
\item Teng burchaklar juftlarini toping (umumiy burchak, vertikal burchaklar, parallel to'g'ri chiziqlardagi burchaklar).
\item O'xshashlikni uchlarini \emph{mos tartibda} yozing: $\triangle ABC \sim \triangle KLM$ — $A \leftrightarrow K$, $B \leftrightarrow L$, $C \leftrightarrow M$.
\item Proporsiya tuzing: $\frac{AB}{KL} = \frac{BC}{LM} = \frac{AC}{KM}$ va noma'lumni toping.
\end{enumerate}
\end{rule}
Ikki tipik chizma: \textbf{1)} uchburchakda tomonga parallel kesma $DE \parallel AC$: $\triangle DBE \sim \triangle ABC$ (umumiy $\angle B$ va mos burchaklar); \textbf{2)} «kapalak»: $AD \parallel BC$ bo'lganda diagonallar kesishgan $O$ nuqtada $\triangle AOD \sim \triangle COB$ (vertikal va ichki almashinuvchi burchaklar).`,
      steps: [
        {
          say: r`Endi usul — uch qadam. Birinchi: teng burchaklarni toping. Ikkinchi va eng muhimi: uchlarni mos tartibda yozing — teng burchakli uchlar bir xil o'rinda turishi kerak. Uchinchi: proporsiya tuzing.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '1) Teng burchaklarni topamiz', color: BLUE },
            { type: 'write', text: '2) Uchlarni mos tartibda yozamiz', color: BLUE },
            { type: 'underline', color: RED },
            { type: 'write', text: '3) Proporsiya tuzamiz', color: BLUE },
          ],
        },
        {
          say: r`Ikki tipik chizmani yodda tuting. Birinchisi: uchburchak ichida tomonga parallel kesma. Kichik uchburchak bilan katta uchburchakda B burchak umumiy, qolgan burchaklar parallel chiziqlardagi mos burchaklar. Ikkinchisi — kapalak: parallel kesmalar uchlarini kesishuvchi chiziqlar bilan tutashtirsak, vertikal burchaklar paydo bo'ladi.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [0, 5],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [-4, -1], to: [4, -1], color: RED },
            { type: 'point', at: [-4, -1], label: 'D' },
            { type: 'point', at: [4, -1], label: 'E' },
            {
              type: 'write',
              text: r`$DE \parallel AC \Rightarrow \triangle DBE \sim \triangle ABC$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Endi siz. Uchburchak A B C uchburchak K L M ga o'xshash deb yozilgan. A B tomon bo'lingan qaysi tomonga teng nisbat koeffitsiyentni beradi? Uchlarning tartibiga qarang.`,
          board: [
            {
              type: 'write',
              text: r`$\triangle ABC \sim \triangle KLM$: $\ \frac{AB}{?}$`,
              color: RED,
            },
          ],
          check: {
            question: r`$\triangle ABC \sim \triangle KLM$ bo'lsa, $AB$ tomonga mos tomon qaysi?`,
            choices: ['$KM$', '$LM$', '$KL$', '$ML$'],
            answerIndex: 2,
            explanation: r`Tartib bo'yicha $A \leftrightarrow K$, $B \leftrightarrow L$, demak $AB \leftrightarrow KL$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
Darsning boshidagi masala: tayoq $1{,}5$ m, soyasi $2$ m; daraxt soyasi $12$ m.
\end{example}
\begin{solution}
Uchburchaklar ikki burchak bo'yicha o'xshash: $\frac{h}{1{,}5} = \frac{12}{2}$, $\ h = 1{,}5 \cdot 6 = 9$ m.
\end{solution}
\begin{example}
$\triangle ABC$ da $DE \parallel AC$, $D \in AB$, $E \in BC$; $BD = 4$, $DA = 2$, $DE = 6$. $AC$ ni toping.
\end{example}
\begin{solution}
$\triangle DBE \sim \triangle ABC$, $BA = 4 + 2 = 6$: $\frac{DE}{AC} = \frac{BD}{BA}$, $\ \frac{6}{AC} = \frac{4}{6}$, $\ AC = 9$.
\end{solution}
\begin{example}
$ABCD$ trapetsiyaning asoslari $AD = 12$, $BC = 4$, diagonallari $O$ nuqtada kesishadi, $AC = 8$. $AO$ ni toping.
\end{example}
\begin{solution}
$\triangle AOD \sim \triangle COB$, $k = \frac{AD}{CB} = 3$, demak $AO = 3 \cdot OC$. $\ AO + OC = 8$: $\ 4 \cdot OC = 8$, $\ OC = 2$, $\ AO = 6$.
\end{solution}
\begin{example}
Ikki o'xshash uchburchakning o'xshashlik koeffitsiyenti $3$, kichigining yuzi $5$. Kattasining yuzi qancha?
\end{example}
\begin{solution}
$S = 5 \cdot 3^2 = 45$.
\end{solution}
\begin{example}[imtihon darajasi]
$\triangle ABC$ da $\angle C = 90^\circ$, $CH$ — balandlik, $AH = 4$, $HB = 9$. $CH$ ni va uchburchak yuzini toping.
\end{example}
\begin{solution}
$\angle ACH = 90^\circ - \angle A = \angle B$, shuning uchun $\triangle ACH \sim \triangle CBH$ (ikki burchak): $\frac{AH}{CH} = \frac{CH}{HB}$, $\ CH^2 = 4 \cdot 9 = 36$, $\ CH = 6$. $\ S = \frac{1}{2} \cdot AB \cdot CH = \frac{1}{2} \cdot 13 \cdot 6 = 39$.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi — daraxt. Uchburchaklar o'xshash, chunki ikkalasida to'g'ri burchak va nurning bir xil burchagi bor. Daraxt soyasi tayoq soyasidan olti marta uzun, demak daraxt ham tayoqdan olti marta baland: bir yarim karra olti — to'qqiz metr.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\frac{h}{1{,}5} = \frac{12}{2} = 6$`, color: BLUE },
            { type: 'write', text: r`$h = 1{,}5 \cdot 6 = 9$ m`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi: uchburchakda D E kesma A C ga parallel. B D to'rt, D A ikki, D E olti. Kichik uchburchak D B E katta A B C ga o'xshash. Diqqat: proporsiyada B D ni butun B A tomoniga bo'lamiz, B A esa to'rt qo'shuv ikki — olti. A C ni o'zingiz toping.`,
          board: [
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [6, -4],
                [0, 5],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [-4, -1], to: [4, -1], color: RED },
            { type: 'point', at: [-4, -1], label: 'D' },
            { type: 'point', at: [4, -1], label: 'E' },
            { type: 'write', text: r`2) $BD = 4$, $\ DA = 2$, $\ DE = 6$`, color: BLUE },
            { type: 'formula', latex: r`\frac{DE}{AC} = \frac{BD}{BA} = \frac{4}{6}` },
          ],
          check: {
            question: r`$AC$ nechaga teng?`,
            choices: ['$3$', '$9$', '$12$', '$8$'],
            answerIndex: 1,
            explanation: r`$\frac{6}{AC} = \frac{4}{6}$, $\ 4 \cdot AC = 36$, $\ AC = 9$.`,
          },
        },
        {
          say: r`Uchinchisi — trapetsiya. Asoslar o'n ikki va to'rt, diagonallar O nuqtada kesishadi. Bu — kapalak chizmasi: A O D va C O B uchburchaklarda O dagi burchaklar vertikal, qolganlari parallel asoslardagi ichki almashinuvchi burchaklar. Koeffitsiyent — uch, demak A O kesma O C dan uch marta uzun. Hammasi sakkiz bo'lsa, O C — ikki, A O — olti.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [-2, 3],
                [2, 3],
                [6, -3],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-6, -3], to: [2, 3], color: RED },
            { type: 'line', from: [-2, 3], to: [6, -3], color: RED },
            { type: 'point', at: [0, 1.5], label: 'O' },
            { type: 'write', text: r`3) $AD = 12$, $\ BC = 4$, $\ AC = 8$`, color: BLUE },
            { type: 'write', text: r`$\triangle AOD \sim \triangle COB$, $\ k = 3$` },
            { type: 'write', text: r`$4 \cdot OC = 8$: $\ OC = 2$, $\ AO = 6$`, color: GREEN },
          ],
        },
        {
          say: r`To'rtinchisi — yuzalar. Koeffitsiyent uch, kichik uchburchak yuzi besh. Yuzalar nisbati k kvadrat, ya'ni to'qqiz. Katta uchburchak yuzi besh karra to'qqiz — qirq besh. O'n besh emas!`,
          board: [
            { type: 'write', text: r`4) $k = 3$, $\ S_1 = 5$`, color: BLUE },
            { type: 'write', text: r`$S = 5 \cdot 3^2 = 45$`, color: GREEN },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala. To'g'ri burchakli uchburchakda gipotenuzaga balandlik tushirildi, u gipotenuzani to'rt va to'qqizga bo'ldi. Balandlik ikki kichik uchburchak hosil qiladi va ular o'xshash: A C H burchak B burchakka teng, chunki ikkalasi ham to'qson ayiruv A. Proporsiyadan C H kvadrat teng to'rt karra to'qqiz. Endi C H va yuzni toping.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -3],
                [7, -3],
                [-2, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'line', from: [-2, 3], to: [-2, -3], color: RED },
            { type: 'point', at: [-2, -3], label: 'H' },
            { type: 'write', text: r`5) $AH = 4$, $\ HB = 9$`, color: BLUE },
            {
              type: 'write',
              text: r`$\triangle ACH \sim \triangle CBH$: $\ \frac{AH}{CH} = \frac{CH}{HB}$`,
            },
            { type: 'write', text: r`$CH^2 = AH \cdot HB = 36$` },
          ],
          check: {
            question: r`$CH$ va $S_{ABC}$ nechaga teng?`,
            choices: [
              r`$CH = 6$, $\ S = 39$`,
              r`$CH = 6$, $\ S = 78$`,
              r`$CH = 36$, $\ S = 234$`,
              r`$CH = 6{,}5$, $\ S = 42{,}25$`,
            ],
            answerIndex: 0,
            explanation: r`$CH = \sqrt{36} = 6$, $\ AB = 4 + 9 = 13$, $\ S = \frac{1}{2} \cdot 13 \cdot 6 = 39$.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Mos bo'lmagan tomonlarni juftlash. Proporsiyada faqat \emph{teng burchaklar qarshisidagi} tomonlar juftlanadi. Chizmada uchburchaklar burilgan bo'lsa, «chap — chapga, past — pastga» deb juftlash xato beradi.
\end{remark}
\begin{remark}[2-xato]
Parallel kesma masalasida bo'lakni butun tomon o'rniga olish: $BD = 4$, $DA = 2$, $DE = 6$ bo'lsa, «$\frac{BD}{DA} = \frac{DE}{AC}$, $AC = 3$» \emph{noto'g'ri}. $AC$ kesma $DE$ dan katta bo'lishi kerak edi! To'g'risi: $\frac{BD}{BA} = \frac{DE}{AC}$.
\end{remark}
\begin{remark}[3-xato]
Yuzalar nisbatini $k$ deb olish. $k = 3$ da yuzalar $3$ marta emas, $9$ marta farq qiladi.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — mos bo'lmagan tomonlarni juftlash. Chizmada uchburchak burilgan yoki ag'darilgan bo'lishi mumkin. Shuning uchun tomonlarni joylashuviga qarab emas, teng burchaklarga qarab juftlaymiz: teng burchaklar qarshisidagi tomonlar mos tomonlardir.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: '«Chap — chapga» ✗', color: RED },
            { type: 'write', text: 'Teng burchaklar qarshisidagi tomonlar ✓', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato — parallel kesma masalasida B D ni D A ga bo'lish. Shunda A C uch chiqadi — katta tomon kichik kesmadan qisqa bo'lib qoldi, bu bema'nilik! Kichik uchburchakning tomoni katta uchburchakning butun tomoniga bo'linadi. Uchinchi xato — yuzalar nisbatini k deb olish: yuzalar k kvadrat marta farq qiladi.`,
          board: [
            { type: 'write', text: r`$\frac{BD}{DA} = \frac{DE}{AC}$, $\ AC = 3$ ✗`, color: RED },
            { type: 'write', text: r`$\frac{BD}{BA} = \frac{DE}{AC}$, $\ AC = 9$ ✓`, color: GREEN },
            {
              type: 'write',
              text: r`$\frac{S_1}{S} = k$ ✗ $\qquad \frac{S_1}{S} = k^2$ ✓`,
              color: RED,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Ikki o'xshash uchburchakning mos tomonlari nisbati ikkiga besh, kichigining yuzi sakkiz. Kattasining yuzini toping.`,
          board: [
            { type: 'write', text: r`$k = \frac{2}{5}$, $\ S_1 = 8$, $\ S = \ ?$`, color: RED },
          ],
          check: {
            question: r`Katta uchburchakning yuzi nechaga teng?`,
            choices: ['$20$', '$50$', r`$3{,}2$`, '$40$'],
            answerIndex: 1,
            explanation: r`$\frac{S_1}{S} = \left(\frac{2}{5}\right)^2 = \frac{4}{25}$, $\ S = 8 \cdot \frac{25}{4} = 50$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item O'xshash uchburchaklar: burchaklari teng, mos tomonlari proporsional, $\frac{A_1B_1}{AB} = k$.
\item Alomatlar: ikki burchak; ikki tomon va ular orasidagi burchak; uch tomon.
\item Perimetrlar nisbati $k$, yuzalar nisbati $k^2$.
\item Tipik chizmalar: tomonga parallel kesma, trapetsiya diagonallari («kapalak»), to'g'ri burchakli uchburchakda gipotenuzaga balandlik: $CH^2 = AH \cdot HB$.
\end{itemize}
\textbf{Keyingi mavzular:} o'tkir burchakning sinusi, kosinusi, tangensi (ular o'xshashlik tufayli faqat burchakka bog'liq), aylanadagi proporsional kesmalar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. O'xshash uchburchaklarda burchaklar teng, mos tomonlar proporsional. Amalda ko'pincha ikki burchak alomatini ishlatamiz. Uchlarni mos tartibda yozing, perimetrlar k marta, yuzalar esa k kvadrat marta farq qilishini unutmang.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'formula',
              latex: r`\frac{A_1B_1}{AB} = \frac{B_1C_1}{BC} = \frac{A_1C_1}{AC} = k`,
            },
            { type: 'write', text: 'Alomat: ikki burchak teng' },
            { type: 'formula', latex: r`\frac{P_1}{P} = k,\qquad \frac{S_1}{S} = k^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`O'xshashlik keyingi mavzularning poydevori: sinus, kosinus va tangens aynan o'xshashlik tufayli faqat burchakka bog'liq. Milliy sertifikatda trapetsiya diagonallari va parallel kesma masalalari tez-tez uchraydi. Har bir masalada avval teng burchaklarni qidiring. Omad!`,
          board: [
            { type: 'write', text: 'Keyin: sin, cos, tg — o‘xshashlikdan' },
            { type: 'write', text: 'Avval: teng burchaklarni topamiz!', color: GREEN },
          ],
        },
      ],
    },
  ],
};
