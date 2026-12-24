---
title: "CatDV: zero-day cria administrador sem login e entra no KEV"
description: "Atualizar para a 10.8.1 fecha a falha, mas não responde se alguém já criou uma conta."
pubDate: 2026-12-24T12:33:00-03:00
sourceName: "Quantum (boletim de segurança)"
sourceUrl: "https://www.quantum.com/en/service-support/security-bulletins/december-2026-zero-day-catdv-vulnerability"
cover: "https://covers.duarte.top/covers/20261224-post-354-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["cve", "kev", "zero-day", "catdv"]
---

**Em uma linha:** corrigir a falha e verificar se ela já foi usada são duas tarefas diferentes.

## O que aconteceu
A Quantum informou que vulnerabilidades até então desconhecidas no CatDV Server foram exploradas em um incidente confirmado, em um cliente com a versão 10.8.0. Os atacantes criaram contas de administrador não autorizadas, entraram na aplicação e usaram a função de relatórios para gravar arquivos no servidor. A empresa diz não ter evidência confirmada de exclusão ou corrupção de dados.

São duas falhas. A CVE-2026-156441 (CVSS 9,1) permite a criação de contas por um atacante remoto sem login. A CVE-2026-156442 (CVSS 7,7) é uma injeção de SQL que exige usuário autenticado com privilégios altos. As duas afetam versões anteriores à 10.8.1, que traz a correção.

Em 23 de dezembro de 2026, a CISA incluiu ambas no catálogo de vulnerabilidades exploradas (KEV), com prazo até 26 de dezembro para as agências federais civis dos EUA.

## Por que importa
O CatDV organiza acervos de vídeo e outros arquivos de mídia. Segundo a Quantum, a exploração pode dar acesso a credenciais disponíveis no servidor, execução de comandos e alteração de dados e configurações.

A exploração conhecida se limita a um cliente. Mesmo assim, a falha não pede senha nem ação de um usuário, e o prazo da CISA cai no dia seguinte ao Natal, com equipes reduzidas.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Criação de administrador sem login (CVE-2026-156441) | Boletim da Quantum e KEV; CVSS 9,1 | Crítica |
| Injeção de SQL com usuário privilegiado (CVE-2026-156442) | KEV; CVSS 7,7 | Alta |
| Gravação de arquivos pela função de relatórios | Boletim da Quantum | Alta |

## O que fazer nesta semana
1. Atualizar o CatDV Server para a 10.8.1 ou tirá-lo do ar até conseguir, e bloquear o acesso direto pela internet — dono: infraestrutura.
2. Revisar contas de administrador, logs e executáveis inesperados, e trocar as credenciais acessíveis ao servidor se houver sinal de invasão — dono: resposta a incidentes.
3. Sinal de que funcionou: toda conta de administrador tem dono e data de criação conhecidos, e nenhum servidor CatDV responde direto na internet.
