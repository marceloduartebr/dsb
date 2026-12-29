---
title: "Citrix confirms data theft in Endpoint Management cloud and calls for across-the-board credential rotation"
description: "The intruder used a flaw listed by CISA 36 days earlier and copied data, tokens and certificates from customers of the service that manages corporate devices."
pubDate: 2026-12-29T17:04:32-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/citrix-says-hacker-stole-customer-data.html"
cover: "https://covers.duarte.top/covers/20261229-citrix-endpoint-management-vazamento-0802.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "credenciais", "terceiros", "citrix"]
---

**In one line:** Citrix fixed its own service, but the secrets each customer stored in it must be changed by the customer.

## What happened

Citrix said on December 28, 2026 that an intruder accessed the production environment of the Citrix Endpoint Management (CEM) cloud on the 24th and copied customer data. CEM, formerly called XenMobile, manages corporate mobile devices and computers.

The entry point was CVE-2026-90436, in Apache Axis 1.4, an unsupported component. The flaw was disclosed on November 6 and entered CISA's KEV catalog on November 18, with a score of 9.8 assigned by the agency. From one server, the intruder reached service credentials, customer databases and backups.

Depending on the customer, the data may include usernames, emails, mobile numbers, device details with location history, directory and gateway configurations, as well as credentials, tokens, certificates and keys. The company says it revoked the access, rebuilt the environment on new servers and directly notified affected customers. It does not say how many there are or who was responsible, and states it has no evidence of access to other products.

XenMobile Server, installed in the customer's environment, was not part of the data theft. The same flaw, however, has already been exploited on unpatched servers, and Citrix has published updates for it.

## Why it matters

The service stores secrets that open other systems: Active Directory and Microsoft Entra ID accounts, Wi-Fi and VPN passwords, certificates and Apple device management tokens. That is why the rotation recommendation applies to all cloud customers, and Citrix treats even the encrypted values of affected customers as exposed.

There is also the privacy side. Employees' mobile numbers and location history are personal data, and the company advises each customer to check whether it has a duty to notify.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unsupported component (CVE-2026-90436) | Confirmed by Citrix; in the KEV since Nov 18 | Critical |
| Customer secrets stored in the service | Citrix treats all as exposed for affected customers | High |
| Personal data and device location | May be included, depending on the customer | High |
| Unpatched XenMobile Server | Exploitation observed, according to Citrix | Critical |

## What to do this week

1. Rotate API keys, tokens, certificates and passwords configured in CEM, starting with the service account that reads the directory — identity.
2. Update XenMobile Server to the versions with the hotfix (10.15 Rolling Patch 15 Hotfix or 10.16 Rolling Patch 10 Hotfix, or later) — infrastructure.
3. Review devices and accounts enrolled by the service since December 24 — security operations.
4. Map which personal data was in CEM and assess the duty to notify — privacy.
5. Sign that it worked: a list of secrets with rotation dates and no logins with the old credential.
