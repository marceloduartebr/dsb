---
title: "Apache Software Foundation breached through public Syncope demo"
description: "The demo gave visitors the administrator password and opened the way to backups and internal credentials."
sourceName: "Apache Software Foundation"
pubDate: 2026-12-31T08:32:17-03:00
sourceUrl: "https://infra.apache.org/blog/security-notice-2026.html"
cover: "https://covers.duarte.top/covers/20261230-apache-software-foundation-invasao-1418.jpg"
tipo: incidente
pais: global
tags: ["apache", "codigo-aberto", "credenciais", "backup"]
---

**In one line:** a public demo with an administrator password led an intruder to Apache's internal systems, backups and credentials.

## What happened

On December 8, 2026, the Apache Software Foundation (ASF) identified unauthorized access to part of its internal infrastructure. The investigation led to a public demo instance of Apache Syncope, the foundation's identity management software, which provided administrator credentials for testing.

A component included by default in Syncope allowed the administrator to run commands on the server. The flaw is CVE-2026-149407, with a CVSS score of 7.2 assigned by CISA-ADP, according to The Hacker News.

The access included some internal systems, backups and credentials stored in them. The ASF took the demo offline, closed the paths used, rotated the credentials that may have been exposed and contacted the projects and parties that need to act.

The foundation says it does not believe that source code or project releases were affected. The notice does not say whether data was copied or who was responsible.

## Why it matters

The ASF maintains software found in a large share of companies, so code integrity is the first question. The foundation's answer is reassuring, but it is worded as an assessment ("we do not believe"), and further notices are worth following.

Syncope users have a task of their own: updating is not enough. The project asks them to check whether the CMD connector is still in the bundles directory, even after the update.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Public demo with an administrator password | Confirmed by the ASF as the origin of the access | High |
| CVE-2026-149407 in Syncope | Used in the attack; fixed in versions 4.1.5 and 4.2.0 | High |
| Backups and credentials | Access confirmed; credentials rotated; copying not disclosed | High |
| Source code and project releases | ASF does not believe they were affected | Low, pending further notice |

## What to do this week

1. Update Apache Syncope to 4.1.5 or 4.2.0, remove the CMD connector JAR file if it is still in the bundles directory and restart the Core instances — Identity and Infrastructure.
2. Isolate demo environments from the internal network and look for credentials stored in backups — Infrastructure and Security.
3. Sign that it worked: no demo can reach internal systems and every credential found in a backup has been rotated.
