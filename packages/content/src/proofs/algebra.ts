/**
 * Proof tasks: identities, inequalities, functions, progressions, induction, logarithms,
 * trigonometry and calculus — grades 6–11.
 */
import { L, pt, r, steps } from './helpers';
import type { ProofTask } from './types';

export const ALGEBRA_PROOFS: ProofTask[] = [
  {
    id: 'proof-g6-three-consecutive-sum',
    skillId: 'g6-expressions',
    grade: 6,
    difficulty: 1,
    method: 'algebraic',
    statement: L(
      r`Istalgan uchta ketma-ket natural son yig'indisi $3$ ga bo'linishini isbotlang.`,
      r`Докажите, что сумма любых трёх последовательных натуральных чисел делится на $3$.`,
      r`Prove that the sum of any three consecutive natural numbers is divisible by $3$.`,
    ),
    rubric: [
      pt(
        1,
        r`Sonlarni bitta harf orqali belgilaydi: $n$, $n+1$, $n+2$.`,
        r`Обозначает числа через одну букву: $n$, $n+1$, $n+2$.`,
        r`Denotes the numbers with one letter: $n$, $n+1$, $n+2$.`,
      ),
      pt(
        1,
        r`Yig'indini soddalashtiradi: $3n+3$.`,
        r`Упрощает сумму: $3n+3$.`,
        r`Simplifies the sum to $3n+3$.`,
      ),
      pt(
        1,
        r`$3(n+1)$ ko'rinishida yozib, $3$ ga bo'linishini xulosa qiladi.`,
        r`Записывает как $3(n+1)$ и делает вывод о делимости на $3$.`,
        r`Writes it as $3(n+1)$ and concludes divisibility by $3$.`,
      ),
    ],
    modelProof: steps(
      [
        r`Uchta ketma-ket natural sonni $n$, $n+1$, $n+2$ deb belgilaymiz ($n$ — natural son).`,
        r`Yig'indi: $n+(n+1)+(n+2)=3n+3$.`,
        r`$3n+3=3(n+1)$, $n+1$ esa natural son, demak yig'indi $3$ ga bo'linadi (u o'rtadagi sonning uch barobariga teng).`,
      ],
      [
        r`Обозначим три последовательных натуральных числа через $n$, $n+1$, $n+2$ ($n$ — натуральное).`,
        r`Сумма: $n+(n+1)+(n+2)=3n+3$.`,
        r`$3n+3=3(n+1)$, а $n+1$ — натуральное число, значит, сумма делится на $3$ (она равна утроенному среднему числу).`,
      ],
      [
        r`Denote three consecutive natural numbers by $n$, $n+1$, $n+2$, where $n$ is natural.`,
        r`Their sum is $n+(n+1)+(n+2)=3n+3$.`,
        r`$3n+3=3(n+1)$ and $n+1$ is a natural number, so the sum is divisible by $3$ (it is three times the middle number).`,
      ],
    ),
    hints: [
      L(
        r`Uchala sonni bitta harf orqali yozing.`,
        r`Запишите все три числа через одну букву.`,
        r`Express all three numbers through one letter.`,
      ),
      L(
        r`Yig'indidan $3$ ni qavsdan tashqariga chiqaring.`,
        r`Вынесите $3$ за скобки в сумме.`,
        r`Factor $3$ out of the sum.`,
      ),
    ],
  },
  {
    id: 'proof-g6-triangle-inequality-abs',
    skillId: 'g6-absolute',
    grade: 6,
    difficulty: 2,
    method: 'direct',
    statement: L(
      r`Istalgan $a$ va $b$ sonlar uchun $|a+b|\le|a|+|b|$ ekanini isbotlang.`,
      r`Докажите, что для любых чисел $a$ и $b$ выполняется $|a+b|\le|a|+|b|$.`,
      r`Prove that $|a+b|\le|a|+|b|$ for all numbers $a$ and $b$.`,
    ),
    rubric: [
      pt(
        1,
        r`Istalgan $x$ uchun $x\le|x|$ va $-x\le|x|$ ekanini qayd etadi.`,
        r`Отмечает, что для любого $x$ верно $x\le|x|$ и $-x\le|x|$.`,
        r`Notes that $x\le|x|$ and $-x\le|x|$ for every $x$.`,
      ),
      pt(
        1,
        r`$a+b\ge0$ holni to'g'ri ko'radi.`,
        r`Верно разбирает случай $a+b\ge0$.`,
        r`Handles the case $a+b\ge0$ correctly.`,
      ),
      pt(
        1,
        r`$a+b<0$ holni to'g'ri ko'radi.`,
        r`Верно разбирает случай $a+b<0$.`,
        r`Handles the case $a+b<0$ correctly.`,
      ),
      pt(
        1,
        r`Hollar barcha imkoniyatlarni qamrab olishini aytib, xulosa chiqaradi.`,
        r`Отмечает, что случаи исчерпывают все возможности, и делает вывод.`,
        r`Notes that the cases cover all possibilities and concludes.`,
      ),
    ],
    modelProof: steps(
      [
        r`Istalgan $x$ son uchun $|x|$ yoki $x$ ga, yoki $-x$ ga teng va manfiy emas, shuning uchun $x\le|x|$ va $-x\le|x|$.`,
        r`1-hol: $a+b\ge0$. U holda $|a+b|=a+b\le|a|+|b|$, chunki $a\le|a|$ va $b\le|b|$.`,
        r`2-hol: $a+b<0$. U holda $|a+b|=-(a+b)=(-a)+(-b)\le|a|+|b|$, chunki $-a\le|a|$ va $-b\le|b|$.`,
        r`Boshqa hol yo'q, demak har doim $|a+b|\le|a|+|b|$.`,
      ],
      [
        r`Для любого числа $x$ модуль $|x|$ равен $x$ или $-x$ и неотрицателен, поэтому $x\le|x|$ и $-x\le|x|$.`,
        r`Случай 1: $a+b\ge0$. Тогда $|a+b|=a+b\le|a|+|b|$, так как $a\le|a|$ и $b\le|b|$.`,
        r`Случай 2: $a+b<0$. Тогда $|a+b|=-(a+b)=(-a)+(-b)\le|a|+|b|$, так как $-a\le|a|$ и $-b\le|b|$.`,
        r`Других случаев нет, значит, всегда $|a+b|\le|a|+|b|$.`,
      ],
      [
        r`For any number $x$, $|x|$ equals $x$ or $-x$ and is non-negative, so $x\le|x|$ and $-x\le|x|$.`,
        r`Case 1: $a+b\ge0$. Then $|a+b|=a+b\le|a|+|b|$, because $a\le|a|$ and $b\le|b|$.`,
        r`Case 2: $a+b<0$. Then $|a+b|=-(a+b)=(-a)+(-b)\le|a|+|b|$, because $-a\le|a|$ and $-b\le|b|$.`,
        r`There are no other cases, so $|a+b|\le|a|+|b|$ always holds.`,
      ],
    ),
    hints: [
      L(
        r`Modulni ochish uchun $a+b$ ning ishorasiga qarab ikki holni ko'ring.`,
        r`Чтобы раскрыть модуль, рассмотрите два случая по знаку $a+b$.`,
        r`To remove the absolute value, split into two cases by the sign of $a+b$.`,
      ),
      L(
        r`Har bir son o'z modulidan katta emas: $a\le|a|$, $-a\le|a|$.`,
        r`Любое число не больше своего модуля: $a\le|a|$, $-a\le|a|$.`,
        r`Every number is at most its absolute value: $a\le|a|$ and $-a\le|a|$.`,
      ),
    ],
  },
  {
    id: 'proof-g7-sum-difference-squares-4ab',
    skillId: 'g7-special-products',
    grade: 7,
    difficulty: 1,
    method: 'algebraic',
    statement: L(
      r`$(a+b)^2-(a-b)^2=4ab$ ayniyatni isbotlang.`,
      r`Докажите тождество $(a+b)^2-(a-b)^2=4ab$.`,
      r`Prove the identity $(a+b)^2-(a-b)^2=4ab$.`,
    ),
    rubric: [
      pt(
        1,
        r`$(a+b)^2=a^2+2ab+b^2$ ni to'g'ri yozadi.`,
        r`Верно записывает $(a+b)^2=a^2+2ab+b^2$.`,
        r`Correctly writes $(a+b)^2=a^2+2ab+b^2$.`,
      ),
      pt(
        1,
        r`$(a-b)^2=a^2-2ab+b^2$ ni to'g'ri yozadi.`,
        r`Верно записывает $(a-b)^2=a^2-2ab+b^2$.`,
        r`Correctly writes $(a-b)^2=a^2-2ab+b^2$.`,
      ),
      pt(
        1,
        r`Qavsni ishoralarni to'g'ri o'zgartirib ochadi va $4ab$ ni oladi (yoki kvadratlar ayirmasi formulasidan to'g'ri foydalanadi).`,
        r`Раскрывает скобки с верной сменой знаков и получает $4ab$ (или верно применяет формулу разности квадратов).`,
        r`Removes the brackets with correct sign changes and gets $4ab$ (or correctly uses the difference of squares).`,
      ),
    ],
    modelProof: steps(
      [
        r`Yig'indi kvadrati formulasi: $(a+b)^2=a^2+2ab+b^2$.`,
        r`Ayirma kvadrati formulasi: $(a-b)^2=a^2-2ab+b^2$.`,
        r`Ayiramiz (minus oldidagi qavs ichidagi barcha ishoralar o'zgaradi): $a^2+2ab+b^2-a^2+2ab-b^2=4ab$.`,
      ],
      [
        r`Квадрат суммы: $(a+b)^2=a^2+2ab+b^2$.`,
        r`Квадрат разности: $(a-b)^2=a^2-2ab+b^2$.`,
        r`Вычитаем (минус перед скобкой меняет все знаки в ней): $a^2+2ab+b^2-a^2+2ab-b^2=4ab$.`,
      ],
      [
        r`Square of a sum: $(a+b)^2=a^2+2ab+b^2$.`,
        r`Square of a difference: $(a-b)^2=a^2-2ab+b^2$.`,
        r`Subtract (the minus in front of the bracket changes every sign inside): $a^2+2ab+b^2-a^2+2ab-b^2=4ab$.`,
      ],
    ),
    hints: [
      L(
        r`Ikkala kvadratni qisqa ko'paytirish formulalari bilan oching.`,
        r`Раскройте оба квадрата по формулам сокращённого умножения.`,
        r`Expand both squares using the special product formulas.`,
      ),
      L(
        r`Ikkinchi qavs oldida minus turibdi — undagi barcha ishoralarni o'zgartiring.`,
        r`Перед второй скобкой стоит минус — поменяйте все знаки в ней.`,
        r`There is a minus before the second bracket, so change every sign inside it.`,
      ),
    ],
  },
  {
    id: 'proof-g7-always-positive-two-vars',
    skillId: 'g7-special-products',
    grade: 7,
    difficulty: 2,
    method: 'algebraic',
    statement: L(
      r`Istalgan $x$ va $y$ uchun $x^2+y^2-2x+4y+6>0$ ekanini isbotlang.`,
      r`Докажите, что при любых $x$ и $y$ выполняется $x^2+y^2-2x+4y+6>0$.`,
      r`Prove that $x^2+y^2-2x+4y+6>0$ for all $x$ and $y$.`,
    ),
    rubric: [
      pt(
        2,
        r`Hadlarni guruhlab, to'la kvadratlar ajratadi: $(x-1)^2$ va $(y+2)^2$.`,
        r`Группирует слагаемые и выделяет полные квадраты $(x-1)^2$ и $(y+2)^2$.`,
        r`Groups the terms and completes the squares $(x-1)^2$ and $(y+2)^2$.`,
      ),
      pt(
        1,
        r`Ozod hadni to'g'ri topadi: $6-1-4=1$.`,
        r`Верно находит свободный член: $6-1-4=1$.`,
        r`Finds the constant correctly: $6-1-4=1$.`,
      ),
      pt(
        1,
        r`Kvadratlar manfiy emasligidan ifoda $\ge1>0$ ekanini xulosa qiladi.`,
        r`Из неотрицательности квадратов заключает, что выражение $\ge1>0$.`,
        r`Uses non-negativity of squares to conclude the expression is $\ge1>0$.`,
      ),
    ],
    modelProof: steps(
      [
        r`Hadlarni guruhlaymiz: $(x^2-2x)+(y^2+4y)+6$.`,
        r`To'la kvadrat ajratamiz: $x^2-2x=(x-1)^2-1$, $y^2+4y=(y+2)^2-4$.`,
        r`Demak, ifoda $(x-1)^2+(y+2)^2-1-4+6=(x-1)^2+(y+2)^2+1$ ga teng.`,
        r`$(x-1)^2\ge0$ va $(y+2)^2\ge0$, shuning uchun ifoda kamida $1$ ga teng, ya'ni istalgan $x$, $y$ uchun musbat.`,
      ],
      [
        r`Сгруппируем: $(x^2-2x)+(y^2+4y)+6$.`,
        r`Выделим полные квадраты: $x^2-2x=(x-1)^2-1$, $y^2+4y=(y+2)^2-4$.`,
        r`Значит, выражение равно $(x-1)^2+(y+2)^2-1-4+6=(x-1)^2+(y+2)^2+1$.`,
        r`$(x-1)^2\ge0$ и $(y+2)^2\ge0$, поэтому выражение не меньше $1$, то есть положительно при любых $x$, $y$.`,
      ],
      [
        r`Group the terms: $(x^2-2x)+(y^2+4y)+6$.`,
        r`Complete the squares: $x^2-2x=(x-1)^2-1$ and $y^2+4y=(y+2)^2-4$.`,
        r`So the expression equals $(x-1)^2+(y+2)^2-1-4+6=(x-1)^2+(y+2)^2+1$.`,
        r`Since $(x-1)^2\ge0$ and $(y+2)^2\ge0$, the expression is at least $1$, hence positive for all $x$, $y$.`,
      ],
    ),
    hints: [
      L(
        r`$x$ li va $y$ li hadlarni alohida guruhlang.`,
        r`Сгруппируйте отдельно слагаемые с $x$ и с $y$.`,
        r`Group the $x$-terms and the $y$-terms separately.`,
      ),
      L(
        r`Har bir guruhdan to'la kvadrat ajrating: $x^2-2x=(x-1)^2-1$.`,
        r`В каждой группе выделите полный квадрат: $x^2-2x=(x-1)^2-1$.`,
        r`Complete the square in each group: $x^2-2x=(x-1)^2-1$.`,
      ),
    ],
  },
  {
    id: 'proof-g7-four-consecutive-plus-one-square',
    skillId: 'g7-factoring',
    grade: 7,
    difficulty: 2,
    method: 'algebraic',
    statement: L(
      r`Istalgan butun $n$ uchun $n(n+1)(n+2)(n+3)+1$ soni butun sonning kvadrati ekanini isbotlang.`,
      r`Докажите, что при любом целом $n$ число $n(n+1)(n+2)(n+3)+1$ является квадратом целого числа.`,
      r`Prove that for every integer $n$ the number $n(n+1)(n+2)(n+3)+1$ is the square of an integer.`,
    ),
    rubric: [
      pt(
        2,
        r`Ko'paytuvchilarni juftlaydi: $n(n+3)=n^2+3n$ va $(n+1)(n+2)=n^2+3n+2$.`,
        r`Группирует множители: $n(n+3)=n^2+3n$ и $(n+1)(n+2)=n^2+3n+2$.`,
        r`Pairs the factors: $n(n+3)=n^2+3n$ and $(n+1)(n+2)=n^2+3n+2$.`,
      ),
      pt(
        1,
        r`$t=n^2+3n$ belgilashni kiritadi.`,
        r`Вводит замену $t=n^2+3n$.`,
        r`Introduces $t=n^2+3n$.`,
      ),
      pt(
        2,
        r`$t(t+2)+1=(t+1)^2=(n^2+3n+1)^2$ ekanini ko'rsatadi va $n^2+3n+1$ butun ekanini aytadi.`,
        r`Показывает, что $t(t+2)+1=(t+1)^2=(n^2+3n+1)^2$, и отмечает, что $n^2+3n+1$ — целое.`,
        r`Shows $t(t+2)+1=(t+1)^2=(n^2+3n+1)^2$ and notes $n^2+3n+1$ is an integer.`,
      ),
    ],
    modelProof: steps(
      [
        r`Ko'paytuvchilarni chetki va o'rtadagi juftlarga ajratamiz: $\bigl[n(n+3)\bigr]\cdot\bigl[(n+1)(n+2)\bigr]+1$.`,
        r`$n(n+3)=n^2+3n$, $(n+1)(n+2)=n^2+3n+2$.`,
        r`$t=n^2+3n$ belgilaymiz. U holda ifoda $t(t+2)+1=t^2+2t+1$ ga teng.`,
        r`$t^2+2t+1=(t+1)^2=(n^2+3n+1)^2$.`,
        r`$n^2+3n+1$ — butun son, demak berilgan son butun sonning kvadrati (masalan, $n=1$ da $1\cdot2\cdot3\cdot4+1=25=5^2$).`,
      ],
      [
        r`Сгруппируем крайние и средние множители: $\bigl[n(n+3)\bigr]\cdot\bigl[(n+1)(n+2)\bigr]+1$.`,
        r`$n(n+3)=n^2+3n$, $(n+1)(n+2)=n^2+3n+2$.`,
        r`Обозначим $t=n^2+3n$. Тогда выражение равно $t(t+2)+1=t^2+2t+1$.`,
        r`$t^2+2t+1=(t+1)^2=(n^2+3n+1)^2$.`,
        r`Число $n^2+3n+1$ целое, значит, данное число — квадрат целого числа (например, при $n=1$: $1\cdot2\cdot3\cdot4+1=25=5^2$).`,
      ],
      [
        r`Group the outer and the inner factors: $\bigl[n(n+3)\bigr]\cdot\bigl[(n+1)(n+2)\bigr]+1$.`,
        r`$n(n+3)=n^2+3n$ and $(n+1)(n+2)=n^2+3n+2$.`,
        r`Let $t=n^2+3n$. Then the expression equals $t(t+2)+1=t^2+2t+1$.`,
        r`$t^2+2t+1=(t+1)^2=(n^2+3n+1)^2$.`,
        r`Since $n^2+3n+1$ is an integer, the number is a perfect square (for example, $n=1$ gives $1\cdot2\cdot3\cdot4+1=25=5^2$).`,
      ],
    ),
    hints: [
      L(
        r`Birinchi va to'rtinchi, ikkinchi va uchinchi ko'paytuvchilarni ko'paytiring.`,
        r`Перемножьте первый с четвёртым и второй с третьим множители.`,
        r`Multiply the first factor by the fourth and the second by the third.`,
      ),
      L(
        r`Ikkala ko'paytmada $n^2+3n$ takrorlanadi — uni yangi harf bilan belgilang.`,
        r`В обоих произведениях повторяется $n^2+3n$ — обозначьте его новой буквой.`,
        r`Both products contain $n^2+3n$; denote it by a new letter.`,
      ),
    ],
  },
  {
    id: 'proof-g8-square-of-sum-ge-4ab',
    skillId: 'g8-numeric-ineq',
    grade: 8,
    difficulty: 1,
    method: 'algebraic',
    statement: L(
      r`Istalgan $a$ va $b$ uchun $(a+b)^2\ge4ab$ ekanini isbotlang. Tenglik qachon bajariladi?`,
      r`Докажите, что при любых $a$ и $b$ выполняется $(a+b)^2\ge4ab$. Когда достигается равенство?`,
      r`Prove that $(a+b)^2\ge4ab$ for all $a$ and $b$. When does equality hold?`,
    ),
    rubric: [
      pt(
        1,
        r`$(a+b)^2-4ab$ ayirmani qaraydi.`,
        r`Рассматривает разность $(a+b)^2-4ab$.`,
        r`Considers the difference $(a+b)^2-4ab$.`,
      ),
      pt(
        1,
        r`Ayirmani $(a-b)^2$ ko'rinishiga keltiradi.`,
        r`Приводит разность к виду $(a-b)^2$.`,
        r`Rewrites the difference as $(a-b)^2$.`,
      ),
      pt(
        1,
        r`Kvadrat manfiy emasligidan tengsizlikni va tenglik faqat $a=b$ da bo'lishini xulosa qiladi.`,
        r`Из неотрицательности квадрата выводит неравенство и что равенство только при $a=b$.`,
        r`Concludes the inequality from non-negativity of a square, with equality only for $a=b$.`,
      ),
    ],
    modelProof: steps(
      [
        r`Ayirmani qaraymiz: $(a+b)^2-4ab=a^2+2ab+b^2-4ab$.`,
        r`Soddalashtiramiz: $a^2-2ab+b^2=(a-b)^2$.`,
        r`$(a-b)^2\ge0$, shuning uchun $(a+b)^2\ge4ab$; tenglik faqat $a-b=0$, ya'ni $a=b$ bo'lganda bajariladi.`,
      ],
      [
        r`Рассмотрим разность: $(a+b)^2-4ab=a^2+2ab+b^2-4ab$.`,
        r`Упростим: $a^2-2ab+b^2=(a-b)^2$.`,
        r`$(a-b)^2\ge0$, поэтому $(a+b)^2\ge4ab$; равенство достигается только при $a-b=0$, то есть $a=b$.`,
      ],
      [
        r`Consider the difference: $(a+b)^2-4ab=a^2+2ab+b^2-4ab$.`,
        r`Simplify: $a^2-2ab+b^2=(a-b)^2$.`,
        r`Since $(a-b)^2\ge0$, we get $(a+b)^2\ge4ab$; equality holds only when $a-b=0$, i.e. $a=b$.`,
      ],
    ),
    hints: [
      L(
        r`Tengsizlikni isbotlash uchun chap va o'ng tomonlar ayirmasini qarang.`,
        r`Для доказательства неравенства рассмотрите разность левой и правой частей.`,
        r`To prove the inequality, look at the difference of the two sides.`,
      ),
      L(
        r`Ayirma qandaydir ifodaning kvadratiga teng.`,
        r`Разность равна квадрату некоторого выражения.`,
        r`The difference equals the square of some expression.`,
      ),
    ],
  },
  {
    id: 'proof-g8-am-gm-two',
    skillId: 'g8-numeric-ineq',
    grade: 8,
    difficulty: 2,
    method: 'algebraic',
    statement: L(
      r`Istalgan manfiy bo'lmagan $a$ va $b$ uchun $\frac{a+b}{2}\ge\sqrt{ab}$ ekanini isbotlang (o'rta arifmetik o'rta geometrikdan kichik emas). Tenglik qachon bajariladi?`,
      r`Докажите, что для любых неотрицательных $a$ и $b$ верно $\frac{a+b}{2}\ge\sqrt{ab}$ (среднее арифметическое не меньше среднего геометрического). Когда достигается равенство?`,
      r`Prove that $\frac{a+b}{2}\ge\sqrt{ab}$ for all non-negative $a$ and $b$ (the arithmetic mean is at least the geometric mean). When does equality hold?`,
    ),
    rubric: [
      pt(
        1,
        r`$\frac{a+b}{2}-\sqrt{ab}$ ayirmani qaraydi.`,
        r`Рассматривает разность $\frac{a+b}{2}-\sqrt{ab}$.`,
        r`Considers the difference $\frac{a+b}{2}-\sqrt{ab}$.`,
      ),
      pt(
        2,
        r`$a,b\ge0$ dan foydalanib $a=(\sqrt a)^2$, $b=(\sqrt b)^2$, $\sqrt{ab}=\sqrt a\sqrt b$ deb yozadi va ayirmani $\frac{(\sqrt a-\sqrt b)^2}{2}$ ko'rinishiga keltiradi.`,
        r`Используя $a,b\ge0$, пишет $a=(\sqrt a)^2$, $b=(\sqrt b)^2$, $\sqrt{ab}=\sqrt a\sqrt b$ и приводит разность к виду $\frac{(\sqrt a-\sqrt b)^2}{2}$.`,
        r`Uses $a,b\ge0$ to write $a=(\sqrt a)^2$, $b=(\sqrt b)^2$, $\sqrt{ab}=\sqrt a\sqrt b$, and turns the difference into $\frac{(\sqrt a-\sqrt b)^2}{2}$.`,
      ),
      pt(
        1,
        r`Ayirma manfiy emasligidan tengsizlikni xulosa qiladi.`,
        r`Из неотрицательности разности выводит неравенство.`,
        r`Concludes the inequality from the difference being non-negative.`,
      ),
      pt(
        1,
        r`Tenglik faqat $a=b$ da ekanini ko'rsatadi.`,
        r`Показывает, что равенство только при $a=b$.`,
        r`Shows equality holds only for $a=b$.`,
      ),
    ],
    modelProof: steps(
      [
        r`$a\ge0$, $b\ge0$ bo'lgani uchun ildizlar mavjud va $a=(\sqrt a)^2$, $b=(\sqrt b)^2$, $\sqrt{ab}=\sqrt a\cdot\sqrt b$.`,
        r`Ayirma: $\frac{a+b}{2}-\sqrt{ab}=\frac{(\sqrt a)^2-2\sqrt a\sqrt b+(\sqrt b)^2}{2}$.`,
        r`Suratda ayirma kvadrati: $\frac{a+b}{2}-\sqrt{ab}=\frac{(\sqrt a-\sqrt b)^2}{2}$.`,
        r`Kvadrat manfiy emas, shuning uchun ayirma $\ge0$, ya'ni $\frac{a+b}{2}\ge\sqrt{ab}$.`,
        r`Tenglik faqat $\sqrt a=\sqrt b$, ya'ni $a=b$ bo'lganda bajariladi.`,
      ],
      [
        r`Так как $a\ge0$, $b\ge0$, корни существуют и $a=(\sqrt a)^2$, $b=(\sqrt b)^2$, $\sqrt{ab}=\sqrt a\cdot\sqrt b$.`,
        r`Разность: $\frac{a+b}{2}-\sqrt{ab}=\frac{(\sqrt a)^2-2\sqrt a\sqrt b+(\sqrt b)^2}{2}$.`,
        r`В числителе квадрат разности: $\frac{a+b}{2}-\sqrt{ab}=\frac{(\sqrt a-\sqrt b)^2}{2}$.`,
        r`Квадрат неотрицателен, поэтому разность $\ge0$, то есть $\frac{a+b}{2}\ge\sqrt{ab}$.`,
        r`Равенство достигается только при $\sqrt a=\sqrt b$, то есть при $a=b$.`,
      ],
      [
        r`Since $a\ge0$ and $b\ge0$, the roots exist and $a=(\sqrt a)^2$, $b=(\sqrt b)^2$, $\sqrt{ab}=\sqrt a\cdot\sqrt b$.`,
        r`The difference is $\frac{a+b}{2}-\sqrt{ab}=\frac{(\sqrt a)^2-2\sqrt a\sqrt b+(\sqrt b)^2}{2}$.`,
        r`The numerator is the square of a difference: $\frac{a+b}{2}-\sqrt{ab}=\frac{(\sqrt a-\sqrt b)^2}{2}$.`,
        r`A square is non-negative, so the difference is $\ge0$, i.e. $\frac{a+b}{2}\ge\sqrt{ab}$.`,
        r`Equality holds only when $\sqrt a=\sqrt b$, i.e. $a=b$.`,
      ],
    ),
    hints: [
      L(
        r`Ayirmani qarang va $a$, $b$ ni ildizlarning kvadratlari sifatida yozing.`,
        r`Рассмотрите разность и запишите $a$, $b$ как квадраты корней.`,
        r`Look at the difference and write $a$, $b$ as squares of their roots.`,
      ),
      L(
        r`Suratda $(\sqrt a-\sqrt b)^2$ hosil bo'ladi.`,
        r`В числителе получится $(\sqrt a-\sqrt b)^2$.`,
        r`The numerator becomes $(\sqrt a-\sqrt b)^2$.`,
      ),
    ],
  },
  {
    id: 'proof-g8-cauchy-two-pairs',
    skillId: 'g8-numeric-ineq',
    grade: 8,
    difficulty: 2,
    method: 'algebraic',
    statement: L(
      r`Istalgan $a$, $b$, $c$, $d$ sonlar uchun $(a^2+b^2)(c^2+d^2)\ge(ac+bd)^2$ ekanini isbotlang.`,
      r`Докажите, что для любых чисел $a$, $b$, $c$, $d$ верно $(a^2+b^2)(c^2+d^2)\ge(ac+bd)^2$.`,
      r`Prove that $(a^2+b^2)(c^2+d^2)\ge(ac+bd)^2$ for all numbers $a$, $b$, $c$, $d$.`,
    ),
    rubric: [
      pt(
        1,
        r`Chap tomonni to'g'ri ochadi.`,
        r`Верно раскрывает левую часть.`,
        r`Expands the left side correctly.`,
      ),
      pt(
        1,
        r`O'ng tomonni to'g'ri ochadi.`,
        r`Верно раскрывает правую часть.`,
        r`Expands the right side correctly.`,
      ),
      pt(
        2,
        r`Ayirmani $(ad-bc)^2$ ko'rinishiga keltiradi.`,
        r`Приводит разность к виду $(ad-bc)^2$.`,
        r`Reduces the difference to $(ad-bc)^2$.`,
      ),
      pt(
        1,
        r`Ayirma manfiy emasligidan xulosa chiqaradi.`,
        r`Делает вывод из неотрицательности разности.`,
        r`Concludes from the difference being non-negative.`,
      ),
    ],
    modelProof: steps(
      [
        r`Chap tomon: $(a^2+b^2)(c^2+d^2)=a^2c^2+a^2d^2+b^2c^2+b^2d^2$.`,
        r`O'ng tomon: $(ac+bd)^2=a^2c^2+2abcd+b^2d^2$.`,
        r`Ayirma: $a^2d^2-2abcd+b^2c^2=(ad-bc)^2$.`,
        r`$(ad-bc)^2\ge0$, demak chap tomon o'ng tomondan kichik emas (tenglik $ad=bc$ bo'lganda).`,
      ],
      [
        r`Левая часть: $(a^2+b^2)(c^2+d^2)=a^2c^2+a^2d^2+b^2c^2+b^2d^2$.`,
        r`Правая часть: $(ac+bd)^2=a^2c^2+2abcd+b^2d^2$.`,
        r`Разность: $a^2d^2-2abcd+b^2c^2=(ad-bc)^2$.`,
        r`$(ad-bc)^2\ge0$, значит, левая часть не меньше правой (равенство при $ad=bc$).`,
      ],
      [
        r`Left side: $(a^2+b^2)(c^2+d^2)=a^2c^2+a^2d^2+b^2c^2+b^2d^2$.`,
        r`Right side: $(ac+bd)^2=a^2c^2+2abcd+b^2d^2$.`,
        r`Difference: $a^2d^2-2abcd+b^2c^2=(ad-bc)^2$.`,
        r`Since $(ad-bc)^2\ge0$, the left side is at least the right side (with equality when $ad=bc$).`,
      ],
    ),
    hints: [
      L(
        r`Ikkala tomonni oching va ayirmasini toping.`,
        r`Раскройте обе части и найдите их разность.`,
        r`Expand both sides and find their difference.`,
      ),
      L(
        r`Ayirmada $a^2d^2$, $b^2c^2$ va $-2abcd$ qoladi — bu qaysi formula?`,
        r`В разности остаются $a^2d^2$, $b^2c^2$ и $-2abcd$ — какая это формула?`,
        r`The difference is $a^2d^2+b^2c^2-2abcd$; which formula is that?`,
      ),
    ],
  },
  {
    id: 'proof-g8-three-pairs-8abc',
    skillId: 'g8-numeric-ineq',
    grade: 8,
    difficulty: 3,
    method: 'direct',
    statement: L(
      r`Musbat $a$, $b$, $c$ sonlar uchun $(a+b)(b+c)(c+a)\ge8abc$ ekanini isbotlang.`,
      r`Докажите, что для положительных чисел $a$, $b$, $c$ верно $(a+b)(b+c)(c+a)\ge8abc$.`,
      r`Prove that $(a+b)(b+c)(c+a)\ge8abc$ for positive numbers $a$, $b$, $c$.`,
    ),
    rubric: [
      pt(
        2,
        r`Har bir qavsga o'rta arifmetik va o'rta geometrik haqidagi tengsizlikni qo'llaydi: $a+b\ge2\sqrt{ab}$ va h.k.`,
        r`Применяет к каждой скобке неравенство о средних: $a+b\ge2\sqrt{ab}$ и т. д.`,
        r`Applies AM–GM to each bracket: $a+b\ge2\sqrt{ab}$, etc.`,
      ),
      pt(
        2,
        r`Tengsizliklarni hadma-had ko'paytiradi va bunga barcha qismlar musbatligi bilan asos keltiradi.`,
        r`Перемножает неравенства почленно, обосновывая это положительностью всех частей.`,
        r`Multiplies the inequalities termwise, justifying it by all parts being positive.`,
      ),
      pt(
        1,
        r`$8\sqrt{a^2b^2c^2}=8abc$ ni to'g'ri soddalashtiradi.`,
        r`Верно упрощает $8\sqrt{a^2b^2c^2}=8abc$.`,
        r`Simplifies $8\sqrt{a^2b^2c^2}=8abc$ correctly.`,
      ),
    ],
    modelProof: steps(
      [
        r`Musbat $x$, $y$ uchun $x+y\ge2\sqrt{xy}$, chunki $x+y-2\sqrt{xy}=(\sqrt x-\sqrt y)^2\ge0$.`,
        r`Shunga ko'ra $a+b\ge2\sqrt{ab}$, $b+c\ge2\sqrt{bc}$, $c+a\ge2\sqrt{ca}$.`,
        r`Bu tengsizliklarning ikkala tomoni ham musbat, shuning uchun ularni hadma-had ko'paytirish mumkin.`,
        r`$(a+b)(b+c)(c+a)\ge8\sqrt{ab\cdot bc\cdot ca}=8\sqrt{a^2b^2c^2}=8abc$ (chunki $abc>0$).`,
        r`Tenglik faqat $a=b$, $b=c$, $c=a$, ya'ni $a=b=c$ bo'lganda bajariladi.`,
      ],
      [
        r`Для положительных $x$, $y$ верно $x+y\ge2\sqrt{xy}$, так как $x+y-2\sqrt{xy}=(\sqrt x-\sqrt y)^2\ge0$.`,
        r`Поэтому $a+b\ge2\sqrt{ab}$, $b+c\ge2\sqrt{bc}$, $c+a\ge2\sqrt{ca}$.`,
        r`Обе части каждого неравенства положительны, поэтому их можно почленно перемножить.`,
        r`$(a+b)(b+c)(c+a)\ge8\sqrt{ab\cdot bc\cdot ca}=8\sqrt{a^2b^2c^2}=8abc$ (так как $abc>0$).`,
        r`Равенство достигается только при $a=b$, $b=c$, $c=a$, то есть при $a=b=c$.`,
      ],
      [
        r`For positive $x$, $y$ we have $x+y\ge2\sqrt{xy}$, because $x+y-2\sqrt{xy}=(\sqrt x-\sqrt y)^2\ge0$.`,
        r`Hence $a+b\ge2\sqrt{ab}$, $b+c\ge2\sqrt{bc}$ and $c+a\ge2\sqrt{ca}$.`,
        r`Both sides of each inequality are positive, so they may be multiplied termwise.`,
        r`$(a+b)(b+c)(c+a)\ge8\sqrt{ab\cdot bc\cdot ca}=8\sqrt{a^2b^2c^2}=8abc$ (since $abc>0$).`,
        r`Equality holds only when $a=b$, $b=c$ and $c=a$, i.e. $a=b=c$.`,
      ],
    ),
    hints: [
      L(
        r`Har bir qavsni alohida baholang.`,
        r`Оцените каждую скобку отдельно.`,
        r`Estimate each bracket separately.`,
      ),
      L(
        r`$a+b\ge2\sqrt{ab}$ kabi uchta tengsizlikni yozib, ko'paytiring.`,
        r`Запишите три неравенства вида $a+b\ge2\sqrt{ab}$ и перемножьте их.`,
        r`Write three inequalities like $a+b\ge2\sqrt{ab}$ and multiply them.`,
      ),
    ],
  },
  {
    id: 'proof-g8-roots-when-sum-coeffs-zero',
    skillId: 'g8-vieta',
    grade: 8,
    difficulty: 1,
    method: 'direct',
    statement: L(
      r`Agar $a+b+c=0$ va $a\ne0$ bo'lsa, $ax^2+bx+c=0$ tenglamaning ildizlari $1$ va $\frac{c}{a}$ ekanini isbotlang.`,
      r`Докажите, что если $a+b+c=0$ и $a\ne0$, то корни уравнения $ax^2+bx+c=0$ равны $1$ и $\frac{c}{a}$.`,
      r`Prove that if $a+b+c=0$ and $a\ne0$, then the roots of $ax^2+bx+c=0$ are $1$ and $\frac{c}{a}$.`,
    ),
    rubric: [
      pt(
        1,
        r`$x=1$ ildiz ekanini qo'yish orqali tekshiradi.`,
        r`Проверяет подстановкой, что $x=1$ — корень.`,
        r`Checks by substitution that $x=1$ is a root.`,
      ),
      pt(
        2,
        r`$b=-a-c$ ni qo'yib, $(x-1)(ax-c)$ ko'paytuvchilarga ajratadi (yoki Viyet teoremasi bo'yicha $x_1x_2=\frac{c}{a}$ dan foydalanadi).`,
        r`Подставляя $b=-a-c$, раскладывает на $(x-1)(ax-c)$ (или использует теорему Виета $x_1x_2=\frac{c}{a}$).`,
        r`Substitutes $b=-a-c$ and factors as $(x-1)(ax-c)$ (or uses Vieta's $x_1x_2=\frac{c}{a}$).`,
      ),
      pt(
        1,
        r`Ikkinchi ildiz $\frac{c}{a}$ ekanini xulosa qiladi.`,
        r`Делает вывод, что второй корень равен $\frac{c}{a}$.`,
        r`Concludes that the second root is $\frac{c}{a}$.`,
      ),
    ],
    modelProof: steps(
      [
        r`$x=1$ ni qo'yamiz: $a\cdot1^2+b\cdot1+c=a+b+c=0$, demak $x=1$ — ildiz.`,
        r`Shartdan $b=-a-c$. U holda $ax^2+bx+c=ax^2-ax-cx+c=ax(x-1)-c(x-1)=(x-1)(ax-c)$.`,
        r`Ko'paytma nolga teng faqat $x-1=0$ yoki $ax-c=0$ bo'lganda, ya'ni $x=1$ yoki $x=\frac{c}{a}$ ($a\ne0$).`,
        r`Demak, ildizlar $1$ va $\frac{c}{a}$ (agar $c=a$ bo'lsa, ular ustma-ust tushadi). Bu Viyet teoremasiga mos: $x_1x_2=\frac{c}{a}$.`,
      ],
      [
        r`Подставим $x=1$: $a\cdot1^2+b\cdot1+c=a+b+c=0$, значит, $x=1$ — корень.`,
        r`Из условия $b=-a-c$. Тогда $ax^2+bx+c=ax^2-ax-cx+c=ax(x-1)-c(x-1)=(x-1)(ax-c)$.`,
        r`Произведение равно нулю тогда и только тогда, когда $x-1=0$ или $ax-c=0$, то есть $x=1$ или $x=\frac{c}{a}$ ($a\ne0$).`,
        r`Итак, корни равны $1$ и $\frac{c}{a}$ (при $c=a$ они совпадают). Это согласуется с теоремой Виета: $x_1x_2=\frac{c}{a}$.`,
      ],
      [
        r`Substitute $x=1$: $a\cdot1^2+b\cdot1+c=a+b+c=0$, so $x=1$ is a root.`,
        r`From the condition $b=-a-c$. Then $ax^2+bx+c=ax^2-ax-cx+c=ax(x-1)-c(x-1)=(x-1)(ax-c)$.`,
        r`The product is zero exactly when $x-1=0$ or $ax-c=0$, i.e. $x=1$ or $x=\frac{c}{a}$ (as $a\ne0$).`,
        r`So the roots are $1$ and $\frac{c}{a}$ (they coincide if $c=a$). This agrees with Vieta's formula $x_1x_2=\frac{c}{a}$.`,
      ],
    ),
    hints: [
      L(
        r`$x=1$ ni tenglamaga qo'yib ko'ring.`,
        r`Подставьте $x=1$ в уравнение.`,
        r`Substitute $x=1$ into the equation.`,
      ),
      L(
        r`Ikkinchi ildizni Viyet teoremasidan ($x_1x_2=\frac{c}{a}$) yoki $b=-a-c$ ni qo'yib ko'paytuvchilarga ajratib toping.`,
        r`Второй корень найдите по теореме Виета ($x_1x_2=\frac{c}{a}$) или разложив на множители после подстановки $b=-a-c$.`,
        r`Find the second root from Vieta ($x_1x_2=\frac{c}{a}$) or by factoring after substituting $b=-a-c$.`,
      ),
    ],
  },
  {
    id: 'proof-g9-cube-increasing',
    skillId: 'g9-function-props',
    grade: 9,
    difficulty: 2,
    method: 'direct',
    statement: L(
      r`$f(x)=x^3$ funksiya butun son o'qida o'suvchi ekanini isbotlang.`,
      r`Докажите, что функция $f(x)=x^3$ возрастает на всей числовой прямой.`,
      r`Prove that the function $f(x)=x^3$ is increasing on the whole real line.`,
    ),
    rubric: [
      pt(
        1,
        r`O'suvchi funksiya ta'rifidan foydalanadi: ixtiyoriy $x_1<x_2$ olinadi.`,
        r`Использует определение возрастания: берёт произвольные $x_1<x_2$.`,
        r`Uses the definition: takes arbitrary $x_1<x_2$.`,
      ),
      pt(
        2,
        r`Kublar ayirmasini ko'paytuvchilarga ajratadi: $x_2^3-x_1^3=(x_2-x_1)(x_2^2+x_1x_2+x_1^2)$.`,
        r`Раскладывает разность кубов: $x_2^3-x_1^3=(x_2-x_1)(x_2^2+x_1x_2+x_1^2)$.`,
        r`Factors the difference of cubes: $x_2^3-x_1^3=(x_2-x_1)(x_2^2+x_1x_2+x_1^2)$.`,
      ),
      pt(
        2,
        r`Ikkinchi ko'paytuvchi musbatligini to'la kvadrat ajratib asoslaydi.`,
        r`Обосновывает положительность второго множителя выделением полного квадрата.`,
        r`Justifies that the second factor is positive by completing the square.`,
      ),
      pt(
        1,
        r`$f(x_2)>f(x_1)$ va funksiya o'suvchi degan xulosaga keladi.`,
        r`Делает вывод $f(x_2)>f(x_1)$, то есть функция возрастает.`,
        r`Concludes $f(x_2)>f(x_1)$, so the function is increasing.`,
      ),
    ],
    modelProof: steps(
      [
        r`Ixtiyoriy $x_1<x_2$ sonlarni olamiz; $x_1^3<x_2^3$ ekanini ko'rsatish kerak.`,
        r`$x_2^3-x_1^3=(x_2-x_1)(x_2^2+x_1x_2+x_1^2)$.`,
        r`Birinchi ko'paytuvchi musbat: $x_2-x_1>0$.`,
        r`Ikkinchisi: $x_1^2+x_1x_2+x_2^2=\left(x_1+\frac{x_2}{2}\right)^2+\frac{3x_2^2}{4}\ge0$, va u faqat $x_2=0$ va $x_1=0$ bo'lganda nolga teng; $x_1\ne x_2$ bo'lgani uchun bu mumkin emas, demak u musbat.`,
        r`Ikki musbat son ko'paytmasi musbat: $x_2^3-x_1^3>0$, ya'ni $f(x_2)>f(x_1)$.`,
        r`$x_1<x_2$ ixtiyoriy edi, demak $f(x)=x^3$ butun son o'qida o'suvchi.`,
      ],
      [
        r`Возьмём произвольные $x_1<x_2$; нужно показать, что $x_1^3<x_2^3$.`,
        r`$x_2^3-x_1^3=(x_2-x_1)(x_2^2+x_1x_2+x_1^2)$.`,
        r`Первый множитель положителен: $x_2-x_1>0$.`,
        r`Второй: $x_1^2+x_1x_2+x_2^2=\left(x_1+\frac{x_2}{2}\right)^2+\frac{3x_2^2}{4}\ge0$, и он равен нулю только при $x_2=0$ и $x_1=0$; так как $x_1\ne x_2$, это невозможно, значит, он положителен.`,
        r`Произведение двух положительных чисел положительно: $x_2^3-x_1^3>0$, то есть $f(x_2)>f(x_1)$.`,
        r`Поскольку $x_1<x_2$ были произвольными, функция $f(x)=x^3$ возрастает на всей прямой.`,
      ],
      [
        r`Take arbitrary $x_1<x_2$; we must show $x_1^3<x_2^3$.`,
        r`$x_2^3-x_1^3=(x_2-x_1)(x_2^2+x_1x_2+x_1^2)$.`,
        r`The first factor is positive: $x_2-x_1>0$.`,
        r`The second factor is $x_1^2+x_1x_2+x_2^2=\left(x_1+\frac{x_2}{2}\right)^2+\frac{3x_2^2}{4}\ge0$, and it vanishes only if $x_2=0$ and $x_1=0$; this is impossible since $x_1\ne x_2$, so it is positive.`,
        r`A product of two positive numbers is positive: $x_2^3-x_1^3>0$, i.e. $f(x_2)>f(x_1)$.`,
        r`Since $x_1<x_2$ were arbitrary, $f(x)=x^3$ is increasing on the whole line.`,
      ],
    ),
    hints: [
      L(
        r`O'suvchi funksiya ta'rifini yozing: $x_1<x_2$ dan $f(x_1)<f(x_2)$.`,
        r`Запишите определение возрастания: из $x_1<x_2$ следует $f(x_1)<f(x_2)$.`,
        r`Write the definition: $x_1<x_2$ implies $f(x_1)<f(x_2)$.`,
      ),
      L(
        r`$x_2^3-x_1^3$ ni kublar ayirmasi formulasi bo'yicha ajrating va ikkinchi ko'paytuvchida to'la kvadrat ajrating.`,
        r`Разложите $x_2^3-x_1^3$ по формуле разности кубов и во втором множителе выделите полный квадрат.`,
        r`Factor $x_2^3-x_1^3$ as a difference of cubes and complete the square in the second factor.`,
      ),
    ],
  },
  {
    id: 'proof-g9-arithmetic-sum-formula',
    skillId: 'g9-arith-prog',
    grade: 9,
    difficulty: 1,
    method: 'direct',
    statement: L(
      r`Arifmetik progressiyaning birinchi $n$ ta hadi yig'indisi $S_n=\frac{(a_1+a_n)n}{2}$ ekanini isbotlang.`,
      r`Докажите, что сумма первых $n$ членов арифметической прогрессии равна $S_n=\frac{(a_1+a_n)n}{2}$.`,
      r`Prove that the sum of the first $n$ terms of an arithmetic sequence is $S_n=\frac{(a_1+a_n)n}{2}$.`,
    ),
    rubric: [
      pt(
        1,
        r`Yig'indini to'g'ri va teskari tartibda yozadi.`,
        r`Записывает сумму в прямом и обратном порядке.`,
        r`Writes the sum in forward and reverse order.`,
      ),
      pt(
        2,
        r`Har bir juftlik $a_k+a_{n+1-k}=a_1+a_n$ ekanini $a_k=a_1+(k-1)d$ formula orqali asoslaydi.`,
        r`Обосновывает через $a_k=a_1+(k-1)d$, что каждая пара $a_k+a_{n+1-k}=a_1+a_n$.`,
        r`Justifies via $a_k=a_1+(k-1)d$ that each pair $a_k+a_{n+1-k}$ equals $a_1+a_n$.`,
      ),
      pt(
        1,
        r`$2S_n=n(a_1+a_n)$ dan formulani oladi.`,
        r`Из $2S_n=n(a_1+a_n)$ получает формулу.`,
        r`Gets the formula from $2S_n=n(a_1+a_n)$.`,
      ),
    ],
    modelProof: steps(
      [
        r`$S_n=a_1+a_2+\ldots+a_n$ va teskari tartibda $S_n=a_n+a_{n-1}+\ldots+a_1$.`,
        r`$a_k=a_1+(k-1)d$ va $a_{n+1-k}=a_1+(n-k)d$, shuning uchun $a_k+a_{n+1-k}=2a_1+(n-1)d=a_1+a_n$.`,
        r`Ikki yozuvni hadma-had qo'shamiz: har bir ustunda $a_1+a_n$, ustunlar $n$ ta, demak $2S_n=n(a_1+a_n)$.`,
        r`Bundan $S_n=\frac{(a_1+a_n)n}{2}$.`,
      ],
      [
        r`$S_n=a_1+a_2+\ldots+a_n$ и в обратном порядке $S_n=a_n+a_{n-1}+\ldots+a_1$.`,
        r`$a_k=a_1+(k-1)d$ и $a_{n+1-k}=a_1+(n-k)d$, поэтому $a_k+a_{n+1-k}=2a_1+(n-1)d=a_1+a_n$.`,
        r`Сложим две записи почленно: в каждом столбце $a_1+a_n$, столбцов $n$, значит, $2S_n=n(a_1+a_n)$.`,
        r`Отсюда $S_n=\frac{(a_1+a_n)n}{2}$.`,
      ],
      [
        r`$S_n=a_1+a_2+\ldots+a_n$ and, in reverse order, $S_n=a_n+a_{n-1}+\ldots+a_1$.`,
        r`$a_k=a_1+(k-1)d$ and $a_{n+1-k}=a_1+(n-k)d$, so $a_k+a_{n+1-k}=2a_1+(n-1)d=a_1+a_n$.`,
        r`Add the two lines termwise: each column gives $a_1+a_n$ and there are $n$ columns, so $2S_n=n(a_1+a_n)$.`,
        r`Hence $S_n=\frac{(a_1+a_n)n}{2}$.`,
      ],
    ),
    hints: [
      L(
        r`Gauss usuli: yig'indini ikki marta — oldinga va orqaga — yozing.`,
        r`Приём Гаусса: запишите сумму дважды — в прямом и обратном порядке.`,
        r`Gauss's trick: write the sum twice, forwards and backwards.`,
      ),
      L(
        r`Bir-birining ostida turgan hadlar yig'indisi doim $a_1+a_n$ ga teng.`,
        r`Сумма членов, стоящих друг под другом, всегда равна $a_1+a_n$.`,
        r`Terms standing under each other always add up to $a_1+a_n$.`,
      ),
    ],
  },
  {
    id: 'proof-g9-geometric-three-terms-identity',
    skillId: 'g9-geom-prog',
    grade: 9,
    difficulty: 2,
    method: 'algebraic',
    statement: L(
      r`$a$, $b$, $c$ sonlar geometrik progressiyaning ketma-ket hadlari bo'lsa, $(a+b+c)(a-b+c)=a^2+b^2+c^2$ ekanini isbotlang.`,
      r`Докажите, что если $a$, $b$, $c$ — последовательные члены геометрической прогрессии, то $(a+b+c)(a-b+c)=a^2+b^2+c^2$.`,
      r`Prove that if $a$, $b$, $c$ are consecutive terms of a geometric sequence, then $(a+b+c)(a-b+c)=a^2+b^2+c^2$.`,
    ),
    rubric: [
      pt(
        1,
        r`Geometrik progressiya xossasini asoslaydi: $b^2=ac$.`,
        r`Обосновывает свойство геометрической прогрессии: $b^2=ac$.`,
        r`Justifies the property of a geometric sequence: $b^2=ac$.`,
      ),
      pt(
        2,
        r`Chap tomonni kvadratlar ayirmasi sifatida yozadi: $(a+c)^2-b^2$.`,
        r`Записывает левую часть как разность квадратов: $(a+c)^2-b^2$.`,
        r`Writes the left side as a difference of squares: $(a+c)^2-b^2$.`,
      ),
      pt(
        1,
        r`$ac=b^2$ ni to'g'ri qo'yadi.`,
        r`Верно подставляет $ac=b^2$.`,
        r`Substitutes $ac=b^2$ correctly.`,
      ),
      pt(
        1,
        r`$a^2+b^2+c^2$ ni olib, xulosa chiqaradi.`,
        r`Получает $a^2+b^2+c^2$ и делает вывод.`,
        r`Obtains $a^2+b^2+c^2$ and concludes.`,
      ),
    ],
    modelProof: steps(
      [
        r`Progressiya maxraji $q$ bo'lsin: $b=aq$, $c=aq^2$. U holda $ac=a^2q^2=(aq)^2=b^2$.`,
        r`Chap tomonni guruhlaymiz: $(a+b+c)(a-b+c)=\bigl((a+c)+b\bigr)\bigl((a+c)-b\bigr)=(a+c)^2-b^2$.`,
        r`Qavsni ochamiz: $(a+c)^2-b^2=a^2+2ac+c^2-b^2$.`,
        r`$ac=b^2$ ni qo'yamiz: $a^2+2b^2+c^2-b^2=a^2+b^2+c^2$, bu isbotlanishi kerak edi.`,
      ],
      [
        r`Пусть $q$ — знаменатель прогрессии: $b=aq$, $c=aq^2$. Тогда $ac=a^2q^2=(aq)^2=b^2$.`,
        r`Сгруппируем левую часть: $(a+b+c)(a-b+c)=\bigl((a+c)+b\bigr)\bigl((a+c)-b\bigr)=(a+c)^2-b^2$.`,
        r`Раскроем скобки: $(a+c)^2-b^2=a^2+2ac+c^2-b^2$.`,
        r`Подставим $ac=b^2$: $a^2+2b^2+c^2-b^2=a^2+b^2+c^2$, что и требовалось доказать.`,
      ],
      [
        r`Let $q$ be the common ratio: $b=aq$, $c=aq^2$. Then $ac=a^2q^2=(aq)^2=b^2$.`,
        r`Group the left side: $(a+b+c)(a-b+c)=\bigl((a+c)+b\bigr)\bigl((a+c)-b\bigr)=(a+c)^2-b^2$.`,
        r`Expand: $(a+c)^2-b^2=a^2+2ac+c^2-b^2$.`,
        r`Substitute $ac=b^2$: $a^2+2b^2+c^2-b^2=a^2+b^2+c^2$, as required.`,
      ],
    ),
    hints: [
      L(
        r`Geometrik progressiyaning uchta ketma-ket hadi uchun $b^2=ac$.`,
        r`Для трёх последовательных членов геометрической прогрессии $b^2=ac$.`,
        r`For three consecutive terms of a geometric sequence, $b^2=ac$.`,
      ),
      L(
        r`$(a+c)+b$ va $(a+c)-b$ ko'paytmasi — kvadratlar ayirmasi.`,
        r`Произведение $(a+c)+b$ и $(a+c)-b$ — разность квадратов.`,
        r`The product of $(a+c)+b$ and $(a+c)-b$ is a difference of squares.`,
      ),
    ],
  },
  {
    id: 'proof-g9-induction-odd-sum',
    skillId: 'g9-arith-prog',
    grade: 9,
    difficulty: 2,
    method: 'induction',
    statement: L(
      r`Matematik induksiya usulida istalgan natural $n$ uchun $1+3+5+\ldots+(2n-1)=n^2$ ekanini isbotlang.`,
      r`Методом математической индукции докажите, что при любом натуральном $n$ верно $1+3+5+\ldots+(2n-1)=n^2$.`,
      r`Prove by mathematical induction that $1+3+5+\ldots+(2n-1)=n^2$ for every natural $n$.`,
    ),
    rubric: [
      pt(
        1,
        r`Induksiya bazasini tekshiradi: $n=1$.`,
        r`Проверяет базу индукции: $n=1$.`,
        r`Checks the base case $n=1$.`,
      ),
      pt(
        1,
        r`Induksiya farazini aniq yozadi ($n=k$ uchun).`,
        r`Чётко формулирует предположение индукции (для $n=k$).`,
        r`States the induction hypothesis clearly (for $n=k$).`,
      ),
      pt(
        2,
        r`Induksiya qadami: keyingi had $2k+1$ ni qo'shib, $k^2+2k+1=(k+1)^2$ ni oladi.`,
        r`Шаг индукции: прибавляет следующий член $2k+1$ и получает $k^2+2k+1=(k+1)^2$.`,
        r`Induction step: adds the next term $2k+1$ and gets $k^2+2k+1=(k+1)^2$.`,
      ),
      pt(
        1,
        r`Induksiya prinsipi bo'yicha xulosa chiqaradi.`,
        r`Делает вывод по принципу математической индукции.`,
        r`Concludes by the principle of induction.`,
      ),
    ],
    modelProof: steps(
      [
        r`Baza: $n=1$ da chap tomon $1$, o'ng tomon $1^2=1$ — tenglik to'g'ri.`,
        r`Faraz: $n=k$ uchun tenglik to'g'ri bo'lsin: $1+3+\ldots+(2k-1)=k^2$.`,
        r`Qadam: $n=k+1$ da chap tomonga yana bitta had $2(k+1)-1=2k+1$ qo'shiladi.`,
        r`Farazdan foydalanamiz: $1+3+\ldots+(2k-1)+(2k+1)=k^2+2k+1=(k+1)^2$.`,
        r`Demak, tenglik $n=k+1$ uchun ham to'g'ri; matematik induksiya prinsipiga ko'ra u barcha natural $n$ uchun to'g'ri.`,
      ],
      [
        r`База: при $n=1$ левая часть равна $1$, правая $1^2=1$ — равенство верно.`,
        r`Предположение: пусть равенство верно при $n=k$: $1+3+\ldots+(2k-1)=k^2$.`,
        r`Шаг: при $n=k+1$ к левой части добавляется ещё один член $2(k+1)-1=2k+1$.`,
        r`По предположению: $1+3+\ldots+(2k-1)+(2k+1)=k^2+2k+1=(k+1)^2$.`,
        r`Значит, равенство верно и при $n=k+1$; по принципу математической индукции оно верно при всех натуральных $n$.`,
      ],
      [
        r`Base: for $n=1$ the left side is $1$ and the right side is $1^2=1$, so the equality holds.`,
        r`Hypothesis: suppose it holds for $n=k$: $1+3+\ldots+(2k-1)=k^2$.`,
        r`Step: for $n=k+1$ the left side gains one more term, $2(k+1)-1=2k+1$.`,
        r`By the hypothesis, $1+3+\ldots+(2k-1)+(2k+1)=k^2+2k+1=(k+1)^2$.`,
        r`So the equality holds for $n=k+1$ as well; by the principle of mathematical induction it holds for all natural $n$.`,
      ],
    ),
    hints: [
      L(
        r`Induksiya: avval $n=1$ ni tekshiring, so'ng $n=k$ dan $n=k+1$ ga o'ting.`,
        r`Индукция: сначала проверьте $n=1$, затем переходите от $n=k$ к $n=k+1$.`,
        r`Induction: check $n=1$ first, then pass from $n=k$ to $n=k+1$.`,
      ),
      L(
        r`$n=k+1$ da qo'shiladigan had $2k+1$; $k^2+2k+1$ ni yig'indi kvadrati sifatida yozing.`,
        r`При $n=k+1$ добавляется член $2k+1$; запишите $k^2+2k+1$ как квадрат суммы.`,
        r`For $n=k+1$ the added term is $2k+1$; write $k^2+2k+1$ as a square.`,
      ),
    ],
  },
  {
    id: 'proof-g9-induction-powers-of-two',
    skillId: 'g9-geom-prog',
    grade: 9,
    difficulty: 1,
    method: 'induction',
    statement: L(
      r`Matematik induksiya usulida istalgan natural $n$ uchun $1+2+2^2+\ldots+2^{n-1}=2^n-1$ ekanini isbotlang.`,
      r`Методом математической индукции докажите, что при любом натуральном $n$ верно $1+2+2^2+\ldots+2^{n-1}=2^n-1$.`,
      r`Prove by mathematical induction that $1+2+2^2+\ldots+2^{n-1}=2^n-1$ for every natural $n$.`,
    ),
    rubric: [
      pt(
        1,
        r`Induksiya bazasini tekshiradi: $n=1$.`,
        r`Проверяет базу индукции: $n=1$.`,
        r`Checks the base case $n=1$.`,
      ),
      pt(
        1,
        r`Induksiya farazini yozadi.`,
        r`Формулирует предположение индукции.`,
        r`States the induction hypothesis.`,
      ),
      pt(
        2,
        r`Qadamni bajaradi: $2^k-1+2^k=2^{k+1}-1$ va xulosa chiqaradi.`,
        r`Выполняет шаг: $2^k-1+2^k=2^{k+1}-1$ — и делает вывод.`,
        r`Carries out the step $2^k-1+2^k=2^{k+1}-1$ and concludes.`,
      ),
    ],
    modelProof: steps(
      [
        r`Baza: $n=1$ da chap tomon $1=2^0$, o'ng tomon $2^1-1=1$ — to'g'ri.`,
        r`Faraz: $n=k$ uchun $1+2+\ldots+2^{k-1}=2^k-1$ bo'lsin.`,
        r`Qadam: keyingi had $2^k$ ni qo'shamiz: $1+2+\ldots+2^{k-1}+2^k=2^k-1+2^k=2\cdot2^k-1=2^{k+1}-1$.`,
        r`Formula $n=k+1$ uchun ham to'g'ri, demak induksiya prinsipiga ko'ra barcha natural $n$ uchun to'g'ri.`,
      ],
      [
        r`База: при $n=1$ левая часть $1=2^0$, правая $2^1-1=1$ — верно.`,
        r`Предположение: пусть при $n=k$ верно $1+2+\ldots+2^{k-1}=2^k-1$.`,
        r`Шаг: прибавим следующий член $2^k$: $1+2+\ldots+2^{k-1}+2^k=2^k-1+2^k=2\cdot2^k-1=2^{k+1}-1$.`,
        r`Формула верна и при $n=k+1$, значит, по принципу индукции она верна при всех натуральных $n$.`,
      ],
      [
        r`Base: for $n=1$ the left side is $1=2^0$ and the right side is $2^1-1=1$, so it holds.`,
        r`Hypothesis: suppose $1+2+\ldots+2^{k-1}=2^k-1$ for $n=k$.`,
        r`Step: add the next term $2^k$: $1+2+\ldots+2^{k-1}+2^k=2^k-1+2^k=2\cdot2^k-1=2^{k+1}-1$.`,
        r`The formula holds for $n=k+1$, so by induction it holds for all natural $n$.`,
      ],
    ),
    hints: [
      L(
        r`Induksiya bazasi va qadamini alohida yozing.`,
        r`Запишите отдельно базу и шаг индукции.`,
        r`Write the base case and the induction step separately.`,
      ),
      L(r`$2^k+2^k=2^{k+1}$.`, r`$2^k+2^k=2^{k+1}$.`, r`$2^k+2^k=2^{k+1}$.`),
    ],
  },
  {
    id: 'proof-g10-induction-div-9',
    skillId: 'g10-exponential',
    grade: 10,
    difficulty: 3,
    method: 'induction',
    statement: L(
      r`Istalgan natural $n$ uchun $4^n+15n-1$ soni $9$ ga bo'linishini isbotlang.`,
      r`Докажите, что при любом натуральном $n$ число $4^n+15n-1$ делится на $9$.`,
      r`Prove that $4^n+15n-1$ is divisible by $9$ for every natural $n$.`,
    ),
    rubric: [
      pt(
        1,
        r`Bazani tekshiradi: $n=1$ da $18$.`,
        r`Проверяет базу: при $n=1$ получается $18$.`,
        r`Checks the base: $n=1$ gives $18$.`,
      ),
      pt(
        1,
        r`Farazni yozadi: $4^k+15k-1=9m$.`,
        r`Записывает предположение: $4^k+15k-1=9m$.`,
        r`States the hypothesis $4^k+15k-1=9m$.`,
      ),
      pt(
        3,
        r`$n=k+1$ uchun ifodani faraz orqali $36m-45k+18$ ko'rinishida yozadi va $9$ ga bo'linishini ko'rsatadi.`,
        r`Выражает число при $n=k+1$ через предположение в виде $36m-45k+18$ и показывает делимость на $9$.`,
        r`Expresses the number for $n=k+1$ via the hypothesis as $36m-45k+18$ and shows divisibility by $9$.`,
      ),
      pt(
        1,
        r`Induksiya prinsipi bo'yicha xulosa chiqaradi.`,
        r`Делает вывод по принципу индукции.`,
        r`Concludes by the principle of induction.`,
      ),
    ],
    modelProof: steps(
      [
        r`Baza: $n=1$ da $4+15-1=18=9\cdot2$ — $9$ ga bo'linadi.`,
        r`Faraz: biror natural $k$ uchun $4^k+15k-1=9m$, $m$ — butun son.`,
        r`Qadam: $n=k+1$ da $A=4^{k+1}+15(k+1)-1=4\cdot4^k+15k+14$.`,
        r`Farazdan $4^k=9m-15k+1$, shuning uchun $A=4(9m-15k+1)+15k+14=36m-45k+18$.`,
        r`$A=9(4m-5k+2)$ — $9$ ga bo'linadi.`,
        r`Matematik induksiya prinsipiga ko'ra $4^n+15n-1$ istalgan natural $n$ uchun $9$ ga bo'linadi.`,
      ],
      [
        r`База: при $n=1$: $4+15-1=18=9\cdot2$ — делится на $9$.`,
        r`Предположение: для некоторого натурального $k$ верно $4^k+15k-1=9m$, $m$ — целое.`,
        r`Шаг: при $n=k+1$ имеем $A=4^{k+1}+15(k+1)-1=4\cdot4^k+15k+14$.`,
        r`Из предположения $4^k=9m-15k+1$, поэтому $A=4(9m-15k+1)+15k+14=36m-45k+18$.`,
        r`$A=9(4m-5k+2)$ — делится на $9$.`,
        r`По принципу математической индукции $4^n+15n-1$ делится на $9$ при любом натуральном $n$.`,
      ],
      [
        r`Base: for $n=1$, $4+15-1=18=9\cdot2$ is divisible by $9$.`,
        r`Hypothesis: for some natural $k$, $4^k+15k-1=9m$ with $m$ an integer.`,
        r`Step: for $n=k+1$, $A=4^{k+1}+15(k+1)-1=4\cdot4^k+15k+14$.`,
        r`From the hypothesis $4^k=9m-15k+1$, so $A=4(9m-15k+1)+15k+14=36m-45k+18$.`,
        r`$A=9(4m-5k+2)$ is divisible by $9$.`,
        r`By the principle of mathematical induction, $4^n+15n-1$ is divisible by $9$ for every natural $n$.`,
      ],
    ),
    hints: [
      L(
        r`Induksiyadan foydalaning; $4^{k+1}=4\cdot4^k$.`,
        r`Используйте индукцию; $4^{k+1}=4\cdot4^k$.`,
        r`Use induction; $4^{k+1}=4\cdot4^k$.`,
      ),
      L(
        r`Farazdan $4^k$ ni ifodalab, $n=k+1$ dagi songa qo'ying.`,
        r`Выразите $4^k$ из предположения и подставьте в число при $n=k+1$.`,
        r`Express $4^k$ from the hypothesis and substitute it into the number for $n=k+1$.`,
      ),
    ],
  },
  {
    id: 'proof-g11-bernoulli-inequality',
    skillId: 'g11-binomial',
    grade: 11,
    difficulty: 3,
    method: 'induction',
    statement: L(
      r`Bernulli tengsizligini isbotlang: $x>-1$ va istalgan natural $n$ uchun $(1+x)^n\ge1+nx$.`,
      r`Докажите неравенство Бернулли: при $x>-1$ и любом натуральном $n$ верно $(1+x)^n\ge1+nx$.`,
      r`Prove Bernoulli's inequality: for $x>-1$ and every natural $n$, $(1+x)^n\ge1+nx$.`,
    ),
    rubric: [
      pt(1, r`Bazani tekshiradi: $n=1$.`, r`Проверяет базу: $n=1$.`, r`Checks the base $n=1$.`),
      pt(
        1,
        r`Farazni yozadi: $(1+x)^k\ge1+kx$.`,
        r`Записывает предположение: $(1+x)^k\ge1+kx$.`,
        r`States the hypothesis $(1+x)^k\ge1+kx$.`,
      ),
      pt(
        2,
        r`Ikkala tomonni $1+x$ ga ko'paytiradi va $1+x>0$ bo'lgani uchun tengsizlik belgisi saqlanishini asoslaydi.`,
        r`Умножает обе части на $1+x$ и обосновывает, что знак сохраняется, так как $1+x>0$.`,
        r`Multiplies both sides by $1+x$ and justifies that the sign is kept because $1+x>0$.`,
      ),
      pt(
        1,
        r`Ochib, $kx^2\ge0$ hadni tashlab yuboradi.`,
        r`Раскрывает скобки и отбрасывает слагаемое $kx^2\ge0$.`,
        r`Expands and drops the term $kx^2\ge0$.`,
      ),
      pt(
        1,
        r`Induksiya prinsipi bo'yicha xulosa chiqaradi.`,
        r`Делает вывод по принципу индукции.`,
        r`Concludes by induction.`,
      ),
    ],
    modelProof: steps(
      [
        r`Baza: $n=1$ da $(1+x)^1=1+x\ge1+1\cdot x$ — to'g'ri.`,
        r`Faraz: biror natural $k$ uchun $(1+x)^k\ge1+kx$.`,
        r`$x>-1$ bo'lgani uchun $1+x>0$; tengsizlikni musbat songa ko'paytirsak, belgi saqlanadi: $(1+x)^{k+1}\ge(1+kx)(1+x)$.`,
        r`Qavslarni ochamiz: $(1+kx)(1+x)=1+(k+1)x+kx^2$.`,
        r`$kx^2\ge0$, shuning uchun $(1+x)^{k+1}\ge1+(k+1)x+kx^2\ge1+(k+1)x$.`,
        r`Tengsizlik $n=k+1$ uchun ham to'g'ri; induksiya prinsipiga ko'ra u barcha natural $n$ uchun to'g'ri.`,
      ],
      [
        r`База: при $n=1$: $(1+x)^1=1+x\ge1+1\cdot x$ — верно.`,
        r`Предположение: для некоторого натурального $k$ верно $(1+x)^k\ge1+kx$.`,
        r`Так как $x>-1$, то $1+x>0$; при умножении неравенства на положительное число знак сохраняется: $(1+x)^{k+1}\ge(1+kx)(1+x)$.`,
        r`Раскроем скобки: $(1+kx)(1+x)=1+(k+1)x+kx^2$.`,
        r`$kx^2\ge0$, поэтому $(1+x)^{k+1}\ge1+(k+1)x+kx^2\ge1+(k+1)x$.`,
        r`Неравенство верно и при $n=k+1$; по принципу индукции оно верно при всех натуральных $n$.`,
      ],
      [
        r`Base: for $n=1$, $(1+x)^1=1+x\ge1+1\cdot x$ holds.`,
        r`Hypothesis: for some natural $k$, $(1+x)^k\ge1+kx$.`,
        r`Since $x>-1$, we have $1+x>0$; multiplying an inequality by a positive number keeps its sign: $(1+x)^{k+1}\ge(1+kx)(1+x)$.`,
        r`Expand: $(1+kx)(1+x)=1+(k+1)x+kx^2$.`,
        r`Since $kx^2\ge0$, $(1+x)^{k+1}\ge1+(k+1)x+kx^2\ge1+(k+1)x$.`,
        r`The inequality holds for $n=k+1$; by induction it holds for all natural $n$.`,
      ],
    ),
    hints: [
      L(
        r`$n$ bo'yicha induksiyadan foydalaning.`,
        r`Используйте индукцию по $n$.`,
        r`Use induction on $n$.`,
      ),
      L(
        r`Farazni $1+x$ ga ko'paytiring — nega bu yerda $x>-1$ sharti kerak?`,
        r`Умножьте предположение на $1+x$ — зачем здесь нужно условие $x>-1$?`,
        r`Multiply the hypothesis by $1+x$; why is the condition $x>-1$ needed here?`,
      ),
    ],
  },
  {
    id: 'proof-g11-binomial-coefficients-sum',
    skillId: 'g11-binomial',
    grade: 11,
    difficulty: 2,
    method: 'counting',
    statement: L(
      r`Ikki usulda sanash yordamida $C_n^0+C_n^1+\ldots+C_n^n=2^n$ ekanini isbotlang.`,
      r`Подсчётом двумя способами докажите, что $C_n^0+C_n^1+\ldots+C_n^n=2^n$.`,
      r`Prove by counting in two ways that $\binom{n}{0}+\binom{n}{1}+\ldots+\binom{n}{n}=2^n$.`,
    ),
    rubric: [
      pt(
        1,
        r`$n$ elementli to'plamning barcha qism to'plamlarini sanashni taklif qiladi.`,
        r`Предлагает подсчитать все подмножества $n$-элементного множества.`,
        r`Proposes counting all subsets of an $n$-element set.`,
      ),
      pt(
        2,
        r`Har bir element uchun ikki tanlov ("kiradi"/"kirmaydi") bo'yicha $2^n$ ni oladi.`,
        r`Получает $2^n$, выбирая для каждого элемента «входит» или «не входит».`,
        r`Gets $2^n$ by choosing "in" or "out" for each element.`,
      ),
      pt(
        1,
        r`Qism to'plamlarni elementlar soni bo'yicha guruhlab, yig'indini oladi.`,
        r`Группирует подмножества по числу элементов и получает сумму.`,
        r`Groups subsets by size and obtains the sum.`,
      ),
      pt(
        1,
        r`Bitta kattalik ikki usulda sanalganini aytib, tenglikni xulosa qiladi.`,
        r`Отмечает, что одна величина посчитана двумя способами, и делает вывод.`,
        r`Notes that one quantity was counted twice and concludes the equality.`,
      ),
    ],
    modelProof: steps(
      [
        r`$n$ ta elementli $M$ to'plamni olamiz va uning barcha qism to'plamlarini (bo'sh to'plam va $M$ ning o'zi ham) ikki usulda sanaymiz.`,
        r`1-usul: har bir element uchun ikki imkoniyat bor — qism to'plamga kiradi yoki kirmaydi; tanlovlar bog'liq emas, shuning uchun ko'paytirish qoidasiga ko'ra $2\cdot2\cdot\ldots\cdot2=2^n$ ta qism to'plam.`,
        r`2-usul: qism to'plamlarni elementlari soni $k$ bo'yicha guruhlaymiz ($k=0$, $1$, …, $n$); $k$ ta elementli qism to'plamlar soni $C_n^k$ ga teng.`,
        r`Demak, qism to'plamlar soni $C_n^0+C_n^1+\ldots+C_n^n$.`,
        r`Ikkala usulda bitta kattalik sanaldi, shuning uchun $C_n^0+C_n^1+\ldots+C_n^n=2^n$.`,
      ],
      [
        r`Возьмём множество $M$ из $n$ элементов и подсчитаем все его подмножества (включая пустое и само $M$) двумя способами.`,
        r`Способ 1: для каждого элемента две возможности — входит в подмножество или нет; выборы независимы, поэтому по правилу произведения подмножеств $2\cdot2\cdot\ldots\cdot2=2^n$.`,
        r`Способ 2: сгруппируем подмножества по числу элементов $k$ ($k=0$, $1$, …, $n$); подмножеств из $k$ элементов ровно $C_n^k$.`,
        r`Значит, всего подмножеств $C_n^0+C_n^1+\ldots+C_n^n$.`,
        r`Оба способа считают одну и ту же величину, поэтому $C_n^0+C_n^1+\ldots+C_n^n=2^n$.`,
      ],
      [
        r`Take a set $M$ with $n$ elements and count all its subsets (including the empty set and $M$ itself) in two ways.`,
        r`Way 1: each element is either in the subset or not, and these choices are independent, so by the product rule there are $2\cdot2\cdot\ldots\cdot2=2^n$ subsets.`,
        r`Way 2: group the subsets by their size $k$ ($k=0$, $1$, …, $n$); there are exactly $\binom{n}{k}$ subsets of size $k$.`,
        r`So the number of subsets is $\binom{n}{0}+\binom{n}{1}+\ldots+\binom{n}{n}$.`,
        r`Both ways count the same quantity, hence $\binom{n}{0}+\binom{n}{1}+\ldots+\binom{n}{n}=2^n$.`,
      ],
    ),
    hints: [
      L(
        r`$C_n^k$ — $n$ elementdan $k$ tasini tanlash usullari soni. Barcha qism to'plamlarni sanang.`,
        r`$C_n^k$ — число способов выбрать $k$ элементов из $n$. Посчитайте все подмножества.`,
        r`$\binom{n}{k}$ is the number of ways to choose $k$ of $n$ elements. Count all subsets.`,
      ),
      L(
        r`Bir tomondan, har bir element "kiradi yoki kirmaydi"; boshqa tomondan, qism to'plamlarni o'lchami bo'yicha guruhlang.`,
        r`С одной стороны, каждый элемент «входит или нет»; с другой — сгруппируйте подмножества по размеру.`,
        r`On one hand each element is "in or out"; on the other, group subsets by size.`,
      ),
    ],
  },
  {
    id: 'proof-g10-log-product-rule',
    skillId: 'g10-logarithms',
    grade: 10,
    difficulty: 1,
    method: 'direct',
    statement: L(
      r`$a>0$, $a\ne1$, $x>0$, $y>0$ bo'lsa, $\log_a(xy)=\log_a x+\log_a y$ ekanini isbotlang.`,
      r`Докажите, что при $a>0$, $a\ne1$, $x>0$, $y>0$ верно $\log_a(xy)=\log_a x+\log_a y$.`,
      r`Prove that $\log_a(xy)=\log_a x+\log_a y$ for $a>0$, $a\ne1$, $x>0$, $y>0$.`,
    ),
    rubric: [
      pt(
        1,
        r`$u=\log_a x$, $v=\log_a y$ belgilaydi va ta'rif bo'yicha $x=a^u$, $y=a^v$ deb yozadi.`,
        r`Обозначает $u=\log_a x$, $v=\log_a y$ и по определению пишет $x=a^u$, $y=a^v$.`,
        r`Sets $u=\log_a x$, $v=\log_a y$ and writes $x=a^u$, $y=a^v$ by definition.`,
      ),
      pt(
        1,
        r`Daraja xossasidan $xy=a^{u+v}$ ni oladi.`,
        r`По свойству степени получает $xy=a^{u+v}$.`,
        r`Uses the power rule to get $xy=a^{u+v}$.`,
      ),
      pt(
        1,
        r`Logarifm ta'rifiga ko'ra $\log_a(xy)=u+v$ degan xulosaga keladi.`,
        r`По определению логарифма делает вывод $\log_a(xy)=u+v$.`,
        r`Concludes $\log_a(xy)=u+v$ by the definition of logarithm.`,
      ),
    ],
    modelProof: steps(
      [
        r`$u=\log_a x$, $v=\log_a y$ bo'lsin. Logarifm ta'rifiga ko'ra $a^u=x$, $a^v=y$.`,
        r`Daraja xossasi bo'yicha $xy=a^u\cdot a^v=a^{u+v}$.`,
        r`$xy>0$ va $a^{u+v}=xy$, shuning uchun logarifm ta'rifiga ko'ra $\log_a(xy)=u+v=\log_a x+\log_a y$.`,
      ],
      [
        r`Пусть $u=\log_a x$, $v=\log_a y$. По определению логарифма $a^u=x$, $a^v=y$.`,
        r`По свойству степеней $xy=a^u\cdot a^v=a^{u+v}$.`,
        r`$xy>0$ и $a^{u+v}=xy$, поэтому по определению логарифма $\log_a(xy)=u+v=\log_a x+\log_a y$.`,
      ],
      [
        r`Let $u=\log_a x$ and $v=\log_a y$. By the definition of logarithm, $a^u=x$ and $a^v=y$.`,
        r`By the laws of exponents, $xy=a^u\cdot a^v=a^{u+v}$.`,
        r`Since $xy>0$ and $a^{u+v}=xy$, the definition of logarithm gives $\log_a(xy)=u+v=\log_a x+\log_a y$.`,
      ],
    ),
    hints: [
      L(
        r`Logarifmlarni yangi harflar bilan belgilab, ta'rif bo'yicha daraja ko'rinishiga o'ting.`,
        r`Обозначьте логарифмы новыми буквами и по определению перейдите к степеням.`,
        r`Name the logarithms with new letters and switch to powers by the definition.`,
      ),
      L(r`$a^u\cdot a^v=a^{u+v}$.`, r`$a^u\cdot a^v=a^{u+v}$.`, r`$a^u\cdot a^v=a^{u+v}$.`),
    ],
  },
  {
    id: 'proof-g10-log2-3-irrational',
    skillId: 'g10-logarithms',
    grade: 10,
    difficulty: 2,
    method: 'contradiction',
    statement: L(
      r`$\log_2 3$ irratsional son ekanini isbotlang.`,
      r`Докажите, что число $\log_2 3$ иррационально.`,
      r`Prove that $\log_2 3$ is irrational.`,
    ),
    rubric: [
      pt(
        1,
        r`$\log_2 3>0$ ekanini qayd etib, $\log_2 3=\frac{p}{q}$ ($p$, $q$ natural) deb faraz qiladi.`,
        r`Отмечает, что $\log_2 3>0$, и предполагает $\log_2 3=\frac{p}{q}$ ($p$, $q$ натуральные).`,
        r`Notes $\log_2 3>0$ and assumes $\log_2 3=\frac{p}{q}$ with natural $p$, $q$.`,
      ),
      pt(
        2,
        r`Ta'rif bo'yicha $2^{p/q}=3$ dan $2^p=3^q$ ni oladi.`,
        r`По определению из $2^{p/q}=3$ получает $2^p=3^q$.`,
        r`From the definition $2^{p/q}=3$ derives $2^p=3^q$.`,
      ),
      pt(
        2,
        r`Juft-toqlik bo'yicha ziddiyatni ko'rsatadi: $2^p$ juft, $3^q$ toq.`,
        r`Указывает противоречие по чётности: $2^p$ чётно, $3^q$ нечётно.`,
        r`Shows the parity contradiction: $2^p$ is even and $3^q$ is odd.`,
      ),
    ],
    modelProof: steps(
      [
        r`$3>1=2^0$ bo'lgani uchun $\log_2 3>0$. Faraz qilaylik, $\log_2 3=\frac{p}{q}$, bunda $p$, $q$ — natural sonlar.`,
        r`Logarifm ta'rifiga ko'ra $2^{p/q}=3$.`,
        r`Ikkala tomonni $q$-darajaga ko'taramiz: $2^p=3^q$.`,
        r`$p\ge1$ bo'lgani uchun $2^p$ juft; $3^q$ esa toq sonlar ko'paytmasi, ya'ni toq.`,
        r`Juft son toq songa teng bo'la olmaydi — ziddiyat. Demak, $\log_2 3$ irratsional.`,
      ],
      [
        r`Так как $3>1=2^0$, то $\log_2 3>0$. Предположим, что $\log_2 3=\frac{p}{q}$, где $p$, $q$ — натуральные числа.`,
        r`По определению логарифма $2^{p/q}=3$.`,
        r`Возведём обе части в степень $q$: $2^p=3^q$.`,
        r`Так как $p\ge1$, число $2^p$ чётно; а $3^q$ — произведение нечётных чисел, то есть нечётно.`,
        r`Чётное число не может равняться нечётному — противоречие. Значит, $\log_2 3$ иррационально.`,
      ],
      [
        r`Since $3>1=2^0$, we have $\log_2 3>0$. Suppose $\log_2 3=\frac{p}{q}$, where $p$, $q$ are natural numbers.`,
        r`By the definition of logarithm, $2^{p/q}=3$.`,
        r`Raise both sides to the power $q$: $2^p=3^q$.`,
        r`As $p\ge1$, $2^p$ is even, while $3^q$ is a product of odd numbers and hence odd.`,
        r`An even number cannot equal an odd one, a contradiction. Therefore $\log_2 3$ is irrational.`,
      ],
    ),
    hints: [
      L(
        r`Teskarisidan faraz qiling va logarifmni ta'rif bo'yicha darajaga aylantiring.`,
        r`Предположите противное и по определению перейдите от логарифма к степени.`,
        r`Assume the opposite and turn the logarithm into a power by definition.`,
      ),
      L(
        r`$2^p=3^q$ tenglikning ikki tomoni juft-toqligini solishtiring.`,
        r`Сравните чётность двух частей равенства $2^p=3^q$.`,
        r`Compare the parity of the two sides of $2^p=3^q$.`,
      ),
    ],
  },
  {
    id: 'proof-g10-tan-plus-cot',
    skillId: 'g10-trig-identities',
    grade: 10,
    difficulty: 2,
    method: 'algebraic',
    statement: L(
      r`$\operatorname{tg}\alpha+\operatorname{ctg}\alpha=\dfrac{2}{\sin2\alpha}$ ayniyatni (ifodalar ma'noga ega bo'lgan barcha $\alpha$ uchun) isbotlang.`,
      r`Докажите тождество $\operatorname{tg}\alpha+\operatorname{ctg}\alpha=\dfrac{2}{\sin2\alpha}$ (при всех $\alpha$, при которых выражения имеют смысл).`,
      r`Prove the identity $\tan\alpha+\cot\alpha=\dfrac{2}{\sin2\alpha}$ (for all $\alpha$ for which both sides are defined).`,
    ),
    rubric: [
      pt(
        1,
        r`Aniqlanish sohasini ko'rsatadi: $\sin\alpha\ne0$, $\cos\alpha\ne0$ (shunda $\sin2\alpha\ne0$).`,
        r`Указывает область определения: $\sin\alpha\ne0$, $\cos\alpha\ne0$ (тогда и $\sin2\alpha\ne0$).`,
        r`States the domain: $\sin\alpha\ne0$, $\cos\alpha\ne0$ (then $\sin2\alpha\ne0$ too).`,
      ),
      pt(
        1,
        r`$\operatorname{tg}$ va $\operatorname{ctg}$ ni $\sin$ va $\cos$ orqali yozadi.`,
        r`Выражает $\operatorname{tg}$ и $\operatorname{ctg}$ через $\sin$ и $\cos$.`,
        r`Writes $\tan$ and $\cot$ in terms of $\sin$ and $\cos$.`,
      ),
      pt(
        1,
        r`Umumiy maxrajga keltirib, $\sin^2\alpha+\cos^2\alpha=1$ dan foydalanadi.`,
        r`Приводит к общему знаменателю и использует $\sin^2\alpha+\cos^2\alpha=1$.`,
        r`Uses a common denominator and $\sin^2\alpha+\cos^2\alpha=1$.`,
      ),
      pt(
        1,
        r`$\sin2\alpha=2\sin\alpha\cos\alpha$ formulasini qo'llab, natijaga keladi.`,
        r`Применяет формулу $\sin2\alpha=2\sin\alpha\cos\alpha$ и получает результат.`,
        r`Applies $\sin2\alpha=2\sin\alpha\cos\alpha$ to finish.`,
      ),
    ],
    modelProof: steps(
      [
        r`Ifodalar $\sin\alpha\ne0$ va $\cos\alpha\ne0$ bo'lganda ma'noga ega; bunda $\sin2\alpha=2\sin\alpha\cos\alpha\ne0$.`,
        r`$\operatorname{tg}\alpha+\operatorname{ctg}\alpha=\dfrac{\sin\alpha}{\cos\alpha}+\dfrac{\cos\alpha}{\sin\alpha}$.`,
        r`Umumiy maxrajga keltiramiz va asosiy trigonometrik ayniyatdan foydalanamiz: $\dfrac{\sin^2\alpha+\cos^2\alpha}{\sin\alpha\cos\alpha}=\dfrac{1}{\sin\alpha\cos\alpha}$.`,
        r`Surat va maxrajni $2$ ga ko'paytiramiz: $\dfrac{2}{2\sin\alpha\cos\alpha}=\dfrac{2}{\sin2\alpha}$.`,
      ],
      [
        r`Выражения имеют смысл при $\sin\alpha\ne0$ и $\cos\alpha\ne0$; тогда $\sin2\alpha=2\sin\alpha\cos\alpha\ne0$.`,
        r`$\operatorname{tg}\alpha+\operatorname{ctg}\alpha=\dfrac{\sin\alpha}{\cos\alpha}+\dfrac{\cos\alpha}{\sin\alpha}$.`,
        r`Приводим к общему знаменателю и применяем основное тригонометрическое тождество: $\dfrac{\sin^2\alpha+\cos^2\alpha}{\sin\alpha\cos\alpha}=\dfrac{1}{\sin\alpha\cos\alpha}$.`,
        r`Умножаем числитель и знаменатель на $2$: $\dfrac{2}{2\sin\alpha\cos\alpha}=\dfrac{2}{\sin2\alpha}$.`,
      ],
      [
        r`Both sides are defined when $\sin\alpha\ne0$ and $\cos\alpha\ne0$; then $\sin2\alpha=2\sin\alpha\cos\alpha\ne0$.`,
        r`$\tan\alpha+\cot\alpha=\dfrac{\sin\alpha}{\cos\alpha}+\dfrac{\cos\alpha}{\sin\alpha}$.`,
        r`Use a common denominator and the Pythagorean identity: $\dfrac{\sin^2\alpha+\cos^2\alpha}{\sin\alpha\cos\alpha}=\dfrac{1}{\sin\alpha\cos\alpha}$.`,
        r`Multiply numerator and denominator by $2$: $\dfrac{2}{2\sin\alpha\cos\alpha}=\dfrac{2}{\sin2\alpha}$.`,
      ],
    ),
    hints: [
      L(
        r`$\operatorname{tg}$ va $\operatorname{ctg}$ ni sinus va kosinus orqali yozing.`,
        r`Запишите $\operatorname{tg}$ и $\operatorname{ctg}$ через синус и косинус.`,
        r`Write $\tan$ and $\cot$ through sine and cosine.`,
      ),
      L(
        r`Umumiy maxrajdan keyin suratda $\sin^2\alpha+\cos^2\alpha=1$, maxrajda esa $\sin2\alpha$ ning yarmi hosil bo'ladi.`,
        r`После приведения к общему знаменателю в числителе $\sin^2\alpha+\cos^2\alpha=1$, а в знаменателе — половина $\sin2\alpha$.`,
        r`After the common denominator, the numerator is $\sin^2\alpha+\cos^2\alpha=1$ and the denominator is half of $\sin2\alpha$.`,
      ),
    ],
  },
  {
    id: 'proof-g11-sin-less-than-x',
    skillId: 'g11-derivative-apps',
    grade: 11,
    difficulty: 3,
    method: 'direct',
    statement: L(
      r`Hosiladan foydalanib, barcha $x>0$ uchun $\sin x<x$ ekanini isbotlang.`,
      r`С помощью производной докажите, что $\sin x<x$ при всех $x>0$.`,
      r`Using derivatives, prove that $\sin x<x$ for all $x>0$.`,
    ),
    rubric: [
      pt(
        1,
        r`Yordamchi funksiya kiritadi: $f(x)=x-\sin x$, $f(0)=0$.`,
        r`Вводит вспомогательную функцию $f(x)=x-\sin x$, $f(0)=0$.`,
        r`Introduces $f(x)=x-\sin x$ with $f(0)=0$.`,
      ),
      pt(
        2,
        r`$f'(x)=1-\cos x\ge0$ ni topadi va u faqat alohida nuqtalarda nolga tengligidan $f$ ning $[0; +\infty)$ da qat'iy o'suvchiligini asoslaydi.`,
        r`Находит $f'(x)=1-\cos x\ge0$ и, так как она обращается в нуль лишь в отдельных точках, обосновывает строгое возрастание $f$ на $[0; +\infty)$.`,
        r`Finds $f'(x)=1-\cos x\ge0$ and, since it vanishes only at isolated points, justifies that $f$ is strictly increasing on $[0, +\infty)$.`,
      ),
      pt(
        1,
        r`$x>0$ uchun $f(x)>f(0)=0$ ni oladi.`,
        r`Получает $f(x)>f(0)=0$ при $x>0$.`,
        r`Obtains $f(x)>f(0)=0$ for $x>0$.`,
      ),
      pt(
        1,
        r`$\sin x<x$ degan xulosaga keladi.`,
        r`Делает вывод $\sin x<x$.`,
        r`Concludes $\sin x<x$.`,
      ),
    ],
    modelProof: steps(
      [
        r`$[0; +\infty)$ oraliqda $f(x)=x-\sin x$ funksiyani qaraymiz; $f(0)=0$.`,
        r`$f'(x)=1-\cos x\ge0$, chunki $\cos x\le1$.`,
        r`$f'(x)=0$ faqat alohida $x=2\pi k$ nuqtalarda; hosilasi manfiy bo'lmagan va faqat alohida nuqtalarda nolga aylanadigan uzluksiz funksiya qat'iy o'suvchi, demak $f$ funksiya $[0; +\infty)$ da qat'iy o'sadi.`,
        r`Shuning uchun $x>0$ da $f(x)>f(0)=0$.`,
        r`Demak, $x-\sin x>0$, ya'ni $\sin x<x$.`,
      ],
      [
        r`Рассмотрим функцию $f(x)=x-\sin x$ на промежутке $[0; +\infty)$; $f(0)=0$.`,
        r`$f'(x)=1-\cos x\ge0$, так как $\cos x\le1$.`,
        r`$f'(x)=0$ лишь в отдельных точках $x=2\pi k$; непрерывная функция с неотрицательной производной, обращающейся в нуль лишь в отдельных точках, строго возрастает, значит, $f$ строго возрастает на $[0; +\infty)$.`,
        r`Поэтому при $x>0$ имеем $f(x)>f(0)=0$.`,
        r`Значит, $x-\sin x>0$, то есть $\sin x<x$.`,
      ],
      [
        r`Consider $f(x)=x-\sin x$ on $[0, +\infty)$; $f(0)=0$.`,
        r`$f'(x)=1-\cos x\ge0$, since $\cos x\le1$.`,
        r`$f'(x)=0$ only at the isolated points $x=2\pi k$; a continuous function whose derivative is non-negative and vanishes only at isolated points is strictly increasing, so $f$ is strictly increasing on $[0, +\infty)$.`,
        r`Hence for $x>0$, $f(x)>f(0)=0$.`,
        r`So $x-\sin x>0$, i.e. $\sin x<x$.`,
      ],
    ),
    hints: [
      L(
        r`$f(x)=x-\sin x$ funksiyani tuzing va uning monotonligini tekshiring.`,
        r`Составьте функцию $f(x)=x-\sin x$ и исследуйте её на монотонность.`,
        r`Form $f(x)=x-\sin x$ and study its monotonicity.`,
      ),
      L(
        r`$f'(x)=1-\cos x\ge0$ va $f(0)=0$.`,
        r`$f'(x)=1-\cos x\ge0$ и $f(0)=0$.`,
        r`$f'(x)=1-\cos x\ge0$ and $f(0)=0$.`,
      ),
    ],
  },
];
