"use strict";

const number = document.querySelector(".number");
const body = document.querySelector("body");
const again = document.querySelector(".again");
const check = document.querySelector(".check");
const guess = document.querySelector(".guess");
const messageH = document.querySelector(".message");
const score = document.querySelector(".score");
const highscoreElement = document.querySelector(".highscore");

let secretNumber = Math.trunc(Math.random() * 20) + 1;
let currentScore = 20;
let highscore = 0;

console.log(secretNumber);

// Initialize score display
score.textContent = currentScore;
highscoreElement.textContent = highscore;

const displayMessage = function (message) {
  messageH.textContent = message;
};

const resetStyles = function () {
  body.style.backgroundColor = "#222";
  number.style.width = "15rem";
};

const setWinStyles = function () {
  body.style.backgroundColor = "#60b347";
  number.style.width = "30rem";
};

check.addEventListener("click", function () {
  const guessValue = Number(guess.value);
  // console.log(guessValue, typeof guessValue);

  // When there is no input
  if (!guessValue) {
    displayMessage("⛔ No number!");

    // When player wins
  } else if (guessValue === secretNumber) {
    displayMessage("🎉 Correct Number!");
    number.textContent = secretNumber;
    setWinStyles();

    // Update highscore if current score is better
    if (currentScore > highscore) {
      highscore = currentScore;
      highscoreElement.textContent = highscore;
    }

    // When guess is different from secret number
  } else if (guessValue !== secretNumber) {
    if (currentScore > 1) {
      // Display appropriate message
      displayMessage(
        guessValue > secretNumber ? "📈 Too high!" : "📉 Too low!"
      );

      // Decrease score
      currentScore--;
      score.textContent = currentScore;
    } else {
      // Game over
      displayMessage("💥 You lost the game!");
      score.textContent = 0;
      resetStyles();
    }
  }
});

again.addEventListener("click", function () {
  // Reset game variables
  currentScore = 20;
  secretNumber = Math.trunc(Math.random() * 20) + 1;

  console.log(secretNumber); // For debugging

  // Reset display elements
  displayMessage("Start guessing...");
  score.textContent = currentScore;
  number.textContent = "?";
  guess.value = "";

  // Reset styles
  resetStyles();
});
