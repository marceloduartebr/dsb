---
title: "Planejar: third-party reporting tool exposed financial planners' data"
description: "An intruder used a flaw in a supplier's platform to copy the postal code, email and encrypted password of CFPs; the dates in the notice and in the press response do not match."
pubDate: 2026-12-18T17:05:00-03:00
sourceName: "Valor Investe"
sourceUrl: "https://valorinveste.globo.com/educacao-financeira/noticia/2026/12/17/dados-pessoais-de-planejadores-financeiros-certificados-sofrem-vazamento.ghtml"
cover: "https://covers.duarte.top/covers/20261218-planejar-vazamento-1400.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "terceiros", "brasil", "lgpd", "servicos-financeiros"]
---

**In one line:** the scope of the incident was what the supplier's tool could read, not what it needed to read.

## What happened
The Brazilian Financial Planning Association (Planejar) sent an email on December 16, 2026 to certified financial planners (CFPs) saying that the professionals' personal data had been accessed without authorization. According to the association, on December 10 it found that an unauthorized person had accessed a reporting tool provided by a company, through a vulnerability in that platform, and from there queried and copied part of the data stored in its systems. The data includes postal code (CEP), email address and portal password. Client data was not affected.

Planejar says it blocked the access, shut down the tool and started an investigation with the support of an independent forensics firm. It states that passwords are stored encrypted, that the encryption key was not accessed and that, even so, it is asking everyone to reset their password. To Valor Investe, the association said it learned of the incident "in mid-November", that it found no misuse of the information and that the ANPD (Brazil's data protection authority) was notified.

## Why it matters
Third-party reporting and BI tools usually get broad read access to the database to build dashboards and exports, and their scope is rarely reviewed. A flaw at the supplier becomes access to the customer's data. The gap between the dates (mid-November and December 10) also shows how much the detection timeline weighs on the deadline for notifying the ANPD and data subjects.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Vulnerability in a supplier's reporting platform | Planejar statement cited by Valor Investe | High |
| Reuse of the portal password on other services | Planejar asks for a password change wherever it is reused | Medium |
| Phishing using CFPs' real data | The association's own warning about fake messages | Medium |

## What to do this week
1. List the third-party reporting and BI tools with access to personal data and the fields each one reads — owner: DPO with the data team.
2. Cut the scope of those integrations to the minimum needed and require a dedicated credential and query logging — owner: security and IT.
3. Sign it worked: for each supplier there is a map of accessible fields and a log showing who queried what.
