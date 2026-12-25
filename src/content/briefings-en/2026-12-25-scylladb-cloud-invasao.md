---
title: "ScyllaDB: a credential removed but not revoked brought the intruder back"
description: "An independent report describes 17 hours between an exposed internal service and the passwords to customers' databases."
pubDate: 2026-12-25T08:32:25-03:00
sourceName: "NebuSec"
sourceUrl: "https://nebusec.ai/research/scylladb-security-incident/"
cover: "https://covers.duarte.top/covers/20261224-post-358-1218.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "nuvem", "credenciais"]
---

**In one line:** deleting a credential from the vault does not invalidate it; the day after containment, the intruder returned with others that still worked.

## What happened
Between December 16 and 19, an intruder attacked Scylla Cloud, ScyllaDB's managed database service. According to NebuSec, hired to investigate, the way in was a previously unknown flaw in a small internal build-tracking service that was reachable from the internet. It exposed the Jenkins administrator token, and from there all the stored credentials were taken.

In about 17 hours the intruder reached production, where they read passwords to customers' databases. They also cloned private repositories. To get into each cluster, they created firewall rules that allowed their own servers. It was those rules, spotted in a customer's account, that revealed the attack on December 18.

ScyllaDB notified 11 customers and says data left a small number of clusters, with no evidence of alteration. The company states that only Scylla Cloud was affected.

## Why it matters
After the first containment, the intruder came back on December 19. NebuSec explains that the credentials used had been removed from Jenkins but were still valid at their issuers.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Internal service exposed to the internet | Flaw exploited to obtain the Jenkins token | High |
| Credentials concentrated in CI | Extracted in bulk | Critical |
| Data in customer clusters | 11 customers notified; reads confirmed for some of them | High |
| Incomplete revocation | Second wave on December 19 | High |

## What to do this week
1. Scylla Cloud customers: change passwords, review allowed IPs and remove unknown users — Data and Security.
2. List the credentials stored in CI, with issuer, scope and owner — Platform engineering.
3. Add revocation at the issuer to the response plan, with a check that the key has stopped working — Security.
4. Sign that it worked: a revoked test credential is refused by every service.
