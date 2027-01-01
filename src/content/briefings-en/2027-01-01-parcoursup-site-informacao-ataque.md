---
title: "Parcoursup: attack hits information site, and ministry says applicants were spared"
description: "Names and work email addresses of staff and contractors were exposed; applications sit on another platform."
pubDate: 2027-01-01T17:03:52-03:00
sourceName: "Radio SCOOP"
sourceUrl: "https://www.radioscoop.com/infos/parcoursup-touche-par-une-cyberattaque-ce-que-l-on-sait-du-piratage_370985"
cover: "https://covers.duarte.top/covers/20270101-parcoursup-ataque-0804.jpg"
tipo: incidente
pais: eu
tags: ["setor-publico", "educacao", "franca", "vazamento"]
---

**In one line:** separating the public site from the application platform limited the damage, according to the ministry, but the site's content still needs explaining.

## What happened

France's Ministry of Higher Education confirmed on December 31, 2026 an attack on parcoursup.gouv.fr, a site with general information about university admission.

According to the ministry, the first names, surnames and work email addresses of Parcoursup staff and of contractors who work on the site were affected. Those people have already been notified. The government says no applicant's personal data was affected, because applications sit on another platform.

The site was taken offline as a precaution, with its return expected early next week. The calendar is unchanged, with registration from January 18. The ministry will file a criminal complaint.

The specialist site FrenchBreaches analysed a file published by the alleged attacker and counted about 2 million technical records, including 32,049 online form submissions. The outlet itself stresses that this number does not equate to victims and that it has not established how many fields contain real personal data. The ministry has not confirmed this analysis.

## Why it matters

The separation between the information portal and the application platform is a good architectural decision, and it is what supports the government's statement.

Institutional sites, however, accumulate contact forms, editor accounts and old records. These are small databases that are often left out of the data inventory.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Staff and contractor data | Names and work email addresses, confirmed by the ministry | Medium |
| Site forms | 32,049 submissions in the file, according to FrenchBreaches; no official confirmation | Medium |
| Scams against applicants | Registration opens on January 18, with the subject in the news | Medium |

## What to do this week

1. List the forms on the institutional site and check where responses are stored and for how long — Marketing and Privacy.
2. Confirm that the public site shares neither credentials nor network with customer systems — Infrastructure.
3. Sign that it worked: old form responses have been deleted, and those that remain have an owner and a retention period.
