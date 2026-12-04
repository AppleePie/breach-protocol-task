// Константы игры. Менять их не нужно (кроме доп. задачи).

const CODES = ['1C', 'BD', '55', 'E9', '7A', 'FF'];

// Три уровня. Размер матрицы = matrix.length (матрица квадратная).
// sequences — последовательности, которые нужно собрать в буфере подряд.
// bufferSize — число слотов буфера, timeLimit — время в секундах.
const LEVELS = [
  {
    name: 'Тренировка 2×2',
    bufferSize: 3,
    timeLimit: 20,
    sequences: [
      ['1C', '55'],
      ['55', '1C'],
    ],
    matrix: [
      ['1C', 'BD'],
      ['55', '1C'],
    ],
  },
  {
    name: 'Уровень 3×3',
    bufferSize: 5,
    timeLimit: 25,
    sequences: [
      ['BD', 'E9'],
      ['E9', '55', '1C'],
    ],
    matrix: [
      ['1C', 'BD', '55'],
      ['E9', '1C', 'BD'],
      ['55', 'E9', '1C'],
    ],
  },
  {
    name: 'Финал 5×5',
    bufferSize: 7,
    timeLimit: 30,
    sequences: [
      ['1C', 'BD'],
      ['BD', '55', 'FF'],
      ['55', '1C', 'E9'],
    ],
    matrix: [
      ['1C', '55', 'BD', 'E9', '55'],
      ['7A', '1C', '55', 'FF', 'BD'],
      ['E9', 'BD', '1C', '7A', '55'],
      ['55', 'FF', '7A', 'BD', '1C'],
      ['BD', '1C', 'E9', '55', '7A'],
    ],
  },
];

// Источник матрицы для уровня. В доп. задаче заменяется на generateMatrix().
function getMatrix(level) {
  return level.matrix.map((row) => [...row]);
}
