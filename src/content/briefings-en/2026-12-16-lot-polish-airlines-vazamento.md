---
title: "LOT has data downloaded by an intruder who got in with a complaints-system vendor's login"
description: "The Polish airline confirmed part of its data was stolen through an outside vendor, but won't say which data or how many passengers."
pubDate: 2026-12-16T08:37:00-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/poland-airline-cyberattack-europe"
cover: "https://covers.duarte.top/covers/20261215-lot-polish-airlines-vazamento-0759.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "terceiros", "aviacao", "polonia", "gdpr"]
---

**In one line:** the intruder got into LOT through the outsourced customer-service door, and the company still can't say what got out.

## What happened
On December 12, 2026, Polska Grupa Lotnicza (PGL), the parent company of LOT Polish Airlines, reported an attack on an outside vendor that runs the airline's complaints systems. According to the preliminary investigation, the attackers used login credentials stolen from that vendor to access part of LOT's data. PGL says its systems detected and blocked the access quickly, but part of the data was downloaded. The statement does not give the categories of data, the number of passengers affected or whether individuals will be notified, and only mentions "state institutions responsible for cybersecurity". The same day, Ryanair, Wizz Air and Jet2 reported incidents that PGL says are unrelated to LOT's.

## Why it matters
Complaint and refund systems concentrate data submitted by passengers themselves, often outside the inventory of systems considered critical. When third parties run them, access depends on credentials the company does not directly control.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Stolen vendor credential | PGL statement of 12/12/2026 | High |
| Data downloaded before the block | PGL statement | High |
| Unknown scope (data and data subjects) | No figures disclosed | Medium |

## What to do this week
1. List the vendors that run customer-service, complaint or refund systems and which personal data they hold — Privacy (DPO).
2. Require MFA and review third-party access accounts to these systems, revoking those with no recent use — Security / IAM.
3. Sign it worked: for each outsourced system, the company can say within an hour which categories of data and how many data subjects it holds.
