---
title: "Redis: de um serviço de testes aos backups de 26 clientes"
description: "Tokens do GitHub e uma chave de acesso comprometida levaram o invasor a credenciais internas e a cópias de bancos de clientes."
pubDate: 2026-12-17T17:05:00-03:00
sourceName: "Redis"
sourceUrl: "https://redis.io/blog/security-incident-redis-development-systems-122026/"
cover: "https://covers.duarte.top/covers/20261216-redis-invasao-1720.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "supply-chain", "github", "backup", "eua"]
---

**Em uma linha:** backup tem o mesmo dado da produção e precisa do mesmo inventário e do mesmo controle de acesso.

## O que aconteceu
Em 16 de dezembro de 2026, a Redis publicou o relato de um incidente nos seus sistemas de desenvolvimento. Em 13 de dezembro, o invasor acessou um serviço usado para gerenciar resultados de testes e, com uma chave de acesso comprometida, leu credenciais armazenadas. Em 14 de dezembro, usou tokens do GitHub comprometidos para inserir workflows maliciosos em repositórios públicos e internos, que expuseram credenciais em logs e arquivos. O invasor também obteve 8,4 MB de backups de 26 bancos de nível de entrada, adquiridos por serviços de terceiros e guardados em storage gerenciado pela Redis. A empresa revogou os tokens em 14 de dezembro, desativou o GitHub Actions em 208 repositórios até o dia 15, trocou chaves de GitHub Apps e de assinatura de pacotes e diz ter contatado os donos de todos os bancos afetados. Até agora não encontrou adulteração de pacotes ou imagens.

## Por que importa
O acesso aos dados de clientes não veio de produção, e sim de cópias de backup acessíveis com uma chave guardada em um ambiente de desenvolvimento. Pipelines de CI concentram credenciais que alcançam dados reais.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Tokens do GitHub comprometidos e workflows maliciosos | Comunicado da Redis | Alta |
| Backups de clientes lidos com chave de acesso | 8,4 MB de 26 bancos | Alta |
| Integridade de pacotes | Sem adulteração confirmada; revisão em andamento | Média |

## O que fazer nesta semana
1. Inventariar backups com dados de clientes e quem ou o que tem permissão de leitura — dono: DPO e time de nuvem.
2. Revisar credenciais guardadas em CI e serviços de teste, com escopo mínimo e rotação — dono: DevSecOps.
3. Sinal de que funcionou: nenhuma credencial de pipeline consegue ler storage de backup de clientes.
