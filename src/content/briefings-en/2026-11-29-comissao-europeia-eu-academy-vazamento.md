---
title: "European Commission confirms leak of EU Academy user data"
description: "Names and email addresses of users of the course platform were exposed in the AI-tool attack that began on October 22; the number of people affected was not disclosed."
pubDate: 2026-11-29T08:32:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/european-commission-confirms-data-theft-in-eu-academy-breach/"
cover: "https://covers.duarte.top/covers/20261125-comissao-europeia-eu-academy-vazamento-0813.jpg"
tipo: incidente
pais: eu
tags: ["uniao-europeia", "vazamento", "phishing", "inventario-de-dados"]
---

In one line: the Commission confirmed the EU Academy leak, but still does not know, or will not say, how many people were affected.

## What happened
At a press briefing on Monday, November 23, 2026, European Commission spokesperson Thomas Regnier confirmed that the attackers had also breached the EU Academy, an online course platform on EU policies, and that users' personal data, including names and email addresses, had leaked. The campaign against the Commission began on October 22 with the AI pentest framework ARTEX and had already affected applications such as the Sysper HR system. Public access to the EU Academy was disabled and users received a warning about possible phishing attempts. The number of people affected was not disclosed and the investigation continues.

## Why it matters
The incident moves from downtime to confirmed exposure of personal data. Names and emails from an institutional platform feed targeted phishing, and the lack of a number shows how hard it is to map who was in the database.

## Risk reading
| Vector | Public evidence | Severity |
|---|---|---|
| Breach of a learning platform | Spokesperson's confirmation at a press briefing | High |
| Exposure of names and emails | Leak confirmed by the Commission | Medium |
| Follow-on targeted phishing | Warning sent to EU Academy users | Medium |

## What to do this week
1. Inventory training platforms and LMSs and the personal data each one holds (owner: Data Security).
2. Set retention and purge rules for inactive accounts on those platforms (owner: DPO).
3. Prepare a phishing alert template for users of exposed systems (owner: Communications and SOC).
