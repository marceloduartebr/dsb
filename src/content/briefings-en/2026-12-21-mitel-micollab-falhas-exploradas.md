---
title: "Mitel confirms exploitation of eight MiCollab flaws, one rated CVSS 9.9"
description: "Attackers are already using the conferencing component to harvest domain credentials, and the fix requires hardening that takes the service down."
pubDate: 2026-12-21T08:35:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/hackers-exploit-eight-mitel-micollab.html"
cover: "https://covers.duarte.top/covers/20261218-mitel-micollab-falhas-exploradas-1826.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "voip", "mitel", "exploracao-ativa"]
---

**In one line:** the communications server has become a way in to domain credentials, and almost no one treats it as a data store.

## What happened
On 17/12/2026 Mitel published revision 3.0 of advisory MISA-2026-0015 and confirmed active exploitation of eight CVEs in MiCollab (up to 10.3.0.18) and MiVoice Business Solution Virtual Instance (up to R2.1.0.9-5): CVE-2026-146888, CVE-2026-146879, CVE-2026-146868, CVE-2026-146859, CVE-2026-146857, CVE-2026-155117, CVE-2026-155111 and CVE-2026-155112. The CVSS 3.1 scores are Mitel's own: 9.9 for the arbitrary file upload in the Client Service (CVE-2026-146868) and 9.0 for the unauthenticated command injection in AWV (CVE-2026-146888), which requires an active conference ID.

According to The Hacker News, Lupovis observed an attacker exploiting AWV to harvest domain credentials and data, with web shells in /home/e-smith/awc/slides/. Mitel says the command injection flaws in NPM have not been exploited.

## Why it matters
As of the 17/12 catalog, these eight CVEs were not in CISA's KEV; five other MiCollab flaws were added to KEV on 25/11/2026. The pattern repeats: the same internet-exposed product, attacked in sequence. The recommended hardening measures interrupt the service, which tends to delay the fix.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unauthenticated command injection in AWV | Exploitation confirmed by Mitel | Critical |
| Arbitrary upload in the Client Service | CVSS 9.9 (Mitel), exploited | Critical |
| Theft of domain credentials | Lupovis report | High |

## What to do this week
1. Update to MiCollab 10.3 HF1 (10.3.0.105) or MiVB SVI R2.1.0.9-6 and apply KB000129466. Owner: telecom team.
2. Close AWV on ports 80 and 443 to the internet and look for .php, .sh, .log or .out files in /home/e-smith/awc/slides/. Owner: SOC.
3. Sign it worked: MiCollab service accounts with changed passwords and no anomalous directory access in the logs.
