import { useContext } from 'react';
import { GameContext, GameProvider } from './contexts/GameContext';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';

function AppContent() {
  const { gameState, background } = useContext(GameContext);

  return (
    <div
      className="app-container"
      style={{ backgroundImage: `url(${background})` }}
    >
      {gameState === 'start' ? <StartScreen /> : <GameScreen />}
    </div>
  );
}

function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}

export default App;