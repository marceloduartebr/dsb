---
title: "Nestlé confirms data access but still does not say how many were affected"
description: "The company went from investigation to confirmation in three days, while two groups talk of nearly 1 million records."
pubDate: 2026-12-11T12:35:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/nestle-confirms-hackers-accessed-employee-and-consumer-data/"
cover: "https://covers.duarte.top/covers/20261210-nestle-vazamento-confirmado-1449.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "nestle", "entra-id", "europa"]
---

**In one line:** Nestlé confirmed access to employee, consumer and partner data, but the count going around is still the criminals' count.

## What happened
On 10 December, Nestlé confirmed that attackers accessed data of employees and of some consumers and partners. Three days earlier, the company only said it was investigating a possible attack. According to SecurityWeek, the company says it has contained the incident, brought in outside experts and begun notifying authorities, and that it will contact those affected when appropriate. Operations continue as normal.

Nestlé did not say how many people were affected, what data left or how the attacker got in, and did not name the groups claiming the attack. Emperador claims 51 GB with about 988,000 records and is demanding US$80 million; The Cabal says it has more than 987,000 records from the Entra ID directory. HackRead found identical records in both groups' samples, suggesting a common origin.

## Why it matters
The identity directory concentrates data on employees, visitors and partners from many countries. Each group of data subjects has a different regulator and deadline. Without knowing who was in the database and where they live, the company cannot notify in time.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Access to employee, consumer and partner data | Nestlé's confirmation (10/12) | High |
| Extraction of the Entra ID directory | The Cabal's claim, unconfirmed | High |
| US$80 million extortion | Emperador's claim, unconfirmed | Medium |

## What to do this week
1. List which personal data the identity directory holds beyond name and email (documents, photos, phone numbers) — owner: IAM with the DPO.
2. Map the directory's data subjects by country to know which notification deadlines apply — owner: legal/privacy.
3. Sign that it worked: being able to answer within a day "how many people, what data and in which countries" for an identity database.
