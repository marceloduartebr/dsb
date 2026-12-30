---
title: "GLPI: two exploited flaws enter the KEV, one of them fixed in 2020"
description: "The IT ticketing and inventory system has become a target, and the affected plugin is already at end of life."
pubDate: 2026-12-30T08:29:02-03:00
sourceName: "CISA"
sourceUrl: "https://www.cisa.gov/news-events/alerts/2026/12/29/cisa-adds-four-known-exploited-vulnerabilities-catalog"
cover: "https://covers.duarte.top/covers/20261229-glpi-genericobject-kev-1816.jpg"
tipo: vulnerabilidades
pais: global
tags: ["cve", "kev", "glpi", "patch"]
---

**In one line:** the system that records the company's assets also needs to be on the list of assets to patch.

## What happened
On December 29, 2026, CISA added two flaws in the GLPI ecosystem to its Known Exploited Vulnerabilities (KEV) catalog, with a deadline of January 1, 2027 for US federal civilian agencies. GLPI is free software for service desk and IT asset management.

CVE-2026-52728 (CVSS 8.9, according to the project's advisory on GitHub) is in the GenericObject plugin, versions 2.12.0 to 2.14.14. An authenticated user with permission to change object types can inject PHP code and run it on the server. CISA says the flaw was seen in attacks chained with a separate authorization weakness, which allows code execution without logging in.

CVE-2020-15175 (CVSS 9.1 in the NVD) affects GLPI itself before version 9.5.2, from October 2020. Without logging in, the attacker deletes the file that protects the system's files directory and can read logs and sessions, including an administrator's. The December 29 EPSS gives a 69.9% probability of exploitation within 30 days.

## Why it matters
The plugin's advisory lists 2.14.15 as the fixed version. Version 2.14.16, from September 28, added permission checks to actions on object types. CISA does not say what the second weakness used in the attacks is, so 2.14.16 is the more prudent floor.

The plugin is at end of life: version 3.0.0 serves only to migrate data to GLPI 11.

A ticketing system brings together equipment inventory, user names, attachments and, often, passwords pasted into free text.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Code execution through GenericObject (CVE-2026-52728) | KEV, chained without login; CVSS 8.9 | Critical |
| Exposure of files and sessions (CVE-2020-15175) | KEV; CVSS 9.1; EPSS of 69.9% | Critical |
| End-of-life plugin | Project page on GitHub | High |

## What to do this week
1. Locate all GLPI instances, confirm the version and the presence of GenericObject, and take off the internet those that do not need to be there — owner: infrastructure.
2. Update the plugin to 2.14.16 or disable it, plan the migration to GLPI 11, and look for unexpected PHP files and object types with strange names — owner: infrastructure and incident response.
3. Sign that it worked: no instance below 9.5.2, no GenericObject below 2.14.16 and administrator sessions renewed.
