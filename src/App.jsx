import React, { useState } from 'react';
import Board from './components/Board';
import GameStatus from './components/GameStatus';
import ScoreBoard from './components/ScoreBoard';
import ControlPanel from './components/ControlPanel';

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);

  const [scores, setScores] = useState({
    X: 0,
    O: 0,
    draw: 0,
  });

  const winner = calculateWinner(board);

  const isDraw = !winner && board.every((cell) => cell !== null);

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const updatedBoard = [...board];
    updatedBoard[index] = isXTurn ? 'X' : 'O';

    setBoard(updatedBoard);
    setIsXTurn(!isXTurn);

    const gameWinner = calculateWinner(updatedBoard);

    if (gameWinner) {
      setScores((prev) => ({
        ...prev,
        [gameWinner]: prev[gameWinner] + 1,
      }));
    } else if (updatedBoard.every((cell) => cell !== null)) {
      setScores((prev) => ({
        ...prev,
        draw: prev.draw + 1,
      }));
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
  };

  const resetScores = () => {
    setScores({
      X: 0,
      O: 0,
      draw: 0,
    });

    resetGame();
  };

  return (
    <div className="app">
      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>

      <div className="container">
        <h1>Tic Tac Pro</h1>

        <ScoreBoard scores={scores} />

        <GameStatus winner={winner} isDraw={isDraw} isXTurn={isXTurn} />

        <Board board={board} handleClick={handleClick} />

        <ControlPanel resetGame={resetGame} resetScores={resetScores} />
      </div>
    </div>
  );
}

function calculateWinner(board) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let line of lines) {
    const [a, b, c] = line;

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }

  return null;
}

export default App;
