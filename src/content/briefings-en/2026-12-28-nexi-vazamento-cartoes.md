---
title: "Nexi confirms theft of card data from 42,000 transactions, with CVV in some cases"
description: "The Italian payments group puts a number on the incident but does not say how many people were affected or why the codes were accessible."
pubDate: 2026-12-28T17:02:52-03:00
sourceName: "Nexi"
sourceUrl: "https://www.nexi.it/it/news/2026/dicembre/informativa-protezione-dati-personali"
cover: "https://covers.duarte.top/covers/20261227-nexi-vazamento-cartoes-1808.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "pagamentos", "italia", "pci dss"]
---

**In one line:** the volume is small, but the presence of the CVV forces the question of where that data was and why.

## What happened

On December 10, 2026, Nexi detected unauthorized access to one of its systems. In a notice dated December 21, the Italian payments group confirmed, with a high degree of certainty, the theft of transaction data, including card data. In a limited number of cases, the security code (CVV) was also involved. In an even smaller number, contact data.

On the 25th, the company said the incident affected about 42,000 transactions, or 0.0001% of the roughly 42 billion it processes per year. It says it has notified the affected customers, the card networks and the authorities, including the Garante, Italy's data protection regulator.

Nexi did not disclose the number of cards or people, the system affected, the method of entry or the duration of the access. Transactions are not the same as cards: the same card can appear more than once.

## Why it matters

According to the PCI Security Standards Council, in guidance cited by Agenda Digitale, the CVV cannot be stored after authorization, not even encrypted. The exception applies to issuers and companies that serve them, with a legitimate need.

It is not known whether the codes were captured in transit, were in an issuing environment or remained in logs and copies. It is therefore not possible to say that the standard was breached.

The company stresses that strong authentication prevents this data from being used on its own in transactions subject to it. The risk remains in purchases that do not require that step and in scams that use real data to gain trust.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Card data | About 42,000 transactions, according to Nexi | High |
| CVV | Limited number of cases; quantity not disclosed | High |
| Contact data | An even smaller number of cases | Medium |
| System and duration of access | Not disclosed | Under investigation |

## What to do this week

1. Search for card numbers and CVVs in logs, test databases and exports — data security and engineering.
2. Confirm that the CVV is discarded after authorization in every payment integration — payments and PCI compliance.
3. Ask payment providers which data they retain and for how long — third-party management.
4. Sign that it worked: the scan finds no CVV outside the authorization flow, and the result is documented.
