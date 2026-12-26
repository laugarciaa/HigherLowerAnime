import './HighScores.css';
import { getHighScores, clearHighScores } from '../utils/highScoresStorage';
import { useState } from 'react';
import { DIFFICULTIES } from '../data/difficulties';

export default function HighScores({ difficulty }) {
  const [highScores, setHighScores] = useState(() => getHighScores(difficulty));

  function handleClear() {
    if (confirm('Borrar tu historial?')) {
      clearHighScores(difficulty);
      setHighScores([]);
    }
  }

  return (
    <section className="high-scores">
      <h2>Historial de récords - {DIFFICULTIES[difficulty].label}</h2>
      {highScores.length === 0 ? (
        <p className="high-scores-empty">Aún no hay récords.</p>
      ) : (
        <>
          <ol>
            {highScores.map((item, index) => (
              <li key={item.id}>
                <span className="high-score-rank">#{index + 1}</span>
                <h3>Racha: {item.streak}</h3>
                <p>{item.date}</p>
              </li>
            ))}
          </ol>
          <button type="button" onClick={handleClear}>
            Reiniciar récords
          </button>
        </>
      )}
    </section>
  );
}
