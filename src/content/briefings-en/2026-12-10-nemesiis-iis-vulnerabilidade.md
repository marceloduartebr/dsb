---
title: "NemesIIS: no-login flaw in classic ASP.NET attacked hours after the patch"
description: "CVE-2026-142748 scores CVSS 9.8 and already draws exploitation attempts against millions of exposed IIS servers."
pubDate: 2026-12-10T08:37:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/critical-aspnet-nemesiis-flaw-draws.html"
cover: "https://covers.duarte.top/covers/20261209-nemesiis-iis-vulnerabilidade-1211.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "microsoft", "iis", "aspnet"]
---

**In one line:** the reach of an RCE in a web application is the reach of the data that application can read.

## What happened
In the December 2026 Patch Tuesday, Microsoft fixed CVE-2026-142748 (CVSS 9.8), named NemesIIS by Searchlight Cyber, which discovered it. The flaw allows unauthenticated remote code execution in classic ASP.NET on the .NET Framework, in applications with runtime compilation; .NET 5+ and .NET Core are not affected. In under 24 hours, Previdian logged 126 exploitation attempts from 16 IPs, watchTowr confirmed active exploitation and Defused Cyber saw attacks on SharePoint and Exchange honeypots. No successful intrusion has been confirmed. VulnCheck estimates at least 2.2 million exposed hosts running IIS, ASP.NET, Exchange or SharePoint. Advisory: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748

## Why it matters
The code runs with the web application's permissions. In legacy systems, those permissions often include entire databases and file shares that nobody has reviewed in years.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unauthenticated RCE | CVSS 9.8, Microsoft advisory | Critical |
| Exploitation under way | Previdian, watchTowr and Defused Cyber | High |
| Exposed surface | 2.2 million hosts, according to VulnCheck | High |

## What to do this week
1. Apply the December patch to exposed IIS servers and restart them — owner: infrastructure.
2. List the classic ASP.NET applications on the internet and the service accounts and databases each one reaches — owner: CISO with the application owners.
3. Sign that it worked: no exposed application left unpatched and every service account with access only to the data it needs.
