export type SortOrder = '' | 'rating-desc' | 'rating-asc' | 'title' | 'year' | 'runtime';

export interface Movie {
  id: string;
  tmdbId: number;
  name: string;
  summary: string;
  description: string;
  year: number;
  /** Em minutos */
  runtime: number;
  rating: number;
  director: string;
  stars: string;
  genres: readonly string[];
}

export interface Filters {
  genre: string;
  decade: string;
  director: string;
}

export interface Stats {
  total: number;
  averageRating: string;
  averageRuntime: string;
}

export const NO_FILTERS: Filters = { genre: '', decade: '', director: '' };

const collator = new Intl.Collator('pt-BR', { numeric: true });
const unique = (values: readonly string[]) => [...new Set(values)].sort(collator.compare);

export function getDecade(movie: Movie): string {
  return `Anos ${Math.floor(movie.year / 10) * 10}`;
}

export function listOptions(movies: readonly Movie[]) {
  return {
    genres: unique(movies.flatMap((movie) => movie.genres)),
    decades: unique(movies.map(getDecade)),
    directors: unique(movies.map((movie) => movie.director)),
  };
}

export function filterMovies(movies: readonly Movie[], filters: Filters): Movie[] {
  return movies.filter(
    (movie) =>
      (!filters.genre || movie.genres.includes(filters.genre)) &&
      (!filters.decade || getDecade(movie) === filters.decade) &&
      (!filters.director || movie.director === filters.director),
  );
}

const COMPARE: Record<Exclude<SortOrder, ''>, (a: Movie, b: Movie) => number> = {
  'rating-desc': (a, b) => b.rating - a.rating,
  'rating-asc': (a, b) => a.rating - b.rating,
  title: (a, b) => collator.compare(a.name, b.name),
  year: (a, b) => b.year - a.year,
  runtime: (a, b) => b.runtime - a.runtime,
};

export function sortMovies(movies: readonly Movie[], order: SortOrder): Movie[] {
  return order ? [...movies].sort(COMPARE[order]) : [...movies];
}

export function formatRuntime(minutes: number): string {
  return `${Math.floor(minutes / 60)}h ${minutes % 60}min`;
}

export function formatRating(rating: number): string {
  return rating.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

export function computeStats(movies: readonly Movie[]): Stats {
  const total = movies.length;
  if (!total) return { total, averageRating: '—', averageRuntime: '—' };
  const average = (pick: (movie: Movie) => number) =>
    movies.reduce((sum, movie) => sum + pick(movie), 0) / total;
  return {
    total,
    averageRating: formatRating(average((movie) => movie.rating)),
    averageRuntime: formatRuntime(Math.round(average((movie) => movie.runtime))),
  };
}
