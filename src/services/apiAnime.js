export async function getAnimes(page) {
  const res = await fetch(
    `https://jikan.lucashdo.com/v1/top/anime?filter=bypopularity&page=${page}&limit=50`,
  );

  if (!res.ok) throw new Error(`HTTP error ${res.status}`);

  const { data } = await res.json();
  if (!data.length) throw new Error('Página vacía');

  return data.map((anime) => ({
    id: anime.malId,
    title: anime.title,
    image: anime.imageUrl,
    score: anime.score,
    year: anime.aired?.from?.toString().slice(0, 4),
    popularity: anime.members,
  }));
}
