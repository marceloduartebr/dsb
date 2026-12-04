---
title: "Prevent Senior confirms unauthorized access to members' data and does not say how many were affected"
description: "Prescriptions, test results and payment slips may have been accessed; the health plan says it contained the attack but still cannot state the reach."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "CISO Advisor"
sourceUrl: "https://www.cisoadvisor.com.br/prevent-senior-ataque-hacker/"
cover: "https://covers.duarte.top/covers/20261204-prevent-senior-beneficiarios-0727.jpg"
tipo: incidente
pais: br
tags: ["saude", "vazamento", "lgpd", "brasil"]
---

**In one line:** the health plan contained the attack, but still describes the reach in possible categories, not in records.

## What happened
Prevent Senior confirmed that a hacker attack led to unauthorized access to members' data. According to CISO Advisor (3 December 2026), the notice sent to customers says that personal data, payment slip information and care-related data, such as prescriptions, test results and assistance information, may have been accessed. The company says it blocked the access, strengthened security, that the incident is contained and that there is no evidence of public disclosure or misuse. The police and the ANPD (Brazil's data protection authority) were notified. The health plan did not give the date of the attack or the number of members affected.

## Why it matters
Health data is sensitive personal data under the LGPD and cannot be changed once exposed. The plan's members are elderly, a favorite target of fake payment slip and fake agent scams, and the notice already tells them to distrust payment requests. It is the second recent case among health plans focused on older people, after MedSênior.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Access to care data (prescriptions, test results) | Customer notice cited by CISO Advisor | High |
| Fraud with fake payment slips and contacts in the plan's name | The company's own warning to members | High |
| Unknown reach (no number of affected people or date) | Missing from the notice | Medium |

## What to do this week
1. Map which systems hold prescriptions, test results and billing data and who has access to each — owner: DPO with the data team.
2. Rehearse answering "which records of this data subject were in system X" in under 24 hours — owner: information security.
3. Sign it worked: the notice to data subjects goes out with fields per person, not a generic list of categories.
