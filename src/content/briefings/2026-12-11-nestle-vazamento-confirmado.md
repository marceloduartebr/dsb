---
title: "Nestlé confirma acesso a dados, mas ainda não diz quantos foram atingidos"
description: "A empresa passou de investigação a confirmação em três dias, enquanto dois grupos falam em quase 1 milhão de registros."
pubDate: 2026-12-11T12:35:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/nestle-confirms-hackers-accessed-employee-and-consumer-data/"
cover: "https://covers.duarte.top/covers/20261210-nestle-vazamento-confirmado-1449.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "nestle", "entra-id", "europa"]
---

**Em uma linha:** a Nestlé confirmou o acesso a dados de funcionários, consumidores e parceiros, mas a contagem que circula ainda é a dos criminosos.

## O que aconteceu
Em 10 de dezembro, a Nestlé confirmou que invasores acessaram dados de funcionários e de parte de consumidores e parceiros. Três dias antes, a empresa só dizia investigar um possível ataque. Segundo a SecurityWeek, a companhia afirma ter contido o incidente, contratado especialistas externos e iniciado a notificação de autoridades, e diz que vai contatar os afetados quando apropriado. As operações seguem normais.

A Nestlé não informou quantas pessoas foram atingidas, quais dados saíram nem como o invasor entrou, e não citou os grupos que reivindicam o ataque. O Emperador alega 51 GB com cerca de 988 mil registros e pede US$ 80 milhões; o The Cabal diz ter mais de 987 mil registros do diretório Entra ID. A HackRead encontrou registros idênticos nas amostras dos dois, o que sugere uma origem comum.

## Por que importa
O diretório de identidades concentra dados de funcionários, visitantes e parceiros de vários países. Cada grupo de titulares tem um regulador e um prazo diferente. Sem saber quem estava na base e onde mora, a empresa não consegue notificar a tempo.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso a dados de funcionários, consumidores e parceiros | Confirmação da Nestlé (10/12) | Alta |
| Extração do diretório Entra ID | Alegação do The Cabal, não confirmada | Alta |
| Extorsão de US$ 80 milhões | Alegação do Emperador, não confirmada | Média |

## O que fazer nesta semana
1. Listar que dados pessoais o diretório de identidades guarda além de nome e e-mail (documentos, fotos, telefones) — dono: IAM com o DPO.
2. Mapear titulares do diretório por país para saber quais prazos de notificação valem — dono: jurídico/privacidade.
3. Sinal de que funcionou: conseguir responder em um dia "quantas pessoas, quais dados e em que países" para uma base de identidades.
