---
title: "Mitel confirma exploração de oito falhas no MiCollab, uma com CVSS 9,9"
description: "Atacantes já usam o componente de conferência para colher credenciais de domínio, e a correção exige hardening que para o serviço."
pubDate: 2026-12-21T08:35:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/hackers-exploit-eight-mitel-micollab.html"
cover: "https://covers.duarte.top/covers/20261218-mitel-micollab-falhas-exploradas-1826.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "voip", "mitel", "exploracao-ativa"]
---

**Em uma linha:** o servidor de comunicação virou porta de entrada para credenciais de domínio, e quase ninguém o trata como repositório de dados.

## O que aconteceu
Em 17/12/2026 a Mitel publicou a revisão 3.0 do alerta MISA-2026-0015 e confirmou exploração ativa de oito CVEs no MiCollab (até 10.3.0.18) e no MiVoice Business Solution Virtual Instance (até R2.1.0.9-5): CVE-2026-146888, CVE-2026-146879, CVE-2026-146868, CVE-2026-146859, CVE-2026-146857, CVE-2026-155117, CVE-2026-155111 e CVE-2026-155112. As notas CVSS 3.1 são da própria Mitel: 9,9 para o upload arbitrário de arquivos no Client Service (CVE-2026-146868) e 9,0 para a injeção de comandos sem autenticação no AWV (CVE-2026-146888), que exige um ID de conferência ativa.

Segundo o The Hacker News, a Lupovis observou um atacante explorando o AWV para colher credenciais de domínio e dados, com web shells em /home/e-smith/awc/slides/. A Mitel diz que as falhas de injeção de comandos no NPM não foram exploradas.

## Por que importa
Até o catálogo de 17/12, essas oito CVEs não estavam no KEV da CISA; outras cinco falhas do MiCollab entraram no KEV em 25/11/2026. O padrão se repete: o mesmo produto, exposto na internet, atacado em sequência. As medidas de hardening recomendadas interrompem o serviço, o que tende a atrasar a correção.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Injeção de comandos sem login no AWV | Exploração confirmada pela Mitel | Crítica |
| Upload arbitrário no Client Service | CVSS 9,9 (Mitel), explorada | Crítica |
| Roubo de credenciais de domínio | Relato da Lupovis | Alta |

## O que fazer nesta semana
1. Atualizar para MiCollab 10.3 HF1 (10.3.0.105) ou MiVB SVI R2.1.0.9-6 e aplicar o KB000129466 — dono: time de telecom.
2. Fechar o AWV nas portas 80 e 443 para a internet e procurar arquivos .php, .sh, .log ou .out em /home/e-smith/awc/slides/ — dono: SOC.
3. Sinal de que funcionou: contas de serviço do MiCollab com senha trocada e nenhum acesso anômalo ao diretório nos logs.