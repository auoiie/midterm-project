import { useContext } from 'react';
import { GameContext } from '../contexts/GameContext';

function PlayerStats() {
  const { playerName, hp, inventory, itemData } = useContext(GameContext);

  const maxHp = 100;
  const healthPercentage = (hp / maxHp) * 100; //calculate health bar fill percentage

  return (
    <div className="player-stats">
      <h3>{playerName}'s Stats</h3>

      <div className="hp-display-wrapper">
        <span className="hp-label">HP:</span>
        <div className="health-bar-container">
          <div
            className="health-bar-fill"
            style={{ width: `${healthPercentage}%` }}
          ></div>
          <span className="health-value-overlay">{hp}</span>
        </div>
      </div>

      <h4>Inventory:</h4>
      <div className="inventory-images-container">
        {inventory.length > 0 ? (
          inventory.map((itemKey, index) => {
            const item = itemData[itemKey]; 
            return item ? (
              <img
                key={index}
                src={item.image}
                alt={item.name}
                title={item.name} 
                className="inventory-item-image"
              />
            ):null;
          })
        ) : (
          <p>Empty</p>
        )}
      </div>
    </div>
  );
}

export default PlayerStats;