---
title: "Ansible Galaxy offline: December 7 intrusion exposed tokens and credentials in logs"
description: "Red Hat is investigating; package tampering is not confirmed, and users should revoke GitHub access."
pubDate: 2026-12-30T12:33:50-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/red-hat-takes-ansible-galaxy-offline-following-security-breach/"
cover: "https://covers.duarte.top/covers/20261229-post-394-1221.jpg"
tipo: incidente
pais: global
tags: ["supply-chain", "credenciais", "devsecops"]
---

**In one line:** a public log became an exit channel for credentials from the automation registry.

## What happened
Ansible Galaxy, the public registry of automations for Ansible, has been offline since December 26 while Red Hat investigates an intrusion. The community team said it rotated credentials and invalidated all sessions.

According to the security company Lava, which discovered the case:

- On December 7, an attacker exploited a previously unknown flaw in the component that processes packages uploaded to the registry.
- The code ran on the Galaxy server, and the output went to a public log.
- The logs exposed 62 GitHub user tokens, 31 Galaxy API tokens, the production database password and an AWS key pair, among other secrets.

StepSecurity analyzed 1,026 versions published between December 7 and the takedown and found no malicious change in the ones users would install. It notes that it only checked what public mirrors preserved. Lava says it is still unknown whether any package was modified.

Red Hat has not published the root cause.

## Why it matters
An automation registry sits at the origin of changes to servers and cloud. Doubt about package integrity reaches everyone who downloaded something in that period.

The case also shows that a secret in a log is an exposed secret. Self-hosted environments deserve attention: according to Lava, Private Automation Hub and Galaxy NG use the same import component and are probably also at risk.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Flaw in package processing | Reported by Lava; root cause not published by Red Hat | Critical |
| Secrets in public logs | 62 GitHub tokens and production credentials, according to Lava | Critical |
| Tampered packages | Not confirmed; partial analysis found no malicious change | Under investigation |

## What to do this week
1. Revoke Ansible Galaxy's access in GitHub settings and rotate publishing tokens — development and DevOps.
2. Inventory everything downloaded from Galaxy since December 7 and compare it with a trusted copy, without deleting caches — platform engineering.
3. Sign that it worked: the package list has been checked, the tokens have been rotated and a search for secrets in logs runs periodically.
