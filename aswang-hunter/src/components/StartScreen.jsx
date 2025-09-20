import { useContext, useState } from 'react';
import { GameContext } from '../contexts/GameContext';

function StartScreen() {
  const { startGame } = useContext(GameContext);
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim(); 

    if (trimmedName) {
      const formattedName = trimmedName.charAt(0).toUpperCase() + trimmedName.slice(1); // for captializing first letter
      startGame(formattedName);
    }
  };

  return (
    <div className="start-screen">
      <h1>Aswang Hunter</h1>
      <p>Do you dare step forth in this mission, brave hunter?</p> 
      <form onSubmit={handleSubmit}>
        <label htmlFor="playerName">If so, what should we call you?</label> 
        <br />
        <input
          type="text"
          id="playerName"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter Your Name"
          required
        />
        <br />
        <button type="submit">Start Hunt</button>
      </form>
    </div>
  );
}

export default StartScreen;