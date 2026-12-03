---
title: "Estapar warns customers that a legacy database of the Vaga Inteligente app held full card numbers with CVV and was accessed"
description: "The 4 October attack only became a customer notice on 1 December, and the company does not say how many were affected."
pubDate: 2026-12-03T08:35:00-03:00
sourceName: "Olhar Digital"
sourceUrl: "https://olhardigital.com.br/2026/12/01/seguranca/ataque-hacker-a-estapar-compromete-dados-de-cartoes-e-documentos-de-clientes"
cover: "https://covers.duarte.top/covers/20261202-estapar-vazamento-cartoes-0802.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "cartao", "dados-legados", "lgpd", "brasil"]
---

**In one line:** the breached database belonged to an old app and still stored card security codes, data that should not have been kept at all.

## What happened
On 4 October 2026, a third party gained unauthorized access to part of the legacy database of Estapar's former Vaga Inteligente app. According to the company's official statement and the emails sent to customers, reported by Olhar Digital on 1 December, on 26 October Estapar concluded that customers' personal data may have been affected: full card number, security code (CVV), expiration date, cardholder name and identity document number.

The company says it could not confirm whether the data was copied or transferred out of its systems and found no evidence of public disclosure. It blocked access, rotated credentials, isolated and shut down the compromised system and hired outside specialists. The ANPD and the issuers of cards still valid were notified, and customers are being told individually. Estapar does not say how many customers were affected; one of the notices mentioned a card registered in January 2019.

## Why it matters
A full card number with CVV plus an identity document is the set that enables immediate fraud. And PCI DSS forbids storing the security code after the transaction is authorized. The data sat in a legacy database of an old app, the kind of environment that tends to fall outside inventory and monitoring.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Legacy database with card data | Estapar's statement cites the database of the former Vaga Inteligente app | High |
| CVV storage | Customer email lists the security code among the data | High |
| Time to notice | Attack on 4/10, conclusion on 26/10, customer notice on 1/12 | Medium |
| Unknown reach | Company gives no number of affected people and does not say whether data was copied | Medium |

## What to do this week
1. List the databases of discontinued systems and apps that still exist and what they hold — owner: CISO with architecture.
2. Search for card data and CVV outside the PCI environment, including legacy databases and backups — owner: data team and PCI compliance.
3. Sign it worked: every legacy database has a recorded owner, purpose and disposal date, and none stores CVV.
