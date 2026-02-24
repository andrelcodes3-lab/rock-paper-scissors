function getComputerChoice() {
  return Math.floor(Math.random() * 10);
}

function show() {
  let choice = getComputerChoice();
  if (choice < 5) {
    console.log("Rock");
  } else if (choice < 7) {
    console.log("Paper");
  } else {
    console.log("Scissors");
  }
}
