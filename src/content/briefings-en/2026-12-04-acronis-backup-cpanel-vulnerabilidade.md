---
title: "MSP — Acronis Backup for cPanel and WHM: unauthenticated flaw added to KEV"
description: "CVE-2026-87887 lets an attacker without credentials read sensitive data through the backup plugin; it is the second exploited flaw in the product in three months."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "Acronis"
sourceUrl: "https://security-advisory.acronis.com/advisories/SEC-12645"
cover: "https://covers.duarte.top/covers/20261204-acronis-cpanel-kev-0727.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "kev", "backup", "hospedagem"]
---

**In one line:** the backup holds a copy of everything and, with this flaw, hands over part of it without a login.

## What happened
CISA added CVE-2026-87887 to the KEV catalog on 3 December 2026, based on evidence of active exploitation; the deadline for US federal agencies is 17 December. According to Acronis advisory SEC-12645, it is an incorrect authorization flaw (CWE-863, CVSS 7.5) in the Acronis Backup plugin for cPanel & WHM and the Plesk extension on Linux that lets a remote, unprivileged attacker obtain sensitive information, with no impact on integrity or availability. Acronis reports exploitation in limited, targeted attacks against cPanel & WHM installations. Fixes: plugin build 1.9.3.1031 or later (or roll back from 1.9.4 to 1.9.3) and Plesk extension build 1.8.12.659 or later. In September, CVE-2026-87886, in the same plugin, was fixed after being exploited.

## Why it matters
Hosting panels concentrate websites, databases and backups for many customers, often managed by a provider. An unauthenticated read flaw in the backup component reaches copies of data that rarely appear in the personal data inventory.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unauthenticated read of sensitive information | SEC-12645, CVSS 7.5 | High |
| Active exploitation | CISA KEV (3/12/2026) and Acronis advisory | High |
| Repeat flaw in the same product | CVE-2026-87886, fixed in September | Medium |

## What to do this week
1. Update the plugin to 1.9.3.1031 or the Plesk extension to 1.8.12.659 and require the same from the hosting provider — owner: infrastructure.
2. List what is in the backups managed by the panel and which ones contain personal data — owner: DPO with infrastructure.
3. Sign it worked: each backup set has an owner and a classification in the data inventory.
