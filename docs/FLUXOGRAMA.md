# Fluxograma

```mermaid
flowchart TD
    A[O build gera a página] --> B{Tem TMDB_TOKEN?}
    B -->|Sim| C[Busca os pôsteres no TMDB]
    B -->|Não| D[Usa a capa com o título]
    C --> E[Mostra os 24 filmes]
    D --> E
    E --> F{O que a usuária faz?}
    F -->|Filtra ou ordena| G[Recalcula lista, total e médias]
    F -->|Limpar Filtros| E
    F -->|Ver mais| H[Janela com os detalhes]
    G --> I{Sobrou algum?}
    I -->|Sim| J[Mostra os cards]
    I -->|Não| K[Avisa que nenhum combina]
    H --> F
```

## Onde cada passo acontece

| Passo | Arquivo |
| --- | --- |
| Pôsteres, ao gerar o site | `src/lib/posters.ts` |
| Filtros, ordem e médias | `src/lib/movies.ts` |
| Estado da tela | `src/components/Catalog.tsx` |
| Card, capa e detalhes | `MovieCard.tsx`, `Poster.tsx` e `MovieDetails.tsx` |
| Filmes | `src/data/movies.ts` |
