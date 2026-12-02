---
title: "WP Rocket: CVSS 9.8 flaw exploited without login, and an update that does not clean the server"
description: "Automated campaigns have been exploiting CVE-2026-125812 in WP Rocket since November 25, and the fix does not remove files already planted."
pubDate: 2026-12-02T08:35:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-wordpress-wp-rocket-flaw-to-breach-sites/"
cover: "https://covers.duarte.top/covers/20261130-wp-rocket-falha-explorada-1715.jpg"
tipo: vulnerabilidades
pais: global
tags: ["wordpress", "wp-rocket", "rce", "cve-2026-125812", "exploracao-ativa"]
---

**In one line:** anyone who updates WP Rocket only now closes the flaw, but may still have the attacker's code running on the server.

## What happened
CVE-2026-125812 affects WP Rocket, WP Media's caching plugin used on more than 5.6 million sites, in every version before 3.24.2. Insufficient validation in a public endpoint lets an unauthenticated attacker write and run PHP code downloaded from an external source. Exploitation requires the "LazyLoad for CSS background images" or "Host Fonts Locally" option to be enabled; neither is on by default. WP Media released the fix on November 19, 2026. Patchstack, the flaw's CNA, rates it CVSS 9.8, a score listed in the NVD record, and flags it as exploited.

According to Patchstack, the first manual attempts began on November 25 at 15:27 UTC, and automated campaigns the following day. The company's platform blocked more than 25,000 malicious requests from several attackers, with payloads hosted on bare IPs, nip.io names, trycloudflare.com tunnels and, probably, other compromised WordPress sites. The number of breached sites has not been disclosed. As of November 30 the flaw was not in CISA's KEV catalog; its EPSS was 1.3%.

## Why it matters
The corporate website usually sits outside the data inventory, yet it receives contact forms, event sign-ups, résumés and leads, often stored in WordPress's own database or sent to the CRM through an API-key integration. Remote code execution on that server gives access to those records and those credentials. And since the update does not remove files planted earlier, anyone who only applied the patch may remain compromised without knowing it.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unauthenticated RCE via a public WP Rocket endpoint < 3.24.2 | Patchstack advisory, CVSS 9.8 in the NVD | Critical |
| Active mass exploitation | More than 25,000 requests blocked by Patchstack since 11/26 | High |
| Persistence after the update | WP Media and Patchstack warn that updating does not remove files already written | High |
| Form data and integration keys on the server | Inferred from the site's typical role; no confirmed leak | Medium |

## What to do this week
1. Update WP Rocket to 3.24.2 or later on every site; where that is not possible, turn off the two affected options and block the IPs published by Patchstack — owner: web/marketing team with infrastructure.
2. Review logs since November 25 for suspicious requests to the endpoint and unusual outbound connections, look for new PHP files, and rotate the API keys and database passwords the site uses — owner: security/SOC.
3. Sign that it worked: an up-to-date inventory of which personal data each site collects, where it is stored and which systems it flows to, with defined retention — owner: DPO with the web team.
