---
title: "Porto de Roterdã confirma roubo de dados de funcionários e deixa em aberto o alcance"
description: "A autoridade do maior porto da Europa diz que clientes não foram afetados, mas não informa quantos funcionários nem quando detectou o ataque."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/port-of-rotterdam-authority-investigates-data-breach-exposing-employee-info/"
cover: "https://covers.duarte.top/covers/20261204-porto-roterda-funcionarios-0727.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "infraestrutura-critica", "gdpr", "europa"]
---

**Em uma linha:** dados corporativos de funcionários de infraestrutura crítica são matéria-prima de phishing direcionado.

## O que aconteceu
A Autoridade do Porto de Roterdã (Havenbedrijf Rotterdam), controlada pelo município de Roterdã e pelo Estado holandês, informou que atacantes acessaram dados pessoais de funcionários em um ciberataque recente, segundo o BleepingComputer (3/12/2026), que cita comunicado da própria autoridade. Foram expostos nomes, cargos, telefones e e-mails corporativos. A empresa diz que protegeu os sistemas logo após a detecção, avisou os afetados, que o tráfego de navios não foi afetado e que não há indícios de acesso a dados de clientes, fornecedores ou outras empresas do porto. Não divulgou a data da detecção, o número de funcionários afetados (a autoridade tem mais de 1.400) nem a autoria.

## Por que importa
O porto é infraestrutura crítica europeia. Um diretório com nome, cargo e contato de quem opera o porto facilita phishing, fraude por voz e engenharia social contra a cadeia de parceiros.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Acesso a sistema com dados de funcionários | Comunicado da autoridade | Média |
| Phishing direcionado a partir do diretório | Inferência a partir dos dados expostos | Média |
| Alcance a dados de clientes | Negado pela autoridade, sem detalhe técnico | A confirmar |

## O que fazer nesta semana
1. Mapear quais sistemas guardam diretório de funcionários e quem mais pode ser alcançado a partir deles — segurança e RH.
2. Avisar parceiros e fornecedores sobre possíveis contatos fraudulentos em nome da empresa — comunicação e compras.
3. Sinal de que funcionou: a empresa consegue provar, com logs e inventário, quais dados o invasor não alcançou.
