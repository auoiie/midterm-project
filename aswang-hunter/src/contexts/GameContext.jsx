import { createContext, useState, useEffect, useCallback } from 'react';
import storyData from '../data/story.json'; 
import background from '../assets/background.png'; 

// importing item images
import asinImage from '../assets/salt.png';    
import bawangImage from '../assets/garlic.png'; 
import agimatImage from '../assets/amulet.png'; 

const itemData = {
  Asin: { name: 'Asin (Holy Salt)', image: asinImage },
  Bawang: { name: 'Bawang (Garlic Braid)', image: bawangImage },
  Agimat: { name: 'Agimat (Protective Amulet)', image: agimatImage },
};

//the default game state when starting a new game
const initialGameState = {
  playerName: '',
  hp: 100,
  inventory: [],
  currentStoryNodeId: 'start',
  gameState: 'start', 
};

export const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [playerState, setPlayerState] = useState(() => {
    try {
      const storedState = localStorage.getItem('aswangHunterGame');
      if (storedState) {
        const parsedState = JSON.parse(storedState);
        if (parsedState.hp <= 0 && parsedState.gameState === 'playing') {
            return { ...parsedState, gameState: 'gameOver', currentStoryNodeId: 'gameOver_hp' };
        }
        return parsedState;
      }
    } catch (error) {
      console.error("Failed to load game state from localStorage:", error);
    }
    return initialGameState;
  });

  const { hp, inventory, currentStoryNodeId, gameState } = playerState;
  const currentStoryNode = storyData[currentStoryNodeId];

  useEffect(() => {
    try {
      localStorage.setItem('aswangHunterGame', JSON.stringify(playerState));
    } catch (error) {
      console.error("Failed to save game state to localStorage:", error);
    }
  }, [playerState]);

  const startGame = useCallback((name) => {
    setPlayerState({
      ...initialGameState,
      playerName: name,
      gameState: 'playing',
      currentStoryNodeId: 'start', 
    });
  }, []);

  const resetGame = useCallback(() => {
    setPlayerState(initialGameState);
  }, []);
    //handles inventory, hp, game state transitions, and story node updates
  const makeChoice = useCallback((choice) => {
    setPlayerState(prevState => {
      let newHp = prevState.hp;
      let newInventory = [...prevState.inventory];
      let nextNodeId = choice.to;
      let newGameState = prevState.gameState;

      const nextNode = storyData[nextNodeId];
      if (nextNode && nextNode.onArrive) {
        if (nextNode.onArrive.addItem) {
          newInventory = [...newInventory, nextNode.onArrive.addItem];
        }
        if (nextNode.onArrive.takeDamage) {
          newHp -= nextNode.onArrive.takeDamage;
        }
      }

      if (newHp <= 0) {
        newGameState = 'gameOver';
        nextNodeId = 'gameOver_hp'; 
      } else if (nextNode && nextNode.isEnding) {
        newGameState = (nextNodeId === 'goodEnding') ? 'victory' : 'gameOver';
      }

      return {
        ...prevState,
        hp: newHp,
        inventory: newInventory,
        currentStoryNodeId: nextNodeId,
        gameState: newGameState,
      };
    });
  }, []);

  const contextValue = {
    ...playerState,
    currentStoryNode,
    startGame,
    makeChoice,
    resetGame,
    background, 
    itemData,
  };

  return (
    <GameContext.Provider value={contextValue}>
      {children}
    </GameContext.Provider>
  );
};