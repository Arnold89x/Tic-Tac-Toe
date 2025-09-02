board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let game = true;
let scoreX = 0;
let scoreO = 0;
let draw = 0;

const button1 = document.getElementById("button-1");
const button2 = document.getElementById("button-2");
const button3 = document.getElementById("button-3");
const button4 = document.getElementById("button-4");
const button5 = document.getElementById("button-5");
const button6 = document.getElementById("button-6");
const button7 = document.getElementById("button-7");
const button8 = document.getElementById("button-8");
const button9 = document.getElementById("button-9");

const statusText = document.getElementById("status-text");
const resetStarting = document.getElementById("reset-starting");
const resetGamebutton = document.getElementById("reset-game");

const buttonStatus = document.querySelector(".status-button");
const scorecontainer = document.querySelector(".score");

const scoreXText = document.getElementById("scoreX");
const scoreOText = document.getElementById("scoreO");
const drawText = document.getElementById("draw");

const buttons = [button1, button2, button3, button4, button5, button6, button7, button8, button9];

buttons.forEach((e, i) => {
  e.addEventListener("click", () => {
    if (game) {
      scorecontainer.style.display = "flex"
      scorecontainer.style.animation = "fade-in 1s ease-in-out forwards"
      buttonStatus.style.display = "flex";
      buttonStatus.style.animation = "fade-in 1s ease-in-out forwards"

      if (e.innerText !== "") return;
      e.innerText = currentPlayer;
      board[i] = currentPlayer;

      if (currentPlayer == "X") {
        e.style.backgroundColor = "#5D7B9D";
      } else {
        e.style.backgroundColor = "#7A9E7E";
      }

      let winner = checkWinner();

      if (winner) {
        statusText.innerText = "Ganador :" + currentPlayer;
        game = false;
        changeScore(winner);
      } else {
        changeCurrentPlayer();
        statusText.innerText = ("Turno de: " + currentPlayer);
      }

      if (winner == null && !board.includes("")) {
        statusText.innerText = ("Empate")
        game = false;
        changeScore(winner);
      }

    }
  })
})

resetStarting.addEventListener("click", resetGame);
resetGamebutton.addEventListener("click", resetBoard);

function checkWinner() {
  for (let i = 0; i <= 6; i += 3) {
    if (board[i] && board[i] === board[i + 1] && board[i] === board[i + 2]) {
      return board[i];
    }
  }

  for (let i = 0; i < 3; i++) {
    if (board[i] && board[i] === board[i + 3] && board[i] === board[i + 6])
      return board[i];
  }

  if (board[0] && board[0] === board[4] && board[0] === board[8]) {
    return board[0];
  }

  if (board[2] && board[2] === board[4] && board[2] === board[6]) {
    return board[2];
  }

  return null;
}

function changeScore(winner) {
  if (winner === "X") {
    scoreX++;
    scoreXText.innerText = ("Puntuacion X: " + scoreX);
  } else if (winner === "O") {
    scoreO++;
    scoreOText.innerText = ("Puntuacion O:" + scoreO);
  } else {
    draw++;
    drawText.innerText = ("Empates: " + draw);
  }
}

function changeCurrentPlayer() {
  if (currentPlayer == "X") {
    currentPlayer = "O";
  } else {
    currentPlayer = "X";
  }
}

function resetGame() {
  scoreX = 0;
  scoreO = 0;
  draw = 0;
  scoreXText.innerText = ("Puntuacion X:" + scoreX);
  scoreOText.innerText = ("Puntuacion O:" + scoreO);
  drawText.innerText = ("Empates:" + draw);
  resetBoard();
}

function resetBoard() {
  board = ["", "", "", "", "", "", "", "", ""];
  buttons.forEach(e => {
    e.innerText = "";
    e.style.backgroundColor = "#eeeeee";
  });
  currentPlayer = "X";
  game = true;
  statusText.innerText = "Turno de: X";
}