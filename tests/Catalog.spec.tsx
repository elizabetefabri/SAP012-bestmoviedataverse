import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Catalog } from '@/components/Catalog';
import { MOVIES } from '@/data/movies';

const user = userEvent.setup();
const cards = () => screen.queryAllByRole('listitem');

beforeEach(() => {
  render(<Catalog movies={MOVIES} posters={{ 'the-matrix': 'https://image.tmdb.org/t/p/w342/m.jpg' }} />);
});

it('mantém a ordem escolhida depois de filtrar e limpa tudo', async () => {
  await user.selectOptions(screen.getByLabelText('Ordenar por:'), 'Menor Nota');
  await user.selectOptions(screen.getByLabelText('Filtrar por gênero'), 'Policial');
  const ratings = cards().map((card) =>
    Number(card.textContent?.match(/(\d,\d) \/10/)?.[1].replace(',', '.')),
  );
  expect(ratings.length).toBeLessThan(24);
  expect(ratings).toEqual([...ratings].sort((a, b) => a - b));

  await user.click(screen.getByRole('button', { name: 'Limpar Filtros' }));
  expect(cards()).toHaveLength(24);
  expect(screen.getByRole('status')).toHaveTextContent('24 títulos');
});

it('avisa quando nada combina', async () => {
  await user.selectOptions(screen.getByLabelText('Filtrar por década'), 'Anos 1940');
  expect(screen.getByRole('status')).toHaveTextContent('1 título ·');
  await user.selectOptions(screen.getByLabelText('Filtrar por direção'), 'Peter Jackson');
  expect(screen.getByText('Nenhum filme combina com esses filtros.')).toBeInTheDocument();
});

it('o botão Ver mais abre os detalhes', async () => {
  await user.click(screen.getByRole('button', { name: 'Ver mais sobre Matrix' }));
  const dialog = screen.getByRole('dialog', { name: 'Matrix' });
  expect(within(dialog).getByText('Lana e Lilly Wachowski')).toBeInTheDocument();
  await user.click(within(dialog).getByRole('button', { name: 'Fechar' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
