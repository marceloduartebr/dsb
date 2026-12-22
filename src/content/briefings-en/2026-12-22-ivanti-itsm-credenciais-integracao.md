---
title: "Ivanti takes ITSM offline after access to customer credentials"
description: "Secrets stored in the cloud service desk were used to get into customers' Microsoft 365, with no password or MFA."
pubDate: 2026-12-22T08:32:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/ivanti-takes-cloud-itsm-offline-after.html"
cover: "https://covers.duarte.top/covers/20261221-ivanti-itsm-credenciais-integracao-1741.jpg"
tipo: incidente
pais: global
tags: ["ivanti", "terceiros", "credenciais", "microsoft-365", "identidade"]
---

**In one line:** the ticketing tool held the keys to other systems, and whoever took the keys needed neither a user password nor MFA.

## What happened
Ivanti suspended its cloud ITSM service on 21 December 2026, at 03:22 UTC, according to the company's status page. The customer notice, quoted by The Hacker News, says attackers accessed a database holding credentials that customers had shared with the platform and that these were used against a limited number of environments.

Nomios UK, an Ivanti partner, detected the misuse at around 01:38 UTC on 20 December: failed and successful sign-in attempts in Microsoft Entra applications linked to the ITSM, followed by Microsoft Graph queries. The first suspicious activity dates from 17 December.

Ivanti says it knows of only a few customers whose data may have been affected. It has not been established whether data was copied or how the attacker got in. The company does not, for now, believe a zero-day was involved and attributes the activity to automated AI tools, including ARTEX, without publishing evidence. There is no estimate for the service's return.

## Why it matters
An integration signs in as an application, with its own secret. Whoever holds a valid secret authenticates with no user and no second factor, and reaches everything that application could already read. The size of the incident at each customer depends on the permissions granted to it, sometimes years ago.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Integration secrets accessed at the vendor | Ivanti notice | Critical |
| Application sign-in to Microsoft 365 without MFA | Nomios UK report | High |
| Service desk offline with no estimated return | Ivanti status page | High |

## What to do this week
1. List and rotate the secrets, API keys and service accounts shared with the ITSM, starting with email and identity. Owner: identity team.
2. Review application sign-ins and Microsoft Graph activity since 17 December, focusing on Mail.ReadWrite, Mail.Send, User.Read.All and Directory.Read.All. Owner: SOC.
3. Sign it worked: the old secrets fail when tested and each integration has an owner, least privilege and a list of the data it reaches.
