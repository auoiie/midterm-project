import { useContext } from 'react';
import { GameContext } from '../contexts/GameContext';

function StoryDisplay() {
  const { currentStoryNode } = useContext(GameContext);

  return (
    <div className="story-display">
      <p className="story-text">{currentStoryNode?.text}</p>
    </div>
  );
}

export default StoryDisplay;