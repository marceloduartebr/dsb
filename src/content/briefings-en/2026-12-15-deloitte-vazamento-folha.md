---
title: "Deloitte took 80 days to warn employees about a payroll data breach"
description: "SSNs, bank accounts and salaries of US employees were accessed; the company still won't say how many people were affected."
pubDate: 2026-12-15T08:31:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://securityweek.com/deloitte-notifies-us-employees-of-payroll-data-breach"
cover: "https://covers.duarte.top/covers/20261214-deloitte-vazamento-folha-1231.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "folha-de-pagamento", "eua", "dados-pessoais"]
---

**In one line:** finding the access was quick; learning what was in those records took almost two months.

## What happened
Deloitte has begun notifying employees in the United States about unauthorized access to "internal payroll record data". According to SecurityWeek, the incident was identified on 21 September; on 12 November the investigation concluded that personal and financial data may have been compromised; the emails to employees went out on 10 December, 80 days after discovery, and a notification template was filed with the California Attorney General on 11 December.

The data include names, Social Security numbers, dates of birth, bank account and routing numbers, corporate card numbers (without expiry date or code) and compensation information. The company did not say how many people were affected or how the access happened, and says client data and systems were not affected. The Gentlemen group claimed in October to have breached Deloitte; it is unclear whether the claim refers to this incident, and the company has not confirmed it.

## Why it matters
Payroll data combine identity, bank account and salary in the same record: the full kit for fraud and social engineering against employees. And the gap between detecting the access and understanding its scope shows that the hard question was "what was in there".

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Access to payroll records | Notification to the California Attorney General | High |
| Bank and identity fraud | SSNs and bank accounts in the exposed set | High |
| Scams against employees | Salaries and corporate card data exposed | Medium |

## What to do this week
1. Map where copies of payroll data live (HR, accounting, exports, spreadsheets) — owner: HR and information security.
2. Restrict and log access to those repositories, with alerts for bulk reads — owner: security.
3. Sign that it worked: being able to say in hours, not weeks, which fields and how many people are in each location.
