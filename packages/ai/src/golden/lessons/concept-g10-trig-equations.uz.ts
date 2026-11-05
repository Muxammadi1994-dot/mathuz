import type { GoldenLesson } from '../index';

const r = String.raw;
const RED = '#e03131';
const BLUE = '#1971c2';
const GREEN = '#2f9e44';

type P = [number, number];
/** Birlik aylana doskada radiusi 4 katak bo'lib chiziladi (1 birlik = 4 katak). */
const U = 4;
const on = (deg: number): P => [
  Math.round(U * Math.cos((deg * Math.PI) / 180) * 100) / 100,
  Math.round(U * Math.sin((deg * Math.PI) / 180) * 100) / 100,
];
const unitCircle = () => [
  { type: 'axes' as const },
  { type: 'circle' as const, center: [0, 0] as P, r: U },
];

/** 10-sinf. Tushuncha darsi: eng sodda trigonometrik tenglamalar va ularga keltiriladigan tenglamalar — oltin dars namunasi. */
export const lesson: GoldenLesson = {
  topicId: 'school-g10-s1',
  conceptId: 'g10-trig-equations',
  locale: 'uz',
  grade: 10,
  plan: {
    title: 'Trigonometrik tenglamalar',
    objectives: [
      'sin x = a, cos x = a, tg x = a tenglamalar yechimlarini birlik aylanada ko‘rsata oladi',
      'Arksinus, arkkosinus, arktangens ta’riflarini va umumiy yechim formulalarini biladi',
      '|a| > 1 da sin x = a va cos x = a yechimga ega emasligini asoslay oladi',
      'Almashtirish va sin²x + cos²x = 1 yordamida tenglamani kvadrat tenglamaga keltira oladi',
      'Berilgan oraliqdagi ildizlarni sanab chiqa oladi',
    ],
    prerequisites: [
      'Birlik aylana, radian o‘lchov',
      'Asosiy burchaklarning trigonometrik qiymatlari',
      'Asosiy trigonometrik ayniyat',
    ],
    durationMin: 30,
    segments: [
      {
        id: 'connect',
        kind: 'connect',
        title: 'Eslaymiz: birlik aylana',
        goal: 'sin va cos ni aylana nuqtasi koordinatalari sifatida yangilash; davriylik',
        keyPoints: ['cos α = x, sin α = y', 'Davr 2π: sin(α + 2πn) = sin α'],
        exampleIdeas: ['cos(2π/3) = −1/2'],
      },
      {
        id: 'motivate',
        kind: 'motivate',
        title: 'Charxpalak kabinasi qachon shu balandlikda?',
        goal: 'Trigonometrik tenglamaning cheksiz ko‘p yechimi borligini ko‘rsatish',
        keyPoints: ['sin x = 1/2: π/6, 5π/6, 13π/6 …'],
        exampleIdeas: [],
      },
      {
        id: 'discover',
        kind: 'discover',
        title: 'Aylanada ikki nuqta',
        goal: 'y = 1/2 to‘g‘ri chiziq aylanani ikki nuqtada kesishini va davr qo‘shilishini payqash',
        keyPoints: ['π/6 va π − π/6', '+ 2πn', 'cos x = 1/2: ±π/3'],
        exampleIdeas: ['cos x = 1/2 ning [0; 2π) dagi ildizlari'],
      },
      {
        id: 'theorem',
        kind: 'theorem',
        title: 'Arksinus, arkkosinus, arktangens va formulalar',
        goal: 'Ta’riflar va umumiy yechim formulalari; xususiy hollar',
        keyPoints: [
          'arcsin a ∈ [−π/2; π/2], arccos a ∈ [0; π], arctg a ∈ (−π/2; π/2)',
          'sin x = a: x = (−1)ⁿ arcsin a + πn',
          'cos x = a: x = ± arccos a + 2πn',
          'tg x = a: x = arctg a + πn',
          '|a| > 1 — yechim yo‘q',
        ],
        exampleIdeas: ['sin x = 2'],
      },
      {
        id: 'method',
        kind: 'method',
        title: 'Murakkabroq tenglamalarni soddalashtirish',
        goal: 'Uch tur: argumenti kx, kvadrat tenglamaga keltiriladigan, bir jinsli',
        keyPoints: [
          'sin kx = a: avval kx ni topamiz',
          't = sin x, |t| ≤ 1',
          'sin x = cos x → tg x = 1',
        ],
        exampleIdeas: ['tg x = √3'],
      },
      {
        id: 'examples',
        kind: 'example',
        title: 'Misollar: osondan imtihon darajasigacha',
        goal: 'Sodda → argument 2x → kvadrat → ayniyat bilan → oraliqdagi ildizlar',
        keyPoints: [
          '2cos x − 1 = 0',
          'sin 2x = 1',
          '2sin²x − sin x − 1 = 0',
          '2cos²x + 3sin x − 3 = 0',
          '2cos²x − cos x − 1 = 0, [0; 2π]',
        ],
        exampleIdeas: [
          '±π/3 + 2πn',
          'π/4 + πn',
          'π/2 + 2πn; (−1)ⁿ⁺¹π/6 + πn',
          'π/2 + 2πn; (−1)ⁿπ/6 + πn',
          '4 ta ildiz',
        ],
      },
      {
        id: 'mistakes',
        kind: 'mistakes',
        title: 'Tipik xatolar',
        goal: 'Ikkinchi seriyani yo‘qotish, davrni noto‘g‘ri bo‘lish, |t| ≤ 1 ni tekshirmaslik',
        keyPoints: [
          'sin x = 1/2 → faqat π/6 + 2πn',
          'sin 2x = 1 → x = π/4 + 2πn',
          'cos x = 1,5 dan yechim izlash',
        ],
        exampleIdeas: ['cos x = −1/2 → ±2π/3 + 2πn'],
      },
      {
        id: 'summary',
        kind: 'summary',
        title: 'Xulosa',
        goal: 'Formulalarni jamlash',
        keyPoints: [
          'sin x = a: (−1)ⁿ arcsin a + πn; cos x = a: ± arccos a + 2πn; tg x = a: arctg a + πn.',
          '|a| > 1 da sin x = a, cos x = a yechimga ega emas.',
          'Murakkab tenglama — almashtirish orqali eng soddasiga.',
        ],
        exampleIdeas: [],
      },
    ],
  },
  segments: [
    /* 1. connect */
    {
      materialLatex: r`Birlik aylanada $\alpha$ burchakka mos nuqtaning koordinatalari $(\cos\alpha;\ \sin\alpha)$; $\ \text{tg}\,\alpha = \frac{\sin\alpha}{\cos\alpha}$. Shuning uchun $-1 \le \sin\alpha \le 1$, $\ -1 \le \cos\alpha \le 1$.

Butun aylanaga burilganda nuqta joyiga qaytadi: $\sin(\alpha + 2\pi n) = \sin\alpha$, $\cos(\alpha + 2\pi n) = \cos\alpha$, $n \in \mathbb{Z}$; tangensning davri $\pi$.
\begin{example}
$\sin\frac{\pi}{6} = \frac{1}{2}$, $\ \cos\frac{\pi}{3} = \frac{1}{2}$, $\ \cos\frac{2\pi}{3} = -\frac{1}{2}$, $\ \text{tg}\,\frac{\pi}{4} = 1$.
\end{example}`,
      steps: [
        {
          say: r`Salom! Bugun trigonometrik tenglamalarni yechamiz — Milliy sertifikatning eng sevimli mavzularidan biri. Avval birlik aylanani eslaylik: burchakka mos nuqtaning absissasi — kosinus, ordinatasi — sinus. Shuning uchun ikkalasi ham minus bir va bir orasida.`,
          board: [
            ...unitCircle(),
            { type: 'line', from: [0, 0], to: on(30), color: RED },
            { type: 'line', from: on(30), to: [on(30)[0], 0], color: BLUE },
            { type: 'point', at: on(30), label: '(cos α; sin α)' },
            { type: 'write', text: r`$\cos\alpha = x$, $\ \sin\alpha = y$`, color: BLUE },
            {
              type: 'write',
              text: r`$-1 \le \sin\alpha \le 1$, $\ -1 \le \cos\alpha \le 1$`,
              color: RED,
            },
          ],
        },
        {
          say: r`Yana bir muhim fakt — davriylik. Nuqtani butun aylanaga, ya'ni ikki pi ga bursak, u joyiga qaytadi: sinus va kosinus o'zgarmaydi. Tangensning davri esa pi. Asosiy qiymatlarni ham eslang: sinus pi oltidan — yarim, kosinus pi uchdan — yarim.`,
          board: [
            { type: 'write', text: r`$\sin(\alpha + 2\pi n) = \sin\alpha$, $\ n \in \mathbb{Z}$` },
            { type: 'write', text: r`$\text{tg}(\alpha + \pi n) = \text{tg}\,\alpha$` },
            {
              type: 'write',
              text: r`$\sin\frac{\pi}{6} = \frac{1}{2}$, $\ \cos\frac{\pi}{3} = \frac{1}{2}$, $\ \text{tg}\,\frac{\pi}{4} = 1$`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Kosinus ikki pi bo'lingan uch nechaga teng? Bu burchak ikkinchi chorakda — ishorani unutmang.`,
          board: [{ type: 'write', text: r`$\cos\frac{2\pi}{3} = \ ?$`, color: RED }],
          check: {
            question: r`$\cos\frac{2\pi}{3}$ nechaga teng?`,
            choices: [
              r`$\frac{1}{2}$`,
              r`$-\frac{1}{2}$`,
              r`$\frac{\sqrt{3}}{2}$`,
              r`$-\frac{\sqrt{3}}{2}$`,
            ],
            answerIndex: 1,
            explanation: r`$\frac{2\pi}{3} = 120^\circ$ — II chorak, kosinus manfiy: $\cos 120^\circ = -\cos 60^\circ = -\frac{1}{2}$.`,
          },
        },
      ],
    },
    /* 2. motivate */
    {
      materialLatex: r`Charxpalak kabinasining markazga nisbatan balandligi $h = R\sin x$, bu yerda $x$ — burilish burchagi. Kabina qachon yarim radius balandlikda bo'ladi? $\sin x = \frac{1}{2}$. Javob bitta emas: $x = \frac{\pi}{6}$ da (ko'tarilayotganda), $x = \frac{5\pi}{6}$ da (tushayotganda), keyin har bir to'liq aylanishdan keyin yana: $\frac{13\pi}{6}$, $\frac{17\pi}{6}$, … Barcha yechimlarni qanday yozamiz?`,
      steps: [
        {
          say: r`Endi masala. Charxpalak aylanmoqda, kabinaning markazga nisbatan balandligi radius karra sinus iks. Kabina qachon yarim radius balandlikda bo'ladi? Sinus iks teng yarim. Bir javob ma'lum: pi oltidan, ya'ni o'ttiz gradus.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$h = R\sin x$, $\ h = \frac{R}{2}$ → $\ \sin x = \frac{1}{2}$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x = \frac{\pi}{6}$ — ko'tarilayotganda` },
          ],
        },
        {
          say: r`Lekin kabina tushayotganda ham shu balandlikdan o'tadi — besh pi oltidan da. Keyin charxpalak yana aylanadi va hammasi takrorlanadi: o'n uch pi oltidan, o'n yetti pi oltidan va hokazo. Yechimlar cheksiz ko'p! Ularning hammasini qanday yozamiz?`,
          board: [
            { type: 'write', text: r`$x = \frac{5\pi}{6}$ — tushayotganda` },
            {
              type: 'write',
              text: r`$\frac{13\pi}{6}$, $\ \frac{17\pi}{6}$, $\ \ldots$ — cheksiz ko'p!`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
      ],
    },
    /* 3. discover */
    {
      materialLatex: r`$\sin x = \frac{1}{2}$ — ordinatasi $\frac{1}{2}$ bo'lgan nuqtalar. $y = \frac{1}{2}$ to'g'ri chiziq birlik aylanani ikki nuqtada kesadi: $x = \frac{\pi}{6}$ va $x = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$. Har biriga istalgan butun sondagi to'liq aylanish qo'shiladi:
\[ x = \frac{\pi}{6} + 2\pi n, \qquad x = \frac{5\pi}{6} + 2\pi n, \quad n \in \mathbb{Z}. \]
$\cos x = \frac{1}{2}$ uchun $x = \frac{1}{2}$ vertikal chiziq aylanani $\frac{\pi}{3}$ va $-\frac{\pi}{3}$ nuqtalarda kesadi: $x = \pm\frac{\pi}{3} + 2\pi n$.`,
      steps: [
        {
          say: r`Keling, javobni aylanada qidiramiz. Sinus — ordinata, shuning uchun igrek teng yarim to'g'ri chizig'ini chizamiz. U aylanani ikki nuqtada kesadi: o'ngda pi oltidan, chapda esa pi ayiruv pi oltidan, ya'ni besh pi oltidan. Ular igrek o'qiga nisbatan simmetrik.`,
          board: [
            { type: 'newPage' },
            ...unitCircle(),
            { type: 'line', from: [-6, 2], to: [6, 2], color: RED },
            { type: 'point', at: on(30), label: 'π/6' },
            { type: 'point', at: on(150), label: '5π/6' },
            { type: 'line', from: [0, 0], to: on(30), color: BLUE },
            { type: 'line', from: [0, 0], to: on(150), color: BLUE },
            {
              type: 'write',
              text: r`$\sin x = \frac{1}{2}$: $\ \frac{\pi}{6}$ va $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$`,
            },
          ],
        },
        {
          say: r`Har bir nuqtaga istalgan sondagi to'liq aylanishlarni qo'shamiz: ikki pi en, bu yerda en — istalgan butun son. Demak, ikki seriya yechim chiqdi. Kosinus uchun esa vertikal chiziq chizamiz: iks teng yarim. U aylanani pi uchdan va minus pi uchdan nuqtalarda kesadi — iks o'qiga nisbatan simmetrik.`,
          board: [
            {
              type: 'write',
              text: r`$x = \frac{\pi}{6} + 2\pi n$, $\ x = \frac{5\pi}{6} + 2\pi n$, $\ n \in \mathbb{Z}$`,
              color: GREEN,
            },
            { type: 'box', color: GREEN },
            {
              type: 'write',
              text: r`$\cos x = \frac{1}{2}$: $\ x = \pm\frac{\pi}{3} + 2\pi n$`,
              color: BLUE,
            },
          ],
        },
        {
          say: r`Endi o'zingiz: kosinus iks teng yarim tenglamaning nol va ikki pi oralig'idagi ildizlarini toping. Minus pi uchdan nuqtasi shu oraliqda qanday nom bilan yoziladi?`,
          board: [
            ...unitCircle(),
            { type: 'line', from: [2, -6], to: [2, 6], color: RED },
            { type: 'point', at: on(60), label: 'π/3' },
            { type: 'point', at: on(-60), label: '?' },
          ],
          check: {
            question: r`$\cos x = \frac{1}{2}$ ning $[0;\ 2\pi)$ dagi ildizlari:`,
            choices: [
              r`$\frac{\pi}{3}$ va $\frac{2\pi}{3}$`,
              r`$\frac{\pi}{3}$ va $\frac{5\pi}{3}$`,
              r`$\frac{\pi}{6}$ va $\frac{5\pi}{6}$`,
              r`faqat $\frac{\pi}{3}$`,
            ],
            answerIndex: 1,
            explanation: r`$-\frac{\pi}{3} + 2\pi = \frac{5\pi}{3}$. Ildizlar: $\frac{\pi}{3}$ va $\frac{5\pi}{3}$.`,
          },
        },
      ],
    },
    /* 4. theorem */
    {
      materialLatex: r`\begin{definition}
$|a| \le 1$ bo'lsin. $\arcsin a$ — sinusi $a$ ga teng bo'lgan $\left[-\frac{\pi}{2};\ \frac{\pi}{2}\right]$ oraliqdagi son; $\arccos a$ — kosinusi $a$ ga teng bo'lgan $[0;\ \pi]$ oraliqdagi son. Istalgan $a$ uchun $\text{arctg}\,a$ — tangensi $a$ ga teng bo'lgan $\left(-\frac{\pi}{2};\ \frac{\pi}{2}\right)$ oraliqdagi son.
\end{definition}
\begin{theorem}[eng sodda tenglamalar yechimlari]
$n \in \mathbb{Z}$:
\begin{itemize}
\item $\sin x = a$, $|a| \le 1$: $\ x = (-1)^n \arcsin a + \pi n$;
\item $\cos x = a$, $|a| \le 1$: $\ x = \pm\arccos a + 2\pi n$;
\item $\text{tg}\,x = a$: $\ x = \text{arctg}\,a + \pi n$.
\end{itemize}
$|a| > 1$ bo'lsa, $\sin x = a$ va $\cos x = a$ yechimga ega emas.
\end{theorem}
\begin{proof}[asoslash]
$y = a$ to'g'ri chiziq aylanani $\arcsin a$ va $\pi - \arcsin a$ nuqtalarda kesadi; ularga $2\pi n$ qo'shiladi. Juft $n = 2k$ da $(-1)^n \arcsin a + \pi n = \arcsin a + 2\pi k$, toq $n = 2k + 1$ da $-\arcsin a + \pi + 2\pi k$ — ikkala seriya bitta formulada. $\cos x = a$ da $x = a$ chiziq aylanani $\pm\arccos a$ nuqtalarda kesadi. Tangensning davri $\pi$, har bir davrda bitta yechim.
\end{proof}
Xususiy hollar: $\sin x = 0 \iff x = \pi n$; $\ \sin x = 1 \iff x = \frac{\pi}{2} + 2\pi n$; $\ \cos x = 0 \iff x = \frac{\pi}{2} + \pi n$; $\ \cos x = 1 \iff x = 2\pi n$.`,
      steps: [
        {
          say: r`Endi umumiy holat. Aylanadagi birinchi nuqtaga nom beramiz: arksinus a — sinusi a ga teng bo'lgan, minus pi ikkidan va pi ikkidan oralig'idagi son. Arkkosinus a — kosinusi a ga teng bo'lgan, nol va pi oralig'idagi son. Arktangens ham shunday, faqat a istalgan son bo'lishi mumkin.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\arcsin a \in \left[-\frac{\pi}{2};\ \frac{\pi}{2}\right]$, $\ \sin(\arcsin a) = a$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\arccos a \in [0;\ \pi]$, $\ \cos(\arccos a) = a$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\text{arctg}\,a \in \left(-\frac{\pi}{2};\ \frac{\pi}{2}\right)$`,
              color: BLUE,
            },
            {
              type: 'write',
              text: r`$\arcsin\frac{1}{2} = \frac{\pi}{6}$, $\ \arccos\left(-\frac{1}{2}\right) = \frac{2\pi}{3}$`,
            },
          ],
        },
        {
          say: r`Endi formulalar. Sinus uchun ikki seriyani bitta formulaga birlashtiramiz: minus birning en darajasi karra arksinus a qo'shuv pi en. En juft bo'lsa — birinchi seriya, toq bo'lsa — pi ayiruv arksinus. Kosinus uchun — plyus-minus arkkosinus qo'shuv ikki pi en. Tangens uchun — arktangens qo'shuv pi en, chunki uning davri pi.`,
          board: [
            { type: 'formula', latex: r`\sin x = a:\quad x = (-1)^n \arcsin a + \pi n` },
            { type: 'formula', latex: r`\cos x = a:\quad x = \pm\arccos a + 2\pi n` },
            { type: 'formula', latex: r`\text{tg}\,x = a:\quad x = \text{arctg}\,a + \pi n` },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Muhim shart: sinus va kosinus faqat minus bir va bir orasida. Agar a birdan katta yoki minus birdan kichik bo'lsa, to'g'ri chiziq aylanani kesmaydi — yechim yo'q. Va xususiy hollarni yod oling: sinus nol — pi en, sinus bir — pi ikkidan qo'shuv ikki pi en, kosinus nol — pi ikkidan qo'shuv pi en.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$|a| > 1$: $\ \sin x = a$, $\cos x = a$ — yechim yo'q`,
              color: RED,
            },
            { type: 'write', text: r`$\sin x = 0 \iff x = \pi n$` },
            { type: 'write', text: r`$\sin x = 1 \iff x = \frac{\pi}{2} + 2\pi n$` },
            { type: 'write', text: r`$\cos x = 0 \iff x = \frac{\pi}{2} + \pi n$` },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Tekshiramiz. Sinus iks teng ikki. Bu tenglamaning yechimlari qanday?`,
          board: [{ type: 'write', text: r`$\sin x = 2$`, color: RED }],
          check: {
            question: r`$\sin x = 2$ tenglamaning yechimi:`,
            choices: [
              r`$x = (-1)^n \arcsin 2 + \pi n$`,
              r`$x = \frac{\pi}{2} + 2\pi n$`,
              'yechim yo‘q',
              r`$x = 2 + 2\pi n$`,
            ],
            answerIndex: 2,
            explanation: r`$|\sin x| \le 1$, $2 > 1$ — yechim yo'q; $\arcsin 2$ mavjud emas.`,
          },
        },
      ],
    },
    /* 5. method */
    {
      materialLatex: r`\begin{rule}[tenglamani eng soddasiga keltirish]
\begin{enumerate}
\item \textbf{Argument $kx + b$:} avval butun argumentni topamiz, keyin $x$ ni — davr ham $k$ ga bo'linadi. $\sin 2x = 1$: $2x = \frac{\pi}{2} + 2\pi n$, $x = \frac{\pi}{4} + \pi n$.
\item \textbf{Kvadrat tenglamaga keltiriladigan:} $t = \sin x$ (yoki $\cos x$), $|t| \le 1$. Kerak bo'lsa $\sin^2 x + \cos^2 x = 1$ bilan bitta funksiyaga keltiramiz.
\item \textbf{Bir jinsli:} $a\sin x + b\cos x = 0$ ni $\cos x$ ga bo'lamiz ($\cos x = 0$ bo'lsa, $\sin x = \pm 1$ — tenglama bajarilmaydi): $a\,\text{tg}\,x + b = 0$.
\end{enumerate}
\end{rule}`,
      steps: [
        {
          say: r`Imtihondagi tenglamalar odatda darhol eng sodda bo'lmaydi — ularni eng soddasiga keltiramiz. Birinchi tur: argumentda ikki iks yoki uch iks turadi. Avval butun argumentni topamiz, keyin ikkiga bo'lamiz — davr ham ikkiga bo'linadi.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $\sin kx = a$: avval $kx$, keyin $x$`, color: BLUE },
            { type: 'write', text: r`2) $t = \sin x$ yoki $\cos x$, $\ |t| \le 1$`, color: BLUE },
            { type: 'write', text: r`3) $a\sin x + b\cos x = 0 \ | : \cos x$ → tg`, color: BLUE },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Ikkinchi tur — kvadrat tenglamaga keltiriladigan. Sinus iksni te deb belgilaymiz, te albatta minus bir va bir orasida. Agar tenglamada ham sinus, ham kosinus kvadrati bo'lsa, asosiy ayniyat bilan bittasiga keltiramiz. Uchinchi tur — bir jinsli: masalan, sinus iks teng kosinus iks. Kosinusga bo'lsak, tangens iks teng bir.`,
          board: [
            { type: 'write', text: r`$\sin^2 x + \cos^2 x = 1$`, color: RED },
            {
              type: 'write',
              text: r`$\sin x = \cos x \Rightarrow \text{tg}\,x = 1 \Rightarrow x = \frac{\pi}{4} + \pi n$`,
            },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Endi siz: tangens iks teng ildiz uch. Tangensi ildiz uch bo'lgan asosiy burchakni eslang va tangensning davrini unutmang.`,
          board: [{ type: 'write', text: r`$\text{tg}\,x = \sqrt{3}$`, color: RED }],
          check: {
            question: r`$\text{tg}\,x = \sqrt{3}$ tenglamaning yechimi:`,
            choices: [
              r`$x = \frac{\pi}{3} + \pi n$`,
              r`$x = \frac{\pi}{3} + 2\pi n$`,
              r`$x = \frac{\pi}{6} + \pi n$`,
              r`$x = \pm\frac{\pi}{3} + 2\pi n$`,
            ],
            answerIndex: 0,
            explanation: r`$\text{arctg}\sqrt{3} = \frac{\pi}{3}$, tangens davri $\pi$: $x = \frac{\pi}{3} + \pi n$, $n \in \mathbb{Z}$.`,
          },
        },
      ],
    },
    /* 6. examples */
    {
      materialLatex: r`\begin{example}
$2\cos x - 1 = 0$.
\end{example}
\begin{solution}
$\cos x = \frac{1}{2}$, $x = \pm\frac{\pi}{3} + 2\pi n$, $n \in \mathbb{Z}$.
\end{solution}
\begin{example}
$\sin 2x = 1$.
\end{example}
\begin{solution}
$2x = \frac{\pi}{2} + 2\pi n$, $x = \frac{\pi}{4} + \pi n$.
\end{solution}
\begin{example}
$2\sin^2 x - \sin x - 1 = 0$.
\end{example}
\begin{solution}
$t = \sin x$: $2t^2 - t - 1 = 0$, $t = 1$ yoki $t = -\frac{1}{2}$. $\sin x = 1$: $x = \frac{\pi}{2} + 2\pi n$; $\ \sin x = -\frac{1}{2}$: $x = (-1)^{n+1}\frac{\pi}{6} + \pi n$.
\end{solution}
\begin{example}
$2\cos^2 x + 3\sin x - 3 = 0$.
\end{example}
\begin{solution}
$2(1 - \sin^2 x) + 3\sin x - 3 = 0$, $\ 2\sin^2 x - 3\sin x + 1 = 0$: $\sin x = 1$ yoki $\sin x = \frac{1}{2}$. $x = \frac{\pi}{2} + 2\pi n$; $\ x = (-1)^n\frac{\pi}{6} + \pi n$.
\end{solution}
\begin{example}[imtihon darajasi]
$2\cos^2 x - \cos x - 1 = 0$ tenglamaning $[0;\ 2\pi]$ kesmadagi ildizlari sonini toping.
\end{example}
\begin{solution}
$t = \cos x$: $2t^2 - t - 1 = 0$, $t = 1$ yoki $t = -\frac{1}{2}$. $\cos x = 1$: $x = 2\pi n$ — kesmada $0$ va $2\pi$. $\cos x = -\frac{1}{2}$: $x = \pm\frac{2\pi}{3} + 2\pi n$ — kesmada $\frac{2\pi}{3}$ va $\frac{4\pi}{3}$. Jami $4$ ta ildiz.
\end{solution}`,
      steps: [
        {
          say: r`Endi misollar zinapoyasi. Birinchisi: ikki kosinus iks ayiruv bir teng nol. Kosinus iks teng yarim — formula bo'yicha plyus-minus pi uchdan qo'shuv ikki pi en. Ikkinchisi: sinus ikki iks teng bir. Bu xususiy hol: ikki iks teng pi ikkidan qo'shuv ikki pi en. Ikkiga bo'lamiz — davr ham bo'linadi: pi to'rtdan qo'shuv pi en.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`1) $2\cos x - 1 = 0$, $\ \cos x = \frac{1}{2}$`, color: BLUE },
            {
              type: 'write',
              text: r`$x = \pm\frac{\pi}{3} + 2\pi n$, $\ n \in \mathbb{Z}$`,
              color: GREEN,
            },
            {
              type: 'write',
              text: r`2) $\sin 2x = 1$: $\ 2x = \frac{\pi}{2} + 2\pi n$`,
              color: BLUE,
            },
            { type: 'write', text: r`$x = \frac{\pi}{4} + \pi n$`, color: GREEN },
            { type: 'underline', color: GREEN },
          ],
        },
        {
          say: r`Uchinchisi — kvadrat tenglamaga keltiriladigan: ikki sinus kvadrat iks ayiruv sinus iks ayiruv bir. Te teng sinus iks: ikki te kvadrat ayiruv te ayiruv bir. Ildizlar bir va minus yarim — ikkalasi ham minus bir va bir orasida. Sinus iks teng bir — xususiy hol. Sinus iks teng minus yarim uchun formulani o'zingiz qo'llang.`,
          board: [
            {
              type: 'write',
              text: r`3) $2\sin^2 x - \sin x - 1 = 0$, $\ t = \sin x$`,
              color: BLUE,
            },
            { type: 'write', text: r`$2t^2 - t - 1 = 0$: $\ t = 1$, $\ t = -\frac{1}{2}$` },
            { type: 'write', text: r`$\sin x = 1$: $\ x = \frac{\pi}{2} + 2\pi n$`, color: GREEN },
            { type: 'write', text: r`$\sin x = -\frac{1}{2}$: $\ x = \ ?$`, color: RED },
          ],
          check: {
            question: r`$\sin x = -\frac{1}{2}$ ning yechimi:`,
            choices: [
              r`$x = (-1)^n\frac{\pi}{6} + \pi n$`,
              r`$x = (-1)^{n+1}\frac{\pi}{6} + \pi n$`,
              r`$x = \pm\frac{\pi}{6} + 2\pi n$`,
              r`$x = -\frac{\pi}{6} + 2\pi n$`,
            ],
            answerIndex: 1,
            explanation: r`$\arcsin\left(-\frac{1}{2}\right) = -\frac{\pi}{6}$: $x = (-1)^n\left(-\frac{\pi}{6}\right) + \pi n = (-1)^{n+1}\frac{\pi}{6} + \pi n$.`,
          },
        },
        {
          say: r`To'rtinchisida ikki xil funksiya bor: kosinus kvadrat va sinus. Kosinus kvadratni bir ayiruv sinus kvadrat bilan almashtiramiz. Qavsni ochib, ixchamlasak: ikki sinus kvadrat ayiruv uch sinus qo'shuv bir teng nol. Sinus iks — bir yoki yarim. Javob: pi ikkidan qo'shuv ikki pi en va minus birning en darajasi karra pi oltidan qo'shuv pi en.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: r`4) $2\cos^2 x + 3\sin x - 3 = 0$`, color: BLUE },
            { type: 'write', text: r`$2(1 - \sin^2 x) + 3\sin x - 3 = 0$` },
            {
              type: 'write',
              text: r`$2\sin^2 x - 3\sin x + 1 = 0$: $\ \sin x = 1$ yoki $\frac{1}{2}$`,
            },
            {
              type: 'write',
              text: r`$x = \frac{\pi}{2} + 2\pi n$; $\ x = (-1)^n\frac{\pi}{6} + \pi n$`,
              color: GREEN,
            },
          ],
        },
        {
          say: r`Va imtihon darajasidagi masala: ikki kosinus kvadrat iks ayiruv kosinus iks ayiruv bir teng nol, nol va ikki pi kesmadagi ildizlar soni. Kosinus iks — bir yoki minus yarim. Endi aylanada sanaymiz. Kosinus bir — o'ng nuqta; kesma uchlarini unutmang: nol ham, ikki pi ham kesmaga kiradi. Kosinus minus yarim — ikki pi uchdan va to'rt pi uchdan. Jami nechta?`,
          board: [
            ...unitCircle(),
            { type: 'line', from: [-2, -6], to: [-2, 6], color: RED },
            { type: 'point', at: on(0), label: '0; 2π' },
            { type: 'point', at: on(120), label: '2π/3' },
            { type: 'point', at: on(240), label: '4π/3' },
            {
              type: 'write',
              text: r`5) $2\cos^2 x - \cos x - 1 = 0$, $\ [0;\ 2\pi]$`,
              color: BLUE,
            },
            { type: 'write', text: r`$\cos x = 1$ yoki $\cos x = -\frac{1}{2}$` },
          ],
          check: {
            question: r`$[0;\ 2\pi]$ kesmada nechta ildiz bor?`,
            choices: ['$2$', '$3$', '$4$', '$5$'],
            answerIndex: 2,
            explanation: r`$\cos x = 1$: $0$ va $2\pi$; $\ \cos x = -\frac{1}{2}$: $\frac{2\pi}{3}$ va $\frac{4\pi}{3}$. Jami $4$ ta.`,
          },
        },
      ],
    },
    /* 7. mistakes */
    {
      materialLatex: r`\begin{remark}[1-xato]
Ikkinchi seriyani yo'qotish: $\sin x = \frac{1}{2}$ da faqat «$x = \frac{\pi}{6} + 2\pi n$» \emph{to'liq emas} — $\frac{5\pi}{6} + 2\pi n$ ham yechim. Formula $(-1)^n\frac{\pi}{6} + \pi n$ ikkalasini o'z ichiga oladi.
\end{remark}
\begin{remark}[2-xato]
Davrni bo'lishni unutish: $\sin 2x = 1$ da «$x = \frac{\pi}{4} + 2\pi n$» \emph{noto'g'ri} — yarmi yechimlar yo'qoladi. To'g'risi: $x = \frac{\pi}{4} + \pi n$.
\end{remark}
\begin{remark}[3-xato]
$|t| \le 1$ ni tekshirmaslik: $\cos x = 1{,}5$ yoki $\sin x = -2$ dan yechim izlash. Bunday $t$ ni tashlaymiz.
\end{remark}`,
      steps: [
        {
          say: r`Endi tipik xatolar. Birinchisi — ikkinchi seriyani yo'qotish. Sinus iks teng yarim bo'lsa, faqat pi oltidan emas, besh pi oltidan ham yechim — aylanada ikkita nuqta! Ikkinchisi — ikki iks dan iksga o'tganda davrni ikkiga bo'lmaslik. Shunda yechimlarning yarmi yo'qoladi.`,
          board: [
            { type: 'newPage' },
            {
              type: 'write',
              text: r`$\sin x = \frac{1}{2}$: faqat $\frac{\pi}{6} + 2\pi n$ ✗`,
              color: RED,
            },
            { type: 'write', text: r`$+\ \frac{5\pi}{6} + 2\pi n$ ✓`, color: GREEN },
            {
              type: 'write',
              text: r`$\sin 2x = 1$: $\ x = \frac{\pi}{4} + 2\pi n$ ✗ $\quad \frac{\pi}{4} + \pi n$ ✓`,
              color: RED,
            },
            { type: 'underline', color: RED },
          ],
        },
        {
          say: r`Uchinchi xato — almashtirishdan keyin te ning qiymatini tekshirmaslik. Masalan, kosinus iks bir yarimga teng chiqsa, u yechim bermaydi — kosinus birdan katta bo'lolmaydi. Bunday ildizni darhol tashlang va yechimni faqat qolganlaridan yozing.`,
          board: [
            { type: 'write', text: r`$\cos x = 1{,}5$ → yechim yo'q`, color: RED },
            { type: 'write', text: r`Har doim: $\ |t| \le 1$`, color: GREEN },
            { type: 'box', color: GREEN },
          ],
        },
        {
          say: r`Keling, tekshirib ko'raylik. Kosinus iks teng minus yarim. Umumiy yechimni yozing. Arkkosinus minus yarim nechaga teng ekanini eslang.`,
          board: [{ type: 'write', text: r`$\cos x = -\frac{1}{2}$`, color: RED }],
          check: {
            question: r`$\cos x = -\frac{1}{2}$ ning yechimi:`,
            choices: [
              r`$x = \pm\frac{\pi}{3} + 2\pi n$`,
              r`$x = \pm\frac{2\pi}{3} + \pi n$`,
              r`$x = \pm\frac{2\pi}{3} + 2\pi n$`,
              r`$x = \frac{2\pi}{3} + 2\pi n$`,
            ],
            answerIndex: 2,
            explanation: r`$\arccos\left(-\frac{1}{2}\right) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$: $x = \pm\frac{2\pi}{3} + 2\pi n$, $n \in \mathbb{Z}$.`,
          },
        },
      ],
    },
    /* 8. summary */
    {
      materialLatex: r`\begin{itemize}
\item $\sin x = a$ ($|a| \le 1$): $x = (-1)^n \arcsin a + \pi n$.
\item $\cos x = a$ ($|a| \le 1$): $x = \pm\arccos a + 2\pi n$.
\item $\text{tg}\,x = a$: $x = \text{arctg}\,a + \pi n$, $n \in \mathbb{Z}$.
\item Xususiy hollar: $\sin x = 0$, $\pm 1$; $\cos x = 0$, $\pm 1$.
\item Murakkab tenglama: argumentni topib davrni bo'lish; $t = \sin x$, $|t| \le 1$; bir jinsli — $\cos x$ ga bo'lish.
\end{itemize}
\textbf{Keyingi mavzular:} ko'paytuvchilarga ajratiladigan va ikkilangan burchak formulali tenglamalar, trigonometrik tengsizliklar.`,
      steps: [
        {
          say: r`Xulosa qilamiz. Har qanday trigonometrik tenglama oxirida eng soddasiga keladi: sinus, kosinus yoki tangens teng a. Uchta formulani va xususiy hollarni bilish yetarli. Sinus va kosinus uchun modul a bir dan oshmasligi kerak. Javobga albatta en butun son ekanini yozing.`,
          board: [
            { type: 'newPage' },
            { type: 'write', text: 'Xulosa', color: BLUE },
            { type: 'formula', latex: r`\sin x = a:\ (-1)^n \arcsin a + \pi n` },
            { type: 'formula', latex: r`\cos x = a:\ \pm\arccos a + 2\pi n` },
            {
              type: 'formula',
              latex: r`\text{tg}\,x = a:\ \text{arctg}\,a + \pi n,\quad n \in \mathbb{Z}`,
            },
            { type: 'box', color: RED },
          ],
        },
        {
          say: r`Imtihonda ko'pincha ildizlarni berilgan oraliqda sanash so'raladi — buni aylanada chizib qilish eng ishonchli. Keyingi darsda ikkilangan burchak formulalari va ko'paytuvchilarga ajratish bilan yechiladigan tenglamalarni o'rganamiz. Omad!`,
          board: [
            { type: 'write', text: 'Oraliqdagi ildizlar — aylanada sanaymiz', color: GREEN },
            { type: 'write', text: r`Keyin: $\sin 2x = 2\sin x\cos x$ bilan tenglamalar` },
          ],
        },
      ],
    },
  ],
};
