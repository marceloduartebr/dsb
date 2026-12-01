---
title: "Cacti 4HTTP2ROOT: RCE sem login no servidor de monitoramento"
description: "Quatro requisições via conta guest chegam a comandos no servidor que guarda credenciais da rede."
pubDate: 2026-12-01T08:35:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/11/unpatched-cacti-zero-day-enables-rce-in.html"
cover: "https://covers.duarte.top/covers/20261129-cacti-4http2root-vulnerabilidade-1909.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "cacti", "rce", "monitoramento", "patch"]
---

**Em uma linha:** o servidor de monitoramento guarda credenciais de quase toda a rede e raramente entra no inventário de dados sensíveis.

## O que aconteceu
Segundo a The Hacker News, a cadeia 4HTTP2ROOT/4HTTP2SHELL permite execução remota de código sem autenticação no Cacti 1.2.31 quando a conta guest está habilitada (desativada por padrão desde a 0.8.7). O ataque grava texto em uma configuração numérica, transforma isso em injeção SQL de segunda ordem e faz o poller executar um comando gravado no banco. Ainda não há CVE. A equipe do Cacti integrou correções nos ramos 1.2.31, 1.2.x e develop, e a versão 1.2.32 deve trazer o fix oficial.

## Por que importa
O Cacti guarda credenciais e dados de conexão de roteadores, switches e servidores. Comprometê-lo dá visão da rede e permite suprimir alertas.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
|---|---|---|
| RCE pré-autenticação via guest | PoC público, The Hacker News | Alta |
| Credenciais de rede no Cacti | Advisory da watchTowr | Alta |
| Pré-condição: guest habilitado | Desativado por padrão | Média |

## O que fazer nesta semana
1. Verificar se a conta guest está ativa em alguma instância do Cacti e desativá-la — operações de rede.
2. Aplicar os commits de correção ou a 1.2.32 quando sair, e restringir o acesso à interface web — infraestrutura.
3. Sinal de que funcionou: nenhuma instância com guest ativo ou interface exposta fora da rede de gestão.
