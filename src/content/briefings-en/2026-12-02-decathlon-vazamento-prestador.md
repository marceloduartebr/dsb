---
title: "Decathlon confirms access to customer data through an external provider, with orders dating back to 2021"
description: "About 137,500 emails and 255,000 order lines leaked via an unnamed supplier; the account database was not hit, but the old data was there."
pubDate: 2026-12-02T08:36:00-03:00
sourceName: "Cyber Security News"
sourceUrl: "https://cybersecuritynews.com/decathlon-data-breach"
cover: "https://covers.duarte.top/covers/20261201-decathlon-vazamento-prestador-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "terceiros", "varejo", "franca", "gdpr"]
---

**In one line:** the provider kept delivery data for orders up to five years old, and that is how decathlon.fr customers were exposed.

## What happened
Decathlon confirmed to Ouest-France a malicious access to personal data of decathlon.fr customers, which took place on November 22, 2026, at an external service provider that was not named. A file was posted on a criminal forum the same day. FrenchBreaches' analysis counted 163,646 contact and delivery records, with 137,550 distinct emails, and 255,011 order lines; Have I Been Pwned added about 137,500 addresses on November 29. The fields include name, email, phone, address, order reference and status, delivery date and tracking, with records going back to 2021. The company says no passwords or bank details were involved, that it blocked the access, and that it will notify customers and the CNIL.

## Why it matters
The main account database was not hit, but that did not reduce the exposure: the supplier held enough of a copy to identify the customer, what they bought and where they live. Records from 2021 indicate that retention at the third party did not keep pace with the end of the service provided.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| External provider holding a copy of customer data | Decathlon's confirmation to Ouest-France | High |
| Long retention at the third party | Records since 2021 (FrenchBreaches, HIBP) | High |
| Delivery phishing with real context | Order, date and address in the file | Medium |
| Unnamed supplier | No disclosure as of 11/30 | Medium |

## What to do this week
1. List the logistics, customer service and marketing suppliers that receive order data and how long each one keeps it — owner: DPO with Procurement.
2. Require evidence of deletion (not just a clause) of closed-order data kept beyond the contractual period — owner: Legal and third-party management.
3. Sign that it worked: for each supplier, a dated inventory of what it holds and the oldest record date.
