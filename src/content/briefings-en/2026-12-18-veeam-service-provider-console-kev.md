---
title: "Veeam Service Provider Console: flaws fixed in August enter the KEV and expose MSP clients' backups"
description: "CISA confirms exploitation of two critical flaws in the console MSPs use to manage backups, four months after the fix."
pubDate: 2026-12-18T08:31:00-03:00
sourceName: "heise online"
sourceUrl: "https://heise.de/en/news/Attacks-target-22-flaws-in-Cisco-ASA-FortiWeb-Veeam-and-SAP-11563973.html"
cover: "https://covers.duarte.top/covers/20261218-veeam-service-provider-console-kev-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "backup", "msp", "kev", "veeam"]
---

**In one line:** when the backup provider's console is breached, the attacker inherits in one go access to the data copies of every client of that provider.

## What happened
On 16 December 2026, CISA added two critical flaws in Veeam Service Provider Console (VSPC), the console managed service providers (MSPs) use to administer their clients' backups, to its Known Exploited Vulnerabilities (KEV) catalog:

- **CVE-2026-58073** (CVSS 4.0: 9.5): an unauthenticated attacker can impersonate a managed agent and obtain its credentials.
- **CVE-2026-58072** (CVSS 4.0: 9.0): arbitrary file write on the management server via path traversal, with possible code execution.

Veeam fixed both flaws in August 2026, in version 9.3.0.35057; versions 9.2.1.33875 and earlier of the 9 line are affected and there is no workaround. The Canadian Centre for Cyber Security updated its alert in early December to indicate exploitation. No victims, group or number of affected consoles have been disclosed.

## Why it matters
VSPC concentrates access to the backup agents of many clients. A single compromised console gives the attacker agent credentials and, through them, a path to the data copies of dozens of companies. According to a Field Effect analysis cited in the press, agent certificates obtained before the fix may remain valid after it, so applying the patch does not end the risk.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Agent impersonation without login (CVE-2026-58073) | CISA KEV, 16/12/2026 | Critical |
| File write and code execution (CVE-2026-58072) | CISA KEV, 16/12/2026 | Critical |
| Stolen agent certificates stay valid after the patch | Field Effect analysis | High |
| Consoles not updated since August | Fix available for four months | High |

## What to do this week
1. Formally ask your MSP which VSPC version manages your backups and request evidence of the upgrade to 9.3.0.35057 or later — third-party management.
2. Ask the provider to reissue agent certificates and review access since August, and map which sensitive datasets sit in the copies it manages — information security and privacy.
3. Sign it worked: the contract and the inventory record the provider, the console version, the renewed certificates and the list of personal data present in the backups.
