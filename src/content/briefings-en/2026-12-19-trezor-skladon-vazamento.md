---
title: "Trezor: breach at shipping partner Skladon reaches 114,000 customers, with 2021 orders that should have been deleted"
description: "Data on crypto wallet buyers sat for years at the logistics partner despite a deletion policy."
pubDate: 2026-12-19T08:50:00-03:00
sourceName: "Cybersecurity News"
sourceUrl: "https://cybersecuritynews.com/trezor-shipping-data-breach/"
cover: "https://covers.duarte.top/covers/20261215-trezor-skladon-vazamento-1716.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "terceiros", "retencao", "criptomoedas", "europa"]
---

**In one line:** most of the breach came from old records the policy said to delete, and no one checked whether the supplier complied.

## What happened
Trezor, the Czech maker of hardware wallets for cryptocurrencies, published on December 14, 2026 an update on the incident at Skladon, its shipping partner. Skladon confirmed new breaches on December 9 and 13: 10,169 customers with orders between November 8 and December 4, 2026 and 103,964 old orders, mostly from 2021, for a total of 114,133 customers. The records contain name, phone, email, delivery address and order details. The first notice, on November 16, spoke of about 27,000 orders between August 9 and November 7. Trezor says its own systems were not compromised and that recovery phrases, PINs and passphrases were not exposed. It also notified 7,161 customers of its anonymous pickup service. Customers are already reporting scam calls.

## Why it matters
Trezor says Skladon had not removed identifiable data from the old orders, despite a policy requiring deletion or anonymization. The breach quadrupled because of data that should not have existed. For someone buying a crypto wallet, the address and the purchase value also become a physical risk. The company cut retention at Skladon from 90 days to 24 hours after delivery, but only after the incident. In September, another shipping partner, ShipMonk, had already exposed data on about 67,000 US customers kept from a previous contract.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unauthorized access to the supplier's shipping system | Trezor notice of 11/16 and update of 12/14 | High |
| Retention beyond policy at the third party | 103,964 orders from 2021 not anonymized | High |
| Phone and email scams using real order data | Customer reports cited by Trezor | High |

## What to do this week
1. List the suppliers that receive customers' personal data and ask for evidence of what each one still keeps, by record age — owner: privacy/DPO.
2. Make the retention period and proof of deletion (a report or attestation with counts) an auditable clause in logistics contracts — owner: legal and procurement.
3. Sign it worked: a report showing, per supplier, zero identifiable records beyond the contracted period.
