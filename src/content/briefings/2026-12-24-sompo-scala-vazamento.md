---
title: "Sompo: o mesmo fornecedor, dois incidentes, 27,57 milhões de registros"
description: "Um sistema de pesquisas guardava apólices, datas de nascimento e respostas livres que podem conter dados de saúde."
pubDate: 2026-12-24T12:33:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/insurance-giant-sompo-warns-of-breach-exposing-276-million-records/"
cover: "https://covers.duarte.top/covers/20261223-post-348-1252.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "terceiros", "seguros", "dados-de-saude", "japao"]
---

**Em uma linha:** uma ferramenta de pesquisa com clientes acumulou dados de seguradora, e o fornecedor teve o segundo incidente em dois meses.

## O que aconteceu
A Sompo Japan informou que até 27,57 milhões de registros podem ter sido expostos após acesso não autorizado, em 4 de dezembro de 2026, aos servidores do "i-entry", sistema de pesquisas operado pela Scala Communications. O primeiro aviso saiu em 7 de dezembro. Segundo a SecurityWeek, os invasores tiveram acesso por cerca de 15 horas.

São 11,62 milhões de registros com nome, contato, data de nascimento e número de apólice, além de outros 4,67 milhões com nome, contato e apólice de segurados e titulares. Há 960 mil respostas em texto livre, que podem incluir informações de saúde, e 9,7 milhões de registros que só identificam alguém se cruzados com a base da Sompo. O número conta registros, não pessoas.

A empresa diz que dados bancários, de cartão e o número nacional de identificação não foram expostos, que seus sistemas internos não foram comprometidos e que não há sinal de publicação ou uso indevido. Em 7 de outubro, a Sompo já havia anunciado um incidente em outro sistema da Scala, o "i-ask".

## Por que importa
A Sompo afirma que pediu reforço de segurança à Scala depois de outubro. O segundo incidente ocorreu mesmo assim. Pedir reforço não reduz o volume guardado no fornecedor, e o campo de texto livre recebe o que o cliente decide escrever, inclusive dado sensível que ninguém planejou coletar.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Servidores do i-entry acessados no fornecedor | Comunicado da Sompo, citado pela imprensa | Alta |
| Respostas livres com possível dado de saúde | Comunicado da Sompo, citado pela imprensa | Alta |
| Segundo incidente na Scala em dois meses | Avisos de 7/10 e de dezembro | Alta |

## O que fazer nesta semana
1. Levantar as ferramentas de pesquisa e formulário operadas por terceiros e o prazo de retenção das respostas — dono: privacidade.
2. Procurar dado sensível em campos de texto livre e apagar o que passou do prazo — dono: dono de cada pesquisa.
3. Sinal de que funcionou: o fornecedor comprova a exclusão, e o volume guardado cai na medição seguinte.
