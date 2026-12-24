---
title: "CatDV: zero-day creates an administrator without login and enters the KEV"
description: "Updating to 10.8.1 closes the flaw, but does not answer whether someone has already created an account."
pubDate: 2026-12-24T12:33:00-03:00
sourceName: "Quantum (boletim de segurança)"
sourceUrl: "https://www.quantum.com/en/service-support/security-bulletins/december-2026-zero-day-catdv-vulnerability"
cover: "https://covers.duarte.top/covers/20261224-post-354-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["cve", "kev", "zero-day", "catdv"]
---

**In one line:** fixing the flaw and checking whether it has already been used are two different tasks.

## What happened
Quantum said that previously unknown vulnerabilities in CatDV Server were exploited in a confirmed incident at a customer running version 10.8.0. The attackers created unauthorized administrator accounts, logged in to the application and used the reporting function to write files to the server. The company says it has no confirmed evidence of data deletion or corruption.

There are two flaws. CVE-2026-156441 (CVSS 9.1) allows a remote attacker without a login to create accounts. CVE-2026-156442 (CVSS 7.7) is a SQL injection that requires an authenticated user with high privileges. Both affect versions earlier than 10.8.1, which contains the fix.

On December 23, 2026, CISA added both to its Known Exploited Vulnerabilities catalog (KEV), with a deadline of December 26 for US federal civilian agencies.

## Why it matters
CatDV organizes collections of video and other media files. According to Quantum, exploitation can give access to credentials available on the server, command execution and changes to data and settings.

Known exploitation is limited to one customer. Even so, the flaw requires no password and no user action, and CISA's deadline falls on the day after Christmas, with teams short-staffed.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Administrator creation without login (CVE-2026-156441) | Quantum bulletin and KEV; CVSS 9.1 | Critical |
| SQL injection with a privileged user (CVE-2026-156442) | KEV; CVSS 7.7 | High |
| File writes through the reporting function | Quantum bulletin | High |

## What to do this week
1. Update CatDV Server to 10.8.1 or take it offline until you can, and block direct access from the internet — owner: infrastructure.
2. Review administrator accounts, logs and unexpected executables, and change the credentials accessible to the server if there are signs of intrusion — owner: incident response.
3. Sign that it worked: every administrator account has a known owner and creation date, and no CatDV server responds directly on the internet.
