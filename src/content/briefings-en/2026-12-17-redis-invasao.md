---
title: "Redis: from a test service to the backups of 26 customers"
description: "GitHub tokens and a compromised access key led the attacker to internal credentials and to copies of customer databases."
pubDate: 2026-12-17T17:05:00-03:00
sourceName: "Redis"
sourceUrl: "https://redis.io/blog/security-incident-redis-development-systems-122026/"
cover: "https://covers.duarte.top/covers/20261216-redis-invasao-1720.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "supply-chain", "github", "backup", "eua"]
---

**In one line:** a backup holds the same data as production and needs the same inventory and the same access control.

## What happened
On December 16, 2026, Redis published an account of an incident in its development systems. On December 13, the attacker accessed a service used to manage test results and, with a compromised access key, read stored credentials. On December 14, they used compromised GitHub tokens to insert malicious workflows into public and internal repositories, which exposed credentials in logs and files. The attacker also obtained 8.4 MB of backups from 26 entry-level databases, acquired through third-party services and kept in storage managed by Redis. The company revoked the tokens on December 14, disabled GitHub Actions in 208 repositories by the 15th, rotated GitHub App and package-signing keys, and says it has contacted the owners of all affected databases. So far it has found no tampering with packages or images.

## Why it matters
The access to customer data did not come from production, but from backup copies reachable with a key stored in a development environment. CI pipelines concentrate credentials that reach real data.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Compromised GitHub tokens and malicious workflows | Redis statement | High |
| Customer backups read with an access key | 8.4 MB from 26 databases | High |
| Package integrity | No tampering confirmed; review ongoing | Medium |

## What to do this week
1. Inventory backups holding customer data and who or what has read permission — owner: DPO and cloud team.
2. Review credentials stored in CI and test services, with minimum scope and rotation — owner: DevSecOps.
3. Sign it worked: no pipeline credential can read customer backup storage.
