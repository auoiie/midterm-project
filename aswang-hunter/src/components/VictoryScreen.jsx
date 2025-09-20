import { useContext } from 'react';
import { GameContext } from '../contexts/GameContext';

function VictoryScreen() {
  const { currentStoryNode, resetGame } = useContext(GameContext);

  return (
    <div className="victory-screen">
      <h2>VICTORY!</h2>
      <p>{currentStoryNode?.text}</p>
      <button onClick={resetGame}>Play Again</button>
    </div>
  );
}

export default VictoryScreen;