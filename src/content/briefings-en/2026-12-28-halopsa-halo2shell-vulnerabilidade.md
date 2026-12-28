---
title: "HaloPSA goes offline worldwide after public exploit that needs no login"
description: "Halo's cloud came back patched in under eight hours; providers running their own server need to install the new version and look for signs of access."
pubDate: 2026-12-28T08:32:56-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/halo-takes-its-entire-hosted-psa.html"
cover: "https://covers.duarte.top/covers/20261228-halopsa-execucao-codigo-0746.jpg"
tipo: vulnerabilidades
pais: global
tags: ["halopsa", "msp", "exploit", "terceiros", "api"]
---

**In one line:** an IT provider's ticketing system can hold customers' keys, and there is now a public exploit against one of them.

## What happened

On December 27, researcher Sean Bales published Halo2Shell, an exploit chain with working code against HaloPSA, a platform used by managed service providers (MSPs) and IT teams.

The chain starts at the `/api/tickets` endpoint, where an unsafe SQL query can be reached without logging in and used to create an API application with administrator privileges. The following steps write files and execute code on the server. Bales reported reaching SYSTEM privileges in tests with version 2.250.112, a result that depends on the server's configuration.

Halo took all hosted instances offline at 22:37 UTC on the 27th (19:37 in Brasília). At 6:25 UTC on the 28th (3:25 in Brasília), it said all of them were patched and back, and that it had made files with the new version available to customers running their own server. The incident remains open for investigation and monitoring.

There is no assigned CVE and no official list of affected versions. Halo said it found no evidence of intrusion in its web application firewall logs, and Huntress has not observed exploitation in the environments it monitors.

## Why it matters

HaloPSA can store credentials for access to customers' systems. A compromised server at the provider opens the way to several environments at once.

The fix does not remove access gained before it. According to Field Effect, unauthorized API applications, compromised credentials and malicious files can survive the update.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Code execution without login | Working exploit published on 12/27 | Critical |
| Self-hosted server without the new version | Fix requires manual installation | Critical |
| Customer credentials in the ticketing system | The platform can store them | High |

## What to do this week

1. Install the new version on self-hosted servers. Until then, block POST requests to `/api/tickets` and `/api/kbarticle/vote` at the web application firewall or take the server offline. Owner: MSP operations.
2. Look for unknown API applications with an administrator profile, reset administrator passwords and strange files in the attachment folders. Do not use the public exploit as a test, because it resets an administrator password. Owner: security.
3. Ask your IT provider whether it uses HaloPSA, in which model, and which of your company's credentials are stored there. Owner: vendor management.
4. Sign that it worked: patched version confirmed, access review documented and credentials changed wherever there was doubt.
