---
title: "Yale New Haven Health to pay US$7 million after MFA exception opened the way to an intruder"
description: "The settlement with three US states covers the breach that affected 5.83 million patients."
pubDate: 2026-12-30T08:30:02-03:00
sourceName: "New York Attorney General"
sourceUrl: "https://ag.ny.gov/press-release/2026/attorney-general-james-secures-7-million-yale-new-haven-health-failing-protect"
cover: "https://covers.duarte.top/covers/20261229-post-392-1221.jpg"
tipo: noticia
pais: us
tags: ["mfa", "saude", "regulacao"]
---

**In one line:** the control held the intruder back until someone turned part of it off for a while.

## What happened
Yale New Haven Health, a Connecticut health system, will pay US$7 million to New York, Connecticut and Massachusetts. The settlement was announced on December 28, 2026.

According to the states' investigation:

- An intruder repeatedly tried to get into the VPN using 28 IP addresses and credentials from 561 compromised accounts.
- In October 2024, a firewall engineer temporarily disabled certain multifactor authentication procedures, and the intruder got in.
- Within 48 hours, the intruder compromised other accounts and installed ransomware, which encrypted 20 servers.
- The database accessed held data on about 5.83 million patients: name, date of birth, contact details, Social Security number and an indicator used to identify cancer patients.

The settlement requires access and authentication controls, monitoring, encryption, segmentation, data retention and disposal, intrusion detection, penetration testing and annual assessments for five years.

The health system told The Record that it notified all affected patients and that the incident did not compromise care.

## Why it matters
A temporary exception is a risk with an owner, a deadline and monitoring, or it is just a control that has been turned off. The earlier attempts show that someone was already testing the door.

The other point is reach. Access through the VPN led, in two days, to a database with millions of sensitive records. That is why the settlement also covers segmentation and data disposal.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| MFA exception on the VPN | Established in the states' investigation | Critical |
| Compromised credentials | 561 accounts used in the attempts | High |
| Single patient database | About 5.83 million people affected | Critical |

## What to do this week
1. Survey all active MFA exceptions, with an owner and end date — identity.
2. Create automatic expiry and heightened alerting for as long as the exception lasts — network security.
3. Sign that it worked: no exception without a deadline, and the reversal is verified by another person.
