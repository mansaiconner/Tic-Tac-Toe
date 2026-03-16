const game = (function () {
  let turn = 1;
  const board = new Array(9).fill("");
  const mappedBoard = [
    "zero",
    "one",
    "two",
    "three",
    "four",
    "five",
    "six",
    "seven",
    "eight",
  ];

  const header = document.querySelector("header");
  const playersTurn = document.createElement("div");
  const gameBoard = document.querySelector(".grid-container");

  playersTurn.textContent = "Player One's Turn";
  playersTurn.style.color = "red";
  playersTurn.style.fontWeight = "700";

  header.after(playersTurn);

  start = (function start() {
    function getTurn() {
      return turn;
    }

    function setBoard(index, X_or_O) {
      board[index] = X_or_O;
    }

    function isValid(index) {
      if (board[index] === "") {
        return true;
      }
    }
    function nextTurn() {
      if (turn === 1) {
        turn = 2;
      } else {
        turn = 1;
      }
    }

    function checkForWinner() {
      for (let i = 0; i < 9; i = i + 3) {
        const winner = board[i];
        if (winner !== "") {
          for (let j = 1; j < 3; j++) {
            if (winner === board[i + j]) {
              if (j === 2) {
                return { win: true, winner, i, type: "row" };
              }
            } else {
              break;
            }
          }
        }
      }
      for (let i = 0; i < 3; i++) {
        const winner = board[i];
        if (winner !== "") {
          for (let j = 1; j < 3; j++) {
            if (winner === board[i + 3 * j]) {
              if (j === 2) {
                return { win: true, winner, i, type: "column" };
              }
            } else {
              break;
            }
          }
        }
      }

      if (board[0] !== "") {
        if (board[4] === board[0]) {
          if (board[8] === board[4]) {
            return { win: true, winner: 0, i: 0, type: "diagonal" };
          }
        }
      }

      if (board[2] !== "") {
        if (board[4] === board[2]) {
          if (board[4] === board[6]) {
            return { win: true, winner: 2, i: 2, type: "diagonal" };
          }
        }
      }

      return { win: false, winner: "", i: 0, type: "none" };
    }

    function rowWinner(winner) {
      for (let i = 0; i < 3; i++) {
        const square = document.querySelector(`#${mappedBoard[winner.i + i]}`);
        let player = "";
        let color = "";
        nextTurn();
        if (turn === 1) {
          player = "One";
          color = "red";
        } else {
          player = "Two";
          color = "blue";
        }
        playersTurn.textContent = `Player ${player} Wins`;
        playersTurn.style.color = `${color}`;
        square.style.backgroundColor = "rgba(0, 255, 0, 0.807)";
        gameBoard.removeEventListener("click", play);
      }
    }

    function diagonalWinner(winner) {
      if (winner.i === 0) {
        for (let i = 0; i < 9; i = i + 4) {
          const square = document.querySelector(`#${mappedBoard[i]}`);
          let player = "";
          let color = "";
          nextTurn();
          if (turn === 1) {
            player = "One";
            color = "red";
          } else {
            player = "Two";
            color = "blue";
          }
          playersTurn.textContent = `Player ${player} Wins`;
          playersTurn.style.color = `${color}`;
          square.style.backgroundColor = "rgba(0, 255, 0, 0.807)";
          gameBoard.removeEventListener("click", play);
        }
      } else {
        for (let i = 2; i < 7; i = i + 2) {
          const square = document.querySelector(`#${mappedBoard[i]}`);
          let player = "";
          let color = "";
          nextTurn();
          if (turn === 1) {
            player = "One";
            color = "red";
          } else {
            player = "Two";
            color = "blue";
          }
          playersTurn.textContent = `Player ${player} Wins`;
          playersTurn.style.color = `${color}`;
          square.style.backgroundColor = "rgba(0, 255, 0, 0.807)";
          gameBoard.removeEventListener("click", play);
        }
      }
    }

    function columnWinner(winner) {
      for (let i = 0; i < 3; i++) {
        const square = document.querySelector(
          `#${mappedBoard[winner.i + 3 * i]}`,
        );
        let player = "";
        let color = "";
        nextTurn();
        if (turn === 1) {
          player = "One";
          color = "red";
        } else {
          player = "Two";
          color = "blue";
        }
        playersTurn.textContent = `Player ${player} Wins`;
        playersTurn.style.color = `${color}`;
        square.style.backgroundColor = "rgba(0, 255, 0, 0.807)";
        gameBoard.removeEventListener("click", play);
      }
    }
    function reset(event) {
      turn = 1;
      board.fill("");
      playersTurn.textContent = "Player One's Turn";
      playersTurn.style.color = "red";
      const children = gameBoard.children;
      for (const child of children) {
        child.textContent = "";
        child.style.removeProperty("background-color");
      }
      gameBoard.addEventListener("click", play);
    }

    function play(event) {
      const tile = event.target;
      if (tile.classList[0] == "grid-item") {
        if (isValid(mappedBoard.indexOf(tile.id))) {
          const resetButton = document.querySelector("#reset");
          resetButton.addEventListener("click", reset);
          if (getTurn() == 1) {
            tile.textContent = "X";
            tile.style.fontSize = "100";
            tile.style.color = "red";
            setBoard(mappedBoard.indexOf(tile.id), "X");
            nextTurn();
            playersTurn.textContent = "Player Two's Turn";
            playersTurn.style.color = "blue";
            const winner = checkForWinner();
            if (winner.win && winner.type === "row") {
              rowWinner(winner);
            } else if (winner.win && winner.type === "column") {
              columnWinner(winner);
            } else if (winner.win && winner.type === "diagonal") {
              diagonalWinner(winner);
            }
          } else {
            tile.textContent = "0";
            tile.style.fontSize = "100";
            tile.style.color = "blue";
            setBoard(mappedBoard.indexOf(tile.id), "O");
            nextTurn();
            playersTurn.textContent = "Player One's Turn";
            playersTurn.style.color = "red";
            const winner = checkForWinner();
            if (winner.win && winner.type === "row") {
              rowWinner(winner);
            } else if (winner.win && winner.type === "column") {
              columnWinner(winner);
            } else if (winner.win && winner.type === "diagonal") {
              diagonalWinner(winner);
            }
          }
        }
      }
    }

    gameBoard.addEventListener("click", play);
  })();

  return {
    start,
  };
})();

//game.start();
