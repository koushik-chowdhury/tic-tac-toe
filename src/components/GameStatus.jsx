import React from 'react';

function GameStatus({ winner, isDraw, isXTurn }) {
  return (
    <div className="status">
      {winner ? <h2>{winner} Wins 🎉</h2> : isDraw ? <h2>Draw Game 🤝</h2> : <h2>{isXTurn ? 'X' : 'O'} Turn</h2>}
    </div>
  );
}

export default GameStatus;
