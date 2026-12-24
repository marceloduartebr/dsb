---
title: "Trellix HX: zero-day dá controle do console de segurança sem login"
description: "Três falhas críticas foram corrigidas; a fabricante confirma exploração, mas não diz qual delas foi usada."
pubDate: 2026-12-24T08:32:38-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/critical-trellix-vulnerabilities-linked-to-zero-day-attacks/"
cover: "https://covers.duarte.top/covers/20261223-trellix-hx-zero-day-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["zero-day", "perimetro", "endpoint", "trellix", "cve"]
---

**Em uma linha:** o console de segurança tem acesso amplo e precisa ser tratado como ativo crítico, não só como ferramenta de defesa.

## O que aconteceu
A Trellix corrigiu três falhas críticas no HX, plataforma de segurança de endpoints usada para monitorar máquinas e investigar incidentes. A empresa confirmou em 5 de dezembro de 2026 a exploração de um zero-day, após relatos de um pequeno número de clientes. Segundo a Trellix, a falha pode ser explorada remotamente, sem autenticação, para assumir appliances HX acessíveis pela internet.

A primeira correção saiu em 7 de dezembro, a atualização automática começou no dia 12 e o comunicado foi publicado no dia 14. As falhas são CVE-2026-13403 (CVSS 4.0 de 10,0, execução de comandos sem login), CVE-2026-107105 (9,2, envio de arquivos arbitrários) e CVE-2026-107101 (9,2, exposição de informações protegidas). A Trellix não informou qual foi explorada. O NCSC da Holanda indicou exploração de mais de uma, e a ENISA listou as três como exploradas. Segundo a SecurityWeek, elas ainda não estavam no KEV da CISA.

## Por que importa
O console HX se comunica com os agentes instalados nos endpoints da empresa. Um invasor com esse controle ganha uma posição privilegiada. Appliances desconectados ou sem acesso à atualização automática podem continuar vulneráveis, e o patch não remove quem já entrou.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Tomada do appliance sem login | Trellix confirma zero-day explorado | Crítica |
| HX exposto à internet | Condição descrita pela Trellix | Alta |
| Comprometimento anterior ao patch | Exploração confirmada antes da correção | Alta |

## O que fazer nesta semana
1. Confirmar em cada appliance HX, inclusive HX-DMZ, a versão do pacote de correção, sem presumir que a atualização automática chegou — dono: operações de segurança.
2. Pedir os indicadores de comprometimento à Trellix e verificar os appliances que estavam expostos à internet; se houver sinais, trocar chaves e reinstalar os agentes — dono: resposta a incidentes.
3. Sinal de que funcionou: nenhum console HX responde diretamente à internet, e todos têm correção e verificação registradas.
