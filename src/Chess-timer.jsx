import React, { useState, useEffect } from 'react';

function Chesstimer() {
  const INITIAL_TIME = 60;
  const [timeA, setTimeA] = useState(INITIAL_TIME);
  const [timeB, setTimeB] = useState(INITIAL_TIME);
  const [activePlayer, setActivePlayer] = useState(null);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    if (gameOver || !activePlayer) return;

    const interval = setInterval(() => {
      if (activePlayer === 'A') {
        setTimeA((prev) => {
          if (prev <= 1) {
            setGameOver(true);
            return 0;
          }
          return prev - 1;
        });
      } else {
        setTimeB((prev) => {
          if (prev <= 1) {
            setGameOver(true);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [activePlayer, gameOver]);

  const handlePlayerClick = (player) => {
    if (gameOver) return;
    setActivePlayer(player === 'A' ? 'B' : 'A');
  };

  return (
    <div className="chess-container">
      <div className="timer-section">
        <h2>Player A</h2>
        <div className="timer">{timeA}s</div>
        <button onClick={() => handlePlayerClick('A')} disabled={activePlayer !== 'A' && !gameOver}>
          End Turn
        </button>
      </div>
      <div className="timer-section">
        <h2>Player B</h2>
        <div className="timer">{timeB}s</div>
        <button onClick={() => handlePlayerClick('B')} disabled={activePlayer !== 'B' && !gameOver}>
          End Turn
        </button>
      </div>
      {gameOver && (
        <div className="result">
          <h3>Game Over! {timeA === 0 ? 'Player B' : 'Player A'} wins!</h3>
        </div>
      )}
      {!activePlayer && !gameOver && (
        <button onClick={() => setActivePlayer('A')} className="start-btn">
          Start Game
        </button>
      )}
    </div>
  );
}

export default Chesstimer;