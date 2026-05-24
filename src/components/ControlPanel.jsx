import React from 'react';

function ControlPanel({ resetGame, resetScores }) {
  return (
    <div className="controls">
      <button onClick={resetGame}>New Round</button>

      <button onClick={resetScores}>Reset Scores</button>
    </div>
  );
}

export default ControlPanel;
