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

function playRound(humanChoice, computerChoice) {
  console.log(`Computer played ${computerChoice}`);
  console.log(`You played ${humanChoice}`);

  if (humanChoice === "paper") {
    if (computerChoice === "paper") {
      console.log("it's a draw!");
    } else if (computerChoice === "rock") {
      console.log("You win! Paper beats rock");
      humanScore += 1;
    } else {
      console.log(`You lose! scissors beats paper`);
      computerScore += 1;
    }
  }
  if (humanChoice === "rock") {
    if (computerChoice === "paper") {
      console.log("You lose, paper beats rock");
      computerScore += 1;
    } else if (computerChoice === "rock") {
      console.log(`it's a draw! rock draws with rock`);
    } else {
      console.log(`You win! rock beats scissors`);
      humanScore += 1;
    }
  }
  if (humanChoice === "scissors") {
    if (computerChoice === "paper") {
      console.log("You win, scissors beats paper");
      humanScore += 1;
    } else if (computerChoice === "rock") {
      console.log(`you lose! rock beats scissors`);
      computerScore += 1;
    } else {
      console.log(`it's a draw! scissors draws with scissors`);
    }
  }
}

function printScore() {
  console.log(`Your total score: ${humanScore}`);
  console.log(`Computer's total score: ${computerScore}`);
}

// Game play

function playGame() {
  for (let i = 0; i < 5; i++) {
    playRound(getHumanChoice(), getComputerChoice());
  }
  printScore();
}

playGame();
