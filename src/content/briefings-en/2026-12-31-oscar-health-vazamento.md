---
title: "Oscar Health: three intrusions in under a month expose data on 8.1 million people"
description: "An employee account, fake provider registrations and stolen credentials gave access to SSNs and clinical data at the US health insurer."
pubDate: 2026-12-31T17:03:21-03:00
sourceName: "Oscar Health"
sourceUrl: "https://www.hioscar.com/datasecuritynotice"
cover: "https://covers.duarte.top/covers/20261231-oscar-health-vazamento-0802.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "saude", "identidade", "terceiros", "estados-unidos"]
---

**In one line:** the insurer lost data through three separate routes, and one of them was the registration of fake providers on its own portal.

## What happened

Oscar Health, a US health insurer, described three incidents in a notice updated on December 23, 2026:

- **Employee account:** accessed without authorization and used to copy member data on November 22 and 23. The company identified the case on November 23.
- **Fake provider accounts:** on November 24, Oscar found that healthcare provider accounts had been fraudulently registered on its portal. They were used to obtain eligibility data and, in some cases, to submit fraudulent claims. The company says those claims have been or are being reversed.
- **Compromised credentials:** around December 12, the company found that credentials belonging to providers, brokers and members were being used. According to Oscar, they appear to have been obtained outside the company, for example on account holders' devices. In some cases, data was downloaded.

The Texas attorney general's listing, published on December 28, shows 8,103,237 people affected, 1,584,789 of them in the state. Oscar's notice does not give a total. The company says the vast majority of members were not affected by more than one of the cases.

The data varies by person and includes name, address, date of birth, SSN, diagnoses, treatments, test results, medications, member number and claims history. Letters began going out on December 23, with free identity monitoring.

Oscar says the incidents did not affect service and that it does not expect a material impact on its operations or finances.

## Why it matters

The health data has already been used for fraud: the company itself confirms false claims made with member information. Nor can diagnoses and test results be changed like a password.

The case also shows that the partner portal is part of the exposure surface. Employees, providers, brokers and members come in through different doors and reach data in the same database.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Employee account | Data copied on November 22 and 23, confirmed by the company | High |
| Fraudulent provider registration | Eligibility lookups and false claims, confirmed by the company | High |
| Credentials obtained outside the company | Portal access and data downloads in some cases | High |
| Scale | 8,103,237 people, according to the Texas listing; no total in Oscar's notice | Critical |

## What to do this week

1. Review partner registrations created in the last 90 days and confirm identity through an independent channel — Third-party management.
2. Limit how many records each partner account can look up per day and alert on unusual volumes — Security and application owners.
3. Require phishing-resistant MFA on partner portals and invalidate sessions for credentials found in infostealers — Identity.
4. Map which databases with sensitive data each portal can reach — Privacy and data.
5. Sign that it worked: the team can list, by partner account, which records were looked up in the last week.
