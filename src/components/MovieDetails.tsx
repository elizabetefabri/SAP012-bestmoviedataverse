'use client';

import { useEffect, useRef } from 'react';
import { formatRating, formatRuntime, type Movie } from '@/lib/movies';
import { Poster } from './Poster';
import styles from './MovieDetails.module.css';

interface Props {
  movie: Movie;
  poster?: string;
  onClose: () => void;
}

export function MovieDetails({ movie, poster, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  const facts = [
    ['Direção', movie.director],
    ['Elenco', movie.stars],
    ['Ano', movie.year],
    ['Duração', formatRuntime(movie.runtime)],
    ['Nota no IMDb', formatRating(movie.rating)],
    ['Gênero', movie.genres.join(', ')],
  ];

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby="movie-name"
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
    >
      <div className={styles.content}>
        <div className={styles.poster}>
          <Poster movie={movie} url={poster} />
        </div>
        <div className={styles.text}>
          <h3 id="movie-name">{movie.name}</h3>
          <p>{movie.description}</p>
          <dl>
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <button type="button" onClick={() => dialog.current?.close()}>
            Fechar
          </button>
        </div>
      </div>
    </dialog>
  );
}
