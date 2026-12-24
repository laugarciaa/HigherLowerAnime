const STORAGE_KEY = 'higherLowerHighScores';

export function getHighScores() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (error) {
    console.log(error);
    return [];
  }
}

export function saveHighScore(streak) {
  if (streak <= 0) return;

  const highScores = getHighScores();

  const newScore = {
    id: Date.now(),
    streak: streak,
    date: new Date().toLocaleDateString(),
  };

  const newHighScores = [...highScores, newScore]
    .sort((a, b) => b.streak - a.streak)
    .slice(0, 10);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(newHighScores));
}

export function clearHighScores() {
  localStorage.removeItem(STORAGE_KEY);
}
