# Best Movie Dataverse

Os 24 filmes mais bem avaliados: filtre por gênero, década ou direção, ordene e leia os detalhes de cada um.

**No ar:** https://elizabetefabri.github.io/SAP012-bestmoviedataverse/

![Catálogo de filmes com filtros e cards](docs/tela.png)

## Sobre

Fiz a primeira versão no bootcamp da Laboratória, com a Lais, em JavaScript puro. Esta é a versão nova em Next.js, com o mesmo visual.

| Antes | Agora |
| --- | --- |
| O botão Ver mais não fazia nada | Abre sinopse, elenco e direção |
| Filtrar depois de ordenar perdia a ordem | A ordem é mantida |
| Pôsteres copiados do IMDb | Capa com o título, ou pôster do TMDB com o crédito exigido |
| Ícones do rodapé levavam à página inicial das redes | Levam aos meus perfis |

## Funcionalidades

- Cards com nota, ano e resumo de 24 filmes
- Filtros por gênero, década e direção
- Ordenação por nota, título, ano ou duração
- Total, nota média e duração média da lista filtrada
- Janela com sinopse, elenco e direção

## Dados

Os filmes estão em `src/data/movies.ts`. Os pôsteres são opcionais: com um token do TMDB, entram quando o site é gerado; sem ele, cada filme usa uma capa com o título.

## Tecnologias

Next.js 16, React 19, TypeScript, CSS Modules, API do TMDB (opcional), Jest, Testing Library, GitHub Actions e GitHub Pages.

## Como rodar

Precisa do Node 22 e do npm.

```bash
git clone https://github.com/elizabetefabri/SAP012-bestmoviedataverse.git
cd SAP012-bestmoviedataverse
npm install
npm run dev
```

Abra http://localhost:3000. Os outros comandos estão em [docs/SETUP.md](docs/SETUP.md).

## Estrutura

```txt
src/
├── app/          # páginas, layout e estilos globais
├── components/   # partes da tela
├── data/         # dados do projeto
├── lib/          # regras, sem tela
└── styles/       # grid padrão
public/           # imagens
tests/            # testes das regras e das telas
docs/             # documentação
```

## Testes

```bash
npm test
npm run test:coverage   # exige 80% de cobertura
```

## Publicação

Cada envio para a `main` passa por lint, tipos, testes e build no GitHub Actions. Se tudo passar, o site é publicado no GitHub Pages.

## Decisões

- **Token fora do navegador.** Ele só é usado ao gerar o site; a página recebe apenas o endereço das imagens.
- **O ano é conferido.** Se o TMDB devolver um filme de outro ano, o pôster é ignorado.
- **Sem token, a página continua funcionando**, com uma capa feita em CSS.
- **Grid de 6, 10 e 30 colunas**, com conteúdo de até 1440px, igual ao do meu portfólio.

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [Arquitetura](docs/ARQUITETURA.md) | Stack, pastas e regras comuns |
| [Fluxograma](docs/FLUXOGRAMA.md) | A ordem dos passos e o arquivo de cada um |
| [Pseudocódigo](docs/PSEUDOCODIGO.md) | As regras de cada função |
| [Critérios](docs/CRITERIOS.md) | O que precisa funcionar |
| [Backend](docs/BACKEND.md) | De onde vêm os dados |
| [Como rodar](docs/SETUP.md) | Comandos, variáveis e publicação |
| [Melhorias](docs/MELHORIAS.md) | Ideias para depois |

## Outros projetos Dataverse

[Text](https://github.com/elizabetefabri/SAP012-textdataverse) · [Trivia](https://github.com/elizabetefabri/SAP012-triviadataverse) · [Coffee](https://github.com/elizabetefabri/SAP012-coffeedataverse) · [Movie](https://github.com/elizabetefabri/SAP012-moviedataverse) · [Chat](https://github.com/elizabetefabri/SAP012-chatdataverse) · [Burger](https://github.com/elizabetefabri/SAP012-burgerdataverse) · [Burger Mock](https://github.com/elizabetefabri/SAP012-burgermockdataverse)

## Créditos

This product uses the TMDB API but is not endorsed or certified by TMDB.

## Autoras

Elizabete Fabri e Lais no projeto original. Versão em Next.js por Elizabete Fabri · [Portfólio](https://elizabetesousafabri.com.br) · [LinkedIn](https://www.linkedin.com/in/elizabetefabri)
