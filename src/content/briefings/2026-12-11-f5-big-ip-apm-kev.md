---
title: "F5 BIG-IP APM: falha sem login explorada entra no KEV com prazo de três dias"
description: "A CVE-2026-145717 dá execução de código no gateway de acesso remoto, e o patch não diz o que já foi alcançado."
pubDate: 2026-12-11T08:38:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/f5-warns-of-two-actively-exploited.html"
cover: "https://covers.duarte.top/covers/20261210-f5-big-ip-apm-kev-1449.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "kev", "f5", "acesso-remoto"]
---

**Em uma linha:** o gateway de acesso remoto virou alvo, e corrigir não responde o que estava ao alcance dele.

## O que aconteceu
A F5 confirmou a exploração da CVE-2026-145717 (CVSS v3 9,8; v4 9,3) no BIG-IP APM. Segundo o The Hacker News, um atacante remoto sem autenticação pode fazer o Traffic Management Microkernel (TMM) executar código quando o APM está provisionado e há um perfil de VDI configurado. Há hotfixes para 21.1.0, 17.5.0 a 17.5.1 e 17.1.0 a 17.1.3 (aviso K000163963).

A CISA incluiu a falha no catálogo KEV em 9 de dezembro, com prazo até 12 de dezembro para órgãos federais. Na mesma data entrou a CVE-2026-144435 (CVSS v3 6,5), no F5 AI Guardrails e AI Red Team, que exige acesso administrativo e uma configuração fora do padrão; prazo até 23 de dezembro. A F5 não detalhou atores nem escala.

## Por que importa
O APM fica na borda e intermedeia VPN e VDI. Um appliance comprometido vê sessões e credenciais e alcança os sistemas internos que os usuários abrem. Depois do patch, o tamanho do incidente depende de saber o que era alcançável.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| RCE sem login no BIG-IP APM com perfil VDI | CVE-2026-145717, KEV 9/12, CVSS 9,8 | Crítica |
| Acesso a serviços da rede local pelo AI Guardrails | CVE-2026-144435, KEV 9/12, configuração fora do padrão | Média |
| Movimento lateral a partir do gateway | Inferência do papel do APM; sem detalhe da F5 | Alta |

## O que fazer nesta semana
1. Aplicar o hotfix em todo BIG-IP com APM e perfil VDI e revisar logs do TMM desde o início de dezembro — dono: rede/segurança de perímetro.
2. Listar bases e compartilhamentos alcançáveis pelas sessões de VDI e classificar os dados sensíveis neles — dono: segurança de dados.
3. Sinal de que funcionou: inventário de versões do BIG-IP sem nenhum appliance vulnerável e lista de destinos do VDI com dono definido.
