---
title: "PaperCut fixes flaws already used in attacks and recommends keeping servers off the internet"
description: "Exposed NG/MF servers were hit by targeted attacks; versions 26.0.8 and 25.0.15 are now available and should be installed as soon as possible."
pubDate: 2026-12-24T17:02:38-03:00
sourceName: "PaperCut"
sourceUrl: "https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/"
cover: "https://covers.duarte.top/covers/20261224-post-359-1218.jpg"
tipo: vulnerabilidades
pais: global
tags: ["zero-day", "impressao", "edge"]
---

**In one line:** the attack already exists, the fix is out and, until it is installed, the main defense is to keep access from the internet blocked.

**Update (Dec 29, 2026):** fixed versions 26.0.8 and 25.0.15 are now available. [PaperCut's bulletin](https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/) lists seven CVEs, two of them scored 9.2 (CVE-2026-160619 and CVE-2026-160620), and confirms that combining several flaws can allow remote code execution on the server. The known attacks are few and targeted servers exposed to the internet. There is no fix for version 24 or earlier: in those cases, the guidance is to move to 26.0.8.

## What happened
On December 24, PaperCut, a print management software company, warned that PaperCut NG and MF servers reachable from the internet are being exploited in targeted attacks. The company describes complex, multi-stage attacks generated with AI, and says it was informed by intelligence groups and by Anthropic's security research lab.

The release of versions 26.0.8 and 25.0.15 was scheduled for December 28 at 23:00 UTC (8 p.m. in Brasília), and they are now available. Those who updated after the December 10 bulletin need to update again. Version 24 and earlier have no fix.

The bulletin includes CVEs, scores and indicators of compromise. According to the vendor, the attacks chained up to four vulnerabilities.

## Why it matters
PaperCut considers it likely that the attack was timed for this period of reduced staffing. It also notes that fixes are being analyzed and turned into attacks by bots within 24 to 48 hours.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| NG/MF server exposed to the internet | Targeted exploitation confirmed by the vendor | Critical |
| Server not yet updated | Fixes are public and can be analyzed to create new attacks | High |
| Version 24 or earlier | No fix, according to the vendor; a move to 26.0.8 is required | High |

## What to do this week
1. Keep connections from the internet to the server blocked, including through a reverse proxy, until it is updated and checked for signs of intrusion — Networking.
2. Look for signs of intrusion: unknown administrators, strange plugins in `server/lib-ext`, a missing or truncated `server.log`, unexplained restarts — Security.
3. Read the upgrade checklist and install 26.0.8 or 25.0.15 now, with the application server and Site Servers together — IT.
4. Sign that it worked: the server does not respond from outside the network and the About page shows the fixed version.
