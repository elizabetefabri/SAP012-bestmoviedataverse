import { MOVIES } from '@/data/movies';
import { getPosters } from '@/lib/posters';

const [movie] = MOVIES;
const reply = (body: unknown, ok = true) => jest.fn().mockResolvedValue({ ok, json: async () => body });

afterEach(() => jest.restoreAllMocks());

it('não chama o TMDB sem token', async () => {
  global.fetch = jest.fn();
  expect(await getPosters([movie], '')).toEqual({});
  expect(global.fetch).not.toHaveBeenCalled();
});

it('envia o token só no cabeçalho', async () => {
  global.fetch = reply({ poster_path: '/a.jpg', release_date: '1994-09-23' });
  expect(await getPosters([movie], 'segredo')).toEqual({
    [movie.id]: 'https://image.tmdb.org/t/p/w342/a.jpg',
  });
  const [url, options] = jest.mocked(global.fetch).mock.calls[0];
  expect(url).not.toContain('segredo');
  expect(options?.headers).toMatchObject({ Authorization: 'Bearer segredo' });
});

it.each([
  ['outro filme', reply({ poster_path: '/a.jpg', release_date: '2020-01-01' })],
  ['sem pôster', reply({ poster_path: null, release_date: '1994-09-23' })],
  ['erro do TMDB', reply({}, false)],
  ['rede fora do ar', jest.fn().mockRejectedValue(new Error('offline'))],
])('usa a capa com título: %s', async (_case, fetchMock) => {
  global.fetch = fetchMock;
  expect(await getPosters([movie], 'segredo')).toEqual({});
});
