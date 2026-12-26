import { useEffect, useRef, useState } from 'react';
import AnimeCard from './components/AnimeCard';
import HighScores from './components/HighScores';
import { getAnimes } from './services/apiAnime.js';
import { saveHighScore } from './utils/highScoresStorage';
import { shuffle } from './utils/shuffle.js';
import Menu from './components/Menu.jsx';
import { DIFFICULTIES } from './data/difficulties.js';
import './App.css';

function shufflePages(difficulty) {
  return shuffle(
    Array.from({ length: DIFFICULTIES[difficulty].pages }, (_, i) => i + 1),
  );
}

export default function App() {
  const [gameId, setGameId] = useState(0);
  const [difficulty, setDifficulty] = useState('easy');
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <>
      {isPlaying ? (
        <Game
          key={gameId}
          difficulty={difficulty}
          onRestart={() => setGameId(gameId + 1)}
          onBackToMenu={() => setIsPlaying(false)}
        />
      ) : (
        <Menu
          difficulty={difficulty}
          onSelectDifficulty={setDifficulty}
          onPlay={() => setIsPlaying(true)}
        />
      )}
    </>
  );
}

function Game({ difficulty, onRestart, onBackToMenu }) {
  const [pages, setPages] = useState(() => shufflePages(difficulty));
  const [deck, setDeck] = useState([]);
  const [index, setIndex] = useState(0);
  const [streak, setStreak] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [error, setError] = useState(false);
  const loading = useRef(false);

  const currentAnime = deck[index];
  const nextAnime = deck[index + 1];
  const remaining = deck.length - index - 2;

  useEffect(() => {
    if (remaining > 5 || loading.current || gameOver || error) return;

    async function loadPage() {
      loading.current = true;
      try {
        const animes = await getAnimes(pages[0]);
        const newDeck = shuffle(animes);

        setDeck([...deck.slice(index), ...newDeck]);
        setIndex((current) => current - index);

        const pending = pages.slice(1);
        if (pending.length) {
          setPages(pending);
        } else {
          const cycle = shufflePages(difficulty);

          if (cycle[0] === pages[0]) cycle.push(cycle.shift());
          setPages(cycle);
        }
      } catch {
        setError(true);
      } finally {
        loading.current = false;
      }
    }

    loadPage();
  }, [deck, index, remaining, pages, gameOver, error, difficulty]);

  function handleGuess(choice) {
    const won =
      choice === 'higher'
        ? nextAnime.score >= currentAnime.score
        : nextAnime.score <= currentAnime.score;

    if (won) {
      setIndex(index + 1);
      setStreak(streak + 1);
    } else {
      saveHighScore(streak, difficulty);
      setGameOver(true);
    }
  }

  return (
    <div className="container">
      <h1>Modo {DIFFICULTIES[difficulty].label}</h1>
      <p>¿Cuál tiene mejor puntaje?</p>
      <p>Racha: {streak}</p>

      {nextAnime ? (
        <div className="duel">
          <AnimeCard anime={currentAnime} showScore={true} />
          <span className="vs">VS</span>
          <AnimeCard
            anime={nextAnime}
            showScore={gameOver}
            onGuess={handleGuess}
          />
        </div>
      ) : (
        !error && <p role="status">Cargando animes…</p>
      )}

      {error && !gameOver && (
        <div className="game-over">
          <p>No se pudo cargar la página {pages[0]}.</p>
          <button type="button" onClick={() => setError(false)}>
            Reintentar
          </button>
        </div>
      )}

      {gameOver && (
        <div className="game-over">
          <p>¡Perdiste, suerte la próxima!</p>
          <button type="button" onClick={onBackToMenu}>
            Volver al menú
          </button>
          <button type="button" onClick={onRestart}>
            Nueva partida
          </button>
          <HighScores difficulty={difficulty} />
        </div>
      )}
    </div>
  );
}
