---
title: "NemesIIS: falha sem login no ASP.NET clássico é atacada horas após o patch"
description: "CVE-2026-142748 tem CVSS 9,8 e já soma tentativas de exploração contra milhões de servidores IIS expostos."
pubDate: 2026-12-10T08:37:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/critical-aspnet-nemesiis-flaw-draws.html"
cover: "https://covers.duarte.top/covers/20261209-nemesiis-iis-vulnerabilidade-1211.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "microsoft", "iis", "aspnet"]
---

**Em uma linha:** o alcance de uma RCE em aplicação web é o alcance dos dados que essa aplicação consegue ler.

## O que aconteceu
No Patch Tuesday de dezembro de 2026, a Microsoft corrigiu a CVE-2026-142748 (CVSS 9,8), chamada NemesIIS pela Searchlight Cyber, que a descobriu. A falha permite execução remota de código sem autenticação no ASP.NET clássico sobre o .NET Framework, em aplicações com compilação em tempo de execução; .NET 5+ e .NET Core não são afetados. Em menos de 24 horas, a Previdian registrou 126 tentativas de exploração vindas de 16 IPs, a watchTowr confirmou exploração ativa e a Defused Cyber viu ataques a honeypots de SharePoint e Exchange. Nenhuma invasão bem-sucedida foi confirmada. A VulnCheck estima ao menos 2,2 milhões de hosts expostos com IIS, ASP.NET, Exchange ou SharePoint. Advisory: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748

## Por que importa
O código roda com as permissões da aplicação web. Em sistemas legados, essas permissões costumam incluir bancos inteiros e compartilhamentos de arquivos que ninguém revisou há anos.

## Leitura de risco
| Vetor | Evidência pública | Gravidade |
| --- | --- | --- |
| RCE sem autenticação | CVSS 9,8, advisory da Microsoft | Crítica |
| Exploração em andamento | Previdian, watchTowr e Defused Cyber | Alta |
| Superfície exposta | 2,2 milhões de hosts, segundo a VulnCheck | Alta |

## O que fazer nesta semana
1. Aplicar o patch de dezembro nos servidores IIS expostos e reiniciá-los — dono: infraestrutura.
2. Listar as aplicações ASP.NET clássicas na internet e as contas de serviço e bases que cada uma acessa — dono: CISO com os donos das aplicações.
3. Sinal de que funcionou: nenhuma aplicação exposta sem patch e cada conta de serviço com acesso apenas aos dados de que precisa.
