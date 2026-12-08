---
title: "DoorDash: HIBP confirma 273,9 milhões de e-mails e empresa ainda não diz quantos foram afetados"
description: "Um serviço externo dimensionou o vazamento antes da própria empresa, que só avisou parceiros."
pubDate: 2026-12-08T17:05:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/doordash-hack-allegedly-exposed-274-million-email-addresses/"
cover: "https://covers.duarte.top/covers/20261207-doordash-vazamento-hibp-1815.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "doordash", "eua", "notificacao"]
---

**Em uma linha:** o tamanho do vazamento da DoorDash foi revelado por um serviço de notificação, não pela empresa.

## O que aconteceu
Em 3 de dezembro de 2026, a DoorDash divulgou que atacantes usaram ferramentas de IA para explorar uma falha e acessar nomes, e-mails, telefones, endereços de entrega e pontos de retirada. Em 4 de dezembro, o grupo The Cabal reivindicou o ataque, publicou uma amostra de 6,9 milhões de linhas e diz ter mais de 300 milhões de registros. Em 7 de dezembro, o Have I Been Pwned confirmou 273,9 milhões de e-mails únicos ligados ao incidente, dos quais cerca de 120,5 milhões eram inéditos na sua base. A DoorDash não informou o número de afetados nem comentou a reivindicação; os avisos relatados até agora foram enviados a parceiros, não a clientes.

## Por que importa
Quando um terceiro dimensiona o vazamento antes da empresa, a notificação vira reação. Reguladores e clientes passam a comparar o número público com o silêncio oficial.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Phishing com contexto (nome, telefone, endereço) | Tipos de dado confirmados pela DoorDash | Alta |
| Volume de contas expostas | 273,9 milhões de e-mails verificados pelo HIBP | Alta |
| Notificação incompleta a clientes | Avisos relatados apenas a parceiros | Média |

## O que fazer nesta semana
1. Confirmar quantos registros de cliente existem em cada sistema exposto à internet — dono: time de dados.
2. Ter pronto o modelo de notificação por tipo de titular (cliente, parceiro, entregador) — dono: jurídico e privacidade.
3. Sinal de que funcionou: a empresa consegue dizer o número de afetados em até 72 horas após a detecção.
