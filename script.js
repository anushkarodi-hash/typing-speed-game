const words = ["code", "gitlab", "developer", "javascript", "game", "keyboard"];

let currentWord = "";
let score = 0;
let time = 10;
let timer;

function getRandomWord() {
  return words[Math.floor(Math.random() * words.length)];
}

function startGame() {
  score = 0;
  time = 10;
  document.getElementById("score").innerText = score;
  document.getElementById("time").innerText = time;

  document.getElementById("input").disabled = false;
  document.getElementById("input").focus();

  nextWord();

  timer = setInterval(() => {
    time--;
    document.getElementById("time").innerText = time;

    if (time === 0) {
      clearInterval(timer);
      alert("Game Over! Score: " + score);
      document.getElementById("input").disabled = true;
    }
  }, 1000);
}

function nextWord() {
  currentWord = getRandomWord();
  document.getElementById("word").innerText = currentWord;
}

document.getElementById("input").addEventListener("input", function () {
  if (this.value === currentWord) {
    score++;
    document.getElementById("score").innerText = score;
    this.value = "";
    nextWord();
  }
});