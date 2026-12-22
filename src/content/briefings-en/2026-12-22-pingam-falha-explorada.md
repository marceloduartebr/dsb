---
title: "PingAM: exploited 9.5 flaw lets anyone become a reserved identity by simply signing up"
description: "CVE-2026-133146 entered the KEV on December 17; self-managed installations with self-registration exposed in the top-level realm give elevated access to people with no login."
pubDate: 2026-12-22T08:32:00-03:00
sourceName: "CISA"
sourceUrl: "https://www.cisa.gov/news-events/alerts/2026/12/17/cisa-adds-three-known-exploited-vulnerabilities-catalog"
cover: "https://covers.duarte.top/covers/20261221-pingam-falha-explorada-0718.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "kev", "identidade", "ping-identity"]
---

**In one line:** in PingAM installed with the default configuration, open self-registration becomes a path to elevated access, and the flaw is already being exploited.

## What happened
On 17 December 2026, CISA added CVE-2026-133146, in Ping Identity PingAM, to the Known Exploited Vulnerabilities catalog, based on evidence of active exploitation and with a federal remediation deadline of 20 December. Ping Identity, as the CNA, assigns a CVSS 4.0 score of 9.5 (critical), with no privileges or user interaction required, and marks exploit maturity as "Attacked".

According to the CVE record, the flaw affects self-managed installations (including PingAM with PingIDM and ForgeOps) with the default configuration and user self-registration exposed in the top-level realm: the attacker registers a username that collides with a reserved identity and gains temporary elevated access. Affected versions: 7.0.0–7.0.2, 7.1.0–7.1.4, 7.2.0–7.2.2, 7.3.0–7.3.3, 7.4.0–7.4.2, 7.5.0–7.5.3, 8.0.0–8.0.2 and 8.1.0–8.1.1. Ping's advisory (SECADV202609) requires a support login, and the fixed version for each line has not been publicly confirmed. No EPSS score had been published at the time of checking; victims and perpetrators have not been disclosed.

## Why it matters
The identity provider issues the tokens that applications, APIs and databases trust. A fake elevated identity inherits that reach. Knowing which sensitive data each administrative role can access is what makes it possible to measure the damage after an exploitation like this.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Self-registration in the top-level realm with a reserved name | CVE-2026-133146, CVSS 9.5 (Ping) | Critical |
| Active exploitation | CISA KEV on 17 December 2026 | Critical |
| Fix with little transparency | Restricted advisory; fixed version not publicly confirmed | High |

## What to do this week
1. Disable self-registration in PingAM's top-level realm and keep public sign-up only in sub-realms. Owner: IAM team.
2. Preserve logs and review recent registrations in the top-level realm, accounts that resemble administrative ones and new OAuth 2.0 clients. Owner: SOC.
3. Sign it worked: no identity creation journey in the top-level realm and the fixed version confirmed with Ping.
