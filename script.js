const shapeSvgs = {
  isosceles: `<svg viewBox="0 0 100 100"><polygon points="50,5 10,90 90,90" fill="#FF6B6B" stroke="#c0392b" stroke-width="3"/><line x1="50" y1="5" x2="50" y2="90" stroke="#c0392b" stroke-width="2" stroke-dasharray="4,3"/></svg>`,
  scalene: `<svg viewBox="0 0 100 100"><polygon points="20,10 85,90 10,85" fill="#4ECDC4" stroke="#2ecc71" stroke-width="3"/></svg>`,
  equilateral: `<svg viewBox="0 0 100 100"><polygon points="50,3 96,90 4,90" fill="#FFE66D" stroke="#f39c12" stroke-width="3"/><line x1="50" y1="3" x2="50" y2="90" stroke="#f39c12" stroke-width="2" stroke-dasharray="4,3"/></svg>`,
  pentagon: `<svg viewBox="0 0 100 100"><polygon points="50,5 92,30 79,80 21,80 8,30" fill="#A29BFE" stroke="#6c5ce7" stroke-width="3"/></svg>`,
  hexagon: `<svg viewBox="0 0 100 100"><polygon points="50,5 87,24 87,66 50,95 13,66 13,24" fill="#74B9FF" stroke="#2980b9" stroke-width="3"/></svg>`,
  rightTriangle: `<svg viewBox="0 0 100 100"><polygon points="10,10 10,90 90,90" fill="#FD79A8" stroke="#e74c3c" stroke-width="3"/><rect x="10" y="78" width="20" height="12" fill="#e74c3c"/><text x="16" y="88" font-size="10" fill="#fff" font-weight="bold">90°</text></svg>`,
  trapezoidScalene: `<svg viewBox="0 0 100 100"><polygon points="20,15 80,15 95,90 5,90" fill="#55EFC4" stroke="#27ae60" stroke-width="3"/></svg>`,
  trapezoidIsosceles: `<svg viewBox="0 0 100 100"><polygon points="20,15 80,15 95,90 5,90" fill="#FAB1A0" stroke="#d35400" stroke-width="3"/><line x1="50" y1="15" x2="50" y2="90" stroke="#d35400" stroke-width="2" stroke-dasharray="4,3"/></svg>`,
  trapezoidRight: `<svg viewBox="0 0 100 100"><polygon points="15,20 60,20 85,85 15,85" fill="#FF9F43" stroke="#e17055" stroke-width="3"/><path d="M15 32 L27 32 L27 20" fill="none" stroke="#fff" stroke-width="2"/><path d="M15 73 L27 73 L27 85" fill="none" stroke="#fff" stroke-width="2"/></svg>`,
  pyramid: `<svg viewBox="0 0 100 100"><polygon points="50,5 95,65 5,65" fill="#E8A87C" stroke="#d35400" stroke-width="3"/><polygon points="5,65 95,65 75,95 25,95" fill="#f5cba7" stroke="#d35400" stroke-width="3"/><line x1="50" y1="5" x2="50" y2="95" stroke="#d35400" stroke-width="2" stroke-dasharray="4,3"/></svg>`,
  rectangle: `<svg viewBox="0 0 100 100"><rect x="15" y="28" width="70" height="46" fill="#FF7675" stroke="#d63031" stroke-width="3"/><path d="M15 40 L27 40 L27 28" fill="none" stroke="#fff" stroke-width="2"/><path d="M85 40 L73 40 L73 28" fill="none" stroke="#fff" stroke-width="2"/><path d="M85 62 L73 62 L73 74" fill="none" stroke="#fff" stroke-width="2"/><path d="M15 62 L27 62 L27 74" fill="none" stroke="#fff" stroke-width="2"/></svg>`,
  quadrilateral: `<svg viewBox="0 0 100 100"><polygon points="18,25 82,18 78,82 22,78" fill="#00CEC9" stroke="#00b894" stroke-width="3"/></svg>`,
  square: `<svg viewBox="0 0 100 100"><rect x="22" y="22" width="56" height="56" fill="#FDCB6E" stroke="#f39c12" stroke-width="3"/></svg>`,
  parallelogram: `<svg viewBox="0 0 100 100"><polygon points="28,22 88,22 72,78 12,78" fill="#6C5CE7" stroke="#341f97" stroke-width="3"/></svg>`,
  rhombus: `<svg viewBox="0 0 100 100"><polygon points="50,8 90,50 50,92 10,50" fill="#FD79A8" stroke="#e84393" stroke-width="3"/></svg>`
};

const cardData = [
  { id: 0, hint: 'Triângulo Isósceles', shapeKey: 'isosceles' },
  { id: 1, hint: 'Triângulo Escaleno', shapeKey: 'scalene' },
  { id: 2, hint: 'Triângulo Equilátero', shapeKey: 'equilateral' },
  { id: 3, hint: 'Possui 5 diagonais', shapeKey: 'pentagon' },
  { id: 4, hint: 'Possui 9 diagonais', shapeKey: 'hexagon' },
  { id: 5, hint: 'Triângulo Retângulo', shapeKey: 'rightTriangle' },
  { id: 6, hint: 'Trapézio Escaleno', shapeKey: 'trapezoidScalene' },
  { id: 7, hint: 'Trapézio Isósceles', shapeKey: 'trapezoidIsosceles' },
  { id: 8, hint: 'Trapézio Retângulo', shapeKey: 'trapezoidRight' },
  { id: 9, hint: 'Pirâmide Quadrangular', shapeKey: 'pyramid' },
  { id: 10, hint: 'Possui 4 ângulos retos e lados opostos de comprimento igual', shapeKey: 'rectangle' },
  { id: 11, hint: 'Polígono que possui 4 lados com qualquer medida', shapeKey: 'quadrilateral' },
  { id: 12, hint: 'Possui 4 lados iguais e 4 ângulos retos', shapeKey: 'square' },
  { id: 13, hint: 'Possui lados opostos paralelos e lados adjacentes com medidas diferentes e ângulos não retos', shapeKey: 'parallelogram' },
  { id: 14, hint: 'Possui 4 lados com medidas iguais e ângulos opostos obtusos', shapeKey: 'rhombus' }
];

let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let currentPlayer = 1;
let scores = [0, 0];
let gameOver = false;
let flipTimer = null;
let pendingReflip = [];

const board = document.getElementById('board');
const score1 = document.getElementById('score1');
const score2 = document.getElementById('score2');
const player1 = document.getElementById('player1');
const player2 = document.getElementById('player2');
const turnIndicator = document.getElementById('turnIndicator');
const modalOverlay = document.getElementById('modalOverlay');
const finalScore1 = document.getElementById('finalScore1');
const finalScore2 = document.getElementById('finalScore2');
const winnerMsg = document.getElementById('winnerMsg');
const restartBtn = document.getElementById('restartBtn');
const playAgainBtn = document.getElementById('playAgainBtn');

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function initGame() {
  matchedPairs = 0;
  currentPlayer = 1;
  scores = [0, 0];
  flippedCards = [];
  gameOver = false;
  if (flipTimer) {
    clearTimeout(flipTimer);
    flipTimer = null;
  }
  pendingReflip = [];
  modalOverlay.classList.remove('show');

  const deck = [];
  cardData.forEach(pair => {
    deck.push({ type: 'hint', pairId: pair.id, text: pair.hint, shapeKey: null });
    deck.push({ type: 'shape', pairId: pair.id, text: null, shapeKey: pair.shapeKey });
  });

  cards = shuffle(deck);
  renderBoard();
  updateUI();
}

function renderBoard() {
  board.innerHTML = '';
  cards.forEach((card, index) => {
    const cardEl = document.createElement('div');
    cardEl.className = 'card';
    cardEl.dataset.index = index;

    const inner = document.createElement('div');
    inner.className = 'card-inner';

    const front = document.createElement('div');
    front.className = 'card-face card-front';

    const back = document.createElement('div');
    back.className = `card-face card-back ${card.type}`;

    if (card.type === 'hint') {
      back.textContent = card.text;
    } else {
      back.innerHTML = shapeSvgs[card.shapeKey];
    }

    inner.appendChild(front);
    inner.appendChild(back);
    cardEl.appendChild(inner);

    cardEl.addEventListener('click', () => handleCardClick(index));
    board.appendChild(cardEl);
  });
}

function handleCardClick(index) {
  if (gameOver) return;
  const cardEl = board.children[index];
  if (cardEl.classList.contains('flipped') || cardEl.classList.contains('matched')) return;

  if (flipTimer) {
    clearTimeout(flipTimer);
    flipTimer = null;
    pendingReflip.forEach(i => board.children[i].classList.remove('flipped'));
    pendingReflip = [];
  }

  cardEl.classList.add('flipped');
  flippedCards.push(index);

  if (flippedCards.length === 2) {
    checkMatch();
  }
}

function checkMatch() {
  const [i1, i2] = flippedCards;
  const c1 = cards[i1];
  const c2 = cards[i2];

  if (c1.pairId === c2.pairId && c1.type !== c2.type) {
    matchFound(i1, i2);
  } else {
    noMatch();
  }
}

function matchFound(i1, i2) {
  const el1 = board.children[i1];
  const el2 = board.children[i2];

  setTimeout(() => {
    el1.classList.add('matched');
    el2.classList.add('matched');
    matchedPairs++;
    scores[currentPlayer - 1]++;
    flippedCards = [];
    updateUI();

    if (matchedPairs === 15) {
      gameOver = true;
      setTimeout(showEndModal, 600);
    }
  }, 350);
}

function noMatch() {
  const nextPlayer = currentPlayer === 1 ? 2 : 1;
  pendingReflip = flippedCards.slice();
  flippedCards = [];
  clearTimeout(flipTimer);
  flipTimer = setTimeout(() => {
    flipTimer = null;
    currentPlayer = nextPlayer;
    pendingReflip.forEach(i => board.children[i].classList.remove('flipped'));
    pendingReflip = [];
    updateUI();
  }, 6000);
}

function updateUI() {
  score1.textContent = scores[0];
  score2.textContent = scores[1];

  player1.classList.toggle('active-turn', currentPlayer === 1);
  player2.classList.toggle('active-turn', currentPlayer === 2);

  turnIndicator.textContent = `Vez da Equipe ${currentPlayer}`;
}

function showEndModal() {
  finalScore1.textContent = scores[0];
  finalScore2.textContent = scores[1];

  if (scores[0] > scores[1]) {
    winnerMsg.textContent = '🏆 Equipe 1 venceu!';
  } else if (scores[1] > scores[0]) {
    winnerMsg.textContent = '🏆 Equipe 2 venceu!';
  } else {
    winnerMsg.textContent = 'Empate!';
  }

  modalOverlay.classList.add('show');
}

restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

initGame();