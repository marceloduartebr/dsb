---
title: "ezTaxReturn: breach affects about 2.6 million customers in the US"
description: "State records cite SSNs, income and tax documents, but do not say how the access happened."
sourceName: "SecurityWeek"
pubDate: 2026-12-31T08:32:16-03:00
sourceUrl: "https://www.securityweek.com/eztaxreturn-data-breach-impacts-2-6-million-people/"
cover: "https://covers.duarte.top/covers/20261230-eztaxreturn-vazamento-1417.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "dados-fiscais", "ssn", "eua"]
---

**In one line:** a tax filing service exposed the most useful data set for tax fraud, on the eve of filing season.

## What happened

ezTaxReturn, an online tax filing service in the United States, had a breach that affects about 2.6 million customers, according to records published by authorities in Oregon and Wisconsin and reported by SecurityWeek.

The record from Wisconsin's consumer protection department (DATCP) gives December 10, 2026 as the date of the incident and December 21, 2026 as the date of the public notice. The data accessed includes name, Social Security number (SSN), wages and income from the W-2 form, and tax documents.

SecurityWeek did not find a company statement or a copy of the letter sent to customers, and has asked for comment. It is unclear how the access happened or whether the data was copied. No known group has claimed the attack.

## Why it matters

SSNs and income cannot be changed like a password. Together, they make it easier to file false returns, open credit and run scams that cite the victim's employer.

The case is also about retention. Tax services accumulate documents from several years, and the reach of an incident grows with everything that was kept without need.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Access to ezTaxReturn's systems | Incident recorded in two states; method not disclosed | High |
| SSNs, W-2s and tax documents | Listed as accessed in the Wisconsin record | Critical |
| Copying of the data | Not clarified at the time of publication | High, pending confirmation |

## What to do this week

1. Map where tax and income documents are kept, including attachments and copies held by vendors — Privacy and Data.
2. Review the retention period for these documents and delete what is past it, with a record — Legal and IT.
3. Sign that it worked: the company can list, per person, which income documents it keeps and until when.
