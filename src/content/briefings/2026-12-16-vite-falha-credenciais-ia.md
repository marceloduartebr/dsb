---
title: "Vite: falha no servidor de desenvolvimento vira porta para roubar credenciais de agentes de IA"
description: "CVE-2026-140097 entrou no KEV e é explorada para levar tokens de Claude Code, Codex e Gemini CLI de máquinas de desenvolvedores."
pubDate: 2026-12-16T08:36:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html"
cover: "https://covers.duarte.top/covers/20261214-vite-falha-credenciais-ia-1231.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "supply-chain", "credenciais", "ia", "kev"]
---

**Em uma linha:** o ambiente de desenvolvimento virou cofre de credenciais, e o atacante já sabe onde cada agente de IA guarda as suas.

## O que aconteceu
A CVE-2026-140097 (CVSS 9,1), falha de escape inadequado no servidor de desenvolvimento do Vite, permite execução remota de código sem login quando o servidor fica acessível pela rede (opção `--host`/`server.host`, proxy reverso ou redirecionamento de porta). As correções saíram em 9 de novembro (versões 6.4.6, 7.3.8, 8.1.7, 8.2.5 e 8.3.7); o identificador CVE foi publicado em 30 de novembro. Segundo a SecurityWeek, a exploração começou antes da publicação do CVE, e a VulnCheck contou atividade vinda de mais de 700 endereços IP. A CISA incluiu a falha no catálogo KEV em 11 de dezembro, com prazo de três dias para órgãos federais.

A Lupovis encontrou um implante instalado em 48 endereços de 39 redes em 20 países. Ele abre um endpoint oculto (`/_sw_rpc`) dentro do próprio servidor, tenta escalar privilégio via sudo sem senha ou socket do Docker, planta chave SSH e coleta credenciais de Claude Code, OpenAI Codex, Gemini CLI e Google Antigravity, além de arquivos `.env`, `~/.aws` e `~/.kube/config`.

## Por que importa
Credenciais de agentes de IA de programação costumam ter acesso a repositórios, nuvens e dados que o desenvolvedor alcança. Elas raramente entram no inventário de segredos da empresa e quase nunca têm rotação definida.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Servidor Vite exposto na rede | CVE-2026-140097 no KEV desde 11/12 | Crítica |
| Roubo de tokens de agentes de IA | Lista de arquivos visados publicada pela Lupovis | Alta |
| Escalada via Docker/sudo | Técnica descrita no implante `/_sw_rpc` | Alta |

## O que fazer nesta semana
1. Atualizar o Vite para uma versão corrigida e proibir `--host` fora de redes isoladas — dono: engenharia de plataforma.
2. Rotacionar tokens de agentes de IA, chaves de nuvem e `.env` de máquinas que expuseram o servidor — dono: segurança de aplicações.
3. Sinal de que funcionou: inventário de quais credenciais de agentes de IA existem, onde ficam e quem as revoga.
