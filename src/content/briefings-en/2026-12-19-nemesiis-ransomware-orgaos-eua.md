---
title: "NemesIIS becomes a door for ransomware, and the patch does not say what left before it"
description: "CVE-2026-142748 is already installing ransomware and, according to the attacker's logs, reached dozens of US public agencies; stolen machine keys survive the patch."
pubDate: 2026-12-19T08:50:00-03:00
sourceName: "The Register"
sourceUrl: "https://www.theregister.com/cyber-crime/2026/12/14/microsofts-nemesiis-nightmare-deepens-as-ransomware-crews-pile-in/5316408"
cover: "https://covers.duarte.top/covers/20261214-nemesiis-ransomware-orgaos-eua-1727.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "microsoft", "iis", "ransomware"]
---

**In one line:** with an RCE exploited at scale, patching is only the start; the real work is knowing what the compromised application could read.

## What happened
CVE-2026-142748 (NemesIIS, CVSS 9.8), an unauthenticated RCE in classic ASP.NET fixed in the December 2026 Patch Tuesday, is now being used for ransomware, according to The Register (Dec 14). Unit 42 recorded two deployments of the Sorry ransomware, one of them on an unpatched Exchange server used as a honeypot. SOCRadar, based on the attacker's own logs, pointed to 64 US public agencies apparently compromised (44 local, 10 state and 10 federal, including federal court units and systems of the Departments of Energy and the Interior); an update raised the count to 92 hosts with webshells in 78 organizations, 38 of them running as SYSTEM. These figures come from the attacker's logs and have not been independently verified. Huntress counted 1,579 compromised IIS servers in 1,437 organizations as of December 9. CISA added the flaw to the KEV catalog. Attackers are also stealing ASP.NET machine keys, which let them regain access after the patch.

## Why it matters
Classic ASP.NET applications often keep connection strings and database credentials in web.config. An intruder running as SYSTEM reads that file and, from it, the data the application can reach. Patching without rotating keys and credentials leaves the back door open.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unauthenticated RCE in classic ASP.NET | CVE-2026-142748, CVSS 9.8, in KEV | Critical |
| Ransomware after exploitation | Unit 42: two Sorry deployments | High |
| Persistence via machine keys | Key theft observed; access survives the patch | High |

## What to do this week
1. Patch every IIS server running classic ASP.NET and hunt for webshells on those exposed since early December — owner: infrastructure.
2. Rotate the ASP.NET machine keys and the database credentials used by the affected applications — owner: application teams and DBA.
3. Sign it worked: for each exposed server, there is a list of the databases it reaches and confirmation that the credentials were rotated.
