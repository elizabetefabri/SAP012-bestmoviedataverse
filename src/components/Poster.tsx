import Image from 'next/image';
import type { Movie } from '@/lib/movies';
import styles from './Poster.module.css';

interface Props {
  movie: Movie;
  url?: string;
  eager?: boolean;
}

export function Poster({ movie, url, eager = false }: Props) {
  if (!url) {
    return (
      <div className={styles.cover} aria-hidden="true">
        <span>{movie.name}</span>
        <small>{movie.year}</small>
      </div>
    );
  }
  return (
    <Image
      className={styles.image}
      src={url}
      alt=""
      width={342}
      height={513}
      unoptimized
      loading={eager ? 'eager' : 'lazy'}
    />
  );
}
