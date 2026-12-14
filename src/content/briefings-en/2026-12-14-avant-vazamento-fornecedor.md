---
title: "Avant: a vendor credential exposed data on nearly 11 million people for six months"
description: "US fintech notifies 10.9 million people after access with a third party's login that ran from April to October undetected."
pubDate: 2026-12-14T08:35:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://securityweek.com/avant-data-breach-impacts-close-to-11-million-people"
cover: "https://covers.duarte.top/covers/20261211-avant-vazamento-fornecedor-1732.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "fornecedor", "fintech", "estados-unidos"]
---

**In one line:** a vendor login spent months reading a database far larger than Avant's customer base, and nobody noticed until October.

## What happened
Avant, a Chicago fintech that offers personal loans and credit cards in partnership with banks, notified the Oregon Department of Justice (filing dated 7 December 2026) that 10,986,148 people were affected. According to the company's notice, an unauthorized third party accessed stored data using a vendor's credentials. The access apparently began on 8 April and lasted until 26 October; the alert came on 27 October and the involvement of personal data was confirmed on 7 November.

The data varies by person and may include Social Security number, date of birth, phone number, address, email, internal identifier, ID document, and bank account and routing number; for a subset, also Avant-branded card data. The company revoked the vendor's credentials, hired outside experts, notified authorities and offers 24 months of credit monitoring through TransUnion. The extortion group N0n claimed the attack; Avant has not confirmed who was behind it.

## Why it matters
Avant says it has served more than 4 million customers, yet it notified nearly 11 million people. The gap suggests that credit applicants and historical records were within reach of the same credential. Data such as Social Security numbers and bank accounts cannot be changed, and the fraud risk lasts for years.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Vendor credential with broad access | Avant notice: access with a third party's login | High |
| Dwell time | 8 April to 26 October 2026 | High |
| Unrecoverable data (SSN, bank account) | Avant notice and Oregon filing | High |
| Extortion | Claim by N0n, not confirmed by the company | Medium |

## What to do this week
1. List the vendor accounts with read access to customer and applicant databases and what each one reaches — owner: data security.
2. Apply retention to databases of rejected applicants and old records that do not need to stay online — owner: privacy and business.
3. Sign it worked: for each integration, know within minutes which sensitive data it reads and when it last accessed it.
