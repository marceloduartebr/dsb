---
title: "Port of Rotterdam confirms theft of employee data and leaves the reach open"
description: "The authority of Europe's largest port says customers were not affected, but does not say how many employees nor when it detected the attack."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/port-of-rotterdam-authority-investigates-data-breach-exposing-employee-info/"
cover: "https://covers.duarte.top/covers/20261204-porto-roterda-funcionarios-0727.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "infraestrutura-critica", "gdpr", "europa"]
---

**In one line:** corporate data on employees of critical infrastructure is raw material for targeted phishing.

## What happened
The Port of Rotterdam Authority (Havenbedrijf Rotterdam), owned by the municipality of Rotterdam and the Dutch state, said attackers accessed employees' personal data in a recent cyberattack, according to BleepingComputer (3/12/2026), citing the authority's own statement. Names, job titles, phone numbers and corporate email addresses were exposed. The company says it secured its systems shortly after detection, notified those affected, that ship traffic was not affected and that there is no sign of access to data of customers, suppliers or other port companies. It did not disclose the date of detection, the number of employees affected (the authority has more than 1,400) or who was behind it.

## Why it matters
The port is European critical infrastructure. A directory with the names, roles and contacts of the people who run the port makes phishing, voice fraud and social engineering against the partner chain easier.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Access to a system holding employee data | Authority's statement | Medium |
| Targeted phishing based on the directory | Inferred from the data exposed | Medium |
| Reach into customer data | Denied by the authority, no technical detail | To be confirmed |

## What to do this week
1. Map which systems hold the employee directory and who else can be reached from them — security and HR.
2. Warn partners and suppliers about possible fraudulent contacts in the company's name — communications and procurement.
3. Sign it worked: the company can prove, with logs and inventory, which data the intruder did not reach.
