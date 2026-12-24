---
title: "Sompo: the same vendor, two incidents, 27.57 million records"
description: "A survey system held policy numbers, dates of birth and free-text answers that may contain health data."
pubDate: 2026-12-24T12:33:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/insurance-giant-sompo-warns-of-breach-exposing-276-million-records/"
cover: "https://covers.duarte.top/covers/20261223-post-348-1252.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "terceiros", "seguros", "dados-de-saude", "japao"]
---

**In one line:** a customer survey tool piled up an insurer's data, and the vendor had its second incident in two months.

## What happened
Sompo Japan said up to 27.57 million records may have been exposed after unauthorized access, on December 4, 2026, to the servers of "i-entry", a survey system operated by Scala Communications. The first notice came out on December 7. According to SecurityWeek, the intruders had access for about 15 hours.

There are 11.62 million records with name, contact details, date of birth and policy number, plus another 4.67 million with name, contact details and policy of insured people and policyholders. There are 960,000 free-text answers, which may include health information, and 9.7 million records that identify someone only if matched against Sompo's own database. The figure counts records, not people.

The company says bank data, card data and the national identification number were not exposed, that its internal systems were not compromised and that there is no sign of publication or misuse. On October 7, Sompo had already announced an incident in another Scala system, "i-ask".

## Why it matters
Sompo says it asked Scala to strengthen security after October. The second incident happened anyway. Asking for stronger security does not reduce the volume stored at the vendor, and a free-text field takes whatever the customer decides to write, including sensitive data nobody planned to collect.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| i-entry servers accessed at the vendor | Sompo statement, cited by the press | High |
| Free-text answers with possible health data | Sompo statement, cited by the press | High |
| Second incident at Scala in two months | Notices of October 7 and December | High |

## What to do this week
1. Identify the survey and form tools operated by third parties and how long the answers are retained — owner: privacy.
2. Look for sensitive data in free-text fields and delete whatever is past its retention period — owner: each survey's owner.
3. Sign that it worked: the vendor provides proof of deletion, and the stored volume drops at the next measurement.
