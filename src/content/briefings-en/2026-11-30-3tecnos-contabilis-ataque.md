---
title: "Attack on the Contabilis vendor halts payroll at 18 or more municipalities in Sergipe"
description: "A single accounting vendor went offline and took with it the payroll of municipalities that now do not know what was changed."
pubDate: 2026-11-30T08:32:00-03:00
sourceName: "Infonet"
sourceUrl: "https://infonet.com.br/noticias/economia/problemas-ciberneticos-afetam-folha-salarial-de-duas-prefeituras-de-se/"
cover: "https://covers.duarte.top/covers/20261129-contabilis-prefeituras-sergipe-0754.jpg"
tipo: incidente
pais: br
tags: ["ataque", "terceiros", "setor-publico", "folha-de-pagamento", "brasil"]
---

**In one line:** when the payroll of 18 municipalities depends on a single vendor, the question "what was changed?" has no owner.

## What happened
Since November 25, 2026, Contabilis, the accounting and HR system from 3Tecnos used by municipalities in the Brazilian state of Sergipe, has been unavailable. The vendor reported signs of a possible cyber intrusion and took the platform offline as a security measure. According to Infonet and AJN1, at least 18 municipalities were affected, including Aracaju, Nossa Senhora do Socorro, Itabaiana, Barra dos Coqueiros, Tomar do Geru and Divina Pastora, as well as the Parreiras Horta Health Foundation (FSPH), which confirmed payroll failures.

Tomar do Geru reported improper changes to registration data and unrecognized financial transactions, suspended November payroll processing and filed a police report. Barra dos Coqueiros said the payment scheduled for November 30 will only go out once the systems are back, and also filed a report. Nossa Senhora do Socorro set up a weekend shift to audit the data once access is restored. Sergipe's Public Security Department was called in. In a statement, 3Tecnos says the databases were preserved and that, so far, there is no confirmation of a leak.

## Why it matters
The system holds data on public employees (CPF, bank details, salaries) from several municipalities. The disagreement between the vendor ("data preserved") and a municipality ("records changed") can only be settled with a record of who changed what. Without that trail, each municipality depends on the third party's word to answer to employees, to the ANPD and to the Court of Accounts.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Compromise of a shared vendor (accounting and HR SaaS) | 3Tecnos reports signs of intrusion; at least 18 municipalities affected | High |
| Changes to employee registration and bank data | Tomar do Geru reports improper records and unrecognized transactions | High |
| Payroll disruption | November 30 payments depend on the system coming back | Medium |
| Exposure of personal data | Vendor says there is no confirmation of a leak; investigation ongoing | To be confirmed |

## What to do this week
1. List which employee personal data each payroll and accounting vendor stores, and where — DPO with Procurement.
2. Require by contract the delivery of change logs for registration and bank data, with a delivery deadline during an incident — Legal with IT.
3. Sign it worked: when a vendor has an incident, the company can say within 24 hours which records changed and by which credential.
