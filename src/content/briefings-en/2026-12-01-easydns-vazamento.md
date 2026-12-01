---
title: "easyDNS confirms breach that took customer data, email hashes and AWS keys stored in the control panel"
description: "The attacker got in through an internal monitoring system; customers noticed the misuse of their keys before the company did."
pubDate: 2026-12-01T17:05:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://bleepingcomputer.com/news/security/easydns-data-breach-exposes-customer-personal-info-aws-keys"
cover: "https://covers.duarte.top/covers/20261130-easydns-vazamento-1236.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "terceiros", "aws", "segredos", "dns"]
---

**In one line:** a vendor that holds its customers' secrets became the shortcut into those customers' cloud.

## What happened
Canadian domain registrar easyDNS confirmed that an intruder gained access on 11/25/2026 through an internal monitoring system that could run commands on several servers. The same day, the attacker copied tables from the customer database and read AWS API keys stored in the control panel. The company detected the breach on 11/26, after an unauthorized login to its AWS account and customer reports of key misuse (BYOK). About 550 customers (roughly 600 BYOK keys and 150 sub-account keys) were warned that day; on 11/27, about 100,000 active users were notified.

The exposed data varies by customer: names, emails, addresses, phone and fax numbers; limited billing data (last four digits and expiry date of the card, postal code); password hashes for 28,941 easyMail mailboxes across 14,780 domains (unsalted SHA-256, according to BleepingComputer); a legacy file with 6,413 SMTP passwords for inactive accounts; and AWS and BYOK keys. According to the company, full card numbers, account passwords and easyDNS REST API keys were not taken. The monitoring system was shut down, all control panel passwords will be reset and customers were told to rotate their AWS keys immediately.

## Why it matters
Cloud keys stored with vendors sit outside most companies' secrets inventory. When the vendor is breached, the attacker's access does not stop there: it moves on to the customers' accounts. And the vector here was a monitoring tool with execution rights, the kind of system that usually has more privilege than it needs.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Monitoring system with command execution | Confirmed by the easyDNS CEO | High |
| Customers' AWS keys readable at the vendor | Misuse reported by customers | Critical |
| Unsalted password hashes | Reported by BleepingComputer | High |
| Personal and partial billing data | Confirmed by the company | Medium |

## What to do this week
1. List the vendors that store your cloud keys or tokens and rotate the ones without least-privilege scope — owner: cloud team.
2. Review monitoring and observability tools that have remote execution permissions — owner: CISO.
3. Sign it worked: every cloud key held by a third party has a known owner, scope and rotation date.
