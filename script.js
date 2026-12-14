const enterScreen = document.getElementById("enter-screen");
const coverScreen = document.getElementById("cover-screen");
const guessScreen = document.getElementById("guess-screen");
const choices = document.getElementById("choices");
const result = document.getElementById("result");
const playAgainBtn = document.getElementById("play-again-btn");
const errorMsg = document.getElementById("error");
const scores = document.getElementById("scores");
let playerCount = 1;
let counter = 1;
let playerData = [];
let currName = "";

// Mix up the order of a list (the Fisher-Yates shuffle).
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

document.getElementById("submit-btn").addEventListener("click", () => {
  // .trim() removes spaces at the start and end, so "   " counts as empty.
  const truth1 = document.getElementById("truth1").value.trim();
  const truth2 = document.getElementById("truth2").value.trim();
  const lie = document.getElementById("lie").value.trim();
  playerCount = Number(document.getElementById("player-count").value);
  counter = 1;
  playerData = [];

  if (truth1 === "" || truth2 === "" || lie === "") {
    errorMsg.textContent = "Please fill in all three boxes.";
    return; // Stop here and stay on this screen.
  }
  else if (playerCount <= 0 || !Number.isInteger(playerCount)) {
    errorMsg.textContent = "Please enter at least 1 whole number guesser.";
    return; // Stop here and stay on this screen.
  }
  errorMsg.textContent = "";

  //setting the cover message to say whse turn it is
  const coverMsg = document.getElementById("cover-message");
  coverMsg.textContent = `Pass the device to Player ${counter}`;

  const statements = shuffle([
    { text: truth1, isLie: false },
    { text: truth2, isLie: false },
    { text: lie, isLie: true },
  ]);

  // Show each statement as a button the guesser can click.
  choices.innerHTML = "";
  statements.forEach((statement) => {
    const button = document.createElement("button");
    button.textContent = statement.text;
    button.addEventListener("click", () => {
      playerData.push({name: currName, correct: statement.isLie});
      if (counter < playerCount) {
        counter++;
        coverMsg.textContent = `Pass the device to Player ${counter}`;
        coverScreen.hidden = false;
        guessScreen.hidden = true;
      }
      else {
        const lieStatement = statements.find((s) => s.isLie);
        result.textContent = `The lie was: "${lieStatement.text}"`;
        playerData.forEach((player,index) => {
          const correctStatement = player.correct ? "Correct!" : "Incorrect!";
          const listElement = document.createElement("li");
          listElement.textContent = `Player ${index+1}: ${player.name}: ${correctStatement}`;
          scores.appendChild(listElement);
        });
        // Stop further guesses and mark the lie's button.
        choices.querySelectorAll("button").forEach((b) => (b.disabled = true));
        choices.children[statements.indexOf(lieStatement)].textContent += " ← the lie";

        playAgainBtn.hidden = false;
      }
    });
    choices.appendChild(button);
  });

  // Show the cover screen so the guesser can't see what was typed.
  enterScreen.hidden = true;
  coverScreen.hidden = false;
});

document.getElementById("ready-btn").addEventListener("click", () => {
  currName = document.getElementById("player-name").value.trim();
  if (currName === "") {
    currName = "Anonymous";
  }
  document.getElementById("player-name").value = "";
  coverScreen.hidden = true;
  guessScreen.hidden = false;
});

// Clear everything from the last round and go back to the first screen.
playAgainBtn.addEventListener("click", () => {
  document.getElementById("truth1").value = "";
  document.getElementById("truth2").value = "";
  document.getElementById("lie").value = "";
  document.getElementById("player-name").value = "";
  choices.innerHTML = "";
  scores.innerHTML = "";
  result.textContent = "";
  playAgainBtn.hidden = true;

  guessScreen.hidden = true;
  enterScreen.hidden = false;
});
