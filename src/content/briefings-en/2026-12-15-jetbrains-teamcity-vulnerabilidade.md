---
title: "TeamCity: unauthenticated flaw (CVE-2026-136858) lets attackers hijack build agents and lands in KEV"
description: "An attacker with no credentials takes over a build agent and walks away with the secrets that pass through the pipeline."
pubDate: 2026-12-15T08:31:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html"
cover: "https://covers.duarte.top/covers/20261214-jetbrains-teamcity-vulnerabilidade-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "supply-chain", "cicd", "kev", "jetbrains"]
---

**In one line:** a hijacked build agent hands over the pipeline's secrets, and those secrets stay valid after the patch.

## What happened

On 3 December 2026, JetBrains disclosed CVE-2026-136858 (CVSS 9.1), an authorization flaw (CWE-639) in TeamCity On-Premises. An unauthenticated attacker who can reach the server over HTTP(S) can impersonate an already authorized build agent, intercept builds, access secrets and tamper with results and artifacts. watchTowr reported exploitation attempts, with attackers trying low, common agent IDs; according to the company, taking over an agent can take two HTTP requests.

On 10 December, CISA added the flaw to the KEV catalog, with a 13 December deadline for federal agencies. Fixed versions: 2026.1.7, 2026.2.3 and 2026.3. For those who cannot restart the server, there is a security patch plugin (TeamCity 2021.2 or later). TeamCity Cloud has already been fixed.

## Why it matters

CI servers concentrate cloud, package registry and database credentials. A tampered artifact can also carry the attacker's code into the builds and environments that consume it later.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Agent impersonation without login | JetBrains advisory; CVSS 9.1 | Critical |
| Theft of build secrets | JetBrains cites access to secrets | High |
| Tampered artifacts in the chain | JetBrains cites artifact tampering | High |
| Active exploitation | CISA KEV on 12/10; attempts seen by watchTowr | High |

## What to do this week

1. Update TeamCity On-Premises or apply the patch plugin; restrict /app/agents to the IPs of expected agents — owner: Platform engineering.
2. Inventory and rotate the secrets used by builds since the disclosure — owner: Application security.
3. Sign that it worked: no agent registered outside the known list, and every exposed secret has a recorded rotation date.
