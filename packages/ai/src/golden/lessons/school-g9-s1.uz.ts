import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

/** 9-sinf. Kvadrat funksiya, uning grafigi, kvadrat tengsizliklar va nochiziqli sistemalar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g9-s1',
  locale: 'uz',
  grade: 9,
  plan: {
    title: 'Kvadrat funksiya',
    objectives: [
      'Kvadrat funksiya grafigi — parabolani uch, o‘q, ildizlar orqali chiza oladi',
      r`Parabola uchini $x_0 = -\frac{b}{2a}$ formula va to'la kvadrat ajratish orqali topa oladi`,
      'Funksiyaning eng katta yoki eng kichik qiymatini topa oladi',
      'Kvadrat tengsizliklarni parabola va oraliqlar usuli bilan yecha oladi',
      'Parabola va to‘g‘ri chiziq kesishish nuqtalarini sistema yechib topa oladi',
    ],
    prerequisites: [
      'Kvadrat tenglama va diskriminant',
      'Viet teoremasi',
      'Funksiya va uning grafigi',
      'Qisqa ko‘paytirish formulalari',
    ],
    durationMin: 32,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: kvadrat tenglama va $y = x^2$',
        goal: 'Ildizlar, diskriminant va eng sodda parabolani yangilash',
        keyPoints: [
          r`$D = b^2 - 4ac$, $x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}$`,
          '$y = x^2$ — parabola',
        ],
        exampleIdeas: ['x²−5x+6=0 → 2 va 3'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Nega kerak?',
        goal: 'Yuqoriga otilgan to‘p: eng baland nuqta va havoda bo‘lish vaqti',
        keyPoints: ['$h(t) = 20t - 5t^2$', 'Eng katta balandlik?', 'Qachon 15 m dan baland?'],
        exampleIdeas: ['20 m, 1 < t < 3'],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Parabolani suramiz',
        goal: 'Grafiklarni solishtirib, $a(x - x_0)^2 + y_0$ ning uchi $(x_0; y_0)$ ekanini payqash',
        keyPoints: ['$y = x^2$', '$y = (x-2)^2$ — o‘ngga 2', '$y = (x-2)^2 - 1$ — pastga 1'],
        exampleIdeas: ['uchi (2; −1)'],
      },
      {
        id: 'define',
        kind: 'define',
        title: 'Kvadrat funksiya va parabola uchi',
        goal: 'Ta‘rif, tarmoqlar yo‘nalishi, uch formulasi (to‘la kvadrat ajratish)',
        keyPoints: [
          r`$y = ax^2 + bx + c$, $a \ne 0$`,
          '$a > 0$ — tarmoqlar yuqoriga, $a < 0$ — pastga',
          r`$x_0 = -\frac{b}{2a}$, $y_0 = f(x_0)$`,
        ],
        exampleIdeas: ['x²−6x+5 → (3; −4)'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Parabolani chizish rejasi',
        goal: 'Uch, simmetriya o‘qi, ildizlar, $Oy$ bilan kesishish — 4 qadam',
        keyPoints: ['Uch', 'Simmetriya o‘qi $x = x_0$', 'Ildizlar', '$(0; c)$ nuqta'],
        exampleIdeas: ['y = x² − 2x − 3'],
      },
      {
        id: 'inequalities',
        kind: 'example',
        title: 'Kvadrat tengsizliklar: oraliqlar usuli',
        goal: 'Grafikdan ishoralarni o‘qish va tengsizlik yechish zinapoyasi',
        keyPoints: [
          'Ildizlar → tarmoqlar → ishoralar',
          '$a < 0$ bo‘lsa, $-1$ ga ko‘paytirib belgini almashtiramiz',
          '$D < 0$ va parametr',
        ],
        exampleIdeas: [
          'x²−2x−3<0 → (−1; 3)',
          'x²−5x+6≤0 → [2; 3]',
          '−x²+4x+5>0 → (−1; 5)',
          'x²+mx+9>0 ∀x → −6<m<6',
        ],
      },
      {
        id: 'systems',
        kind: 'example',
        title: 'Parabola va to‘g‘ri chiziq: sistemalar',
        goal: 'Nochiziqli sistemani grafik va algebraik usulda yechish, to‘p masalasini tugatish',
        keyPoints: ['O‘rniga qo‘yish', 'Simmetrik sistema: Viet', 'To‘p masalasi javobi'],
        exampleIdeas: [
          'y=x²−2x−3, y=x+1 → (−1; 0), (4; 5)',
          'x+y=7, x²+y²=25 → (3; 4), (4; 3)',
          'h max = 20, 1<t<3',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Ishora, chegaralar va uch koordinatasidagi xatolarni tuzatish',
        keyPoints: [
          '$(x - 3)^2$ ning uchi $x = 3$ da, $-3$ da emas',
          '$a < 0$ da belgini almashtirmaslik',
          'Qat‘iy va noqat‘iy tengsizlik chegaralari',
        ],
        exampleIdeas: ['y=(x+3)²−2 → (−3; −2)', '−x²+4x+5>0'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Asosiy fikrlarni jamlash',
        keyPoints: [
          r`Kvadrat funksiya $y = ax^2 + bx + c$ ning grafigi parabola: $a > 0$ da tarmoqlar yuqoriga, uchi $x_0 = -\frac{b}{2a}$ nuqtada va u eng kichik (yoki eng katta) qiymatni beradi.`,
          'Kvadrat tengsizlik ildizlarni topib, parabola tarmoqlari yo‘nalishiga qarab oraliqlar usuli bilan yechiladi.',
          'Parabola va to‘g‘ri chiziq kesishish nuqtalari nochiziqli sistemani o‘rniga qo‘yish yoki Viet teoremasi orqali yechib topiladi.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Kvadrat tenglama $ax^2 + bx + c = 0$ ($a \ne 0$) ning ildizlari diskriminant orqali topiladi:
\[ D = b^2 - 4ac, \qquad x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}. \]
$D > 0$ — ikki ildiz, $D = 0$ — bitta ildiz, $D < 0$ — haqiqiy ildiz yo'q.
\begin{example}
$x^2 - 5x + 6 = 0$: $D = 25 - 24 = 1$, $x_1 = 2$, $x_2 = 3$.
\end{example}
Eng sodda kvadrat funksiya $y = x^2$. Uning grafigi — \textbf{parabola}: $Oy$ o'qiga nisbatan simmetrik, eng past nuqtasi (uchi) — $(0; 0)$.`,
      steps: [
        {
          say: r`Salom! Bugun 9-sinf algebrasining eng muhim funksiyasi — kvadrat funksiya bilan ishlaymiz. Avval eslaymiz: kvadrat tenglamani qanday yechardik? To'g'ri, diskriminant orqali.`,
          board: [
            { type: 'write', text: 'Kvadrat tenglama', color: BLUE },
            {
              type: 'formula',
              latex: r`D = b^2 - 4ac, \quad x_{1,2} = \frac{-b \pm \sqrt{D}}{2a}`,
            },
            { type: 'write', text: r`$x^2 - 5x + 6 = 0$: $D = 25 - 24 = 1$` },
            { type: 'write', text: r`$x_1 = 2$, $x_2 = 3$`, color: GREEN },
          ],
        },
        {
          say: r`Endi $y = x^2$ funksiyasini eslang. Nuqtalarni belgilaymiz: $x = \pm 1$ da $y = 1$, $x = \pm 2$ da $y = 4$. Ularni silliq tutashtirsak, mana shu egri chiziq — parabola hosil bo'ladi.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'point', at: [0, 0], label: 'O' },
            { type: 'point', at: [2, 4], label: '(2; 4)' },
            { type: 'point', at: [-2, 4], label: '(-2; 4)' },
          ],
        },
        {
          say: r`Bitta tezkor savol. Bu parabolaning qaysi xossasi doskadan darrov ko'rinib turibdi? O'ylab, javobni tanlang.`,
          board: [],
          check: {
            question: r`$y = x^2$ parabolasi haqida qaysi gap to'g'ri?`,
            choices: [
              'U $Oy$ o‘qiga nisbatan simmetrik, uchi $(0; 0)$',
              'U $Ox$ o‘qiga nisbatan simmetrik',
              'Uning eng katta qiymati $0$',
            ],
            answerIndex: 0,
            explanation: r`$(-x)^2 = x^2$, shuning uchun grafik $Oy$ ga nisbatan simmetrik; eng kichik qiymat $0$, u $x = 0$ da.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`\begin{example}
To'p yerdan tik yuqoriga otildi. $t$ sekunddan keyin uning balandligi $h(t) = 20t - 5t^2$ metr. 1) To'p eng ko'pi bilan qanday balandlikka ko'tariladi? 2) Qancha vaqt davomida to'p $15$ m dan yuqorida bo'ladi?
\end{example}
Birinchi savol funksiyaning \emph{eng katta qiymati} haqida, ikkinchisi esa \emph{kvadrat tengsizlik} $20t - 5t^2 > 15$ haqida. Kvadrat tenglama yechish bunga yetmaydi — bizga funksiya grafigini tushunish kerak.`,
      steps: [
        {
          say: r`Endi hayotiy masala. To'p tik yuqoriga otildi, $t$ sekunddan keyin uning balandligi $20t - 5t^2$ metr. To'p eng ko'pi bilan qancha balandlikka chiqadi? Va qancha vaqt 15 metrdan yuqorida bo'ladi?`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'To‘p masalasi', color: BLUE },
            { type: 'formula', latex: r`h(t) = 20t - 5t^2` },
            { type: 'write', text: r`1) $h_{\max} = ?$` },
            { type: 'write', text: r`2) $h(t) > 15$ qachon?` },
          ],
        },
        {
          say: r`Birinchi savol — funksiyaning eng katta qiymati haqida. Ikkinchisi esa tenglama emas, tengsizlik. Ikkalasiga javob berish uchun parabolaning tuzilishini bilishimiz kerak. Dars oxirida bu masalaga albatta qaytamiz.`,
          board: [
            { type: 'write', text: 'Eng katta qiymat + tengsizlik', color: RED },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`Uchta funksiya grafigini solishtiramiz:
\begin{itemize}
\item $y = x^2$ — uchi $(0; 0)$;
\item $y = (x - 2)^2$ — xuddi shu parabola $2$ birlik \textbf{o'ngga} surilgan, uchi $(2; 0)$;
\item $y = (x - 2)^2 - 1$ — yana $1$ birlik \textbf{pastga} surilgan, uchi $(2; -1)$.
\end{itemize}
Umuman, $y = a(x - x_0)^2 + y_0$ funksiyaning grafigi $y = ax^2$ parabolasini $x_0$ birlik gorizontal va $y_0$ birlik vertikal surish natijasidir; uning uchi $(x_0; y_0)$ nuqtada.`,
      steps: [
        {
          say: r`Keling, tajriba qilamiz. $y = x^2$ yoniga $y = (x - 2)^2$ ni chizaman. Qarang: shakl aynan o'sha, faqat 2 birlik o'ngga surildi. Nega o'ngga? Chunki endi nolga $x = 2$ da erishiladi.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2', color: BLUE },
            { type: 'plot', expr: '(x - 2)^2', color: GREEN },
            { type: 'point', at: [2, 0], label: '(2; 0)' },
          ],
        },
        {
          say: r`Endi undan 1 ni ayiramiz: $y = (x - 2)^2 - 1$. Grafik yana 1 birlik pastga tushdi, uchi $(2; -1)$ nuqtada. Demak qavs ichidagi son parabolani gorizontal, tashqaridagisi vertikal suradi.`,
          board: [
            { type: 'plot', expr: '(x - 2)^2 - 1', color: RED },
            { type: 'point', at: [2, -1], label: '(2; -1)' },
            {
              type: 'formula',
              latex: r`y = a(x - x_0)^2 + y_0 \Rightarrow \text{uchi } (x_0;\ y_0)`,
            },
          ],
        },
        {
          say: r`Endi o'zingiz sinab ko'ring. Qavs ichida ayirish emas, qo'shish bo'lsa, parabola qaysi tomonga suriladi? Ehtiyot bo'ling!`,
          board: [],
          check: {
            question: r`$y = (x + 1)^2 + 2$ parabolasining uchi qaysi nuqtada?`,
            choices: ['$(-1; 2)$', '$(1; 2)$', '$(2; -1)$', '$(-1; -2)$'],
            answerIndex: 0,
            explanation: r`$(x + 1)^2 = (x - (-1))^2$, demak $x_0 = -1$, $y_0 = 2$: uchi $(-1; 2)$.`,
          },
        },
      ],
    },
    /* 4. define */
    {
      materialLatex: r`\begin{definition}
$y = ax^2 + bx + c$ ($a \ne 0$) ko'rinishidagi funksiya \textbf{kvadrat funksiya} deyiladi. Uning grafigi — \textbf{parabola}.
\end{definition}
\begin{theorem}
Parabolaning uchi $x_0 = -\frac{b}{2a}$, $y_0 = f(x_0)$ nuqtada. $a > 0$ bo'lsa, tarmoqlar yuqoriga yo'nalgan va $y_0$ — funksiyaning eng kichik qiymati; $a < 0$ bo'lsa, tarmoqlar pastga va $y_0$ — eng katta qiymat.
\end{theorem}
\begin{proof}
To'la kvadrat ajratamiz:
\[ ax^2 + bx + c = a\left(x^2 + \frac{b}{a}x\right) + c = a\left(x + \frac{b}{2a}\right)^2 + c - \frac{b^2}{4a}. \]
Bu $a(x - x_0)^2 + y_0$ ko'rinish, bunda $x_0 = -\frac{b}{2a}$. $a > 0$ da $a(x - x_0)^2 \ge 0$ va u faqat $x = x_0$ da nolga teng, demak eng kichik qiymat $y_0$.
\end{proof}
\begin{example}
$y = x^2 - 6x + 5$: $x_0 = \frac{6}{2} = 3$, $y_0 = 9 - 18 + 5 = -4$. To'la kvadrat: $y = (x - 3)^2 - 4$.
\end{example}`,
      steps: [
        {
          say: r`Endi ta'rif. $y = ax^2 + bx + c$ ko'rinishidagi funksiya kvadrat funksiya deyiladi, bunda $a$ noldan farqli. Uning grafigi parabola. $a$ musbat bo'lsa tarmoqlar yuqoriga qaraydi, manfiy bo'lsa — pastga.`,
          board: [
            { type: 'newPage' },
            { type: 'formula', latex: r`y = ax^2 + bx + c, \quad a \ne 0` },
            { type: 'write', text: r`$a > 0$: tarmoqlar ↑, uchi — eng kichik qiymat` },
            { type: 'write', text: r`$a < 0$: tarmoqlar ↓, uchi — eng katta qiymat` },
          ],
        },
        {
          say: r`Uchini qanday topamiz? To'la kvadrat ajratamiz — xuddi kashfiyotdagidek $a(x - x_0)^2 + y_0$ ko'rinishga keltiramiz. Qarang, qavs ichida $x + \frac{b}{2a}$ chiqadi, demak uchning abssissasi $-\frac{b}{2a}$.`,
          board: [
            {
              type: 'formula',
              latex: r`ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 + c - \frac{b^2}{4a}`,
            },
            { type: 'formula', latex: r`x_0 = -\frac{b}{2a}, \quad y_0 = f(x_0)` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Misol: $y = x^2 - 6x + 5$. $x_0$ minus $b$ bo'lingan $2a$ ga, ya'ni 6 bo'lingan 2 ga — 3. $y_0$ ni topish uchun 3 ni funksiyaga qo'yamiz: 9 ayiruv 18 qo'shuv 5. Siz hisoblang!`,
          board: [
            { type: 'write', text: r`$y = x^2 - 6x + 5$`, color: BLUE },
            { type: 'write', text: r`$x_0 = -\frac{-6}{2\cdot 1} = 3$` },
            { type: 'write', text: r`$y_0 = 9 - 18 + 5 = ?$` },
          ],
          check: {
            question: r`$y = x^2 - 6x + 5$ parabolasining uchi?`,
            choices: ['$(3; -4)$', '$(-3; 32)$', '$(3; 4)$', '$(6; 5)$'],
            answerIndex: 0,
            explanation: r`$y_0 = 9 - 18 + 5 = -4$. Tekshiruv: $y = (x - 3)^2 - 4$.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[parabolani chizish]
\begin{enumerate}
\item $a$ ning ishorasidan tarmoqlar yo'nalishini aniqlang.
\item Uchini toping: $x_0 = -\frac{b}{2a}$, $y_0 = f(x_0)$; simmetriya o'qi — $x = x_0$ to'g'ri chiziq.
\item $Ox$ bilan kesishish nuqtalari — $ax^2 + bx + c = 0$ ning ildizlari (agar bor bo'lsa).
\item $Oy$ bilan kesishish nuqtasi — $(0; c)$; unga simmetrik nuqtani ham belgilang.
\end{enumerate}
\end{rule}
\begin{example}
$y = x^2 - 2x - 3$. $a = 1 > 0$ — tarmoqlar yuqoriga. $x_0 = 1$, $y_0 = 1 - 2 - 3 = -4$. Ildizlar: $x^2 - 2x - 3 = 0 \Rightarrow x_1 = -1$, $x_2 = 3$. $Oy$ bilan: $(0; -3)$, unga simmetrik nuqta $(2; -3)$. Eng kichik qiymat $-4$.
\end{example}`,
      steps: [
        {
          say: r`Endi istalgan parabolani chizish rejasi — to'rt qadam. Misol: $y = x^2 - 2x - 3$. Birinchi: $a = 1$ musbat, tarmoqlar yuqoriga. Ikkinchi: uchi $x_0 = 1$, $y_0 = 1 - 2 - 3 = -4$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = x^2 - 2x - 3$`, color: BLUE },
            { type: 'write', text: r`1) $a = 1 > 0$ → tarmoqlar ↑` },
            { type: 'write', text: r`2) $x_0 = \frac{2}{2} = 1$, $y_0 = -4$` },
          ],
        },
        {
          say: r`Uchinchi qadam: ildizlar. Viet teoremasi bo'yicha ko'paytmasi $-3$, yig'indisi 2 — bular $-1$ va 3. To'rtinchi: $x = 0$ da $y = -3$, ya'ni $(0; -3)$ nuqta; simmetriya bo'yicha $(2; -3)$ ham grafikda.`,
          board: [
            { type: 'write', text: r`3) $x_1 = -1$, $x_2 = 3$` },
            { type: 'write', text: r`4) $(0; -3)$ va $(2; -3)$` },
          ],
        },
        {
          say: r`Endi nuqtalarni belgilab, parabolani chizamiz. Qarang, u $x = 1$ to'g'ri chiziqqa nisbatan simmetrik. Eng past nuqtasi — uchi, demak funksiyaning eng kichik qiymati $-4$.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 2*x - 3', color: BLUE },
            { type: 'line', from: [1, -5], to: [1, 6], color: GREEN },
            { type: 'point', at: [1, -4], label: '(1; -4)' },
            { type: 'point', at: [-1, 0], label: '-1' },
            { type: 'point', at: [3, 0], label: '3' },
            { type: 'point', at: [0, -3], label: '(0; -3)' },
          ],
          check: {
            question: r`$y = x^2 - 2x - 3$ funksiyaning eng kichik qiymati nechaga teng?`,
            choices: ['$-4$', '$-3$', '$1$', 'eng kichik qiymati yo‘q'],
            answerIndex: 0,
            explanation: r`$a > 0$, demak eng kichik qiymat uchida: $y_0 = f(1) = -4$.`,
          },
        },
      ],
    },
    /* 6. inequalities */
    {
      materialLatex: r`\begin{rule}[oraliqlar usuli]
\begin{enumerate}
\item $ax^2 + bx + c = 0$ ning ildizlarini toping.
\item $a < 0$ bo'lsa, tengsizlikni $-1$ ga ko'paytirib, \textbf{belgini teskarisiga} almashtiring.
\item Son o'qida ildizlarni belgilang: $a > 0$ bo'lganda uchhad ildizlar orasida manfiy, tashqarida musbat.
\end{enumerate}
\end{rule}
\begin{example}
$x^2 - 2x - 3 < 0$. Ildizlar $-1$ va $3$, parabola ular orasida $Ox$ dan pastda. Javob: $x \in (-1; 3)$.
\end{example}
\begin{example}
$x^2 - 5x + 6 \le 0$. Ildizlar $2$ va $3$; tengsizlik noqat'iy, chegaralar kiradi: $x \in [2; 3]$.
\end{example}
\begin{example}
$-x^2 + 4x + 5 > 0 \iff x^2 - 4x - 5 < 0$. Ildizlar $-1$ va $5$: $x \in (-1; 5)$.
\end{example}
\begin{example}[imtihon darajasi]
$m$ ning qanday qiymatlarida $x^2 + mx + 9 > 0$ barcha $x$ da bajariladi?
\end{example}
\begin{solution}
$a = 1 > 0$; parabola butunlay $Ox$ dan yuqorida bo'lishi uchun ildizlari bo'lmasligi kerak: $D = m^2 - 36 < 0$, ya'ni $-6 < m < 6$.
\end{solution}`,
      steps: [
        {
          say: r`Endi parabola yordamida tengsizliklar yechamiz. $x^2 - 2x - 3 < 0$ — bu grafik $Ox$ o'qidan qayerda pastda degan savol. Grafikka qarang: faqat ildizlar orasida, ya'ni $-1$ va 3 orasida.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 2*x - 3', color: BLUE },
            { type: 'line', from: [-1, 0], to: [3, 0], color: RED },
            { type: 'point', at: [-1, 0], label: '-1' },
            { type: 'point', at: [3, 0], label: '3' },
            {
              type: 'write',
              text: r`1) $x^2 - 2x - 3 < 0 \Rightarrow x \in (-1;\ 3)$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Ikkinchi misol: $x^2 - 5x + 6 \le 0$. Ildizlar 2 va 3, tarmoqlar yuqoriga, ishoralar: plyus, minus, plyus. Tengsizlik noqat'iy — teng bo'lishi ham mumkin, shuning uchun chegaralar kiradi: kvadrat qavs.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`2) $x^2 - 5x + 6 \le 0$`, color: BLUE },
            { type: 'write', text: r`$x_1 = 2$, $x_2 = 3$; ishoralar: $+\ \ -\ \ +$` },
            { type: 'write', text: r`$x \in [2;\ 3]$`, color: GREEN },
          ],
        },
        {
          say: r`Uchinchisida $a$ manfiy: $-x^2 + 4x + 5 > 0$. Avval ikkala tomonni $-1$ ga ko'paytiramiz va belgini albatta teskarisiga almashtiramiz. Endi ildizlar $-1$ va 5, bizga minus bo'lgan oraliq kerak.`,
          board: [
            { type: 'write', text: r`3) $-x^2 + 4x + 5 > 0 \quad | \cdot (-1)$`, color: BLUE },
            { type: 'write', text: r`$x^2 - 4x - 5 < 0$` },
            { type: 'write', text: r`$x_1 = -1$, $x_2 = 5$ → $x \in (-1;\ 5)$`, color: GREEN },
          ],
          check: {
            question: r`$x^2 - x - 6 \ge 0$ tengsizlikning yechimi?`,
            choices: [
              r`$(-\infty; -2] \cup [3; +\infty)$`,
              '$[-2; 3]$',
              r`$(-\infty; -3] \cup [2; +\infty)$`,
              '$(-2; 3)$',
            ],
            answerIndex: 0,
            explanation: r`Ildizlar $-2$ va $3$, $a > 0$: uchhad ildizlardan tashqarida musbat; noqat'iy belgi — chegaralar kiradi.`,
          },
        },
        {
          say: r`Va imtihon darajasidagi masala: $m$ ning qanday qiymatlarida $x^2 + mx + 9$ hamma joyda musbat? Tarmoqlar yuqoriga, demak parabola $Ox$ ni umuman kesmasligi kerak — ildizi yo'q, ya'ni diskriminant manfiy.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $x^2 + mx + 9 > 0$ barcha $x$ da`, color: BLUE },
            { type: 'write', text: r`$D = m^2 - 36 < 0$` },
            { type: 'write', text: r`$m^2 < 36 \Rightarrow -6 < m < 6$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
      ],
    },
    /* 7. systems */
    {
      materialLatex: r`Kamida bitta tenglamasi ikkinchi darajali bo'lgan sistema \textbf{nochiziqli sistema} deyiladi. Uning yechimlari — grafiklarning kesishish nuqtalari.
\begin{example}
$\begin{cases} y = x^2 - 2x - 3 \\ y = x + 1 \end{cases}$
\end{example}
\begin{solution}
O'rniga qo'yamiz: $x^2 - 2x - 3 = x + 1 \Rightarrow x^2 - 3x - 4 = 0$, $x_1 = -1$, $x_2 = 4$. Mos ravishda $y = 0$ va $y = 5$. Javob: $(-1; 0)$, $(4; 5)$.
\end{solution}
\begin{example}
$\begin{cases} x + y = 7 \\ x^2 + y^2 = 25 \end{cases}$
\end{example}
\begin{solution}
$x^2 + y^2 = (x + y)^2 - 2xy$, demak $25 = 49 - 2xy$, $xy = 12$. Viet teoremasi bo'yicha $x$ va $y$ — $t^2 - 7t + 12 = 0$ ning ildizlari: $3$ va $4$. Javob: $(3; 4)$ va $(4; 3)$.
\end{solution}
\begin{example}[to'p masalasi]
$h(t) = -5t^2 + 20t$: $t_0 = -\frac{20}{2\cdot(-5)} = 2$, $h_{\max} = h(2) = 20$ m. $-5t^2 + 20t > 15 \iff t^2 - 4t + 3 < 0 \iff 1 < t < 3$: to'p $2$ sekund davomida $15$ m dan yuqorida.
\end{example}`,
      steps: [
        {
          say: r`Endi parabola va to'g'ri chiziq qayerda kesishadi degan savol. Bitta koordinatalar tekisligida $y = x^2 - 2x - 3$ va $y = x + 1$ ni chizamiz. Qarang, ikkita kesishish nuqtasi ko'rinib turibdi.`,
          board: [
            { type: 'newPage' },
            { type: 'axes' },
            { type: 'plot', expr: 'x^2 - 2*x - 3', color: BLUE },
            { type: 'plot', expr: 'x + 1', color: RED },
            { type: 'point', at: [-1, 0], label: '(-1; 0)' },
            { type: 'point', at: [4, 5], label: '(4; 5)' },
          ],
        },
        {
          say: r`Grafik taxmin beradi, algebra esa aniq javob. $y$ larni tenglashtiramiz, hammasini bir tomonga o'tkazamiz va kvadrat tenglama hosil bo'ladi. Ildizlar $-1$ va 4, ularga mos $y$ lar 0 va 5.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$x^2 - 2x - 3 = x + 1$` },
            { type: 'write', text: r`$x^2 - 3x - 4 = 0$` },
            { type: 'write', text: r`$x_1 = -1,\ y_1 = 0$; $x_2 = 4,\ y_2 = 5$`, color: GREEN },
          ],
        },
        {
          say: r`Simmetrik sistema: $x + y = 7$, $x^2 + y^2 = 25$. Bu yerda ayniyat yordam beradi: kvadratlar yig'indisi yig'indining kvadratidan $2xy$ ayirilganiga teng. Bundan $xy = 12$ chiqadi, keyin Viet teoremasi.`,
          board: [
            { type: 'write', text: r`$x^2 + y^2 = (x + y)^2 - 2xy$`, color: BLUE },
            { type: 'write', text: r`$25 = 49 - 2xy \Rightarrow xy = 12$` },
            { type: 'write', text: r`$t^2 - 7t + 12 = 0$: $t = 3$ yoki $t = 4$` },
          ],
          check: {
            question: r`$x + y = 7$, $x^2 + y^2 = 25$ sistemaning barcha yechimlari?`,
            choices: [
              '$(3; 4)$ va $(4; 3)$',
              'faqat $(3; 4)$',
              '$(5; 2)$',
              '$(-3; -4)$ va $(3; 4)$',
            ],
            answerIndex: 0,
            explanation: r`$x$ va $y$ — $3$ va $4$ sonlari, lekin tartibi ikki xil bo'lishi mumkin. Ikkala juft ham tenglamalarni qanoatlantiradi.`,
          },
        },
        {
          say: r`Endi to'p masalasiga qaytamiz. $h(t) = -5t^2 + 20t$, $a$ manfiy — tarmoqlar pastga, uchi eng baland nuqta: $t_0 = 2$, $h = 20$ metr. 15 metrdan yuqorida bo'lish sharti — tengsizlik, uning yechimi $1 < t < 3$.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$t_0 = -\frac{20}{2\cdot(-5)} = 2$, $h_{\max} = 40 - 20 = 20$`,
              color: GREEN,
            },
            { type: 'write', text: r`$-5t^2 + 20t > 15 \quad | : (-5)$` },
            { type: 'write', text: r`$t^2 - 4t + 3 < 0 \Rightarrow 1 < t < 3$` },
            { type: 'write', text: 'To‘p 2 sekund 15 m dan yuqorida', color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
      ],
    },
    /* 8. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Uch koordinatasida ishorani adashtirish: $y = (x + 3)^2 - 2$ ning uchi $(3; -2)$ emas, $(-3; -2)$. Qavs ichida $x - x_0$ turadi.
\end{remark}
\begin{remark}[2-xato]
$a < 0$ bo'lganda $-1$ ga ko'paytirib, tengsizlik belgisini almashtirmaslik: $-x^2 + 4x + 5 > 0$ dan $x^2 - 4x - 5 > 0$ emas, $x^2 - 4x - 5 < 0$ hosil bo'ladi.
\end{remark}
\begin{remark}[3-xato]
Qat'iy ($<$, $>$) va noqat'iy ($\le$, $\ge$) tengsizliklarda chegaralarni adashtirish: noqat'iy bo'lsa ildizlar javobga kiradi — kvadrat qavs.
\end{remark}
\begin{remark}[4-xato]
Simmetrik sistemada ikkinchi yechimni ($x$ va $y$ o'rin almashgan) yo'qotish.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — uchning ishorasi. $y = (x + 3)^2 - 2$ ning uchini ko'pchilik $(3; -2)$ deb yozadi. Ammo qavs ichida $x$ ayiruv $x_0$ turishi kerak: $x + 3 = x - (-3)$, demak $x_0 = -3$.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`$y = (x + 3)^2 - 2$: uchi $(3; -2)$ ✗`, color: RED },
            { type: 'write', text: r`$x + 3 = x - (-3)$ → uchi $(-3; -2)$ ✓`, color: GREEN },
          ],
        },
        {
          say: r`Ikkinchi xato: manfiy songa ko'paytirib, belgini almashtirmaslik. $-x^2 + 4x + 5 > 0$ ni $-1$ ga ko'paytirib, belgini saqlab qolishsa, javob butunlay teskari chiqadi: $(-1; 5)$ o'rniga uning tashqarisi.`,
          board: [
            { type: 'write', text: r`$x^2 - 4x - 5 > 0$ ✗`, color: RED },
            { type: 'write', text: r`$x^2 - 4x - 5 < 0$ ✓ (belgi almashadi)`, color: GREEN },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — chegaralar. Qat'iy tengsizlikda ildizlar kirmaydi, noqat'iyda kiradi. Tekshirib ko'raylik: quyidagi tengsizlikning javobini to'g'ri yozing.`,
          board: [{ type: 'write', text: r`$<, >$ → $( \ )$;  $\le, \ge$ → $[ \ ]$`, color: RED }],
          check: {
            question: r`$x^2 - 4 < 0$ tengsizlikning yechimi?`,
            choices: ['$(-2; 2)$', '$[-2; 2]$', r`$(-\infty; -2) \cup (2; +\infty)$`, '$x < 2$'],
            answerIndex: 0,
            explanation: r`Ildizlar $\pm 2$, $a > 0$: uchhad ular orasida manfiy. Belgi qat'iy, shuning uchun chegaralar kirmaydi.`,
          },
        },
      ],
    },
    /* 9. summary */
    {
      materialLatex: r`\begin{itemize}
\item $y = ax^2 + bx + c$ ($a \ne 0$) grafigi — parabola; $a > 0$ da tarmoqlar yuqoriga, $a < 0$ da pastga.
\item Uchi: $x_0 = -\frac{b}{2a}$, $y_0 = f(x_0)$; bu funksiyaning eng kichik (yoki eng katta) qiymati.
\item Kvadrat tengsizlik: ildizlar → tarmoqlar yo'nalishi → ishoralar; $a < 0$ da avval $-1$ ga ko'paytiring.
\item Parabola va to'g'ri chiziq kesishishi — nochiziqli sistema; o'rniga qo'yish yoki Viet teoremasi.
\end{itemize}
\textbf{Keyingi mavzular:} funksiyalarni tekshirish, kasr-ratsional tengsizliklar (oraliqlar usuli), hosila yordamida eng katta va eng kichik qiymatlarni topish.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Kvadrat funksiya grafigi parabola, uning yo'nalishini $a$ belgilaydi, uchi esa $-\frac{b}{2a}$ da. Tengsizliklarni parabolaga qarab yechamiz, sistemalar esa grafiklarning kesishish nuqtalarini beradi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`x_0 = -\frac{b}{2a}, \quad y_0 = f(x_0)` },
            { type: 'box', color: RED },
            { type: 'write', text: 'Tengsizlik: ildizlar → tarmoqlar → ishoralar' },
            { type: 'write', text: 'Sistema: grafiklarning kesishish nuqtalari' },
          ],
        },
        {
          say: r`Bu bilimlar keyingi mavzularda — oraliqlar usuli, funksiyani tekshirish va hosila bilan eng katta qiymatni topishda kerak bo'ladi. Endi uy vazifasidagi masalalarni yeching, har birida avval parabolani tasavvur qiling. Omad!`,
          board: [{ type: 'write', text: 'Keyin: oraliqlar usuli, hosila, optimallash' }],
        },
      ],
    },
  ],
};
