const circle = document.getElementById("circle");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const gameOverScreen = document.getElementById("game-over");
const finalScore = document.getElementById("final-score");

let score = 0;
let timeLeft = 30;
let gameInterval;
let timerInterval;

function getRandomPosition() {
  const container = document.querySelector(".game-container");
  const maxX = container.clientWidth - 50;
  const maxY = container.clientHeight - 50;

  const x = Math.floor(Math.random() * maxX);
  const y = Math.floor(Math.random() * maxY);

  return { x, y };
}

function moveCircle() {
  const pos = getRandomPosition();
  circle.style.left = `${pos.x}px`;
  circle.style.top = `${pos.y}px`;
}

circle.addEventListener("click", () => {
  score++;
  scoreDisplay.textContent = score;
  moveCircle();
});

function startGame() {
  score = 0;
  timeLeft = 30;
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  gameOverScreen.classList.add("hidden");
  circle.style.display = "block";
  moveCircle();

  timerInterval = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(timerInterval);
  circle.style.display = "none";
  finalScore.textContent = score;
  gameOverScreen.classList.remove("hidden");
}

// Auto start the game on load
window.onload = startGame;
