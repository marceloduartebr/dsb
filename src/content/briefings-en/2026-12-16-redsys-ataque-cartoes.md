---
title: "Redsys confirms an attack on cards typed in online and says it will not notify cardholders"
description: "The company says 500,000 cards, banks say up to 3 million, and the decision not to notify depends on which number is right."
pubDate: 2026-12-16T17:02:00-03:00
sourceName: "Xataka"
sourceUrl: "https://www.xataka.com/seguridad/redsys-confirma-ciberataque-unas-500-000-tarjetas-bancarias-potencialmente-afectadas-espana"
cover: "https://covers.duarte.top/covers/20261215-redsys-cartoes-ataque-1214.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "cartoes", "pagamentos", "espanha", "gdpr"]
---

**In one line:** Redsys used the GDPR to avoid notifying holders of exposed cards, yet its own count of the incident still ranges from 500,000 to 3 million.

## What happened
Redsys, the card payment processor serving most of Spain's banks and savings banks, confirmed on 14 December 2026 a cyberattack on its e-commerce platform. According to the company, the intrusion was detected and contained on 30 November and affected online purchases in which the customer typed in the card details by hand.

- Data exposed, according to Redsys: full card number, expiry date and CVV. The company denies that cardholder names were exposed.
- Scale: about 500,000 cards, under 0.34% of those running on the system, according to Redsys. Banking sources cited by El Confidencial put it at 2 to 3 million.
- Out of scope, according to the company: in-person card terminal payments, Bizum and online purchases with a saved card.
- Redsys says it has found no completed fraudulent transactions linked to the case and is applying anti-fraud rules to the affected card range.
- The AEPD, the Banco de España, CNPIC and the Cybersecurity Coordination Office were notified. The company cited Article 34.3.b of the GDPR to avoid notifying cardholders directly.

## Why it matters
Redsys is core payment infrastructure for an entire country. An attack on the manual-entry flow hits customers of several banks at once, and the issuers pay for reissuing and anti-fraud. The gap between the official figure and the banking sources' figure shows that the scope is still not settled two weeks after containment.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Data capture at the e-commerce checkout | Redsys confirms number, expiry and CVV of hand-typed cards | High |
| Uncertain scope | 500,000 (Redsys) versus 2 to 3 million (banking sources, El Confidencial) | High |
| Follow-on card-not-present fraud | Redsys reports no completed fraud; applies anti-fraud rules to the affected range | Medium |
| Cardholder notification | Redsys invokes GDPR Art. 34.3.b to avoid individual notice | Medium |

## What to do this week
1. Map every flow where card data is typed in (checkout, call center, forms) and which systems and third parties touch it — owner: payments architecture.
2. Make sure transaction logs can rebuild, by time window, which cards went through each flow — owner: security and payment operations.
3. Sign it worked: in a drill, the team delivers the list of cards from a 48-hour window on a specific flow in under a day.
