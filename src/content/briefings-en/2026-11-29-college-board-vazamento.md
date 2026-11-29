---
title: "College Board confirms breach via sign-up page and investigates vendor that holds financial aid applications"
description: "Attackers used AI to find a flaw in sign-up and reach student accounts; the third party holding tax returns was also hit."
pubDate: 2026-11-29T17:02:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/college-board-confirms-data-breach-after-unauthorized-password-changes/"
cover: "https://covers.duarte.top/covers/20261128-college-board-vazamento-1732.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "terceiros", "educacao", "estados-unidos"]
---

**In one line:** scores are protected, but what worries families are the tax documents held by a vendor that was also breached.

## What happened
College Board, which runs the SAT and AP exams in the US, confirmed a data breach on 28/11/2026. According to the organization, attackers used AI tools to find a vulnerability in the professional account sign-up page, triggered student password resets over the Thanksgiving holiday and accessed sign-up names and emails. A third-party vendor that stores financial aid applications (CSS Profile) suffered a separate intrusion in the same period, which the organization believes is linked to the attack. New sign-ups and the CSS Profile were suspended; the number of affected accounts has not been disclosed.

## Why it matters
CSS Profile and IDOC receive SSNs, family income, assets and tax returns. The scores and test question database was untouched, according to the organization, but what was accessed at the vendor is still under investigation, days before financial aid deadlines (1 December) and the 5 December SAT.

## Risk reading
| Vector | Public evidence | Severity |
|---|---|---|
| Flaw in professional account sign-up | Confirmed by College Board to BleepingComputer | High |
| Account takeover via password reset | Student reports and confirmation by the organization | High |
| Intrusion at the financial aid application vendor | Confirmed; scope under investigation | Critical |

## What to do this week
1. List which third parties hold customer documents and which data types each one receives — owner: privacy/DPO.
2. Review sign-up and password reset flows with automated abuse testing — owner: application security.
3. Sign that it worked: in a simulated vendor incident, the list of affected records comes out in hours, not weeks.
