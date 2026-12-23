---
title: "ServiceNow: falha 9,3 foi explorada antes da correção e dispensa login"
description: "A CVE-2026-138442 permite executar código na instância; quem hospeda por conta própria precisa aplicar a atualização."
pubDate: 2026-12-23T08:32:12-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/critical-servicenow-ai-platform-bug.html"
cover: "https://covers.duarte.top/covers/20261222-servicenow-falha-explorada-0735.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "servicenow", "saas", "itsm"]
---

**Em uma linha:** a instância hospedada já foi corrigida, mas a correção não diz o que foi acessado antes dela.

## O que aconteceu
A ServiceNow publicou em 17 de dezembro de 2026 a CVE-2026-138442, uma falha no ServiceNow AI Platform que permite a um usuário sem login escapar da sandbox de scripts e executar código na instância. A própria empresa, como CNA, atribui CVSS 4.0 de 9,3 (crítica).

No registro da CVE, a ServiceNow afirma que detectou "exploração limitada" antes da correção e que avisou diretamente os clientes identificados como afetados. Não informou quantos foram, quando os ataques começaram nem quem os fez. As instâncias hospedadas pela ServiceNow receberam a atualização; parceiros e clientes com instalação própria precisam aplicá-la. Há correções para as versões Yokohama, Zurich, Australia e Brazil, detalhadas no aviso KB3241765.

Na versão de 18 de dezembro, consultada nesta apuração, o catálogo KEV da CISA não incluía a falha. O EPSS de 21 de dezembro era de 1,58%, número que convive com a exploração já admitida pelo fabricante.

## Por que importa
Plataformas de ITSM concentram chamados com anexos, dados de funcionários, inventário de ativos e integrações com outros sistemas. Muito disso entra em texto livre, sem classificação. Atualizar fecha a falha; dimensionar o impacto exige saber que dado sensível estava na instância e quais credenciais de integração ela guardava.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Execução de código sem login | CVE-2026-138442, CVSS 9,3 (ServiceNow) | Crítica |
| Exploração anterior à correção | Registro da CVE, texto da ServiceNow | Crítica |
| Instalações próprias sem atualização | Correção depende do cliente ou do parceiro | Alta |

## O que fazer nesta semana
1. Confirmar a versão de cada instância, inclusive as de teste, e aplicar a correção do KB3241765 nas instalações próprias — dono: time da plataforma.
2. Verificar se chegou aviso direto da ServiceNow e revisar logs, contas novas e credenciais de integração — dono: SOC.
3. Sinal de que funcionou: todas as instâncias em versão corrigida e uma lista dos dados sensíveis presentes em chamados e anexos.
