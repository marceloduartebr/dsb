---
title: "NHG Health: satisfaction survey opens access to data on 1.1 million people"
description: "Singapore's public healthcare network discovered in December three intrusions into its CRM that took place in August and September."
pubDate: 2026-12-28T08:33:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/singapore-healthcare-data-breach-impacts-11-million-people/"
cover: "https://covers.duarte.top/covers/20261225-nhg-health-singapura-vazamento-1215.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "saude", "crm", "singapura"]
---

**In one line:** medical records sat in another system, but the CRM kept chronic disease codes next to names and identity document numbers.

## What happened

NHG Health, a public healthcare network in Singapore, and Synapxe, which runs technology for the country's public health system, reported on December 24, 2026 that personal data of about 1.1 million people had been accessed without authorization.

The patient relationship system (CRM) was accessed on three occasions, in August and September. This was discovered on December 22, during a threat check. The entry point was a satisfaction survey application: the preliminary investigation points to a weakness in the application and misuse of a session key, which made it hard to separate the intruder's access from legitimate access.

The data includes name, contact details, national identity document number (NRIC), age and administrative codes for chronic diseases. Medical records and financial data are held in separate systems and, according to the statement, were not accessed.

The Health Minister, Ong Ye Kung, said there is no evidence that the data was altered or extracted, and no ransom demand. In the minister's view, it may have been an opportunistic attack using AI tools. The authorities have not confirmed which tool was used. The cybersecurity agency, the data protection commission and the police were notified, and the exact cause is still under investigation.

## Why it matters

Satisfaction surveys usually enter the inventory as a marketing tool. When one talks to the CRM, it inherits the CRM's reach.

An administrative code is also health data if it reveals that someone has a chronic disease. In Brazil, the LGPD treats health data as sensitive, whether it sits in a medical record or in a registration field.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Survey app exposed to the internet | Entry point confirmed in the preliminary investigation | High |
| Misuse of a session key | Confirmed; made detection harder | High |
| Chronic disease codes in the CRM | Access confirmed | High |
| Data extraction | No evidence, according to the minister | Under investigation |

## What to do this week

1. List the survey and form applications connected to the CRM and what each credential can read — CRM owner.
2. Look for fields that reveal health conditions outside clinical systems — privacy and data.
3. Shorten session key lifetimes and alert on bulk reads by integration accounts — security.
4. Sign that it worked: the survey credential reads only the survey's fields.
