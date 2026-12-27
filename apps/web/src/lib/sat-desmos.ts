import type { LocalizedText } from './utils';

const T = (uz: string, ru: string, en: string): LocalizedText => ({ uz, ru, en });

export interface DesmosMethod {
  title: LocalizedText;
  /** lines to type into the calculator */
  type: string[];
  /** an exam-style question and its answer */
  question: string;
  answer: string;
  /** what to read off the screen */
  how: LocalizedText;
  careful: LocalizedText;
  skillId: string;
}

/** Ten uses of the exam graphing calculator, in the order in which they are worth learning. */
export const DESMOS_METHODS: DesmosMethod[] = [
  {
    title: T("Bir noma'lumli tenglama", 'Уравнение с одной переменной', 'Equation in one variable'),
    type: ['y=3(x-4)+5', 'y=2x+9'],
    question: 'What is the solution to the equation $3(x - 4) + 5 = 2x + 9$?',
    answer: '16',
    how: T(
      "Chap va o'ng tomonni alohida qatorga yozing. Kesishish nuqtasini bosing: uning $x$ koordinatasi javob.",
      'Запишите левую и правую части в отдельные строки. Нажмите на точку пересечения: её $x$ и есть ответ.',
      'Type each side on its own line. Click the intersection point: its $x$-coordinate is the answer.',
    ),
    careful: T(
      "Oddiy tenglamani qo'lda yechish tezroq. Kesishish ko'rinmasa, ekranni kichraytiring.",
      'Простое уравнение быстрее решить вручную. Если пересечения не видно, уменьшите масштаб.',
      'A simple equation is faster by hand. If you see no intersection, zoom out.',
    ),
    skillId: 'sat-alg-linear-eq-1',
  },
  {
    title: T(
      'Chiziqli tenglamalar sistemasi',
      'Система линейных уравнений',
      'System of linear equations',
    ),
    type: ['2x+3y=12', 'x-y=1'],
    question:
      'The solution to the system $2x + 3y = 12$ and $x - y = 1$ is $(x, y)$. What is the value of $x + y$?',
    answer: '5',
    how: T(
      "Tenglamalarni savolda qanday bo'lsa, shunday yozing: $y$ ni ajratish shart emas. Kesishish nuqtasi $(3, 2)$.",
      'Введите уравнения как в условии: выражать $y$ не нужно. Точка пересечения $(3, 2)$.',
      'Type the equations as they are given: no need to solve for $y$. They meet at $(3, 2)$.',
    ),
    careful: T(
      "So'ralgan narsa ko'pincha $x$ emas, $x + y$ yoki $2x$ bo'ladi. Oxirgi gapni qayta o'qing.",
      'Часто спрашивают не $x$, а $x + y$ или $2x$. Перечитайте последнее предложение.',
      'The question often asks for $x + y$ or $2x$, not $x$. Read the last sentence again.',
    ),
    skillId: 'sat-alg-systems',
  },
  {
    title: T('Yechimlar soni', 'Количество решений', 'Number of solutions'),
    type: ['y=x^2-4x+1', 'y=2x-8'],
    question:
      'In the xy-plane, at how many points do the graphs of $y = x^2 - 4x + 1$ and $y = 2x - 8$ intersect?',
    answer: '1',
    how: T(
      "Ikkala grafikni chizing va umumiy nuqtalarni sanang. Bu yerda to'g'ri chiziq parabolaga $x = 3$ da urinadi.",
      'Постройте оба графика и посчитайте общие точки. Здесь прямая касается параболы при $x = 3$.',
      'Draw both graphs and count the common points. Here the line touches the parabola at $x = 3$.',
    ),
    careful: T(
      "Urinish va juda yaqin ikki kesishish bir xil ko'rinadi. Yaqinlashtiring yoki diskriminantni hisoblang.",
      'Касание и два близких пересечения выглядят одинаково. Приблизьте или посчитайте дискриминант.',
      'Touching and two very close intersections look the same. Zoom in or compute the discriminant.',
    ),
    skillId: 'sat-adv-nonlinear-eq',
  },
  {
    title: T(
      'Parabola uchi va nollari',
      'Вершина и нули параболы',
      'Vertex and zeros of a parabola',
    ),
    type: ['y=-16x^2+96x+10'],
    question:
      'The function $h(t) = -16t^2 + 96t + 10$ gives the height, in feet, of an object $t$ seconds after launch. What is the maximum height, in feet?',
    answer: '154',
    how: T(
      "Grafikni bosing: kulrang nuqtalar uchini va nollarini ko'rsatadi. Uchi $(3, 154)$, balandlik ikkinchi koordinata.",
      'Нажмите на график: серые точки покажут вершину и нули. Вершина $(3, 154)$, высота — вторая координата.',
      'Click the graph: grey points mark the vertex and the zeros. The vertex is $(3, 154)$; the height is the second coordinate.',
    ),
    careful: T(
      "Harf $t$ o'rniga $x$ yozing. Grafik ekrandan chiqib ketsa, $y$ o'qi oralig'ini kattalashtiring.",
      'Вместо $t$ пишите $x$. Если график уходит с экрана, увеличьте диапазон оси $y$.',
      'Type $x$ instead of $t$. If the graph leaves the screen, widen the range of the $y$-axis.',
    ),
    skillId: 'sat-adv-nonlinear-func',
  },
  {
    title: T('Parametr uchun surgich', 'Ползунок для параметра', 'Slider for a constant'),
    type: ['y=x^2+kx+25', 'k=10'],
    question:
      'In the equation $x^2 + kx + 25 = 0$, $k$ is a positive constant. If the equation has exactly one solution, what is the value of $k$?',
    answer: '10',
    how: T(
      "$k$ uchun surgich (slider) qo'shing va uni parabola $x$ o'qiga tekkuncha suring.",
      'Добавьте ползунок для $k$ и двигайте его, пока парабола не коснётся оси $x$.',
      'Add a slider for $k$ and move it until the parabola touches the $x$-axis.',
    ),
    careful: T(
      'Surgich taxminiy qiymat beradi. Topilgan sonni tekshiring: $k^2 - 4 \\cdot 25 = 0$.',
      'Ползунок даёт приближённое значение. Проверьте найденное число: $k^2 - 4 \\cdot 25 = 0$.',
      'A slider gives an approximate value. Check the number you find: $k^2 - 4 \\cdot 25 = 0$.',
    ),
    skillId: 'sat-adv-nonlinear-eq',
  },
  {
    title: T('Teng kuchli ifodalar', 'Равносильные выражения', 'Equivalent expressions'),
    type: ['y=(2x-3)^2-(x^2-9)', 'y=3x^2-12x+18'],
    question: 'Which expression is equivalent to $(2x - 3)^2 - (x^2 - 9)$?',
    answer: '$3x^2 - 12x + 18$',
    how: T(
      'Berilgan ifodani va variantlarni navbat bilan chizing. Grafigi ustma-ust tushgani javob.',
      'Постройте данное выражение и по очереди варианты. Ответ — тот, чей график совпадает.',
      'Graph the given expression, then each option. The answer is the one whose graph coincides.',
    ),
    careful: T(
      "Grafiklar o'xshash bo'lsa, bitta $x$ qiymatida ham solishtiring, masalan, $x = 2$.",
      'Если графики похожи, сравните ещё и значения в одной точке, например при $x = 2$.',
      'If two graphs look alike, also compare the values at one point, for example $x = 2$.',
    ),
    skillId: 'sat-adv-equivalent',
  },
  {
    title: T(
      'Jadvaldan funksiya (regressiya)',
      'Функция по таблице (регрессия)',
      'Function from a table (regression)',
    ),
    type: ['x_1: 1, 3, 6     y_1: 5, 11, 20', 'y_1~mx_1+b'],
    question:
      'For the linear function $f$, $f(1) = 5$, $f(3) = 11$, and $f(6) = 20$. Which equation defines $f$?',
    answer: '$f(x) = 3x + 2$',
    how: T(
      "Jadval qo'shing (+ tugmasi, table), keyin $y_1 \\sim mx_1 + b$ deb yozing. Desmos $m$ va $b$ ni beradi.",
      'Добавьте таблицу (кнопка +, table) и введите $y_1 \\sim mx_1 + b$. Desmos выдаст $m$ и $b$.',
      'Add a table (+ button, table), then type $y_1 \\sim mx_1 + b$. Desmos returns $m$ and $b$.',
    ),
    careful: T(
      "Tenglik emas, to'lqin belgisi (~) yoziladi. Kvadrat funksiya uchun: $y_1 \\sim ax_1^2 + bx_1 + c$.",
      'Нужен знак «тильда» (~), а не равенство. Для квадратичной функции: $y_1 \\sim ax_1^2 + bx_1 + c$.',
      'Use the tilde (~), not the equals sign. For a quadratic function: $y_1 \\sim ax_1^2 + bx_1 + c$.',
    ),
    skillId: 'sat-alg-linear-func',
  },
  {
    title: T("O'rtacha qiymat va mediana", 'Среднее и медиана', 'Mean and median'),
    type: ['mean(4,7,7,10,22)', 'median(4,7,7,10,22)'],
    question: 'For the data set 4, 7, 7, 10, 22, how much greater is the mean than the median?',
    answer: '3',
    how: T(
      "$\\text{mean}$ o'rtacha qiymatni (10), $\\text{median}$ medianani (7) beradi.",
      '$\\text{mean}$ даёт среднее (10), $\\text{median}$ — медиану (7).',
      '$\\text{mean}$ returns 10 and $\\text{median}$ returns 7.',
    ),
    careful: T(
      'Chastota jadvalida har bir qiymatni necha marta uchrasa, shuncha marta yozing.',
      'В таблице частот каждое значение вводите столько раз, сколько оно встречается.',
      'For a frequency table, enter each value as many times as it occurs.',
    ),
    skillId: 'sat-psda-one-var',
  },
  {
    title: T('Tengsizliklar sistemasi', 'Система неравенств', 'System of inequalities'),
    type: ['y>2x-1', 'y<=-x+5', '(0,0)'],
    question: 'Is the point $(0, 0)$ a solution to the system $y > 2x - 1$ and $y \\le -x + 5$?',
    answer: 'Yes',
    how: T(
      "Tengsizliklarni va variantdagi nuqtalarni yozing. Ikki marta bo'yalgan sohadagi nuqta javob.",
      'Введите неравенства и точки из вариантов. Ответ — точка в дважды закрашенной области.',
      'Type the inequalities and the points from the options. The answer lies in the double-shaded region.',
    ),
    careful: T(
      'Punktir chegaradagi nuqta yechim emas, uzluksiz chegaradagisi yechim.',
      'Точка на пунктирной границе не решение, на сплошной — решение.',
      'A point on a dashed boundary is not a solution; on a solid boundary it is.',
    ),
    skillId: 'sat-alg-inequalities',
  },
  {
    title: T(
      'Aylana markazi va radiusi',
      'Центр и радиус окружности',
      'Center and radius of a circle',
    ),
    type: ['x^2+y^2-6x+8y=0'],
    question:
      'The equation $x^2 + y^2 - 6x + 8y = 0$ defines a circle in the xy-plane. What is the radius of the circle?',
    answer: '5',
    how: T(
      "Tenglamani o'zgartirmay yozing. Eng chap nuqta $(-2, -4)$, eng o'ng nuqta $(8, -4)$: diametr 10, markaz $(3, -4)$.",
      'Введите уравнение как есть. Крайняя левая точка $(-2, -4)$, правая $(8, -4)$: диаметр 10, центр $(3, -4)$.',
      'Type the equation as it is. The leftmost point is $(-2, -4)$ and the rightmost is $(8, -4)$: the diameter is 10 and the center is $(3, -4)$.',
    ),
    careful: T(
      "Radius ildizli son bo'lsa, ekrandan aniq o'qib bo'lmaydi: to'la kvadrat ajrating.",
      'Если радиус содержит корень, точно считать с экрана нельзя: выделите полный квадрат.',
      'If the radius contains a root, the screen gives only a decimal: complete the square.',
    ),
    skillId: 'sat-geo-circles',
  },
];

export const DESMOS_SLOW: LocalizedText[] = [
  T(
    'Matnli masala: vaqtning asosiy qismi tenglama tuzishga ketadi, Desmos bunda yordam bermaydi.',
    'Текстовая задача: время уходит на составление уравнения, и Desmos в этом не поможет.',
    'Word problems: the time goes into writing the equation, and Desmos cannot do that for you.',
  ),
  T(
    "Javobi harfli ifoda bo'lgan savollar ($a$, $b$, $k$ orqali ifodalang).",
    'Вопросы, где ответ — выражение с буквами ($a$, $b$, $k$).',
    'Questions whose answer is an expression with letters ($a$, $b$, $k$).',
  ),
  T(
    "Bir-ikki qadamda og'zaki yechiladigan savollar va so'rovnoma xulosalari haqidagi savollar.",
    'Вопросы на один-два устных шага и вопросы о выводах из опроса.',
    'One- or two-step questions you can do in your head, and questions about survey conclusions.',
  ),
  T(
    'Trigonometriya: $\\sin 30^\\circ$ ni hisoblashdan oldin sozlamada Degrees yoqilganini tekshiring.',
    'Тригонометрия: перед вычислением $\\sin 30^\\circ$ проверьте, что в настройках включены Degrees.',
    'Trigonometry: before typing $\\sin 30^\\circ$, check that Degrees is on in the settings.',
  ),
];
