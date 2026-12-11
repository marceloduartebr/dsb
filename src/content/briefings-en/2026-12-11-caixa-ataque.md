---
title: "Caixa has had internal systems shut down for three weeks and still does not say whether data was accessed"
description: "Four federal regional courts suspended deadlines in Caixa cases because its legal systems are down, while the bank only talks about financial impact."
pubDate: 2026-12-11T08:35:00-03:00
sourceName: "TRF4"
sourceUrl: "https://www.trf4.jus.br/trf4/controlador.php?acao=noticia_visualizar&id_noticia=30701"
cover: "https://covers.duarte.top/covers/20261211-caixa-sistemas-juridicos-contencao-0730.jpg"
tipo: incidente
pais: br
tags: ["ataque-hacker", "setor-financeiro", "brasil", "lgpd"]
---

**In one line:** Caixa has been in cyber containment for three weeks, with legal systems offline, and it answers about money, not about data.

## What happened
Through Ordinance 1073/2026, published on 4 December, the TRF4 federal regional court suspended, from 30/11 to 11/12, the deadlines of cases in which Caixa Econômica Federal is a party, with a possible extension. The reason, according to a letter from the bank itself, is that its internal corporate, departmental and legal systems are unavailable due to preventive and containment measures by its IT and cybersecurity area, taken from 20 November. TRF1, TRF3 and TRF6 also suspended deadlines until 11/12.

In a statement to the press, Caixa says the protective actions may cause temporary unavailability of internal systems and that no financial impact on the bank and no harm to clients' funds and investments were identified. A column published on 10/12 claims, citing unnamed sources, that client data was exposed and used in WhatsApp scams and that the procurement and legal areas were hit. The bank has not confirmed this.

## Why it matters
Caixa is the bank that runs FGTS, social programs and housing for millions of Brazilians. When the public answer stops at "no financial impact", the question the LGPD asks stays open: which personal data was in the affected systems and whether anyone accessed it. Without that answer, there is no way to know who needs to be notified.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Legal and corporate systems unavailable | Caixa letter cited in TRF4 Ordinance 1073/2026 | High |
| Possible exposure of client data | Column with unnamed sources; not confirmed by Caixa | To be confirmed |
| WhatsApp scams by fake account managers | Account in the same column | Medium |

## What to do this week
1. List, for each internal system that could be shut down during containment, which personal data it holds and whose — owner: DPO with architecture.
2. Rehearse the "what was accessed" answer for a legal or contracts system, based on real access logs — owner: SOC.
3. Sign it worked: the company can say within hours, not weeks, which data subjects were in the systems that were shut down.
