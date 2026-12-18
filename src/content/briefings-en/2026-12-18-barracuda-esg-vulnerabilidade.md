---
title: "Barracuda ESG: third flaw exploited since November gives root without login and wipes logs"
description: "CVE-2026-151754 (CVSS 9.2) enters the KEV; attackers gained root, left persistence and cleared records on the affected appliances."
pubDate: 2026-12-18T17:05:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/cisa-flags-21-flaws-under-active-attack.html"
cover: "https://covers.duarte.top/covers/20261218-barracuda-esg-vulnerabilidade-1400.jpg"
tipo: vulnerabilidades
pais: global
tags: ["cve", "kev", "barracuda", "email", "perimetro"]
---

**In one line:** patching the ESG closes the door, but only a log kept off the appliance shows whether anyone walked through it.

## What happened
On December 17, 2026, CISA added CVE-2026-151754, an operating system command injection flaw in the Barracuda Email Security Gateway (ESG) with a CVSS of 9.2, to its Known Exploited Vulnerabilities (KEV) catalog. According to Barracuda, exploitation requires no valid credentials: access to the web interface is enough. The vendor confirmed exploitation on "a limited number of ESG appliances"; in the activity investigated, attackers gained root, installed persistent malicious files and removed log entries. Censys identified about 3,440 ESG appliances with email services reachable from the internet, about 980 in the US; how many are vulnerable is unknown. CISA's deadline for federal agencies is December 20.

It is the third ESG flaw exploited since November: CVE-2026-116606 (unauthenticated authorization bypass) and CVE-2026-111560 (command execution as root with administrative access) were added to the KEV last month.

## Why it matters
The email gateway processes attachments, contracts and personal data of customers and partners. With root and logs wiped on the device itself, the company loses the ability to say what was read, which it needs to assess whether personal data is involved and whether notification is required.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unauthenticated command injection in the web interface | CVE-2026-151754, CVSS 9.2, KEV on 12/17 | Critical |
| Persistence and log removal after root | Barracuda investigation cited by The Hacker News | High |
| Internet exposure | About 3,440 appliances according to Censys | High |

## What to do this week
1. Confirm the version of each ESG, apply Barracuda's fix and take the web interface off the internet — owner: email infrastructure team.
2. Compare the logs sent to the SIEM with the appliance's local logs since November and look for gaps — owner: SOC.
3. Sign it worked: no ESG with an exposed interface, and continuous logs off the appliance for the whole period since the first November CVE.
