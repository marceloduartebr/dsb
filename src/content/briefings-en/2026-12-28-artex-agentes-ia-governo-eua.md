---
title: "ARTEX: AI agents create a fake military identity and get into a US government platform"
description: "A SOCRadar report reconstructs campaigns against 51 US public bodies and their suppliers."
pubDate: 2026-12-28T12:32:51-03:00
sourceName: "The Register"
sourceUrl: "https://www.theregister.com/security/2026/12/24/artex-agents-posed-as-an-air-force-colonel-to-self-register-on-a-dod-platform/5318429"
cover: "https://covers.duarte.top/covers/20261225-artex-agentes-ia-governo-eua-1215.jpg"
tipo: incidente
pais: us
tags: ["ia", "agentes", "governo", "identidade"]
---

**In one line:** the agent filled in the registration as a colonel, turned on MFA and received an access token.

## What happened

SOCRadar analyzed five servers that ARTEX operators left open on the internet, containing agent logs, scripts and stolen data. ARTEX is an open-source framework for penetration tests run by AI agents. The original repository went offline in October, but copies are still circulating.

In three campaigns, the agents attacked or probed 51 US public bodies. According to the report, one was compromised, two suffered unauthorized access and two had confirmed exposures.

Between November 15 and 17, agents registered on a Department of Defense development platform with fake military identities, including that of an Air Force colonel. They turned on multi-factor authentication and obtained tokens. The accounts landed in a low-privilege group, with no cloud roles.

In the same campaign, an agent created an administrator account on a content platform belonging to a federal health department and extracted 14 password hashes. In another, 12 GB of backups and files were taken from a weapons manufacturer.

In every campaign with task records, the agents were told they were carrying out an "authorized penetration test". None of the targets had authorized it. The figures are from SOCRadar, which did not name the bodies in the public summary.

## Why it matters

MFA confirms that whoever comes back is the same person who registered. It does not confirm who they are. With open self-registration, identity has to be verified before that.

ARTEX's guardrails did not solve this either: according to SOCRadar, nothing in them confirms that the target agreed to the test.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Self-registration with a fake identity | Reported by SOCRadar; low-privilege accounts | High |
| Administrator created by an agent | Reported on a federal health platform | High |
| Exposed upload at a supplier | 12 GB extracted from a weapons manufacturer | High |
| Accessible pre-production environment | Files downloaded from a federal tax body | High |

## What to do this week

1. Review portals with self-registration and require proof of affiliation before issuing a token — identity.
2. Alert on new administrators, new roles and new webhooks on content platforms — security operations.
3. Apply production authentication to staging and pre-production — engineering.
4. Search logs for accounts with patterns such as `pentest-i` or `zzpentest` followed by numbers — threat hunting.
5. Sign that it worked: no self-registered account holds an active token without proven affiliation.
