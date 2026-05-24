import React from 'react';

function ScoreBoard({ scores }) {
  return (
    <div className="score-board">
      <div>
        <span>X</span>
        <h3>{scores.X}</h3>
      </div>

      <div>
        <span>Draw</span>
        <h3>{scores.draw}</h3>
      </div>

      <div>
        <span>O</span>
        <h3>{scores.O}</h3>
      </div>
    </div>
  );
}

export default ScoreBoard;
