---
title: "LifeStance confirms breach through a marketing vendor after extortionists warned patients"
description: "The Redwire group says it has data on 2.1 million mental health patients; the company confirms access through a third party and does not give the scope."
pubDate: 2026-12-04T12:35:00-03:00
sourceName: "TechCrunch"
sourceUrl: "https://techcrunch.com/2026/12/02/hacking-group-claims-data-breach-at-therapy-platform-lifestance-by-mass-emailing-patients/"
cover: "https://covers.duarte.top/covers/20261203-lifestance-vazamento-0801.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "saude", "terceiros", "extorsao", "estados-unidos"]
---

**In one line:** the medical records may have been left out, but the link between patient and therapist, kept at a marketing vendor, is already health data.

## What happened
In the early hours of 2 December 2026, patients of LifeStance Health, a US mental health network with more than 8,000 clinicians, received emails from the Redwire group, sent from compromised accounts, claiming their data had been stolen and pointing to a leak site. The group says it has data on 2.1 million people and claims the company did not pay. TechCrunch examined a copy and found names, emails, phone numbers, referral source, in some cases the clinician's name, plus thousands of reviews and support tickets with information about care. LifeStance confirmed that a third party accessed data "through a third-party site", an unnamed marketing vendor, said it has no indication of access to the electronic health record and that its review continues. The 2.1 million figure was not confirmed by the company.

## Why it matters
In mental health, the care relationship itself is sensitive: knowing who is whose patient enables blackmail and highly targeted scams. The case shows that health data also flows outside the clinical system, in marketing, review and support tools, which rarely make it into the sensitive data inventory. And the warning came first from the attacker, which shortens the time the company has to understand the scope.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Marketing vendor holding patient data | LifeStance's confirmation to TechCrunch | High |
| Free text in tickets and reviews | Files seen by TechCrunch | High |
| Extortion with direct contact to data subjects | Redwire's emails to patients | High |
| Scope still undefined | 2.1 million is the group's figure | Medium |

## What to do this week
1. List which customer data each marketing, CRM and support tool receives, including free-text fields — owner: DPO with marketing.
2. Review contracts and access for vendors that hold data revealing health or financial relationships — owner: third-party management.
3. Sign it worked: faced with a breach notice at a vendor, the company answers within hours which data subjects and which fields were there.
