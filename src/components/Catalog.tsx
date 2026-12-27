'use client';

import { useMemo, useState } from 'react';
import {
  NO_FILTERS,
  computeStats,
  filterMovies,
  listOptions,
  sortMovies,
  type Movie,
  type SortOrder,
} from '@/lib/movies';
import type { Posters } from '@/lib/posters';
import { FilterBar } from './FilterBar';
import { MovieCard } from './MovieCard';
import { MovieDetails } from './MovieDetails';
import styles from './Catalog.module.css';

export function Catalog({ movies, posters }: { movies: readonly Movie[]; posters: Posters }) {
  const [filters, setFilters] = useState(NO_FILTERS);
  const [order, setOrder] = useState<SortOrder>('');
  const [selected, setSelected] = useState<Movie | null>(null);

  const options = useMemo(() => listOptions(movies), [movies]);
  const visible = sortMovies(filterMovies(movies, filters), order);
  const stats = computeStats(visible);

  function clear() {
    setFilters(NO_FILTERS);
    setOrder('');
  }

  return (
    <>
      <h2 className={styles.heading}>O que assistir</h2>
      <p className={styles.intro}>Os melhores filmes para você assistir.</p>
      <p className={styles.stats} role="status">
        {stats.total} {stats.total === 1 ? 'título' : 'títulos'} · nota média {stats.averageRating} · duração
        média {stats.averageRuntime}
      </p>
      <FilterBar
        filters={filters}
        order={order}
        options={options}
        onFilter={(change) => setFilters((current) => ({ ...current, ...change }))}
        onOrder={setOrder}
        onClear={clear}
      />
      {visible.length ? (
        <ul className={styles.list}>
          {visible.map((movie, index) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              poster={posters[movie.id]}
              eager={index < 5}
              onOpen={() => setSelected(movie)}
            />
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>Nenhum filme combina com esses filtros.</p>
      )}
      {selected && (
        <MovieDetails movie={selected} poster={posters[selected.id]} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
