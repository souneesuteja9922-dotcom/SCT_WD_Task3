let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let mode = 'pvp'; 

const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');

const winningCombos = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function setMode(selectedMode) {
  mode = selectedMode;
  resetGame();
}
function renderBoard() {
  boardElement.innerHTML = '';
  board.forEach((cell, index) => {
    const div = document.createElement('div');
    div.classList.add('cell');
    div.dataset.index = index;
    div.textContent = cell;
    div.addEventListener('click', handleCellClick);
    boardElement.appendChild(div);
  });
}
function handleCellClick(e) {
  const index = e.target.dataset.index;

  if (!gameActive || board[index] !== '') return;

  makeMove(index, currentPlayer);

  if (mode === 'pvc' && gameActive && currentPlayer === 'O') {
    setTimeout(computerMove, 500);
  }
}

function makeMove(index, player) {
  board[index] = player;
  renderBoard();

  if (checkWinner(player)) {
    statusElement.textContent = `${player} Wins!`;
    gameActive = false;
    return;
  }

  if (!board.includes('')) {
    statusElement.textContent = "It's a Draw!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusElement.textContent = `${currentPlayer}'s Turn`;
}
function computerMove() {
  const emptyIndices = board
    .map((cell, idx) => cell === '' ? idx : null)
    .filter(idx => idx !== null);

  if (emptyIndices.length === 0) return;

  const move = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  makeMove(move, 'O');
}
function checkWinner(player) {
  return winningCombos.some(combo => {
    return combo.every(index => board[index] === player);
  });
}

function resetGame() {
  board = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'X';
  gameActive = true;
  statusElement.textContent = "X's Turn";
  renderBoard();
}
renderBoard();
statusElement.textContent = "X's Turn";
