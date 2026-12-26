function getStorageKey(difficulty = 'easy') {
  return `higherLowerHighScores_${difficulty}`;
}

export function getHighScores(difficulty) {
  try {
    const data = localStorage.getItem(getStorageKey(difficulty));
    if (!data) return [];
    return JSON.parse(data);
  } catch (error) {
    console.log(error);
    return [];
  }
}

export function saveHighScore(streak, difficulty) {
  if (streak <= 0) return;

  const highScores = getHighScores(difficulty);

  const newScore = {
    id: Date.now(),
    streak: streak,
    date: new Date().toLocaleDateString(),
  };

  const newHighScores = [...highScores, newScore]
    .sort((a, b) => b.streak - a.streak)
    .slice(0, 10);

  localStorage.setItem(
    getStorageKey(difficulty),
    JSON.stringify(newHighScores),
  );
}

export function clearHighScores(difficulty) {
  localStorage.removeItem(getStorageKey(difficulty));
}
