---
title: "Ataques a sistemas de seguro-desemprego atingem ao menos 17 estados dos EUA"
description: "Sete estados tiraram portais do ar enquanto cresciam pedidos em nome de mortos e trocas de dados bancários de beneficiários."
pubDate: 2026-12-11T12:35:00-03:00
sourceName: "SecurityWeek (Associated Press)"
sourceUrl: "https://www.securityweek.com/ai-attacks-hit-at-least-17-states-unemployment-systems-and-7-take-portals-offline-ap-source-says/"
cover: "https://covers.duarte.top/covers/20261210-eua-seguro-desemprego-ataque-1449.jpg"
tipo: incidente
pais: us
tags: ["fraude", "setor-publico", "ia", "eua"]
---

**Em uma linha:** tirar o portal do ar contém o ataque, mas não diz quais cadastros foram adulterados.

## O que aconteceu
Segundo um funcionário do governo ouvido pela Associated Press, ataques contra sistemas de seguro-desemprego atingiram ao menos 17 estados dos EUA em seis dias, a partir de uma sexta-feira, e pelo menos sete tiraram seus portais do ar. Na quarta-feira (9), a AP encontrou portais fora do ar em ao menos nove estados: Kansas, Maryland, Missouri, Nova Jersey, Pensilvânia, Carolina do Sul, Dakota do Sul, Texas e Wisconsin; a agência ressalva que não está claro se todas as quedas têm relação com os ataques. Texas e Maryland confirmaram incidentes, segundo o BleepingComputer.

A fonte relatou picos de pedidos em nome de pessoas mortas e um número incomum de trocas de e-mail e de dados bancários de beneficiários. Wisconsin disse ter tirado o portal do ar para proteger as informações dos requerentes. O Departamento do Trabalho foi informado em reunião com os estados. A fonte descreve os ataques como feitos com IA, sem detalhar como.

## Por que importa
O dano está em cadastros alterados que parecem legítimos. Para reverter pagamentos indevidos, o órgão precisa saber, registro a registro, o que mudou, quando e por qual sessão.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Alteração de e-mail e dados bancários de beneficiários | Relato de fonte à AP | Alta |
| Pedidos fraudulentos em nome de pessoas mortas | Relato de fonte à AP | Alta |
| Automação em escala (descrita como IA) | Fonte à AP, sem detalhe técnico | Média |

## O que fazer nesta semana
1. Ativar alerta para trocas de dado bancário e e-mail na mesma sessão ou em sequência curta — dono: antifraude.
2. Guardar o valor anterior de cada campo sensível alterado, com data e origem — dono: engenharia de dados.
3. Sinal de que funcionou: listar em uma hora todos os cadastros com dado bancário alterado nas últimas 72 horas.
