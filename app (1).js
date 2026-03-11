const WINS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

let board = Array(9).fill(null);
let current = 'X';
let gameOver = false;
let mode = 'pvp';
let scores = { X: 0, O: 0, D: 0 };
let aiThinking = false;

const cells = Array.from(document.querySelectorAll('.cell'));

function setMode(m) {
  mode = m;
  document.getElementById('pvpBtn').classList.toggle('active', m === 'pvp');
  document.getElementById('aiBtn').classList.toggle('active', m === 'ai');
  document.getElementById('oLabel').textContent = m === 'ai' ? 'AI (O)' : 'Player O';
  document.getElementById('xLabel').textContent = m === 'ai' ? 'You (X)' : 'Player X';
  newGame();
}

function cellClick(i) {
  if (gameOver || board[i] || aiThinking) return;
  if (mode === 'ai' && current === 'O') return;
  makeMove(i);
  if (mode === 'ai' && !gameOver && current === 'O') {
    aiThinking = true;
    setBoardDisabled(true);
    showThinking(true);
    setTimeout(() => {
      const best = bestMove();
      showThinking(false);
      aiThinking = false;
      setBoardDisabled(false);
      makeMove(best);
    }, 450);
  }
}

function makeMove(i) {
  board[i] = current;
  const cell = cells[i];
  cell.classList.add(current === 'X' ? 'x-cell' : 'o-cell', 'taken');
  cell.innerHTML = `<span class="cell-mark">${current}</span>`;

  const win = checkWin(board);
  if (win) {
    win.forEach(idx => cells[idx].classList.add('winner-cell'));
    scores[current]++;
    updateScores();
    setStatus(`${current} wins! 🎉`, true);
    gameOver = true;
    setBoardDisabled(true);
    return;
  }
  if (board.every(Boolean)) {
    scores.D++;
    updateScores();
    setStatus("It's a draw!", true);
    gameOver = true;
    return;
  }
  current = current === 'X' ? 'O' : 'X';
  updateTurnHighlight();
  const turnName = mode === 'ai'
    ? (current === 'X' ? "Your turn (X)" : "AI's turn (O)")
    : `${current}'s turn`;
  setStatus(turnName);
}

function checkWin(b) {
  for (const [a, c, d] of WINS) {
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return [a, c, d];
  }
  return null;
}

/* Minimax AI */
function bestMove() {
  let best = -Infinity, move = -1;
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = 'O';
      const score = minimax(board, 0, false);
      board[i] = null;
      if (score > best) { best = score; move = i; }
    }
  }
  return move;
}

function minimax(b, depth, isMax) {
  const w = checkWin(b);
  if (w) return isMax ? -10 + depth : 10 - depth;
  if (b.every(Boolean)) return 0;
  if (isMax) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (!b[i]) { b[i] = 'O'; best = Math.max(best, minimax(b, depth+1, false)); b[i] = null; }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (!b[i]) { b[i] = 'X'; best = Math.min(best, minimax(b, depth+1, true)); b[i] = null; }
    }
    return best;
  }
}

function newGame() {
  board = Array(9).fill(null);
  current = 'X';
  gameOver = false;
  aiThinking = false;
  cells.forEach(c => { c.className = 'cell'; c.innerHTML = ''; });
  updateTurnHighlight();
  const s = mode === 'ai' ? 'Your turn (X)' : "X's turn";
  setStatus(s);
  showThinking(false);
}

function resetScores() {
  scores = { X: 0, O: 0, D: 0 };
  updateScores();
  newGame();
}

function updateScores() {
  document.getElementById('xScore').textContent = scores.X;
  document.getElementById('oScore').textContent = scores.O;
  document.getElementById('drawScore').textContent = scores.D;
}

function updateTurnHighlight() {
  document.getElementById('xCard').classList.toggle('active-turn', current === 'X');
  document.getElementById('oCard').classList.toggle('active-turn', current === 'O');
}

function setStatus(msg, isWin = false) {
  const el = document.getElementById('statusText');
  el.textContent = msg;
  el.className = 'status-text' + (isWin ? ' win' : '');
  el.style.display = 'block';
}

function showThinking(show) {
  document.getElementById('thinkingIndicator').classList.toggle('show', show);
  document.getElementById('statusText').style.display = show ? 'none' : 'block';
}

function setBoardDisabled(disabled) {
  cells.forEach(c => {
    if (!c.classList.contains('taken')) c.classList.toggle('disabled', disabled);
  });
}

updateScores();
updateTurnHighlight();
