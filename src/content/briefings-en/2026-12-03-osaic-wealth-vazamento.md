---
title: "Osaic Wealth: eight days of access and 3.3 million people notified"
description: "The US brokerage exposed names, Social Security numbers and account numbers; the scope was set by what the breached systems could already see."
pubDate: 2026-12-03T17:05:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/osaic-wealth-data-breach-affects-3-3-million-individuals/"
cover: "https://covers.duarte.top/covers/20261203-osaic-wealth-vazamento-0801.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "servicos-financeiros", "estados-unidos"]
---

**In one line:** the intruder spent eight days inside Osaic Wealth and took what the compromised systems already reached: names, Social Security numbers and account numbers of 3.3 million people.

## What happened
Osaic Wealth, an independent broker-dealer and investment adviser based in Scottsdale (Arizona), notified 3,336,120 people, according to a filing with the Oregon Department of Justice cited by SecurityWeek on 2 December 2026. In its letter to customers, dated 25 November and published by the California Attorney General, the company says that:

- on 9 November it found signs of unauthorized access;
- on 11 November it confirmed access to customer data;
- the access took place between 1 and 9 November;
- on 15 November it concluded that the records included name, Social Security number, account number, phone, email and possibly other information provided to Osaic.

The company is offering free credit monitoring. It did not disclose the entry vector, and no group had claimed the attack at the time of publication.

## Why it matters
A tax identifier plus an account number is the basic kit for identity fraud and social engineering against investment clients. The letter describes the data taken as "accessible through those systems": the size of the incident was set by how exposed the data already was, not by the attacker's skill.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unauthorized access for eight days | Osaic letter (1 to 9 Nov) | High |
| Tax identifier and account number together | Osaic letter and Oregon filing | High |
| Entry vector not disclosed | SecurityWeek | Medium |

## What to do this week
1. List the systems that read tax identifiers and account numbers together and justify each access — owner: data security.
2. Remove from those systems the fields they do not need for their function (mask or tokenize) — owner: architecture and product.
3. Sign that it worked: for any breached system, the team can answer within hours which personal data it reached.
