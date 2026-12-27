# Como rodar

Precisa do Node 22 e do npm.

```bash
git clone https://github.com/elizabetefabri/SAP012-bestmoviedataverse.git
cd SAP012-bestmoviedataverse
npm install
npm run dev
```

Abra http://localhost:3000. Funciona sem configurar nada: no lugar dos pôsteres, aparece uma capa com o título.

## Pôsteres (opcional)

1. Crie uma conta em https://www.themoviedb.org e abra **Configurações > API**.
2. Copie o **Token de Leitura da API**.
3. No computador, copie `.env.example` para `.env.local` e cole o token em `TMDB_TOKEN`.
4. No GitHub, abra **Settings > Secrets and variables > Actions**, crie o segredo `TMDB_TOKEN` e rode o fluxo **CI** de novo.

O token é usado só ao gerar o site. Ele não vai para o Git nem para o navegador.

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Abre o projeto para desenvolver |
| `npm run lint` | Confere o padrão do código |
| `npm run typecheck` | Confere os tipos |
| `npm test` | Roda os testes |
| `npm run test:coverage` | Roda os testes e exige 80% de cobertura |
| `npm run build` e `npm start` | Gera o site na pasta `out` e abre |

## Publicação

O arquivo `.github/workflows/ci.yml` confere o projeto e publica no GitHub Pages a cada envio para a `main`. Nas configurações do repositório, em **Settings > Pages**, a origem precisa ser **GitHub Actions**.

Endereço: https://elizabetefabri.github.io/SAP012-bestmoviedataverse/
