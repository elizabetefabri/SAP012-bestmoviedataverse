import type { Filters, SortOrder } from '@/lib/movies';
import styles from './FilterBar.module.css';

interface Props {
  filters: Filters;
  order: SortOrder;
  options: { genres: string[]; decades: string[]; directors: string[] };
  onFilter: (change: Partial<Filters>) => void;
  onOrder: (order: SortOrder) => void;
  onClear: () => void;
}

export function FilterBar({ filters, order, options, onFilter, onOrder, onClear }: Props) {
  const selects = [
    { key: 'genre', label: 'Gênero', values: options.genres },
    { key: 'decade', label: 'Década', values: options.decades },
    { key: 'director', label: 'Direção', values: options.directors },
  ] as const;

  return (
    <div className={styles.bar}>
      <span>Filtrar por:</span>
      {selects.map(({ key, label, values }) => (
        <select
          key={key}
          aria-label={`Filtrar por ${label.toLowerCase()}`}
          value={filters[key]}
          onChange={(event) => onFilter({ [key]: event.target.value })}
        >
          <option value="">{label}</option>
          {values.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      ))}
      <label htmlFor="order">Ordenar por:</label>
      <select id="order" value={order} onChange={(event) => onOrder(event.target.value as SortOrder)}>
        <option value="">Ordenação</option>
        <option value="rating-desc">Maior Nota</option>
        <option value="rating-asc">Menor Nota</option>
        <option value="title">Título</option>
        <option value="year">Mais recente</option>
        <option value="runtime">Mais longo</option>
      </select>
      <button type="button" onClick={onClear}>
        Limpar Filtros
      </button>
    </div>
  );
}
