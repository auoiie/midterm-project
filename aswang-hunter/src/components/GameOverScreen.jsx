import { useContext } from 'react';
import { GameContext } from '../contexts/GameContext';

function GameOverScreen() {
  const { currentStoryNode, resetGame } = useContext(GameContext);

  return (
    <div className="game-over">
      <h2>GAME OVER!</h2>
      <p>{currentStoryNode?.text}</p>
      <button onClick={resetGame}>Play Again</button>
    </div>
  );
}

export default GameOverScreen;