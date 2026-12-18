---
title: "Veeam Service Provider Console: falhas corrigidas em agosto entram no KEV e expõem o backup de clientes de MSPs"
description: "A CISA confirma exploração de duas falhas críticas do console que MSPs usam para administrar backups, quatro meses depois da correção."
pubDate: 2026-12-18T08:31:00-03:00
sourceName: "heise online"
sourceUrl: "https://heise.de/en/news/Attacks-target-22-flaws-in-Cisco-ASA-FortiWeb-Veeam-and-SAP-11563973.html"
cover: "https://covers.duarte.top/covers/20261218-veeam-service-provider-console-kev-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "backup", "msp", "kev", "veeam"]
---

**Em uma linha:** quando o console do provedor de backup é invadido, o atacante herda de uma vez o acesso às cópias de dados de todos os clientes desse provedor.

## O que aconteceu
Em 16 de dezembro de 2026, a CISA adicionou ao catálogo Known Exploited Vulnerabilities (KEV) duas falhas críticas do Veeam Service Provider Console (VSPC), o console usado por provedores de serviços gerenciados (MSPs) para administrar o backup de seus clientes:

- **CVE-2026-58073** (CVSS 4.0: 9,5): um atacante sem autenticação consegue se passar por um agente gerenciado e obter suas credenciais.
- **CVE-2026-58072** (CVSS 4.0: 9,0): gravação de arquivos arbitrários no servidor de gerenciamento por path traversal, com possível execução de código.

A Veeam corrigiu as duas falhas em agosto de 2026, na versão 9.3.0.35057; as versões 9.2.1.33875 e anteriores da linha 9 são afetadas e não há solução de contorno. O Centro Canadense de Segurança Cibernética atualizou seu alerta no início de dezembro para indicar exploração. Nenhuma vítima, grupo ou número de consoles atingidos foi divulgado.

## Por que importa
O VSPC concentra o acesso aos agentes de backup de vários clientes. Um único console comprometido dá ao atacante credenciais de agentes e, por elas, caminho para cópias de dados de dezenas de empresas. Segundo análise da Field Effect citada pela imprensa, certificados de agentes obtidos antes da correção podem continuar válidos depois dela, então aplicar o patch não encerra o risco.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Personificação de agente sem login (CVE-2026-58073) | KEV da CISA, 16/12/2026 | Crítica |
| Gravação de arquivos e execução de código (CVE-2026-58072) | KEV da CISA, 16/12/2026 | Crítica |
| Certificados de agentes roubados seguem válidos após o patch | Análise da Field Effect | Alta |
| Consoles sem atualização desde agosto | Correção disponível há quatro meses | Alta |

## O que fazer nesta semana
1. Perguntar formalmente ao MSP qual versão do VSPC administra seus backups e pedir evidência da atualização para 9.3.0.35057 ou posterior — gestão de terceiros.
2. Pedir ao provedor a reemissão dos certificados de agentes e a revisão dos acessos desde agosto, e mapear quais bases sensíveis estão nas cópias que ele administra — segurança da informação e privacidade.
3. Sinal de que funcionou: o contrato e o inventário registram o provedor, a versão do console, os certificados renovados e a lista de dados pessoais presentes nos backups.
