---
title: "GreyNoise identifies compromised Check Point management servers in 22 organizations"
description: "The GT13 campaign stole firewall databases, credentials and internal CA files between October 17 and November 2, using CVE-2026-16232."
pubDate: 2026-11-29T08:32:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/hackers-compromise-check-point-servers-in-22-organizations/"
cover: "https://covers.duarte.top/covers/20261125-check-point-servidores-comprometidos-gt13-0813.jpg"
tipo: incidente
pais: global
tags: ["check-point", "firewall", "cve", "threat-intel"]
---

In one line: the server that manages the firewall became a source of credentials and certificates for the attackers.

## What happened
GreyNoise detected a campaign, tracked as GT13, that compromised 24 Check Point Security Management servers in 22 organizations across 17 countries between October 17 and November 2, 2026, when the company lost visibility. Victims include government, financial services, energy, transportation, mining and manufacturing. The attacks came from 99 IPs, and a Rejetto HTTP File Server compromised through CVE-2026-61500 served as a relay. Post-exploitation activity included CVE-2026-16232, a SmartConsole authentication bypass that Check Point flagged in July as an exploited zero-day. The intruders stole firewall databases, credentials, configurations and internal CA files, downloaded security policies and attempted lateral movement. Initial access was not determined.

## Why it matters
Security management consoles hold credentials, configurations and cryptographic material, yet they rarely make it into the sensitive data inventory. Compromising them hands the attacker the keys to the rest of the environment.

## Risk reading
| Vector | Public evidence | Severity |
|---|---|---|
| Compromise of the management server | 24 servers in 22 organizations, per GreyNoise | Critical |
| CVE-2026-16232 authentication bypass | Exploitation observed post-exploitation | Critical |
| Theft of credentials and CA files | Activity recorded by GreyNoise | High |

## What to do this week
1. Confirm the CVE-2026-16232 fix is in place and hunt for the IoCs published by GreyNoise on Check Point servers (owner: Network Engineering).
2. Rotate credentials and review certificates issued by the internal CA if there is any sign of compromise (owner: IAM and PKI).
3. Add security consoles to the inventory of assets holding sensitive data and to SOC monitoring (owner: Data Security).
