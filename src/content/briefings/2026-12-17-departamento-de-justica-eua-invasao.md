---
title: "Departamento de Justiça dos EUA tem sistema legado de alertas invadido via NemesIIS"
description: "O sistema estava sendo desativado, mas ainda guardava telefones e mensagens de servidores federais."
pubDate: 2026-12-17T08:31:00-03:00
sourceName: "Politico"
sourceUrl: "https://www.politico.com/news/2026/12/16/doj-cyberattack-legacy-system-ai-microsoft-01216051"
cover: "https://covers.duarte.top/covers/20261217-departamento-de-justica-eua-invasao-0805.jpg"
tipo: incidente
pais: us
tags: ["invasao", "setor-publico", "ia", "nemesiis", "eua"]
---

**Em uma linha:** um sistema em desativação continuava exposto e com dados de servidores, e foi por ele que uma campanha automatizada com IA entrou no Departamento de Justiça dos EUA.

## O que aconteceu
O Departamento de Justiça (DOJ) dos EUA confirmou ao Politico, em 16 de dezembro, que sofreu uma invasão em um "sistema legado que estava sendo desativado". Segundo a Forbes, trata-se do sistema usado para enviar comunicados de emergência a funcionários federais, operado pelo escritório do CIO do departamento.

A empresa israelense Gambit Security encontrou os logs dos atacantes em um servidor que rodava o Artex, framework que coordena modelos de IA em ataques de várias etapas. Pelos logs, os invasores acessaram bases que parecem conter números de telefone e mensagens de texto de servidores federais. O DOJ não confirmou o furto de dados, diz que não houve interrupção relevante dos serviços e que ainda investiga o alcance.

A entrada foi a NemesIIS (CVE-2026-142748, CVSS 9,8), falha de execução remota de código sem login no ASP.NET clássico sobre o IIS, corrigida pela Microsoft em 8 de dezembro. A mesma onda atingiu outros órgãos federais, entre eles NASA, Departamento de Energia e o escritório de patentes (USPTO), segundo a Reuters (14/12).

## Por que importa
Sistemas em desativação saem da fila de patch e do radar das equipes, mas não saem da internet nem perdem os dados que acumularam. Uma campanha que usa IA para varrer alvos e encadear etapas transforma esse esquecimento em acesso em poucas horas. O dado exposto aqui (telefone e mensagens de quem trabalha em segurança pública) serve para engenharia social e não pode ser trocado como uma senha.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| RCE sem login no IIS (NemesIIS) | CVE-2026-142748, CVSS 9,8, patch de 8/12, exploração ativa | Crítica |
| Sistema legado ainda exposto | DOJ: "sistema legado que estava sendo desativado" | Alta |
| Dados de contato e mensagens de servidores | Logs dos atacantes analisados pela Gambit Security | Alta |
| Automação com IA | Artex coordenando modelos de IA na campanha | Alta |

## O que fazer nesta semana
1. Listar os sistemas em desativação que ainda estão na internet e confirmar se receberam o patch da NemesIIS — infraestrutura.
2. Mapear quais dados pessoais cada um desses sistemas ainda guarda e decidir entre migrar, apagar ou isolar — privacidade e dono do sistema.
3. Sinal de que funcionou: nenhum sistema marcado como "em desativação" com dados pessoais e porta aberta para a internet.
