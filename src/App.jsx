import { useState } from 'react';
import AnimeCard from './components/AnimeCard';
import { MOCK_ANIMES } from './data/mockData';
import './App.css';
import { saveHighScore } from './utils/highScoresStorage';
import HighScores from './components/HighScores';

function getRandomAnime(animes, excludeIds = []) {
  const available = animes.filter((anime) => !excludeIds.includes(anime.id));

  if (available.length === 0) {
    return animes[Math.floor(Math.random() * animes.length)];
  }
  const randomIndex = Math.floor(Math.random() * available.length);
  return available[randomIndex];
}

export default function App() {
  const [currentAnime, setCurrentAnime] = useState(() =>
    getRandomAnime(MOCK_ANIMES),
  );

  const [nextAnime, setNextAnime] = useState(() =>
    getRandomAnime(MOCK_ANIMES, [currentAnime.id]),
  );

  const [streak, setStreak] = useState(0);

  const [gameOver, setGameOver] = useState(false);

  function handleGuess(choice) {
    const isHigherOrEqual = nextAnime.score >= currentAnime.score;
    const isLowerOrEqual = nextAnime.score <= currentAnime.score;

    const won =
      (choice === 'higher' && isHigherOrEqual) ||
      (choice === 'lower' && isLowerOrEqual);

    if (won) {
      setStreak((prev) => prev + 1);

      const newCurrent = nextAnime;

      const newNext = getRandomAnime(MOCK_ANIMES, [
        newCurrent.id,
        currentAnime.id,
      ]);

      setCurrentAnime(newCurrent);
      setNextAnime(newNext);
    } else {
      saveHighScore(streak);
      setGameOver(true);
    }
  }

  function handleRestart() {
    const first = getRandomAnime(MOCK_ANIMES);
    const second = getRandomAnime(MOCK_ANIMES, [first.id]);

    setCurrentAnime(first);
    setNextAnime(second);
    setStreak(0);
    setGameOver(false);
  }

  return (
    <div className="container">
      <h1>Higher or Lower: Anime</h1>
      <p>¿Cuál tiene mejor puntaje?</p>
      <p>Racha: {streak}</p>

      <div className="duel">
        <AnimeCard anime={currentAnime} showScore={true} />

        <span className="vs">VS</span>

        <AnimeCard
          anime={nextAnime}
          showScore={gameOver}
          onGuess={handleGuess}
        />
      </div>
      {gameOver && (
        <div className="game-over">
          <p>Perdiste, suerte la próxima!</p>

          <button type="button" onClick={handleRestart}>
            Nueva partida
          </button>

          <HighScores />
        </div>
      )}
    </div>
  );
}
