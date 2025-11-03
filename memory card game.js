const board = document.getElementById("game-board");
const movesCounter = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const restartBtn = document.getElementById("restart");

const flipSound = document.getElementById("flip-sound");
const matchSound = document.getElementById("match-sound");
const winSound = document.getElementById("win-sound");

const emojis = ["🍕", "🎈", "🚀", "🐱", "🍎", "🎮", "⚽", "🎵"];
let cards = [...emojis, ...emojis]; // 16 cards
let flipped = [];
let matched = 0;
let moves = 0;
let timer;
let seconds = 0;
let minutes = 0;
let gameStarted = false;

function startTimer() {
  timer = setInterval(() => {
    seconds++;
    if (seconds === 60) {
      minutes++;
      seconds = 0;
    }
    timerDisplay.textContent = `Time: ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
}

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function createBoard() {
  board.innerHTML = "";
  cards = shuffle(cards);
  cards.forEach((emoji) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front">${emoji}</div>
        <div class="card-back"></div>
      </div>`;
    card.addEventListener("click", () => flipCard(card, emoji));
    board.appendChild(card);
  });
}

function flipCard(card, emoji) {
  if (!gameStarted) {
    startTimer();
    gameStarted = true;
  }

  if (
    card.classList.contains("flip") ||
    flipped.length === 2
  ) return;

  flipSound.play();
  card.classList.add("flip");
  flipped.push({ card, emoji });

  if (flipped.length === 2) {
    moves++;
    movesCounter.textContent = `Moves: ${moves}`;
    checkMatch();
  }
}

function checkMatch() {
  const [first, second] = flipped;

  if (first.emoji === second.emoji) {
    matchSound.play();
    matched++;
    flipped = [];

    if (matched === 8) {
      stopTimer();
      setTimeout(() => {
        winSound.play();
        alert(`🎉 You won in ${moves} moves and ${minutes}m ${seconds}s!`);
      }, 500);
    }
  } else {
    setTimeout(() => {
      first.card.classList.remove("flip");
      second.card.classList.remove("flip");
      flipped = [];
    }, 800);
  }
}

restartBtn.addEventListener("click", () => {
  moves = 0;
  matched = 0;
  flipped = [];
  gameStarted = false;
  seconds = 0;
  minutes = 0;
  stopTimer();
  timerDisplay.textContent = "Time: 00:00";
  movesCounter.textContent = "Moves: 0";
  createBoard();
});

createBoard();
