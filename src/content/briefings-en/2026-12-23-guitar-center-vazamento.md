---
title: "Guitar Center: card data of 4.37 million exposed, with letters going out only two days before Christmas"
description: "The retailer detected the incident on November 27, notified states on December 16 and has not explained how the data was accessed."
pubDate: 2026-12-23T08:32:12-03:00
sourceName: "Hackread"
sourceUrl: "https://hackread.com/guitar-center-data-breach-exposes-info-4m-people/"
cover: "https://covers.duarte.top/covers/20261222-guitar-center-vazamento-0735.jpg"
tipo: incidente
pais: us
tags: ["guitar-center", "varejo", "cartoes", "eua"]
---

**In one line:** 4.37 million people went through the holiday shopping season without an individual notice that their payment data was exposed.

## What happened
Guitar Center, a US musical instrument retailer, reported to US state authorities a breach affecting 4,372,397 people, the figure listed in the Oregon Department of Justice record. The same record shows discovery on 27 November 2026, notification to the state on 16 December and notices being sent on 23 December.

According to Hackread, based on the Massachusetts filing, financial account codes, credit and debit card numbers and information on those accounts were exposed. In Vermont, 8,631 residents are affected. The company is offering 12 months of credit monitoring.

It is not yet known how the attacker got in, how long they had access, whether the data came from the online store, the physical stores or another system, or who is responsible. The public records consulted do not make clear whether card security codes were exposed.

## Why it matters
There are 26 days between discovery and the scheduled date for the letters, right in the holiday shopping season. Card data loses value once the card is blocked, which is why notification time matters. The other question is one of inventory: how many card numbers the company kept, in which systems and for what reason.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Exposure of card and account numbers | State records, according to Hackread | Critical |
| 26-day gap before individual notice | Oregon Department of Justice record | High |
| Unknown origin and duration of the access | Absent from the public records | High |

## What to do this week
1. Look for card numbers outside the payment environment: reports, backups, logs and spreadsheets. Owner: security and data owners.
2. Delete or tokenize anything without a recorded business justification. Owner: payments and compliance.
3. Sign it worked: a new scan finds no readable card numbers outside the PCI DSS scope.
