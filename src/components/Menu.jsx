import './Menu.css';
import HighScores from './HighScores';
import { DIFFICULTIES } from '../data/difficulties';
import { useState } from 'react';

export default function Menu({ difficulty, onSelectDifficulty, onPlay }) {
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  return (
    <section className="menu">
      <h1 className="menu-title">HigherLower Anime</h1>
      <div className="menu-difficulties">
        {Object.entries(DIFFICULTIES).map(([key, info]) => (
          <button
            key={key}
            className={difficulty === key ? 'active' : ''}
            type="button"
            onClick={() => onSelectDifficulty(key)}
          >
            {info.label}
          </button>
        ))}
      </div>
      <p className="menu-description">{DIFFICULTIES[difficulty].description}</p>
      <div className="menu-actions">
        <button type="button" className="menu-play" onClick={onPlay}>
          Jugar
        </button>
        <button
          type="button"
          onClick={() => setShowLeaderboard((current) => !current)}
        >
          {showLeaderboard ? 'Ocultar tabla' : 'Tabla de récords'}
        </button>
      </div>
      {showLeaderboard && (
        <HighScores key={difficulty} difficulty={difficulty} />
      )}
    </section>
  );
}
