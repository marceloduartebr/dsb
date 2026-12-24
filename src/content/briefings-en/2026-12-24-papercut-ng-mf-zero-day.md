---
title: "PaperCut warns of attacks ahead of the fix and asks for servers to be taken off the internet"
description: "Exposed NG/MF servers are already being exploited; fixed versions are due on December 28 at 8 p.m. Brasília time."
pubDate: 2026-12-24T17:02:38-03:00
sourceName: "PaperCut"
sourceUrl: "https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/"
cover: "https://covers.duarte.top/covers/20261224-post-359-1218.jpg"
tipo: vulnerabilidades
pais: global
tags: ["zero-day", "impressao", "edge"]
---

**In one line:** the attack already exists, the fix has a scheduled time and, until then, the main defense is to block access from the internet.

## What happened
PaperCut, a print management software company, warned that PaperCut NG and MF servers reachable from the internet are being exploited in targeted attacks. The company describes complex, multi-stage attacks generated with AI, and says it was informed by intelligence groups and by Anthropic's security research lab.

Versions 26.0.8 and 25.0.15 are due on December 28 at 23:00 UTC (8 p.m. in Brasília). The warning also applies to those who updated after the December 10 bulletin. According to BleepingComputer, the fixes will not be brought to version 24 or earlier.

The vendor has not yet published CVEs, scores or technical details of the flaws.

## Why it matters
PaperCut considers it likely that the attack was timed for this period of reduced staffing. It also notes that fixes are being analyzed and turned into attacks by bots within 24 to 48 hours.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| NG/MF server exposed to the internet | Targeted exploitation confirmed by the vendor | Critical |
| Period without a fix | Until December 28, 8 p.m. Brasília time | High |
| Version 24 or earlier | No fix planned, according to BleepingComputer | High |

## What to do this week
1. Block connections from the internet to the server today, including through a reverse proxy — Networking.
2. Look for signs of intrusion: unknown administrators, strange plugins in `server/lib-ext`, a missing or truncated `server.log`, unexplained restarts — Security.
3. Reserve a maintenance window and an owner for the night of December 28 — IT.
4. Sign that it worked: the server does not respond from outside the network and the fixed version is installed within 24 hours of release.
