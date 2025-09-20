import { useContext } from 'react';
import { GameContext } from '../contexts/GameContext';
import PlayerStats from './PlayerStats';
import StoryDisplay from './StoryDisplay';
import Choices from './Choices';
import GameOverScreen from './GameOverScreen';
import VictoryScreen from './VictoryScreen';

function GameScreen() {
  const { gameState } = useContext(GameContext);

  if (gameState === 'gameOver') {
    return <GameOverScreen />;
  } //for rendering game over screen
  if (gameState === 'victory') {
    return <VictoryScreen />;
  } //for rendering victory screen

  return (
    <div className="game-layout-container"> 
      <div className="main-story-area">
        <StoryDisplay />
        <Choices /> 
      </div>

      <div className="sidebar-stats-inventory">
        <PlayerStats />
      </div>
    </div>
  );
}

export default GameScreen;