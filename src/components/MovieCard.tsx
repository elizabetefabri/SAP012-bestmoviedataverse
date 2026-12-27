import Image from 'next/image';
import { formatRating, formatRuntime, type Movie } from '@/lib/movies';
import { asset } from '@/lib/asset';
import { Poster } from './Poster';
import styles from './MovieCard.module.css';

interface Props {
  movie: Movie;
  poster?: string;
  eager: boolean;
  onOpen: () => void;
}

export function MovieCard({ movie, poster, eager, onOpen }: Props) {
  return (
    <li className={styles.card} itemScope itemType="https://schema.org/Movie">
      <Poster movie={movie} url={poster} eager={eager} />
      <p className={styles.rating}>
        {formatRating(movie.rating)} /10
        <Image src={asset('/img/icon-star.svg')} alt="" width={20} height={20} />
      </p>
      <h3 className={styles.name} itemProp="name">
        {movie.name}
      </h3>
      <p className={styles.year}>
        {movie.year} - {formatRuntime(movie.runtime)}
      </p>
      <p className={styles.summary} itemProp="description">
        {movie.summary}
      </p>
      <p className={styles.genres} itemProp="genre">
        {movie.genres.join(', ')}
      </p>
      <button
        type="button"
        className={styles.more}
        aria-haspopup="dialog"
        aria-label={`Ver mais sobre ${movie.name}`}
        onClick={onOpen}
      >
        Ver mais
      </button>
    </li>
  );
}
