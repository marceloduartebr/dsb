---
title: "Neon: 471,843 Pix keys exposed over a 119-day window"
description: "Brazil's Central Bank speaks of exposed registration data; the fintech speaks of unusual queries and denies a leak."
pubDate: 2026-12-24T08:32:42-03:00
sourceName: "Agência Brasil"
sourceUrl: "https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/bc-comunica-exposicao-de-dados-de-471-mil-chaves-pix"
cover: "https://covers.duarte.top/covers/20261223-neon-chaves-pix-0802.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "pix", "banco-central", "fintech", "brasil"]
---

**In one line:** when a query is legitimate in form, only volume and a per-record trail show that it has turned into data harvesting.

## What happened
Brazil's Central Bank (BC) reported on December 22, 2026 the exposure of data linked to 471,843 Pix keys belonging to Neon Pagamentos customers. The exposure ran from August 1 to November 27 and was caused by isolated failures in the institution's systems. According to press reports, the exposed data includes name, CPF (taxpayer ID), institution, branch, account number and type, Pix key and fraud statistics. Passwords, balances and statements were not affected, according to the BC.

Neon says it identified an unusual pattern of queries to registration data in the Directory of Transactional Account Identifiers (DICT) and that it did not identify a leak. The BC will investigate the case and may impose sanctions. It is the seventh Pix incident in 2026 and the 27th since November 2020. By Gazeta do Povo's count, it is the second largest in the series, behind the Sisbajud case at the CNJ, Brazil's National Council of Justice.

## Why it matters
Registration data does not move money, but it lends credibility to scams: the caller already knows the name, CPF, branch and account. Official notice to those affected will be given only through Neon's app or internet banking. The case also shows the limit of access control: an authorized query, repeated at volume, can expose a database without triggering traditional alerts.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unusual queries to Pix registration data | BC notice and Neon statement | High |
| Long exposure window | August 1 to November 27 | High |
| Scams using real customer data | BC warning about fake contacts | Medium |

## What to do this week
1. Set a volume limit and alert per credential on APIs that return personal data — owner: information security.
2. Confirm that logs record which record was queried, by whom and when — owner: data engineering and DPO.
3. Sign that it worked: a simulated mass query generates an alert the same day, with the list of affected data subjects.
