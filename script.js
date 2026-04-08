// ===== GAME STATE =====
let rounds = 0;
let wins = 0;
let losses = 0;
let draws = 0;
let streak = 0;
let history = [];

// Emoji icons for each move
const icons = {
  rock: '✊',
  paper: '✋',
  scissors: '✌️'
};

// What each move beats
const beats = {
  rock: 'scissors',
  paper: 'rock',
  scissors: 'paper'
};

// ===== CPU PICKS A RANDOM MOVE =====
function cpuPick() {
  const moves = ['rock', 'paper', 'scissors'];
  const randomIndex = Math.floor(Math.random() * 3);
  return moves[randomIndex];
}

// ===== MAIN PLAY FUNCTION =====
function play(playerMove) {
  const cpuMove = cpuPick();
  rounds++;

  // Figure out who won
  let outcome;
  if (playerMove === cpuMove) {
    outcome = 'draw';
    draws++;
    streak = 0;
  } else if (beats[playerMove] === cpuMove) {
    outcome = 'win';
    wins++;
    streak++;
  } else {
    outcome = 'loss';
    losses++;
    streak = 0;
  }

  // Update the score numbers on screen
  updateScores();

  // Show the result
  showResult(playerMove, cpuMove, outcome);

  // Update the streak display
  updateStreak();

  // Add this round to history
  history.unshift({ round: rounds, playerMove, cpuMove, outcome });
  renderHistory();
}

// ===== UPDATE SCORE DISPLAY =====
function updateScores() {
  document.getElementById('rounds').textContent = rounds;
  document.getElementById('wins').textContent = wins;
  document.getElementById('losses').textContent = losses;
  document.getElementById('draws').textContent = draws;
}

// ===== SHOW RESULT BOX =====
function showResult(playerMove, cpuMove, outcome) {
  const messages = {
    win: 'You Win!',
    loss: 'You Lose!',
    draw: "It's a Draw!"
  };

  const resultBox = document.getElementById('result-box');
  resultBox.innerHTML = `
    <div class="result-vs">
      <div class="result-player">
        <span class="big-icon">${icons[playerMove]}</span>
        <span class="player-label">You</span>
      </div>
      <span class="vs-text">VS</span>
      <div class="result-player">
        <span class="big-icon">${icons[cpuMove]}</span>
        <span class="player-label">CPU</span>
      </div>
    </div>
    <div class="result-message ${outcome}">${messages[outcome]}</div>
  `;
}

// ===== UPDATE STREAK DISPLAY =====
function updateStreak() {
  const streakBox = document.getElementById('streak-box');
  const streakText = document.getElementById('streak-text');

  if (streak >= 2) {
    streakBox.style.display = 'block';
    streakText.textContent = streak + '-win streak!';
  } else {
    streakBox.style.display = 'none';
  }
}

// ===== RENDER MOVE HISTORY =====
function renderHistory() {
  const historySection = document.getElementById('history-section');
  const historyList = document.getElementById('history-list');

  if (history.length === 0) {
    historySection.style.display = 'none';
    return;
  }

  historySection.style.display = 'block';

  historyList.innerHTML = history.map(function(item) {
    return `
      <li class="history-item">
        <span class="history-round">#${item.round}</span>
        <span class="history-moves">
          You: ${icons[item.playerMove]} ${item.playerMove}
          &nbsp;|&nbsp;
          CPU: ${icons[item.cpuMove]} ${item.cpuMove}
        </span>
        <span class="history-outcome ${item.outcome}">${item.outcome}</span>
      </li>
    `;
  }).join('');
}

// ===== RESET GAME =====
function resetGame() {
  // Reset all numbers
  rounds = 0;
  wins = 0;
  losses = 0;
  draws = 0;
  streak = 0;
  history = [];

  // Reset score display
  updateScores();

  // Reset result box
  document.getElementById('result-box').innerHTML = '<p class="idle">Choose a move to begin!</p>';

  // Hide streak
  document.getElementById('streak-box').style.display = 'none';

  // Hide history
  document.getElementById('history-section').style.display = 'none';
  document.getElementById('history-list').innerHTML = '';
}
