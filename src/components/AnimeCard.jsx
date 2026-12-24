import './AnimeCard.css';
export default function AnimeCard({ anime, showScore, onGuess }) {
  return (
    <div className="anime-card">
      <img src={anime.image} alt={anime.title} />
      <h2>{anime.title}</h2>
      <p className="card-year">Año: {anime.year}</p>
      {showScore ? (
        <p className="card-score">Score: {anime.score}</p>
      ) : (
        <>
          <p className="card-score">Score: ???</p>
          <button type="button" onClick={() => onGuess('higher')}>
            Higher
          </button>
          <button type="button" onClick={() => onGuess('lower')}>
            Lower
          </button>
        </>
      )}
    </div>
  );
}
