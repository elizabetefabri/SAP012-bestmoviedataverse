# Pseudocódigo

## Exibir

```
visiveis = ordenar(filtrar(filmes, filtros), ordem)
mostrar visiveis e estatisticas(visiveis)
```

O original ordenava a lista guardada e, ao filtrar, recomeçava do zero. Por isso a ordem se perdia. Aqui, a lista sai sempre dos 24 filmes.

## Filtrar

```
FUNCAO filtrar(filmes, filtros):
  RETORNAR filmes ONDE
    (sem gênero escolhido OU gêneros incluem o escolhido) E
    (sem década escolhida OU década igual) E
    (sem direção escolhida OU direção igual)
```

## Ordenar

```
FUNCAO ordenar(filmes, ordem):
  copiar a lista e comparar por nota, título, ano ou duração
```

## Pôsteres, ao gerar o site

```
FUNCAO buscarPosteres(filmes):
  SE não há token: RETORNAR vazio
  PARA CADA filme, ao mesmo tempo:
    buscar no TMDB pelo identificador
    SE deu erro, não há pôster ou o ano é diferente: ignorar
    SENAO: guardar o endereço da imagem
```

Uma falha em um filme não derruba a página: aquele card usa a capa com o título.
