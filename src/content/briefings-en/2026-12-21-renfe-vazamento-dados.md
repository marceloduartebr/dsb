---
title: "Renfe confirms theft of user data: extracted on the 13th, detected on the 14th"
description: "The Spanish rail operator lost emails, phone numbers, hashed passwords and Más Renfe numbers, and still does not know how many customers were affected."
pubDate: 2026-12-21T08:35:00-03:00
sourceName: "Xataka"
sourceUrl: "https://www.xataka.com/seguridad/renfe-confirma-robo-datos-usuarios-detectar-ciberataque-pasado-lunes"
cover: "https://covers.duarte.top/covers/20261221-renfe-vazamento-dados-0718.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "transporte", "espanha", "gdpr"]
---

**In one line:** Renfe only detected the intrusion after the data had already left, and three days after confirming it still does not know how many users were exposed.

## What happened
Renfe Viajeros confirmed on 18 December 2026 the theft of data belonging to users registered on its website. According to the preliminary findings released by the company, the attack began on 11 December, the data was extracted on 13 December and the unauthorized access to corporate systems was detected on 14 December.

Affected data includes emails, phone numbers, hashed passwords and Más Renfe loyalty card numbers. The company says there is no record of bank card data or identity document numbers being compromised. The number of people affected has not been disclosed.

Renfe changed passwords, applied fixes, restricted connections, opened a forensic investigation with outside experts, reported the case to the Guardia Civil and notified the AEPD. It also recommends that users change their passwords.

## Why it matters
The order of the dates shows the problem: the exfiltration happened before detection. Without a map of which personal data sat in each system, the company has to rebuild the scope after the fact, which delays notice to data subjects and the response to the AEPD. The case adds to a run of confirmed incidents in Spain in December (Redsys, the Tax Agency, Aena).

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unauthorized access to corporate systems | Confirmed by Renfe; vector not disclosed | High |
| Password reuse by customers | Password hashes stolen; algorithm not disclosed | High |
| Phishing using contact and loyalty program data | Emails, phone numbers and Más Renfe numbers exposed | Medium |

## What to do this week
1. Map where customer emails, phone numbers and loyalty identifiers live and which systems can access them. Owner: DPO with data architecture.
2. Check the hashing algorithm for customer passwords and the time to detect bulk exports. Owner: CISO.
3. Sign it worked: the company can list, within hours, which data subjects were in a specific database.
