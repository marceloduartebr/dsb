---
title: "GLPI: duas falhas exploradas entram no KEV, uma delas corrigida em 2020"
description: "O sistema de chamados e inventário de TI virou alvo, e o plugin afetado já está em fim de vida."
pubDate: 2026-12-30T08:29:02-03:00
sourceName: "CISA"
sourceUrl: "https://www.cisa.gov/news-events/alerts/2026/12/29/cisa-adds-four-known-exploited-vulnerabilities-catalog"
cover: "https://covers.duarte.top/covers/20261229-glpi-genericobject-kev-1816.jpg"
tipo: vulnerabilidades
pais: global
tags: ["cve", "kev", "glpi", "patch"]
---

**Em uma linha:** o sistema que registra os ativos da empresa também precisa constar na lista de ativos a corrigir.

## O que aconteceu
Em 29 de dezembro de 2026, a CISA incluiu duas falhas do ecossistema GLPI no catálogo de vulnerabilidades exploradas (KEV), com prazo até 1º de janeiro de 2027 para as agências federais civis dos EUA. O GLPI é um software livre de central de serviços e gestão de ativos de TI.

A CVE-2026-52728 (CVSS 8,9, segundo o aviso do projeto no GitHub) está no plugin GenericObject, versões 2.12.0 a 2.14.14. Um usuário autenticado, com permissão para alterar tipos de objeto, consegue injetar código PHP e executá-lo no servidor. A CISA afirma que a falha foi vista em ataques encadeada com uma fraqueza de autorização separada, o que permite a execução de código sem login.

A CVE-2020-15175 (CVSS 9,1 no NVD) afeta o próprio GLPI antes da versão 9.5.2, de outubro de 2020. Sem login, o atacante apaga o arquivo que protege o diretório de arquivos do sistema e pode ler registros e sessões, incluindo a de um administrador. O EPSS de 29 de dezembro aponta 69,9% de probabilidade de exploração em 30 dias.

## Por que importa
O aviso do plugin indica a 2.14.15 como versão corrigida. A 2.14.16, de 28 de setembro, acrescentou checagens de permissão nas ações sobre tipos de objeto. A CISA não diz qual é a segunda fraqueza usada nos ataques, então a 2.14.16 é o piso mais prudente.

O plugin está em fim de vida: a versão 3.0.0 serve só para migrar os dados para o GLPI 11.

Um sistema de chamados reúne inventário de equipamentos, nomes de usuários, anexos e, com frequência, senhas coladas em texto livre.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| Execução de código pelo GenericObject (CVE-2026-52728) | KEV, com encadeamento sem login; CVSS 8,9 | Crítica |
| Exposição de arquivos e sessões (CVE-2020-15175) | KEV; CVSS 9,1; EPSS de 69,9% | Crítica |
| Plugin em fim de vida | Página do projeto no GitHub | Alta |

## O que fazer nesta semana
1. Localizar todas as instâncias do GLPI, confirmar a versão e a presença do GenericObject, e tirar da internet as que não precisam estar lá — dono: infraestrutura.
2. Atualizar o plugin para a 2.14.16 ou desativá-lo, planejar a migração para o GLPI 11, e procurar arquivos PHP inesperados e tipos de objeto com nomes estranhos — dono: infraestrutura e resposta a incidentes.
3. Sinal de que funcionou: nenhuma instância abaixo da 9.5.2, nenhum GenericObject abaixo da 2.14.16 e sessões de administrador renovadas.
