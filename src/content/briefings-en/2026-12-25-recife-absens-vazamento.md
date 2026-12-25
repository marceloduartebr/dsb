---
title: "Recife: attack on a health scheduling system may have exposed patient registration data"
description: "The city sees signs that records with SUS card number, mother's name and, in some cases, CPF were copied; medical records were reportedly not accessed."
pubDate: 2026-12-25T17:02:29-03:00
sourceName: "Diario de Pernambuco"
sourceUrl: "https://www.diariodepernambuco.com.br/pernambuco/2026/12/11732416-prefeitura-do-recife-sofre-ataque-hacker-contra-sistema-de-gestao-da-saude.html"
cover: "https://covers.duarte.top/covers/20261225-recife-absens-vazamento-0755.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "saude", "setor-publico", "brasil"]
---

**In one line:** medical records were not accessed, according to the city, but the registration data that identifies the patient may have been copied.

## What happened

The city government of Recife, Brazil, reported on the night of December 23, 2026 that Absens, the platform that manages appointments and exams for the municipal health network, suffered a hacker attack on December 19. Signs were detected that patients' registration records had been copied.

The data possibly accessed includes full name, SUS (public health system) card number and mother's name, plus CPF (Brazilian taxpayer ID) and other personal data in some cases. According to the city, medical records, diagnoses and appointment records were not affected, and health services continue.

The city says it was informed of the incident on December 21. Access was blocked and passwords were changed as a precaution. The patients involved were notified and the case was reported to Brazil's National Data Protection Agency (ANPD). The number of people affected and the method of entry were not disclosed.

## Why it matters

Name, mother's name and CPF are often used to confirm identity in customer service. Combined with the context of an appointment or exam in the public network, they help build a convincing scam. This is data the patient cannot change.

The case also shows that support systems, such as scheduling, concentrate personal data at scale, even without storing clinical history.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Copy of patient registration data | Signs confirmed by the city | High |
| Access to medical records and diagnoses | Denied by the city | Low, based on current information |
| Scams using SUS data | No cases reported; the data makes the approach easier | Medium |
| Unknown extent | Number of people affected not disclosed | Medium |

## What to do this week

1. List the support systems (scheduling, registration, service desk) that store CPF, mother's name or SUS card number — data protection officer and IT.
2. Check in each processor's contract the deadline for reporting an incident and the level of detail required per record — legal and procurement.
3. Stop using mother's name and CPF as sole proof of identity in customer service — operations.
4. Sign that it worked: the team can say, within hours, which data subjects and which fields were in an affected system.
