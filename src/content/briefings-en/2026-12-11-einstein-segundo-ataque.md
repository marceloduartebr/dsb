---
title: "Einstein confirms a second attack in two months, this time with data outside the medical record"
description: "Prescriptions, test orders and self-declared data left through supporting files, and the hospital still does not know the volume."
pubDate: 2026-12-11T08:32:00-03:00
sourceName: "ANTI/HYPE"
sourceUrl: "https://antihype.com.br/c/seguranca/einstein-segundo-ataque-hacker-dados-pacientes/"
cover: "https://covers.duarte.top/covers/20261210-einstein-segundo-ataque-0801.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "saude", "extorsao", "lgpd", "brasil"]
---

**In one line:** the medical record can be intact and health data can still have left through supporting documents nobody inventoried.

## What happened
On 9 December 2026, Hospital Israelita Albert Einstein in São Paulo confirmed in a statement that an investigation with independent experts found unauthorized access to and retrieval of files from part of its database. The security team learned of the case on 2 December, from an extortion message published by a criminal group.

According to the statement, the files include name, CPF, email, phone number and date of birth; care documents, test orders and prescriptions; and data from hiring processes and course enrollments. Some of the documents contained self-declared gender, ethnicity and religion. The hospital says it found no access to the electronic medical record or to test results, that care was not affected and that it notified the ANPD and the Federal Police. Affected people who have been identified are receiving an individual email notice.

The WhiteArmor group claims to hold 164 GB and about 225,000 records with CPF numbers and is demanding the equivalent of US$ 12 million in bitcoin. The hospital has not confirmed the volume or commented on the ransom. On 8 October, Einstein had confirmed another improper access to its patient database, linked to a Federal Police operation in Joinville (SC); it is not known whether the two cases are related.

## Why it matters
Health data is sensitive data under the LGPD, and so are religion and ethnicity. None of them can be changed after a leak. The case shows that protecting the main system is not enough when copies of the same data live in documents, attachments and supporting systems.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Extraction of supporting files (care, tests, prescriptions) | Hospital statement of 9/12 | High |
| Self-declared sensitive data (religion, ethnicity, gender) | Hospital statement | High |
| Extortion and possible publication | WhiteArmor claim, not confirmed | High |
| Scams in the hospital's name using real data | Warning from the hospital itself | Medium |

## What to do this week
1. Map where documents with health or sensitive data exist outside the official system (folders, email, scanning) — owner: DPO with IT.
2. Prepare per-person notification based on what was in each file, not on estimates — owner: legal and privacy.
3. Sign it worked: being able to say, within hours, which data subjects had data in a specific set of files.
