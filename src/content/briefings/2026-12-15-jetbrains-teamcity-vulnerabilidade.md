---
title: "TeamCity: falha sem login (CVE-2026-136858) permite sequestrar agentes de build e entra no KEV"
description: "Um atacante sem credencial assume um agente de build e leva os segredos que passam pelo pipeline."
pubDate: 2026-12-15T08:31:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html"
cover: "https://covers.duarte.top/covers/20261214-jetbrains-teamcity-vulnerabilidade-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "supply-chain", "cicd", "kev", "jetbrains"]
---

**Em uma linha:** um agente de build sequestrado entrega os segredos do pipeline, e esses segredos continuam valendo depois do patch.

## O que aconteceu

A JetBrains divulgou em 3 de dezembro de 2026 a CVE-2026-136858 (CVSS 9,1), falha de autorização (CWE-639) no TeamCity On-Premises. Um atacante sem autenticação que alcance o servidor por HTTP(S) pode se passar por um agente de build já autorizado, interceptar builds, acessar segredos e adulterar resultados e artefatos. A watchTowr relatou tentativas de exploração, com atacantes testando IDs de agentes baixos e comuns; segundo a empresa, a tomada de um agente pode levar duas requisições HTTP.

Em 10 de dezembro, a CISA incluiu a falha no catálogo KEV, com prazo até 13 de dezembro para agências federais. Versões corrigidas: 2026.1.7, 2026.2.3 e 2026.3. Para quem não pode reiniciar o servidor, há um plugin de correção (TeamCity 2021.2 ou superior). O TeamCity Cloud já foi corrigido.

## Por que importa

Servidores de CI concentram credenciais de nuvem, de registros de pacotes e de bancos de dados. Um artefato adulterado também pode levar código do atacante para builds e ambientes que o consomem depois.

## Leitura de risco

| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Personificação de agente sem login | Advisory da JetBrains; CVSS 9,1 | Crítica |
| Roubo de segredos dos builds | JetBrains cita acesso a segredos | Alta |
| Artefatos adulterados na cadeia | JetBrains cita adulteração de artefatos | Alta |
| Exploração ativa | KEV da CISA em 10/12; tentativas vistas pela watchTowr | Alta |

## O que fazer nesta semana

1. Atualizar o TeamCity On-Premises ou aplicar o plugin de correção; restringir /app/agents aos IPs dos agentes esperados — dono: Engenharia de plataforma.
2. Inventariar e girar os segredos usados pelos builds desde a divulgação — dono: Segurança de aplicações.
3. Sinal de que funcionou: nenhum agente registrado fora da lista conhecida e todos os segredos expostos com data de rotação registrada.
