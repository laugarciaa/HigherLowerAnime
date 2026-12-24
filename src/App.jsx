import './App.css';

export default function App() {
  return (
    <div className="container">
      <h1>Higher or Lower: Anime</h1>
      <p>¿Cuál tiene mejor puntaje?</p>

      <div className="duelo">
        <div className="card">
          <h2>Anime 1</h2>
          <p>Puntaje: 8.9</p>
        </div>

        <span className="vs">VS</span>

        <div className="card">
          <h2>Anime 2</h2>
          <p>Puntaje: ???</p>
          <button>Más alto ▲</button>
          <button>Más bajo ▼</button>
        </div>
      </div>
    </div>
  );
}
