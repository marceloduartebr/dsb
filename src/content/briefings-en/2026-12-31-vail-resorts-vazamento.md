---
title: "Vail Resorts: breach exposes 8.9 million customer and employee email addresses"
description: "The company speaks of access to a limited portion of its systems; the published data includes Epic Pass purchases, partial card data and compensation."
pubDate: 2026-12-31T17:03:21-03:00
sourceName: "Have I Been Pwned"
sourceUrl: "https://haveibeenpwned.com/Breach/Vail"
cover: "https://covers.duarte.top/covers/20261230-vail-resorts-vazamento-1726.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "extorsao", "turismo", "estados-unidos"]
---

**In one line:** a limited portion of the systems can hold data on millions of people, and the company has not yet said how many.

## What happened

Vail Resorts, a US ski resort operator, confirmed unauthorized access in December 2026. In an email to employees, obtained by the [Vail Daily](https://www.vaildaily.com/news/current-and-former-vail-resorts-employees-should-be-on-high-alert-following-data-breach/) on December 16, CIO Chris Smith said the intruder accessed "a limited portion" of the systems, as part of a campaign against dozens of other large companies. According to the CIO, the activity was detected and contained, and critical systems were not affected. Federal authorities were notified.

The extortion group Inception claimed the attack and published the files. On December 30, Have I Been Pwned (HIBP) added the case to its database, with 8.9 million unique email addresses, 78% of them already present in earlier breaches.

The data varies by person. HIBP lists name, contact details, date of birth, survey responses, Epic Pass purchases and partial card data. Some customer records carry an estimated income range, and employee records include job title and compensation. Passwords do not appear on the list.

In the public statements consulted, Vail does not say how many people were affected, whether customer data was taken or how the intruder got in.

## Why it matters

The technical extent of an incident and its reach over people are different measures. The first emerges in days; the second depends on knowing what data was in each system accessed. Without that map, the number reaches the public through third parties.

The combination also favors scams: anyone who knows the purchase, the date of birth and part of the card number can write a convincing payment request. For employees, job title and compensation serve as bait in messages about payroll and taxes.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Published customer data | 8.9 million email addresses verified by HIBP, with purchases and partial card data | High |
| Employee data | Job title and compensation in some of the records, according to HIBP | High |
| Targeted scams | Risk arising from the exposed data; the company warned employees about login requests | High |
| Way in | Not disclosed by the company | Undefined |

## What to do this week

1. List the databases that hold customers and employees, with the number of people and the types of data in each — data governance.
2. Find derived fields, such as estimated income and consumer profile, and delete those with no defined purpose or retention period — privacy and marketing.
3. Prepare a notice to customers and employees about fake charges and fake HR contacts — communications and security.
4. Sign that it worked: for any system on the list, the team can say within hours how many people are in it and which data would be exposed.
