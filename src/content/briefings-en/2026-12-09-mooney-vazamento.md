---
title: "Mooney confirms data theft, refuses the ransom and leaves the attacker to tell the scope"
description: "The Italian payments company admits exfiltration but does not say how many or which records left; the group claims 66 GB."
pubDate: 2026-12-09T08:35:00-03:00
sourceName: "Cybersecurity360"
sourceUrl: "https://www.cybersecurity360.it/nuove-minacce/mooney-conferma-lattacco-informatico-e-il-furto-di-dati-cosa-sappiamo/"
cover: "https://covers.duarte.top/covers/20261208-mooney-vazamento-0711.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "pagamentos", "italia", "gdpr"]
---

**In one line:** refusing the ransom ends the negotiation, not the duty to know what left.

## What happened
In a statement on 5 December 2026, Mooney S.p.A. and Mooney Servizi S.p.A., the Italian payments company of the Intesa Sanpaolo group, confirmed an intrusion with data exfiltration. They say they identified and blocked the access with no impact on operations, did not give in to extortion attempts, notified the authorities on time and informed the people and potentially affected suppliers.

The h4x0r LAaB group claims about 66 GB, with an exfiltration date of 10 July 2026, and says it holds records of more than 100,000 people and merchants: 80,484 tax codes, 37,241 IBANs and 29,787 anti-money-laundering documents. The company has not confirmed these numbers; they are the group's unverified claims.

## Why it matters
Mooney serves a network of tens of thousands of points of sale for bill payments, top-ups and transfers. Identity documents and KYC/AML files enable identity fraud for years and cannot be replaced.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Exfiltration of customer and merchant data | Confirmed by the company, no volume given | High |
| KYC documents and IBANs | Group's claim, not confirmed | High |
| Possible gap between intrusion and detection | Group cites July; company gives no date | Medium |

## What to do this week
1. Identify where copies of KYC and AML documents live outside the main system (folders, exports, test environments) — DPO and compliance.
2. Build the ability to confirm or refute, record by record, a list published by an attacker — data owner and incident response.
3. Sign it worked: a notice to the regulator with volume and categories of data subjects within 72 hours.
