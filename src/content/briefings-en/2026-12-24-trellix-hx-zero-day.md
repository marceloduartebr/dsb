---
title: "Trellix HX: zero-day gives control of the security console without login"
description: "Three critical flaws were fixed; the vendor confirms exploitation but does not say which one was used."
pubDate: 2026-12-24T08:32:38-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/critical-trellix-vulnerabilities-linked-to-zero-day-attacks/"
cover: "https://covers.duarte.top/covers/20261223-trellix-hx-zero-day-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["zero-day", "perimetro", "endpoint", "trellix", "cve"]
---

**In one line:** the security console has broad access and must be treated as a critical asset, not only as a defense tool.

## What happened
Trellix fixed three critical flaws in HX, an endpoint security platform used to monitor machines and investigate incidents. The company confirmed on December 5, 2026 the exploitation of a zero-day, after reports from a small number of customers. According to Trellix, the flaw can be exploited remotely, without authentication, to take over HX appliances reachable from the internet.

The first fix came out on December 7, automatic updating began on December 12 and the advisory was published on December 14. The flaws are CVE-2026-13403 (CVSS 4.0 score of 10.0, command execution without login), CVE-2026-107105 (9.2, arbitrary file upload) and CVE-2026-107101 (9.2, exposure of protected information). Trellix did not say which one was exploited. The Dutch NCSC indicated exploitation of more than one, and ENISA listed all three as exploited. According to SecurityWeek, they were not yet in CISA's KEV.

## Why it matters
The HX console communicates with the agents installed on the company's endpoints. An attacker with that control gains a privileged position. Appliances that are disconnected or without access to automatic updates may remain vulnerable, and the patch does not remove anyone who has already got in.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Appliance takeover without login | Trellix confirms exploited zero-day | Critical |
| HX exposed to the internet | Condition described by Trellix | High |
| Compromise prior to the patch | Exploitation confirmed before the fix | High |

## What to do this week
1. Confirm the patch package version on every HX appliance, including HX-DMZ, without assuming the automatic update arrived — owner: security operations.
2. Request the indicators of compromise from Trellix and check the appliances that were exposed to the internet; if there are signs, rotate keys and reinstall the agents — owner: incident response.
3. Sign that it worked: no HX console answers directly to the internet, and all have the fix and the check on record.
