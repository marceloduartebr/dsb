---
title: "IKEA: breach at reviews vendor hits 935,000 Belgians"
description: "Data from product review invitations sent up to August 2024 was still at the vendor in December 2026."
pubDate: 2026-12-22T08:32:00-03:00
sourceName: "ITdaily"
sourceUrl: "https://itdaily.com/blogs/security/yotpo-data-breach-belgian-ikea-customers/"
cover: "https://covers.duarte.top/covers/20261221-ikea-yotpo-vazamento-1741.jpg"
tipo: incidente
pais: eu
tags: ["ikea", "yotpo", "terceiros", "retencao", "gdpr"]
---

**In one line:** the invitation to review a product expired in 2024, but the customer's name and email stayed with the vendor.

## What happened
Ingka Group, IKEA's largest franchisee, confirmed on 17 December 2026 a data breach that originated at Yotpo, which manages product reviews for the chain. In Belgium, about 935,000 IKEA Family customers had their first name, last name and email taken, according to the IKEA Belgium spokesperson speaking to VRT NWS, quoted by ITdaily. They are people invited to review a product before 31 August 2024.

In Singapore, the notice also includes order numbers and dates, according to Cyber Security News. IKEA Belgium says card data was not exposed. Ingka did not disclose the total number of people affected or the full list of countries.

Yotpo told its customers on 10 December that a third party claimed to have accessed data, and declared the access contained on the 14th. The company has not publicly explained how the attacker got in.

## Why it matters
The exposed data looks simple, and the Belgian spokesperson said the information is not sensitive. But a name, an email and, in some markets, an order number are enough for a convincing fake refund. The central question is retention: why contacts from a campaign that ended in 2024 were still in the vendor's environment.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unauthorized access to the reviews vendor | Yotpo notice and Ingka confirmation | High |
| Old contacts kept after use | Invitations before 31 August 2024, according to IKEA Belgium | High |
| Phishing with real order data | IKEA Singapore notice | Medium |

## What to do this week
1. Identify which marketing and review vendors receive customer data and since when. Owner: marketing and DPO.
2. Request deletion of unused records and evidence of that deletion. Owner: DPO and procurement.
3. Sign it worked: every vendor has a defined retention period and the oldest record respects it.
