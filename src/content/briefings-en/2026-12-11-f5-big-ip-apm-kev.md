---
title: "F5 BIG-IP APM: exploited no-login flaw enters the KEV with a three-day deadline"
description: "CVE-2026-145717 gives code execution on the remote access gateway, and the patch does not tell you what was already reached."
pubDate: 2026-12-11T08:38:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/f5-warns-of-two-actively-exploited.html"
cover: "https://covers.duarte.top/covers/20261210-f5-big-ip-apm-kev-1449.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "kev", "f5", "acesso-remoto"]
---

**In one line:** the remote access gateway has become a target, and patching does not answer what was within its reach.

## What happened
F5 confirmed exploitation of CVE-2026-145717 (CVSS v3 9.8; v4 9.3) in BIG-IP APM. According to The Hacker News, a remote unauthenticated attacker can make the Traffic Management Microkernel (TMM) execute code when APM is provisioned and a VDI profile is configured. Hotfixes are available for 21.1.0, 17.5.0 to 17.5.1 and 17.1.0 to 17.1.3 (advisory K000163963).

CISA added the flaw to the KEV catalog on 9 December, with a 12 December deadline for federal agencies. On the same date it added CVE-2026-144435 (CVSS v3 6.5), in F5 AI Guardrails and AI Red Team, which requires administrative access and a non-default configuration; deadline 23 December. F5 did not give details on actors or scale.

## Why it matters
APM sits at the edge and brokers VPN and VDI. A compromised appliance sees sessions and credentials and reaches the internal systems users open. After the patch, the size of the incident depends on knowing what was reachable.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| No-login RCE on BIG-IP APM with a VDI profile | CVE-2026-145717, KEV 9/12, CVSS 9.8 | Critical |
| Access to local network services through AI Guardrails | CVE-2026-144435, KEV 9/12, non-default configuration | Medium |
| Lateral movement from the gateway | Inferred from APM's role; no detail from F5 | High |

## What to do this week
1. Apply the hotfix on every BIG-IP with APM and a VDI profile and review TMM logs since early December — owner: network/perimeter security.
2. List the databases and shares reachable from VDI sessions and classify the sensitive data in them — owner: data security.
3. Sign it worked: a BIG-IP version inventory with no vulnerable appliance and a list of VDI destinations with a defined owner.
