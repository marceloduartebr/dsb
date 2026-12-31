---
title: "SonicWall SMA 1000: falha sem login entra no KEV com prazo até 31 de dezembro"
description: "Quem alcança o console de gestão pode ler a configuração do acesso remoto e alterar ajustes de segurança."
sourceName: "CISA"
pubDate: 2026-12-31T08:32:18-03:00
sourceUrl: "https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog"
cover: "https://covers.duarte.top/covers/20261230-sonicwall-sma1000-kev-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["cve", "kev", "sonicwall", "perimetro"]
---

**Em uma linha:** o equipamento que controla o acesso remoto pode ter a configuração lida e alterada por quem não fez login.

## O que aconteceu
Em 28 de dezembro de 2026, a CISA incluiu a CVE-2026-152654 no catálogo de vulnerabilidades exploradas (KEV), com prazo até 31 de dezembro para as agências federais civis dos EUA. O NVD registra CVSS 9,8, atribuído pela CISA. O EPSS de 29 de dezembro aponta 2,7% de probabilidade de exploração em 30 dias, número que contrasta com a exploração já registrada no KEV.

A falha está na API REST do console de gestão dos equipamentos SonicWall SMA 1000 com firmware 12.4.x. Um atacante sem login, com acesso à interface de gestão, consegue ler a configuração e alterar ajustes de segurança. Se o SSH também estiver acessível, pode chegar ao controle do sistema operacional.

O registro da SonicWall no NVD lista como afetadas a versão 12.4.3-03670 e as anteriores. Segundo o Cyber Security News, a correção é a 12.4.3-04052, e o ramo 12.5, a série SMA 100 e a VPN SSL dos firewalls da marca não entram no aviso. O aviso do fabricante é de 17 de dezembro e, ainda segundo o site, citava suspeita de tentativas de exploração, sem impacto confirmado em clientes.

## Por que importa
Atualizar fecha a falha. Não desfaz uma conta criada, uma chave SSH adicionada nem a leitura de uma configuração que já ocorreu. Por isso a CISA marcou a falha também para triagem forense.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| API de gestão sem autenticação (CVE-2026-152654) | KEV; CVSS 9,8 | Crítica |
| Tomada do sistema operacional via SSH | Descrita no NVD e no KEV, quando o SSH está acessível | Crítica |
| Alteração anterior à correção | Triagem forense exigida pela CISA | Alta |

## O que fazer nesta semana
1. Confirmar modelo e versão de cada SMA 1000 e aplicar a 12.4.3-04052 ou posterior, conferindo o aviso SNWLID-2026-0024 — dono: infraestrutura.
2. Restringir as portas 8443 e 22 à rede de administração em um firewall externo ao equipamento, e exportar os registros antes de atualizar — dono: redes.
3. Sinal de que funcionou: console inacessível pela internet, contas e chaves SSH conferidas uma a uma, e nenhuma chamada de gestão sem login correspondente nos registros.
