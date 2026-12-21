---
title: "Quest Diagnostics: 2.45 million people exposed, and 58 days to reach the number"
description: "A nine-day intrusion into the Quanum system exposed test results, diagnoses and SSNs; the first notice to the SEC came out without a count of those affected."
pubDate: 2026-12-21T08:35:00-03:00
sourceName: "SEC (Form 8-K, Quest Diagnostics)"
sourceUrl: "https://www.sec.gov/Archives/edgar/data/1022079/000094787126001111/ss7181133_8k.htm"
cover: "https://covers.duarte.top/covers/20261221-quest-diagnostics-vazamento-0801.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "saude", "sec", "estados-unidos"]
---

**In one line:** Quest Diagnostics took 58 days, from discovery to count, to say that about 2.45 million people had clinical data exposed.

## What happened
On 18 December 2026, Quest Diagnostics filed a Form 8-K (Item 8.01) updating the incident in Quanum Lab Services Manager (LSM), a system clients use to order tests and view results. An unauthorized third party accessed the system between 12 and 21 October 2026; Quest discovered the access on 21 October and made its first announcement on 22 October, with no number of people affected.

According to the new 8-K, about 2.45 million people were affected. The data varies by person and may include name, contact details, gender, date of birth, Social Security number, tests ordered, diagnosis codes, results and health plan name or group and member number. The company says financial data and driver's license numbers were not affected, is sending letters and offers identity monitoring through Kroll. The entry vector and the attacker have not been disclosed.

## Why it matters
A test result or a diagnosis cannot be changed like a password. The gap between discovery (21/10) and count (18/12) shows the cost of not having an inventory of the personal data in each system: rebuilding the scope becomes a project of its own, while data subjects and regulators wait.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Improper access to the ordering and results system | 8-K: access from 12 to 21/10 | High |
| Exposure of clinical data and SSNs | 8-K: tests, diagnoses, results, SSN | Critical |
| Fraud and phishing using health data | Company warns of scams; no report of misuse | Medium |

## What to do this week
1. List which in-house and vendor systems hold test results or diagnoses of customers and employees. Owner: DPO.
2. Review how long that data is kept in vendor portals and the log of who looks it up. Owner: CISO with Procurement.
3. Sign it worked: for any system with health data, the company can say within hours how many data subjects are in it.
