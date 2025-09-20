import { useContext } from 'react';
import { GameContext } from '../contexts/GameContext';

function Choices() {
  const { currentStoryNode, inventory, makeChoice } = useContext(GameContext);

  if (!currentStoryNode || !currentStoryNode.choices) {
    return null;
  }

  return (
    <div className="choices">
      {currentStoryNode.choices.map((choice, index) => {
        // Check if the player has the required item for this choice.
        const meetsRequirements = choice.requires
          ? inventory.includes(choice.requires)
          : true;

        const shouldHide = choice.hideIf
          ? inventory.includes(choice.hideIf)
          : false;

        if (shouldHide) {
            return null; 
        }

        return (
          <button
            key={index}
            onClick={() => makeChoice(choice)}
            disabled={!meetsRequirements}
            title={!meetsRequirements ? `Requires: ${choice.requires}` : ''}
          >
            {choice.text}
          </button>
        );
      })}
    </div>
  );
}

export default Choices;