import { MOVIES } from '@/data/movies';
import {
  NO_FILTERS,
  computeStats,
  filterMovies,
  formatRuntime,
  listOptions,
  sortMovies,
  type SortOrder,
} from '@/lib/movies';

describe('dados', () => {
  it('tem 24 filmes, sem repetir', () => {
    expect(new Set(MOVIES.map((movie) => movie.id)).size).toBe(24);
    expect(new Set(MOVIES.map((movie) => movie.tmdbId)).size).toBe(24);
  });
});

describe('filterMovies', () => {
  it('filtra por gênero, década e direção', () => {
    const drama = filterMovies(MOVIES, { ...NO_FILTERS, genre: 'Drama' });
    expect(drama.length).toBeGreaterThan(0);
    expect(drama.every((movie) => movie.genres.includes('Drama'))).toBe(true);
    expect(filterMovies(MOVIES, { ...NO_FILTERS, decade: 'Anos 1950' })).toHaveLength(2);
    expect(filterMovies(MOVIES, { ...NO_FILTERS, director: 'Peter Jackson' })).toHaveLength(3);
  });

  it('combina os filtros e devolve lista vazia quando nada atende', () => {
    expect(filterMovies(MOVIES, { ...NO_FILTERS, genre: 'Comédia' })).toEqual([]);
    expect(filterMovies(MOVIES, { ...NO_FILTERS, decade: 'Anos 1950', director: 'Peter Jackson' })).toEqual(
      [],
    );
  });
});

describe('sortMovies', () => {
  it.each<[SortOrder, string]>([
    ['', 'Um Sonho de Liberdade'],
    ['rating-desc', 'Um Sonho de Liberdade'],
    ['title', '12 Homens e uma Sentença'],
    ['year', 'Interestelar'],
    ['runtime', 'Os Sete Samurais'],
  ])('"%s" começa por %s', (order, first) => {
    expect(sortMovies(MOVIES, order)[0].name).toBe(first);
  });

  it('ordena da menor para a maior nota sem alterar a lista original', () => {
    const copy = [...MOVIES];
    const ratings = sortMovies(MOVIES, 'rating-asc').map((movie) => movie.rating);
    expect(ratings).toEqual([...ratings].sort((a, b) => a - b));
    expect(MOVIES).toEqual(copy);
  });
});

describe('estatísticas e opções', () => {
  it('calcula médias', () => {
    const [first, second] = MOVIES;
    expect(computeStats([first, second])).toEqual({
      total: 2,
      averageRating: '9,3',
      averageRuntime: formatRuntime(Math.round((first.runtime + second.runtime) / 2)),
    });
    expect(computeStats([])).toEqual({ total: 0, averageRating: '—', averageRuntime: '—' });
  });

  it('lista as opções em ordem', () => {
    const { decades, genres } = listOptions(MOVIES);
    expect(decades[0]).toBe('Anos 1940');
    expect(genres).toContain('Ficção científica');
  });
});
