---
title: "Ransomware em um computador remarca três dias de radioterapia na Unicamp"
description: "O Caism restaurou o sistema do acelerador linear com backup, mas a origem do ataque segue em investigação."
pubDate: 2026-12-24T17:02:38-03:00
sourceName: "CBN Campinas"
sourceUrl: "https://cbncampinas.com.br/2026/12/ataque-cibernetico-suspende-temporariamente-radioterapia-no-caism-em-campinas/"
cover: "https://covers.duarte.top/covers/20261224-post-356-1218.jpg"
tipo: incidente
pais: br
tags: ["ransomware", "saude", "brasil"]
---

**Em uma linha:** bastou um computador ligado ao acelerador linear para suspender o tratamento de pacientes com câncer.

## O que aconteceu
O Hospital da Mulher da Unicamp (Caism), em Campinas, identificou no domingo, 20 de dezembro, um ransomware em um dos computadores que integram o sistema de um acelerador linear, aparelho usado em radioterapia. As sessões marcadas entre os dias 21 e 23 foram suspensas e estão sendo reagendadas.

A equipe de TI restaurou o computador com cópias de segurança, e o equipamento voltou a funcionar. A Unicamp afirma que não houve perda de arquivos nem vazamento, e que a mudança no calendário não compromete o planejamento clínico. O número de pacientes afetadas não foi divulgado. A origem do ataque está sob investigação.

## Por que importa
O Caism atende pelo SUS uma região de 42 municípios e cerca de 5 milhões de habitantes, com média histórica de 40 mil sessões de radioterapia por ano. Nesse contexto, um único computador é parte do tratamento.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Computador do acelerador linear | Ransomware confirmado pela Unicamp | Alta |
| Continuidade do tratamento | Sessões de 21 a 23 de dezembro remarcadas | Alta |
| Dados de pacientes | Unicamp diz que não houve vazamento; origem ainda em apuração | Em apuração |

## O que fazer nesta semana
1. Listar os computadores que comandam equipamentos clínicos ou industriais, com dono e sistema operacional — Engenharia clínica e TI.
2. Separar esses equipamentos da rede administrativa e revisar o acesso remoto de fornecedores — Redes e Segurança.
3. Testar a restauração completa de um deles, medindo o tempo até voltar ao uso — TI.
4. Sinal de que funcionou: o tempo de restauração medido cabe no atraso que a área clínica aceita.
