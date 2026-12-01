---
title: "Cendyn: CRM API flaw exposes guests of hotel chains"
description: "The hotel was not breached; the vendor that holds its guests was, and the scams have already started."
pubDate: 2026-12-01T08:35:00-03:00
sourceName: "Rosewood Hotel Group"
sourceUrl: "https://www.rosewoodhotels.com/en/cendyn-data-security-incident"
cover: "https://covers.duarte.top/covers/20261129-cendyn-vazamento-hoteis-1909.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "terceiros", "hotelaria", "api", "phishing"]
---

**In one line:** a vendor holding a full copy of the guests became the single point of failure for several hotel chains.

## What happened
According to a notice from Rosewood Hotel Group, Cendyn, a CRM and software provider for the hospitality industry, reported on November 25, 2026 that a vulnerability in one of its application interfaces allowed unauthorized access to guest and reservation data between November 20 and 23. On November 26, Cendyn confirmed that Rosewood reservations were included. The data may include name, contact details, address, confirmation number, dates, room type and rate and, for some guests, date of birth, gender and nationality. Cards, passwords and identity documents were not involved. Rosewood says other hotels in the sector were affected and that guests have already received fraudulent messages.

## Why it matters
Reservation data makes payment scams extremely believable. And the incident shows that a hotel's data perimeter includes every vendor that keeps copies of its guests.

## Risk reading
| Vector | Public evidence | Severity |
|---|---|---|
| Vulnerability in a vendor API | Rosewood notice | High |
| Reservation data used in payment fraud | Messages already received by guests | High |
| Several clients concentrated in one vendor | Other hotels affected | Medium |

## What to do this week
1. List the vendors that hold customer data and the fields each one keeps — third-party management.
2. Tell customers which payment and contact channels are official — customer service and communications.
3. Sign it worked: answering within a day which customers sit with an affected vendor.
