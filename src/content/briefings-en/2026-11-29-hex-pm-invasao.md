---
title: "Hex: 13 minutes of intrusion and no record of what was read"
description: "The Elixir and Erlang package registry blocked the attack within 17 minutes, but cannot say what data left."
pubDate: 2026-11-29T17:02:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/hex-package-manager-warns-of-potential-data-breach/"
cover: "https://covers.duarte.top/covers/20261128-hex-pm-invasao-1246.jpg"
tipo: incidente
pais: global
tags: ["supply-chain", "cve", "registro-de-pacotes", "logs"]
---

**In one line:** detecting in minutes is not enough when database reads leave no trace.

## What happened
On 23 November 2026, an attacker exploited an unauthenticated deserialization flaw in hex.pm (CVE-2026-129514, CVSS 10) that allowed command execution through a tampered Erlang-format request body. Between 18:16 and 18:29 UTC there were 69 malicious requests against six web servers. At 18:30 the servers were replaced with patched versions and at 18:33 a firewall rule blocked the traffic. Hex says it found no package tampering, no database changes and no persistent access.

## Why it matters
Hex does not rule out that the database was read: emails, password and API key hashes, sessions, 2FA secrets and audit logs. Reads of the database and of private documentation were not logged, and reads made from a compromised server look legitimate. All server credentials were rotated, all users were logged out, and the recommendation is to change passwords and reset 2FA. Flaws of the same class were fixed in Ash Framework (CVE-2026-124283), db_connection (CVE-2026-133555) and flop (CVE-2026-130411).

## Risk reading
| Vector | Public evidence | Severity |
|---|---|---|
| Unauthenticated RCE on hex.pm | CVE-2026-129514, CVSS 10 | Critical |
| Reading of secrets and hashes | Not ruled out by Hex | High |
| Tampered packages | No evidence, according to Hex | Low |
| Phishing using exposed emails | Warning from Hex itself | Medium |

## What to do this week
1. Change passwords and 2FA on hex.pm accounts and rotate API keys used in CI — platform engineering.
2. Fetch packages only from repo.hex.pm and update Ash, db_connection and flop — Elixir development teams.
3. Sign that it worked: the company's critical databases log who read which data, not only who changed it.
