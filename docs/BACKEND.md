# Backend — Best Movie Dataverse

## Estratégia atual

Dados estáticos em arquivo JavaScript. Pode ser migrado para API externa.

## Persistência

- Projeto com dados estáticos em `src/data/dataset.js`.
- Caso seja necessário banco de dados em produção, recomenda-se:
  - **MongoDB Atlas M0** (gratuito, 512 MB) para documentos JSON.
  - **Supabase** ou **Firebase** para dados relacionais/simples.
  - **JSON Server** para prototipagem rápida.

## Login / Autenticação

- Se necessário, login pode ser simulado com `localStorage` ou `sessionStorage`.
- Em produção, recomenda-se JWT com backend seguro.

## Integração com API

```javascript
// Exemplo de chamada
fetch('https://api.exemplo.com/top filmes')
  .then(res => res.json())
  .then(data => renderizar(data))
```

## Variáveis de ambiente

```bash
API_URL=https://api.exemplo.com
API_KEY=sua_chave
```
