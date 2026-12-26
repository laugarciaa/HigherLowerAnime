import { useEffect, useRef, useState } from 'react';
import AnimeCard from './components/AnimeCard';
import HighScores from './components/HighScores';
import { getAnimes } from './services/apiAnime.js';
import { saveHighScore } from './utils/highScoresStorage';
import { shuffle } from './utils/shuffle.js';
import './App.css';

function shufflePages() {
  return shuffle([1]);
}

export default function App() {
  const [gameId, setGameId] = useState(0);

  // Cambiar la key reinicia todos los estados de la partida.
  return <Game key={gameId} onRestart={() => setGameId(gameId + 1)} />;
}

function Game({ onRestart }) {
  const [pages, setPages] = useState(shufflePages);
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
    // Cargar al empezar o cuando queden cinco cartas sin mostrar.
    if (remaining > 5 || loading.current || gameOver || error) return;

    async function loadPage() {
      loading.current = true;
      try {
        const animes = await getAnimes(pages[0]);
        const newDeck = shuffle(animes);

        // Descartar solo las cartas ya usadas al iniciar la petición.
        // Si hubo aciertos durante la espera, conservar ese avance.
        setDeck([...deck.slice(index), ...newDeck]);
        setIndex((current) => current - index);

        const pending = pages.slice(1);
        if (pending.length) {
          setPages(pending);
        } else {
          const cycle = shufflePages();
          // Evitar repetir la última página al empezar otro ciclo.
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
  }, [deck, index, remaining, pages, gameOver, error]);

  function handleGuess(choice) {
    const won =
      choice === 'higher'
        ? nextAnime.score >= currentAnime.score
        : nextAnime.score <= currentAnime.score;

    if (won) {
      setIndex(index + 1);
      setStreak(streak + 1);
    } else {
      saveHighScore(streak);
      setGameOver(true);
    }
  }

  return (
    <div className="container">
      <h1>Higher or Lower: Anime</h1>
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
          <button type="button" onClick={onRestart}>
            Nueva partida
          </button>
          <HighScores />
        </div>
      )}
    </div>
  );
}
