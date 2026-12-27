import type { Movie } from './movies';

export type Posters = Readonly<Record<string, string>>;

const API = 'https://api.themoviedb.org/3/movie';
const IMAGES = 'https://image.tmdb.org/t/p/w342';
const ONE_DAY = 60 * 60 * 24;

async function fetchPoster(movie: Movie, token: string): Promise<string | null> {
  try {
    const response = await fetch(`${API}/${movie.tmdbId}?language=pt-BR`, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
      next: { revalidate: ONE_DAY },
    });
    if (!response.ok) return null;
    const data: { poster_path?: string | null; release_date?: string } = await response.json();
    // Confere o ano para nunca mostrar o pôster de outro filme
    const sameMovie = Math.abs(Number(data.release_date?.slice(0, 4)) - movie.year) <= 1;
    return data.poster_path && sameMovie ? `${IMAGES}${data.poster_path}` : null;
  } catch {
    return null;
  }
}

/** Roda só ao gerar o site. Sem token, ou com o TMDB fora do ar, a tela usa a capa com o título. */
export async function getPosters(movies: readonly Movie[], token = process.env.TMDB_TOKEN): Promise<Posters> {
  if (!token) return {};
  const found = await Promise.all(movies.map(async (movie) => [movie.id, await fetchPoster(movie, token)]));
  return Object.fromEntries(found.filter(([, url]) => url));
}
