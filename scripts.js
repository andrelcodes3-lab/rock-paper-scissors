function getComputerChoice() {
  let choice = Math.floor(Math.random() * 3);
  if (choice === 0) {
    return "rock";
  }
  if (choice === 1) {
    return "paper";
  }
  return "scissors";
}

function getHumanChoice() {
  let myChoice = prompt("rock, paper or scissors");
  return myChoice.toLowerCase();
}

let humanScore = 0;
let computerScore = 0;

const res = document.querySelector(".res");
const winner = document.querySelector(".success");
const cScore = document.querySelector(".c-score");
const hScore = document.querySelector(".h-score");

function playRound(humanChoice, computerChoice) {
  console.log(`Computer played ${computerChoice}`);
  console.log(`You played ${humanChoice}`);

  if (humanChoice === "paper") {
    if (computerChoice === "paper") {
      res.textContent = "it's a draw!";
    } else if (computerChoice === "rock") {
      res.textContent = "You win! Paper beats rock";
      humanScore += 1;
    } else {
      res.textContent = "You lose! scissors beats paper";
      computerScore += 1;
    }
  }
  if (humanChoice === "rock") {
    if (computerChoice === "paper") {
      res.textContent = "You lose, paper beats rock";
      computerScore += 1;
    } else if (computerChoice === "rock") {
      res.textContent = "it's a draw! rock draws with rock";
    } else {
      res.textContent = "You win! rock beats scissors";
      humanScore += 1;
    }
  }
  if (humanChoice === "scissors") {
    if (computerChoice === "paper") {
      res.textContent = "You win, scissors beats paper";
      humanScore += 1;
    } else if (computerChoice === "rock") {
      res.textContent = "you lose! rock beats scissors";
      computerScore += 1;
    } else {
      res.textContent = "it's a draw! scissors draws with scissors";
    }
  }
}

function printScore() {
  if (computerScore === 5) {
    res.textContent = "";
    winner.textContent = "Computer Won the game! Resetting the game now!";
    computerScore = 0;
    humanScore = 0;
  } else if (humanScore === 5) {
    res.textContent = "";
    winner.textContent = "Human Won the game! Resetting the game now!";
    humanScore = 0;
    computerScore = 0;
  } else {
    winner.textContent = "";
  }
  cScore.textContent = `Computer: ${computerScore}`;
  hScore.textContent = `Human: ${humanScore}`;
}

const rock = document.querySelector(".rock");
const paper = document.querySelector(".paper");
const scissors = document.querySelector(".scissors");

rock.addEventListener("click", () => {
  playRound("rock", getComputerChoice());
  printScore();
});

paper.addEventListener("click", () => {
  playRound("paper", getComputerChoice());
  printScore();
});

scissors.addEventListener("click", () => {
  playRound("scissors", getComputerChoice());
  printScore();
});
