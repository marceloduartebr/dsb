---
title: "PowerSchool pays US$1.2 million to New York over school data breach"
description: "The settlement cites missing MFA, insufficient monitoring and former customers' data that the company should have deleted."
pubDate: 2027-01-01T12:34:30-03:00
sourceName: "Procuradoria-Geral de Nova York"
sourceUrl: "https://ag.ny.gov/press-release/2026/attorney-general-james-secures-12-million-education-technology-company-failed"
cover: "https://covers.duarte.top/covers/20270101-powerschool-acordo-nova-york-1228.jpg"
tipo: noticia
pais: us
tags: ["powerschool", "educacao", "retencao-de-dados", "mfa", "sancao"]
---

**In one line:** the settlement penalizes the lack of basic controls and the keeping of data that should already have been deleted.

## What happened

New York Attorney General Letitia James announced on December 31 a US$1.2 million settlement with PowerSchool, together with the state's Education Department.

According to the investigation, around August 2024 intruders used the credential of a technical support engineer at a subcontractor to enter PowerSource, the support portal for the school information system. At the time, the company did not require multi-factor authentication for certain administrative users.

Between December 21 and 28, 2024, the same credential was used to access data on 1,486,090 students and teachers in New York. It included names, dates of birth, contact details and, in some cases, allergies and Social Security numbers, the latter for about 90,723 people.

PowerSchool only learned of the attack on December 28, when it received an email from the intruders.

## Why it matters

The intruders also took files of former customers that PowerSchool had not deleted, despite internal policies and contracts that required deletion.

The settlement requires the company to maintain a security program with detection of anomalous activity, limits on access to student data, annual notice to customers about retention and deletion, and deletion of data within 90 days of the end of the contract.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Subcontractor credential without MFA | Identified by the state investigation | Critical |
| Undetected access for four months | From August to December 2024 | High |
| Former customers' data not deleted | Files taken in the intrusion | High |

## What to do this week

1. Require MFA on all support portals, including for third-party accounts. Owner: identity.
2. Identify data from ended contracts that is still in production, backups or ticket attachments. Owner: privacy and IT.
3. Create an alert for bulk queries made by support accounts. Owner: SOC.
4. Sign that it worked: proof of deletion for each former customer and no support account without MFA.
