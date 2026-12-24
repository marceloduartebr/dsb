---
title: "PaperCut avisa de ataques antes da correção e pede servidores fora da internet"
description: "Exploração já ocorre em servidores NG/MF expostos; as versões corrigidas saem em 28 de dezembro, às 20h de Brasília."
pubDate: 2026-12-24T17:02:38-03:00
sourceName: "PaperCut"
sourceUrl: "https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/"
cover: "https://covers.duarte.top/covers/20261224-post-359-1218.jpg"
tipo: vulnerabilidades
pais: global
tags: ["zero-day", "impressao", "edge"]
---

**Em uma linha:** o ataque já existe, a correção tem hora marcada e, até lá, a defesa principal é bloquear o acesso pela internet.

## O que aconteceu
A PaperCut, de software de gestão de impressão, avisou que servidores PaperCut NG e MF acessíveis pela internet estão sendo explorados em ataques direcionados. A empresa fala em ataques complexos, de várias etapas, gerados com IA, e diz ter sido informada por grupos de inteligência e pelo laboratório de pesquisa em segurança da Anthropic.

As versões 26.0.8 e 25.0.15 saem em 28 de dezembro, às 23h UTC (20h de Brasília). O aviso vale também para quem atualizou após o boletim de 10 de dezembro. Segundo o BleepingComputer, as correções não serão levadas à versão 24 ou anteriores.

A fabricante ainda não publicou CVE, pontuação nem detalhes técnicos das falhas.

## Por que importa
A PaperCut considera provável que o ataque tenha sido programado para esta época, de equipes reduzidas. E lembra que correções vêm sendo analisadas e transformadas em ataque por robôs em 24 a 48 horas.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Servidor NG/MF exposto à internet | Exploração direcionada confirmada pela fabricante | Crítica |
| Período sem correção | Até 28 de dezembro, 20h de Brasília | Alta |
| Versão 24 ou anterior | Sem correção prevista, segundo o BleepingComputer | Alta |

## O que fazer nesta semana
1. Bloquear hoje as conexões da internet para o servidor, inclusive por proxy reverso — Redes.
2. Procurar sinais de invasão: administradores desconhecidos, plugins estranhos em `server/lib-ext`, `server.log` ausente ou cortado, reinícios sem explicação — Segurança.
3. Reservar janela e responsável para a noite de 28 de dezembro — TI.
4. Sinal de que funcionou: o servidor não responde de fora da rede e a versão corrigida está instalada em até 24 horas após a liberação.
