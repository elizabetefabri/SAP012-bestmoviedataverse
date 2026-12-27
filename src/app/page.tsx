import Image from 'next/image';
import { Catalog } from '@/components/Catalog';
import { MOVIES } from '@/data/movies';
import { getPosters } from '@/lib/posters';
import { asset } from '@/lib/asset';
import styles from './page.module.css';

export default async function Home() {
  const posters = await getPosters(MOVIES);

  return (
    <>
      <header className={styles.banner}>
        <picture>
          <source media="(max-width: 549px)" srcSet={asset('/img/banner-mobile.webp')} width={552} height={400} />
          <img src={asset('/img/banner.webp')} alt="The Best Movies" width={1920} height={400} fetchPriority="high" />
        </picture>
      </header>
      <main className={styles.main}>
        <h1 className={styles.title}>Principais escolhas</h1>
        <Catalog movies={MOVIES} posters={posters} />
      </main>
      <footer className={styles.footer}>
        <div className={styles.social}>
          <a href="https://github.com/elizabetefabri" aria-label="GitHub da Elizabete">
            <Image src={asset('/img/icon-github.svg')} alt="" width={27} height={28} />
          </a>
          <a href="https://www.linkedin.com/in/elizabetefabri" aria-label="LinkedIn da Elizabete">
            <Image src={asset('/img/icon-linkedin.svg')} alt="" width={27} height={28} />
          </a>
        </div>
        <p>dataverse© 2024 Desenvolvido por Elizabete e Lais</p>
        <div className={styles.tmdb}>
          <a href="https://www.themoviedb.org">
            <Image src={asset('/img/tmdb.svg')} alt="TMDB" width={40} height={40} />
          </a>
          <p lang="en">This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
        </div>
      </footer>
    </>
  );
}
