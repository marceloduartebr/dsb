---
title: "DoorDash says attackers used AI to exploit a flaw and still cannot say whether customers were affected"
description: "Five weeks of automated probing exposed delivery drivers' contact data; the reach among customers and restaurants remains open."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/doordash-discloses-data-breach-caused-by-ai-powered-cyberattack/"
cover: "https://covers.duarte.top/covers/20261204-doordash-ataque-ia-0727.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "inteligencia-artificial", "estados-unidos"]
---

**In one line:** the probing window has dates, the reach has no number.

## What happened
DoorDash disclosed on 3 December 2026 that attackers used automated AI tools to exploit a vulnerability and access platform data. According to BleepingComputer, the probing took place between 22 October and 25 November; the company discovered the activity in November, cut off the access, fixed its systems, notified law enforcement and hired an independent firm. The exposed data is mostly contact information (name, email, phone number, delivery address and pickup point) and, for some drivers, number of deliveries, date of first delivery and referral bonus. The company says passwords, full bank details, cards, ID documents and drivers' licenses were not accessed. It confirmed impact on drivers, but did not say whether customers and restaurants were reached or how many people.

## Why it matters
Automated attacks shorten the time between finding a flaw and taking data. The response is still manual: knowing which user profiles were in the systems reached requires an inventory that many three-sided platforms (customer, driver, merchant) do not keep per system.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| AI-driven automated exploitation of a vulnerability | DoorDash's confirmation to BleepingComputer | High |
| Phishing using real addresses and pickup points | Types of data exposed | Medium |
| Undefined reach among customers and merchants | Not disclosed by the company | Medium |

## What to do this week
1. List, for each internet-facing system, which user profiles (customer, partner, supplier) have data in it — owner: architecture with the data team.
2. Review alerts for automated scanning against public APIs and the time to triage — owner: SOC.
3. Sign it worked: after an intrusion, the team can say within hours which groups of data subjects were reached.
