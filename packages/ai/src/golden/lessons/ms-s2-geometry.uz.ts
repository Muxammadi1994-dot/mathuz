import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** Milliy sertifikat, 2-bosqich. Planimetriya (7–9-sinf): burchaklar, Pifagor va trigonometriya, yuzlar, o'xshashlik, aylana, sinuslar va kosinuslar teoremalari, vektorlar — oltin dars (imtihonga tayyorlov). */
export const lesson: GoldenLesson = {
  topicId: 'ms-s2-geometry',
  locale: 'uz',
  grade: null,
  plan: {
    title: 'Planimetriya (Milliy sertifikat)',
    objectives: [
      "Uchburchak va ko'pburchak burchaklariga oid masalalarni tez yecha oladi",
      "To'g'ri burchakli uchburchakda Pifagor teoremasi, trigonometrik nisbatlar va balandlik formulalarini qo'llay oladi",
      "Uchburchak, trapetsiya, romb yuzlarini va o'xshash shakllar yuzlari nisbatini hisoblay oladi",
      'Aylanaga oid burchaklar, R va r radiuslari, sinuslar va kosinuslar teoremalarini qo‘llay oladi',
      'Ochiq geometrik topshiriqlarni chizma, berilganlar va tekshirish bilan to‘liq yecha oladi',
    ],
    prerequisites: [
      'Uchburchak turlari va elementlari',
      'Kvadrat ildiz',
      "Burchakning sinusi va kosinusi (o'tkir burchak)",
    ],
    durationMin: 40,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Planimetriya imtihonda',
        goal: 'Geometriya topshiriqlarining imtihondagi o‘rni va ishlash tartibini ko‘rsatish',
        keyPoints: [
          '13–26-yopiq va 36–40-ochiq topshiriqlarda planimetriya bor',
          'Tartib: chizma → berilganlarni belgilash → kerakli formula',
          'Asosiy vositalar: burchaklar, Pifagor, yuzlar, o‘xshashlik, aylana va teoremalar',
        ],
        exampleIdeas: ['Uchburchakda 50° va 60° → 70°'],
      },
      {
        id: 'angles',
        kind: 'method',
        title: "Uchburchak va ko'pburchak burchaklari",
        goal: "Burchaklar yig'indisi va tashqi burchak xossalarini qo'llash",
        keyPoints: [
          "Uchburchak burchaklari yig'indisi 180°, tashqi burchak qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng",
          "n-burchak ichki burchaklari yig'indisi 180°(n − 2), tashqi burchaklari yig'indisi 360°",
          'Muntazam n-burchakning tashqi burchagi 360°/n',
        ],
        exampleIdeas: ['Muntazam oltiburchak: 120°', 'Ichki burchak 140° → n = 9'],
      },
      {
        id: 'right-triangle',
        kind: 'method',
        title: "To'g'ri burchakli uchburchak",
        goal: 'Pifagor teoremasi, trigonometrik nisbatlar va gipotenuzaga balandlik',
        keyPoints: [
          'c² = a² + b²; Pifagor uchliklari 3-4-5, 5-12-13, 6-8-10',
          'sin = qarshi katet/gipotenuza, cos = yopishgan katet/gipotenuza, tg = qarshi/yopishgan',
          'h = ab/c',
        ],
        exampleIdeas: ['6, 8 → 10; sin A = 0,8', 'h = 6 · 8/10 = 4,8'],
      },
      {
        id: 'areas',
        kind: 'method',
        title: 'Yuzlar',
        goal: "Asosiy yuz formulalarini va qachon qaysi birini qo'llashni ko'rsatish",
        keyPoints: [
          'S = ½ah = ½ab·sin C, Geron formulasi',
          'Trapetsiya: S = (a + b)/2 · h; romb: S = d₁d₂/2',
          'Teng yonli trapetsiyada balandlikni Pifagor bilan topish',
        ],
        exampleIdeas: ['13, 14, 15 → 84', 'Asoslari 4 va 10, yon tomoni 5 → S = 28'],
      },
      {
        id: 'similarity',
        kind: 'theorem',
        title: "O'xshashlik",
        goal: "O'xshash uchburchaklarda chiziqli o'lchamlar va yuzlar nisbatini qo'llash",
        keyPoints: [
          "Chiziqli o'lchamlar nisbati k, yuzlar nisbati k²",
          "Uchburchak tomoniga parallel to'g'ri chiziq o'xshash uchburchak ajratadi",
        ],
        exampleIdeas: ['BD : DA = 2 : 3, S = 50 → S_DBE = 8'],
      },
      {
        id: 'circle',
        kind: 'theorem',
        title: 'Aylana, sinuslar va kosinuslar teoremalari',
        goal: 'Aylanaga oid burchaklar, R va r, kosinuslar va sinuslar teoremalari',
        keyPoints: [
          'Ichki chizilgan burchak markaziy burchakning yarmiga teng; diametrga tiralgan burchak 90°',
          "To'g'ri burchakli uchburchakda R = c/2, r = (a + b − c)/2; umuman r = S/p",
          'a² = b² + c² − 2bc·cos A',
          'a/sin A = 2R',
        ],
        exampleIdeas: [
          '6, 8, 10: R = 5, r = 2',
          'b = 5, c = 8, A = 60° → a = 7',
          'a = 6, A = 30° → R = 6',
        ],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Imtihon misollari: oddiydan ochiq topshiriqqacha',
        goal: 'Blokning asosiy topshiriq turlarini imtihon darajasida yechish',
        keyPoints: [
          'Teng yonli uchburchak burchaklari',
          'Romb: tomon, yuz, balandlik',
          'Vektorlarning perpendikulyarligi',
          'Gipotenuzaga balandlik va proyeksiyalar',
          'Ochiq topshiriq: tomonlari 5, 7, 8 bo‘lgan uchburchak',
        ],
        exampleIdeas: [
          '40° → 70°, 70°',
          'd₁ = 12, d₂ = 16: a = 10, S = 96, h = 9,6',
          'a(2; m) ⊥ b(3; −6) → m = 1',
          'proyeksiyalar 4 va 9 → h = 6, S = 39',
          '5, 7, 8: 60°, S = 10√3',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik tuzoqlar',
        goal: "Planimetriyadagi eng ko'p uchraydigan xatolarni tahlil qilish",
        keyPoints: [
          'Yuzlar nisbatini k deb olish (k² o‘rniga)',
          'Pifagorda gipotenuzani adashtirish',
          'Ichki chizilgan va markaziy burchakni adashtirish',
        ],
        exampleIdeas: [
          'k = 1/2 → yuzlar 1/4',
          'c = 13, a = 5 → b = 12',
          'markaziy 100° → ichki 50°',
        ],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa va keyingi qadamlar',
        goal: 'Asosiy formulalarni jamlash va mashq rejasini berish',
        keyPoints: [
          "Har bir geometrik masalani chizmadan boshlaymiz: berilganlarni chizmaga yozamiz va to'g'ri burchakli uchburchak, o'xshash uchburchak yoki aylanani izlaymiz.",
          "To'g'ri burchakli uchburchakda Pifagor teoremasi va trigonometrik nisbatlar, ixtiyoriy uchburchakda kosinuslar va sinuslar teoremalari ishlaydi, yuz uchun S = ½ab·sin C va Geron formulasi qulay.",
          "O'xshash shakllarda chiziqli o'lchamlar k marta, yuzlar esa k² marta farq qiladi, ichki chizilgan burchak esa markaziy burchakning yarmiga teng.",
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Planimetriya Milliy sertifikatning \textbf{13–26-yopiq} (1 ball) va \textbf{36–40-ochiq} (2 ball) topshiriqlarida uchraydi. Ko'pincha so'raladi: burchaklar, to'g'ri burchakli uchburchak, yuzlar, o'xshashlik, aylana, kosinuslar va sinuslar teoremalari, vektorlar.
\begin{rule}[geometrik masalani yechish tartibi]
\begin{enumerate}
\item Qoralamaga chizma chizing (taxminan masshtabda).
\item Barcha berilganlarni chizmaga yozing.
\item To'g'ri burchakli uchburchak, o'xshash uchburchaklar yoki aylana izlang — ular formulani "ko'rsatadi".
\item Javobni mantiqan tekshiring: gipotenuza katetdan katta, burchaklar yig'indisi $180^\circ$.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Assalomu alaykum! Bugun Milliy sertifikatning planimetriya qismini takrorlaymiz. U 13–26-test topshiriqlarida va 36–40-ochiq topshiriqlarda keladi. Geometriyada formulani bilish yetarli emas — qaysi formulani qo'llashni ko'ra bilish kerak.`,
          board: [
            { type: 'write', text: '13–26: yopiq, 1 ball; 36–40: ochiq, 2 ball', color: BLUE },
            { type: 'write', text: 'Burchaklar, Pifagor, yuzlar, o‘xshashlik' },
            { type: 'write', text: 'Aylana, sinus va kosinus teoremalari, vektorlar' },
          ],
        },
        {
          say: r`Shuning uchun har bir masalada bir xil tartib: chizma, berilganlarni chizmaga yozish, keyin to'g'ri burchakli uchburchak, o'xshash uchburchak yoki aylanani izlash. Ko'pincha chizmaning o'zi yechimni ko'rsatib beradi.`,
          board: [
            { type: 'write', text: 'Chizma → berilganlar → kalit shakl → formula', color: RED },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Qizib olamiz. Uchburchakning ikki burchagi 50 va 60 gradus. Uchinchisi necha gradus? Bu bir necha soniyalik savol bo'lishi kerak.`,
          board: [{ type: 'write', text: r`$50^\circ + 60^\circ + x = 180^\circ$`, color: BLUE }],
          check: {
            question: r`Uchburchakning ikki burchagi $50^\circ$ va $60^\circ$. Uchinchisi?`,
            choices: [r`$70^\circ$`, r`$80^\circ$`, r`$110^\circ$`, r`$60^\circ$`],
            answerIndex: 0,
            explanation: r`$180^\circ - 50^\circ - 60^\circ = 70^\circ$.`,
          },
        },
      ],
    },
    /* 2. angles */
    {
      materialLatex: r`\begin{theorem}
Uchburchak ichki burchaklarining yig'indisi $180^\circ$. Uchburchakning tashqi burchagi unga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng.
\end{theorem}
\begin{property}
Qavariq $n$-burchak ichki burchaklarining yig'indisi $180^\circ(n - 2)$, tashqi burchaklari yig'indisi (har bir uchda bittadan) $360^\circ$. Muntazam $n$-burchakning tashqi burchagi $\frac{360^\circ}{n}$, ichki burchagi $180^\circ - \frac{360^\circ}{n}$.
\end{property}
\begin{example}
Muntazam oltiburchak: tashqi burchak $60^\circ$, ichki burchak $120^\circ$.
\end{example}
\begin{example}
Muntazam ko'pburchakning ichki burchagi $140^\circ$. Tashqi burchak $40^\circ$, demak $n = 360^\circ : 40^\circ = 9$.
\end{example}`,
      steps: [
        {
          say: r`Burchaklardan boshlaymiz. Uchburchak burchaklari yig'indisi 180 gradus — buni hamma biladi. Lekin imtihonda tashqi burchak xossasi ko'proq vaqt tejaydi: tashqi burchak unga qo'shni bo'lmagan ikki ichki burchak yig'indisiga teng. Chizmaga qarang.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -3],
                [3, -3],
                [-1, 3],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'line', from: [3, -3], to: [7, -3] },
            { type: 'angle', vertex: [3, -3], a: [7, -3], b: [-1, 3] },
            { type: 'write', text: r`$\angle A + \angle B + \angle C = 180^\circ$` },
            { type: 'write', text: r`Tashqi: $\angle CBD = \angle A + \angle C$`, color: RED },
          ],
        },
        {
          say: r`Ko'pburchakda ichki burchaklar yig'indisi 180 karra n minus ikki. Lekin muntazam ko'pburchak masalalarida tashqi burchak orqali ishlash ancha tez: tashqi burchaklar yig'indisi har doim 360 gradus. Oltiburchakda tashqi burchak oltmish, ichki esa bir yuz yigirma.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`S_n = 180^\circ(n - 2)` },
            {
              type: 'write',
              text: r`Muntazam: tashqi burchak $= \frac{360^\circ}{n}$`,
              color: RED,
            },
            { type: 'box', color: RED },
            {
              type: 'write',
              text: r`$n = 6$: $\ 60^\circ$, ichki $180^\circ - 60^\circ = 120^\circ$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Endi teskari savol, imtihonda aynan shunday keladi. Muntazam ko'pburchakning ichki burchagi 140 gradus. Uning nechta tomoni bor? Maslahat: avval tashqi burchakni toping.`,
          board: [
            {
              type: 'write',
              text: r`Ichki $140^\circ \Rightarrow$ tashqi $40^\circ$, $\ n = \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Muntazam ko'pburchakning ichki burchagi $140^\circ$. Tomonlari soni?`,
            choices: ['$9$', '$7$', '$8$', '$10$'],
            answerIndex: 0,
            explanation: r`Tashqi burchak $180^\circ - 140^\circ = 40^\circ$, $n = 360^\circ : 40^\circ = 9$.`,
          },
        },
      ],
    },
    /* 3. right triangle */
    {
      materialLatex: r`\begin{theorem}[Pifagor]
To'g'ri burchakli uchburchakda gipotenuza kvadrati katetlar kvadratlari yig'indisiga teng: $c^2 = a^2 + b^2$.
\end{theorem}
Pifagor uchliklarini yoddan bilish vaqtni tejaydi: $3, 4, 5$; $\ 5, 12, 13$; $\ 8, 15, 17$ va ularga karrali uchliklar ($6, 8, 10$; $9, 12, 15$).
\begin{definition}
O'tkir burchak uchun: $\sin A = \frac{\text{qarshi katet}}{\text{gipotenuza}}$, $\cos A = \frac{\text{yopishgan katet}}{\text{gipotenuza}}$, $\operatorname{tg} A = \frac{\text{qarshi katet}}{\text{yopishgan katet}}$.
\end{definition}
\begin{example}
$\angle C = 90^\circ$, $AC = 6$, $BC = 8$. U holda $AB = 10$, $\sin A = \frac{8}{10} = 0{,}8$, $\cos A = 0{,}6$. Gipotenuzaga tushirilgan balandlik: $S = \frac{1}{2} \cdot 6 \cdot 8 = \frac{1}{2} \cdot 10 \cdot h$, demak $h = \frac{ab}{c} = 4{,}8$.
\end{example}`,
      steps: [
        {
          say: r`Geometriyaning eng ko'p ishlatiladigan teoremasi — Pifagor. Katetlar olti va sakkiz bo'lsa, gipotenuza o'n. Bu yerda hisoblash ham shart emas: bu mashhur uch-to'rt-besh uchligining ikki hissasi. Pifagor uchliklarini yoddan biling.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, 3],
                [-4, -3],
                [4, -3],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'angle', vertex: [-4, -3], a: [4, -3], b: [-4, 3] },
            { type: 'formula', latex: r`c^2 = a^2 + b^2` },
            { type: 'write', text: r`$AB = \sqrt{36 + 64} = 10$`, color: GREEN },
            { type: 'write', text: '3-4-5, 5-12-13, 8-15-17, 6-8-10', color: RED },
          ],
        },
        {
          say: r`Trigonometrik nisbatlar: sinus — qarshi katetning gipotenuzaga nisbati, kosinus — yopishgan katetning gipotenuzaga nisbati. A burchakka qarshi katet BC, ya'ni sakkiz. Gipotenuzaga tushirilgan balandlikni esa yuzni ikki usulda yozib topamiz: katetlar ko'paytmasini gipotenuzaga bo'lamiz.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin A = \frac{BC}{AB} = \frac{8}{10} = 0{,}8$, $\ \cos A = 0{,}6$`,
            },
            { type: 'formula', latex: r`h = \frac{ab}{c} = \frac{6 \cdot 8}{10} = 4{,}8` },
            { type: 'box', color: RED },
            {
              type: 'polygon',
              points: [
                [-4, 3],
                [-4, -3],
                [4, -3],
              ],
              labels: ['A', 'C', 'B'],
            },
            { type: 'line', from: [-4, -3], to: [-1.12, 0.84], color: RED },
          ],
        },
        {
          say: r`Endi o'zingiz. Xuddi shu uchburchakda B burchakning tangensini toping. Tangens — qarshi katetning yopishgan katetga nisbati. B ga qarshi katet qaysi?`,
          board: [
            {
              type: 'write',
              text: r`$\operatorname{tg} B = \frac{\text{qarshi}}{\text{yopishgan}} = \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`$\angle C = 90^\circ$, $AC = 6$, $BC = 8$. $\operatorname{tg} B$ nimaga teng?`,
            choices: [r`$\frac{3}{4}$`, r`$\frac{4}{3}$`, r`$\frac{3}{5}$`, r`$\frac{4}{5}$`],
            answerIndex: 0,
            explanation: r`$B$ ga qarshi katet $AC = 6$, yopishgan katet $BC = 8$: $\frac{6}{8} = \frac{3}{4}$.`,
          },
        },
      ],
    },
    /* 4. areas */
    {
      materialLatex: r`\begin{rule}[yuz formulalari]
\begin{itemize}
\item Uchburchak: $S = \frac{1}{2} a h_a = \frac{1}{2} ab \sin C$; Geron formulasi $S = \sqrt{p(p - a)(p - b)(p - c)}$, $p = \frac{a + b + c}{2}$.
\item Parallelogramm: $S = a h_a = ab \sin \alpha$; romb: $S = \frac{d_1 d_2}{2}$.
\item Trapetsiya: $S = \frac{a + b}{2} \cdot h$.
\end{itemize}
\end{rule}
\begin{example}
Tomonlari $13$, $14$, $15$: $p = 21$, $S = \sqrt{21 \cdot 8 \cdot 7 \cdot 6} = \sqrt{7056} = 84$.
\end{example}
\begin{example}
Teng yonli trapetsiyaning asoslari $4$ va $10$, yon tomoni $5$. Uchidan balandlik tushirsak, katta asosdan $\frac{10 - 4}{2} = 3$ kesiladi: $h = \sqrt{5^2 - 3^2} = 4$, $S = \frac{4 + 10}{2} \cdot 4 = 28$.
\end{example}`,
      steps: [
        {
          say: r`Yuzlar. Uchburchak uchun uchta asosiy formula bor: asos va balandlik, ikki tomon va ular orasidagi burchak, va uch tomon berilganda — Geron formulasi. Masalan, o'n uch, o'n to'rt, o'n besh uchburchagi — imtihonning sevimli misoli, yuzi 84.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`S = \frac{1}{2} a h_a = \frac{1}{2} ab \sin C` },
            { type: 'formula', latex: r`S = \sqrt{p(p - a)(p - b)(p - c)}` },
            {
              type: 'write',
              text: r`$13, 14, 15$: $p = 21$, $S = \sqrt{21 \cdot 8 \cdot 7 \cdot 6} = 84$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Trapetsiyada balandlik ko'pincha berilmaydi — uni Pifagor bilan topamiz. Teng yonli trapetsiyada kichik asos uchidan balandlik tushiramiz: katta asosdan uch birlik kesiladi. Yon tomoni besh, demak balandlik to'rt — yana uch-to'rt-besh!`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-5, -2],
                [5, -2],
                [2, 2],
                [-2, 2],
              ],
              labels: ['A', 'D', 'C', 'B'],
            },
            { type: 'line', from: [2, 2], to: [2, -2], color: RED },
            { type: 'write', text: r`$\frac{10 - 4}{2} = 3$, $\ h = \sqrt{25 - 9} = 4$` },
            { type: 'write', text: r`$S = \frac{4 + 10}{2} \cdot 4 = 28$`, color: GREEN },
          ],
        },
        {
          say: r`Ikki tomon va burchak berilganda sinusli formula eng tez. O'ttiz gradusning sinusi yarim — buni yoddan biling. Qani, hisoblang: tomonlari olti va o'n, ular orasidagi burchak o'ttiz gradus.`,
          board: [
            {
              type: 'write',
              text: r`$S = \frac{1}{2} \cdot 6 \cdot 10 \cdot \sin 30^\circ = \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`Uchburchakning ikki tomoni $6$ va $10$, ular orasidagi burchak $30^\circ$. Yuzi?`,
            choices: ['$15$', '$30$', '$60$', r`$15\sqrt{3}$`],
            answerIndex: 0,
            explanation: r`$\frac{1}{2} \cdot 6 \cdot 10 \cdot \frac{1}{2} = 15$.`,
          },
        },
      ],
    },
    /* 5. similarity */
    {
      materialLatex: r`\begin{theorem}
O'xshash uchburchaklarda mos chiziqli o'lchamlar (tomonlar, balandliklar, perimetrlar) nisbati $k$ ga, yuzlar nisbati esa $k^2$ ga teng.
\end{theorem}
Uchburchak tomoniga parallel to'g'ri chiziq undan berilgan uchburchakka o'xshash uchburchak ajratadi.
\begin{example}
$ABC$ uchburchakda $DE \parallel AC$ ($D \in AB$, $E \in BC$), $BD : DA = 2 : 3$, $S_{ABC} = 50$. $\triangle DBE \sim \triangle ABC$, $k = \frac{BD}{BA} = \frac{2}{5}$, demak $S_{DBE} = 50 \cdot \frac{4}{25} = 8$, trapetsiya $ADEC$ yuzi esa $50 - 8 = 42$.
\end{example}`,
      steps: [
        {
          say: r`O'xshashlik. Uchburchak tomoniga parallel chiziq kichik o'xshash uchburchak ajratadi. Diqqat: o'xshashlik koeffitsienti — bu BD ning DA ga emas, butun BA ga nisbati. Ikki ga uch bo'lsa, k ikki beshdan. Yuzlar esa k kvadrat nisbatda.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-6, -4],
                [0, 4],
                [6, -4],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'line', from: [-2.4, 0.8], to: [2.4, 0.8], color: RED },
            { type: 'point', at: [-2.4, 0.8], label: 'D' },
            { type: 'point', at: [2.4, 0.8], label: 'E' },
            { type: 'write', text: r`$BD : DA = 2 : 3 \Rightarrow k = \frac{2}{5}$`, color: BLUE },
            { type: 'formula', latex: r`\frac{S_1}{S_2} = k^2` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Endi hisoblang. Katta uchburchak yuzi ellik. Kichik uchburchak yuzi qancha? Bu yerda ko'pchilik ellikni ikki beshdan ga ko'paytirib yigirma deb yozadi — bu tuzoq.`,
          board: [
            {
              type: 'write',
              text: r`$S_{ABC} = 50$, $\ S_{DBE} = 50 \cdot k^2 = \ ?$`,
              color: BLUE,
            },
          ],
          check: {
            question: r`$S_{ABC} = 50$, $k = \frac{2}{5}$. $S_{DBE}$ nimaga teng?`,
            choices: ['$8$', '$20$', '$12$', '$4$'],
            answerIndex: 0,
            explanation: r`$50 \cdot \left(\frac{2}{5}\right)^2 = 50 \cdot \frac{4}{25} = 8$.`,
          },
        },
      ],
    },
    /* 6. circle */
    {
      materialLatex: r`\begin{theorem}
Aylanaga ichki chizilgan burchak shu yoyga tiralgan markaziy burchakning yarmiga teng. Diametrga tiralgan ichki chizilgan burchak $90^\circ$. Urinma urinish nuqtasiga o'tkazilgan radiusga perpendikulyar.
\end{theorem}
\begin{property}
Uchburchakka ichki chizilgan aylana radiusi $r = \frac{S}{p}$, tashqi chizilgan aylana radiusi $R = \frac{abc}{4S}$. To'g'ri burchakli uchburchakda $R = \frac{c}{2}$, $r = \frac{a + b - c}{2}$. Masalan, $6, 8, 10$: $R = 5$, $r = 2$.
\end{property}
\begin{theorem}[kosinuslar va sinuslar teoremalari]
\[ a^2 = b^2 + c^2 - 2bc \cos A, \qquad \frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R. \]
\end{theorem}
\begin{example}
$b = 5$, $c = 8$, $\angle A = 60^\circ$: $a^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \frac{1}{2} = 49$, $a = 7$.
\end{example}`,
      steps: [
        {
          say: r`Aylana. Eng muhim fakt: ichki chizilgan burchak markaziy burchakning yarmiga teng. Undan kelib chiqadi: diametrga tiralgan burchak har doim to'g'ri burchak. Chizmaga qarang: AB diametr, C aylanadagi istalgan nuqta — burchak C to'qson gradus.`,
          board: [
            { type: 'newPage' },
            { type: 'circle', center: [0, 0], r: 4 },
            {
              type: 'polygon',
              points: [
                [-4, 0],
                [4, 0],
                [2.4, 3.2],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'angle', vertex: [2.4, 3.2], a: [-4, 0], b: [4, 0] },
            { type: 'point', at: [0, 0], label: 'O' },
            {
              type: 'write',
              text: r`Ichki burchak $= \frac{1}{2}$ markaziy; $\ \angle ACB = 90^\circ$`,
              color: RED,
            },
          ],
        },
        {
          say: r`Bundan muhim natija: to'g'ri burchakli uchburchakka tashqi chizilgan aylana markazi gipotenuzaning o'rtasida, R gipotenuzaning yarmi. Ichki chizilgan aylana radiusi uchun ham qisqa formula bor: katetlar yig'indisidan gipotenuzani ayirib, ikkiga bo'lamiz.`,
          board: [
            {
              type: 'write',
              text: r`To'g'ri burchakli: $R = \frac{c}{2}$, $\ r = \frac{a + b - c}{2}$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$6, 8, 10$: $\ R = 5$, $\ r = \frac{6 + 8 - 10}{2} = 2$`,
              color: GREEN,
            },
            { type: 'write', text: r`Umumiy: $r = \frac{S}{p}$, $\ R = \frac{abc}{4S}$` },
          ],
        },
        {
          say: r`Ixtiyoriy uchburchakda Pifagor o'rnini kosinuslar teoremasi egallaydi. Ikki tomon va ular orasidagi burchak berilsa, uchinchi tomonni topamiz. Besh, sakkiz va oltmish gradus: oltmishning kosinusi yarim, natija qirq to'qqiz, demak tomon yetti.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`a^2 = b^2 + c^2 - 2bc\cos A` },
            { type: 'write', text: r`$a^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \frac{1}{2}$` },
            { type: 'write', text: r`$a^2 = 49$, $\ a = 7$`, color: GREEN },
          ],
        },
        {
          say: r`Sinuslar teoremasi tomonni qarshisidagi burchak va tashqi aylana radiusi bilan bog'laydi: tomonning qarshi burchak sinusiga nisbati ikki R ga teng. Qani, tashqi aylana radiusini toping.`,
          board: [
            { type: 'formula', latex: r`\frac{a}{\sin A} = 2R` },
            { type: 'box', color: RED },
            { type: 'write', text: r`$a = 6$, $\ \angle A = 30^\circ$, $\ R = \ ?$`, color: BLUE },
          ],
          check: {
            question: r`Uchburchakda $a = 6$, $\angle A = 30^\circ$. Tashqi chizilgan aylana radiusi?`,
            choices: ['$6$', '$12$', '$3$', r`$6\sqrt{3}$`],
            answerIndex: 0,
            explanation: r`$2R = \frac{6}{\sin 30^\circ} = \frac{6}{1/2} = 12$, $R = 6$.`,
          },
        },
      ],
    },
    /* 7. examples */
    {
      materialLatex: r`\begin{example}[oddiy]
Teng yonli uchburchakning uchidagi burchagi $40^\circ$. Asosidagi burchaklarni toping.
\end{example}
\begin{solution}
Asosdagi burchaklar teng: $\frac{180^\circ - 40^\circ}{2} = 70^\circ$.
\end{solution}
\begin{example}[tipik]
Rombning diagonallari $12$ va $16$. Uning tomoni, yuzi va balandligini toping.
\end{example}
\begin{solution}
Diagonallar perpendikulyar va teng ikkiga bo'linadi: tomon $\sqrt{6^2 + 8^2} = 10$. $S = \frac{12 \cdot 16}{2} = 96$. Romb — parallelogramm, $S = ah$, demak $h = \frac{96}{10} = 9{,}6$.
\end{solution}
\begin{example}[tipik]
$\vec{a}(2; m)$ va $\vec{b}(3; -6)$ vektorlar perpendikulyar. $m$ ni toping.
\end{example}
\begin{solution}
Perpendikulyar vektorlarning skalyar ko'paytmasi nol: $2 \cdot 3 + m \cdot (-6) = 0$, $m = 1$.
\end{solution}
\begin{example}[qiyin]
To'g'ri burchakli uchburchakda gipotenuzaga tushirilgan balandlik gipotenuzani $4$ va $9$ ga teng kesmalarga ajratadi. Balandlik va uchburchak yuzini toping.
\end{example}
\begin{solution}
$h^2 = 4 \cdot 9 = 36$, $h = 6$ (balandlik — proyeksiyalarning o'rta proporsionali). $S = \frac{1}{2} \cdot 13 \cdot 6 = 39$.
\end{solution}
\begin{example}[ochiq topshiriq]
Uchburchakning tomonlari $5$, $7$, $8$. Uzunligi $7$ bo'lgan tomon qarshisidagi burchakni, uchburchak yuzini va tashqi chizilgan aylana radiusini toping.
\end{example}
\begin{solution}
Kosinuslar teoremasi: $\cos \alpha = \frac{5^2 + 8^2 - 7^2}{2 \cdot 5 \cdot 8} = \frac{40}{80} = \frac{1}{2}$, $\alpha = 60^\circ$.
$S = \frac{1}{2} \cdot 5 \cdot 8 \cdot \sin 60^\circ = 10\sqrt{3}$. $R = \frac{7}{2 \sin 60^\circ} = \frac{7}{\sqrt{3}} = \frac{7\sqrt{3}}{3}$.
\end{solution}`,
      steps: [
        {
          say: r`Endi imtihon misollari. Birinchisi oddiy: teng yonli uchburchakda asosdagi burchaklar teng. 180 dan uchdagi qirq gradusni ayiramiz va qolganini ikkiga bo'lamiz — yetmish gradus.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) Teng yonli, uchida $40^\circ$`, color: BLUE },
            { type: 'write', text: r`$\frac{180^\circ - 40^\circ}{2} = 70^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchisi — romb. Diagonallar perpendikulyar va kesishish nuqtasida teng ikkiga bo'linadi. Shuning uchun romb to'rtta to'g'ri burchakli uchburchakka bo'linadi, katetlari olti va sakkiz. Tomon — o'n. Yuz — diagonallar ko'paytmasining yarmi. Balandlikni qanday topamiz?`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-8, 0],
                [0, 6],
                [8, 0],
                [0, -6],
              ],
              labels: ['A', 'B', 'C', 'D'],
            },
            { type: 'line', from: [-8, 0], to: [8, 0], color: BLUE },
            { type: 'line', from: [0, 6], to: [0, -6], color: BLUE },
            {
              type: 'write',
              text: r`2) $a = \sqrt{6^2 + 8^2} = 10$, $\ S = \frac{12 \cdot 16}{2} = 96$`,
            },
          ],
          check: {
            question: 'Diagonallari 12 va 16 bo‘lgan rombning balandligi qancha?',
            choices: [r`$9{,}6$`, '$12$', '$8$', r`$4{,}8$`],
            answerIndex: 0,
            explanation: r`$S = ah$: $96 = 10h$, $h = 9{,}6$.`,
          },
        },
        {
          say: r`Uchinchisi — vektorlar. Ikki vektor perpendikulyar bo'lishi uchun skalyar ko'paytmasi nolga teng bo'lishi kerak: mos koordinatalar ko'paytmalari yig'indisi. Ikki karra uch qo'shuv m karra minus olti — nol. Demak m bir.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`\vec{a} \perp \vec{b} \iff x_1x_2 + y_1y_2 = 0` },
            {
              type: 'write',
              text: r`3) $2 \cdot 3 + m \cdot (-6) = 0 \Rightarrow m = 1$`,
              color: GREEN,
            },
            { type: 'axes' },
            { type: 'line', from: [0, 0], to: [2, 1], color: GREEN },
            { type: 'line', from: [0, 0], to: [3, -6], color: BLUE },
            { type: 'point', at: [2, 1], label: 'a' },
            { type: 'point', at: [3, -6], label: 'b' },
          ],
        },
        {
          say: r`To'rtinchisi — qiyinroq. Gipotenuzaga tushirilgan balandlik gipotenuzani to'rt va to'qqizga bo'ladi. Bu yerda kalit fakt: balandlik — bu ikki kesmaning o'rta proporsionali, ya'ni uning kvadrati ular ko'paytmasiga teng. Balandlik olti, gipotenuza o'n uch, yuz o'ttiz to'qqiz.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) Proyeksiyalar $4$ va $9$`, color: BLUE },
            { type: 'formula', latex: r`h^2 = 4 \cdot 9 = 36, \quad h = 6` },
            { type: 'write', text: r`$S = \frac{1}{2} \cdot 13 \cdot 6 = 39$`, color: GREEN },
          ],
        },
        {
          say: r`Va ochiq topshiriq: tomonlari besh, yetti va sakkiz. Uch tomon berilgan — burchak uchun kosinuslar teoremasi. Yetti qarshisidagi burchakni topamiz: kosinus yarimga teng, demak burchak oltmish gradus. Chizmaga qarang.`,
          board: [
            { type: 'newPage' },
            {
              type: 'polygon',
              points: [
                [-4, -3],
                [4, -3],
                [-1.5, 1.33],
              ],
              labels: ['A', 'B', 'C'],
            },
            { type: 'angle', vertex: [-4, -3], a: [4, -3], b: [-1.5, 1.33] },
            { type: 'write', text: r`5) $AB = 8$, $AC = 5$, $BC = 7$`, color: BLUE },
            {
              type: 'write',
              text: r`$\cos A = \frac{25 + 64 - 49}{2 \cdot 5 \cdot 8} = \frac{1}{2}$`,
            },
            { type: 'write', text: r`$\angle A = 60^\circ$`, color: GREEN },
          ],
        },
        {
          say: r`Burchak topildi — endi hammasi oson. Yuz: yarim karra besh karra sakkiz karra oltmishning sinusi. Tashqi aylana radiusi — sinuslar teoremasidan. Ochiq topshiriqda javobni ildiz bilan, aniq yozing.`,
          board: [
            {
              type: 'write',
              text: r`$S = \frac{1}{2} \cdot 5 \cdot 8 \cdot \frac{\sqrt{3}}{2} = 10\sqrt{3}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`$R = \frac{7}{2\sin 60^\circ} = \frac{7}{\sqrt{3}} = \frac{7\sqrt{3}}{3}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
          ],
          check: {
            question: r`Tomonlari $5$, $7$, $8$ bo'lgan uchburchakning yuzi qancha?`,
            choices: [r`$10\sqrt{3}$`, '$20$', r`$20\sqrt{3}$`, r`$10$`],
            answerIndex: 0,
            explanation: r`$5$ va $8$ orasidagi burchak $60^\circ$: $S = \frac{1}{2} \cdot 5 \cdot 8 \cdot \frac{\sqrt{3}}{2} = 10\sqrt{3}$. Geron bilan tekshirish: $\sqrt{10 \cdot 5 \cdot 3 \cdot 2} = \sqrt{300} = 10\sqrt{3}$.`,
          },
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
O'xshash shakllar yuzlari nisbatini $k$ deb olish. Tomonlar $2$ marta kichik bo'lsa, yuz $4$ marta kichik: $\frac{S_1}{S_2} = k^2$.
\end{remark}
\begin{remark}[2-xato]
Pifagor teoremasida gipotenuzani adashtirish. Gipotenuza $13$, katet $5$ bo'lsa, ikkinchi katet $\sqrt{13^2 - 5^2} = 12$, $\sqrt{13^2 + 5^2} = \sqrt{194}$ \emph{emas}. Gipotenuza — to'g'ri burchak qarshisidagi va eng katta tomon.
\end{remark}
\begin{remark}[3-xato]
Ichki chizilgan va markaziy burchaklarni adashtirish. Markaziy burchak $100^\circ$ bo'lsa, shu yoyga tiralgan ichki chizilgan burchak $50^\circ$ ($200^\circ$ yoki $100^\circ$ emas).
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik tuzoqlar. Birinchisi — o'xshashlikda yuzlar. Tomonlar ikki marta kichik bo'lsa, yuz ham ikki marta kichik deb o'ylash — xato. Yuz k kvadrat nisbatda: to'rt marta kichik. Imtihon variantlarida k ga mos "xato javob" doim bor.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$k = \frac{1}{2} \Rightarrow \frac{S_1}{S_2} = \frac{1}{2}$ — XATO`,
              color: RED,
            },
            { type: 'write', text: r`$\frac{S_1}{S_2} = k^2 = \frac{1}{4}$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi tuzoq — Pifagorda gipotenuzani adashtirish. Shartda "gipotenuza o'n uch, katet besh" deyilgan bo'lsa, kvadratlarni qo'shmaymiz, ayiramiz. Tekshirish oson: gipotenuza eng katta tomon bo'lishi kerak.`,
          board: [
            {
              type: 'write',
              text: r`$c = 13$, $a = 5$: $\ b = \sqrt{169 + 25}$ — XATO`,
              color: RED,
            },
            { type: 'write', text: r`$b = \sqrt{169 - 25} = \sqrt{144} = 12$ ✓`, color: GREEN },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Uchinchi tuzoq — aylanadagi burchaklar. Markaziy burchak — uchi markazda, ichki chizilgan burchak — uchi aylanada. Bir xil yoyga tiralgan ichki chizilgan burchak markaziy burchakning yarmiga teng, ikki hissasiga emas. Qani, tekshiring.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`Markaziy $\angle AOB = 100^\circ$`, color: BLUE },
            { type: 'write', text: r`Ichki $\angle ACB = \ ?$`, color: BLUE },
          ],
          check: {
            question: r`Markaziy burchak $100^\circ$. Shu yoyga tiralgan ichki chizilgan burchak?`,
            choices: [r`$50^\circ$`, r`$100^\circ$`, r`$200^\circ$`, r`$80^\circ$`],
            answerIndex: 0,
            explanation: r`Ichki chizilgan burchak markaziy burchakning yarmi: $100^\circ : 2 = 50^\circ$.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item Uchburchak burchaklari yig'indisi $180^\circ$, $n$-burchakda $180^\circ(n - 2)$; muntazam $n$-burchakning tashqi burchagi $\frac{360^\circ}{n}$.
\item To'g'ri burchakli uchburchak: $c^2 = a^2 + b^2$, $h = \frac{ab}{c}$, $R = \frac{c}{2}$, $r = \frac{a + b - c}{2}$.
\item $S = \frac{1}{2}ab\sin C$, Geron, trapetsiya $\frac{a + b}{2}h$, romb $\frac{d_1d_2}{2}$; o'xshashlikda yuzlar nisbati $k^2$.
\item $a^2 = b^2 + c^2 - 2bc\cos A$, $\frac{a}{\sin A} = 2R$; ichki chizilgan burchak markaziyning yarmi.
\end{itemize}
\textbf{Keyingi mashq:} 10 ta to'g'ri burchakli uchburchak masalasi (Pifagor uchliklari bilan), 10 ta yuz masalasi, 5 ta o'xshashlik va 5 ta kosinuslar/sinuslar teoremasi masalasi — har birida avval chizma.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Har bir geometrik masala chizmadan boshlanadi. To'g'ri burchakli uchburchakda Pifagor va trigonometrik nisbatlar, ixtiyoriy uchburchakda kosinuslar va sinuslar teoremalari ishlaydi. Yuz uchun sinusli formula va Geron qulay.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            {
              type: 'write',
              text: r`$c^2 = a^2 + b^2$, $\ h = \frac{ab}{c}$, $\ R = \frac{c}{2}$`,
            },
            { type: 'write', text: r`$S = \frac{1}{2}ab\sin C$, $\ \frac{S_1}{S_2} = k^2$` },
            { type: 'write', text: r`$a^2 = b^2 + c^2 - 2bc\cos A$, $\ \frac{a}{\sin A} = 2R$` },
          ],
        },
        {
          say: r`Esda tuting: o'xshashlikda yuzlar k kvadrat nisbatda, ichki chizilgan burchak markaziyning yarmi. Keyingi mashq: Pifagor va yuz masalalari, keyin o'xshashlik va kosinuslar teoremasi — har birida avval chizma. Omad!`,
          board: [
            { type: 'write', text: 'Chizma → kalit shakl → formula → tekshirish', color: RED },
            { type: 'underline', color: RED },
            { type: 'write', text: 'Mashq: Pifagor, yuzlar, o‘xshashlik, teoremalar' },
          ],
        },
      ],
    },
  ],
};
