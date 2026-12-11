---
title: "Attacks on unemployment insurance systems hit at least 17 US states"
description: "Seven states took portals offline as claims in the names of dead people and changes to beneficiaries' bank details rose."
pubDate: 2026-12-11T12:35:00-03:00
sourceName: "SecurityWeek (Associated Press)"
sourceUrl: "https://www.securityweek.com/ai-attacks-hit-at-least-17-states-unemployment-systems-and-7-take-portals-offline-ap-source-says/"
cover: "https://covers.duarte.top/covers/20261210-eua-seguro-desemprego-ataque-1449.jpg"
tipo: incidente
pais: us
tags: ["fraude", "setor-publico", "ia", "eua"]
---

**In one line:** taking the portal offline contains the attack, but it does not say which records were tampered with.

## What happened
According to a government official who spoke to the Associated Press, attacks on unemployment insurance systems hit at least 17 US states in six days, starting on a Friday, and at least seven took their portals offline. On Wednesday (9), the AP found portals down in at least nine states: Kansas, Maryland, Missouri, New Jersey, Pennsylvania, South Carolina, South Dakota, Texas and Wisconsin; the agency notes it is not clear whether all the outages are related to the attacks. Texas and Maryland confirmed incidents, according to BleepingComputer.

The source reported spikes in claims filed in the names of dead people and an unusual number of changes to beneficiaries' email addresses and bank details. Wisconsin said it took its portal offline to protect claimants' information. The Department of Labor was briefed in a meeting with the states. The source describes the attacks as AI-driven, without saying how.

## Why it matters
The damage lies in altered records that look legitimate. To reverse improper payments, the agency needs to know, record by record, what changed, when and from which session.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Changes to beneficiaries' email and bank details | Source's account to the AP | High |
| Fraudulent claims in the names of dead people | Source's account to the AP | High |
| Automation at scale (described as AI) | Source to the AP, no technical detail | Medium |

## What to do this week
1. Turn on an alert for bank detail and email changes in the same session or in quick succession — owner: anti-fraud.
2. Keep the previous value of every sensitive field changed, with date and source — owner: data engineering.
3. Sign that it worked: list within an hour every record whose bank details changed in the last 72 hours.
