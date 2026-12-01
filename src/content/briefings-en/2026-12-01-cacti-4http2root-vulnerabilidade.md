---
title: "Cacti 4HTTP2ROOT: unauthenticated RCE on the monitoring server"
description: "Four requests through the guest account reach command execution on the server that holds the network's credentials."
pubDate: 2026-12-01T08:35:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/11/unpatched-cacti-zero-day-enables-rce-in.html"
cover: "https://covers.duarte.top/covers/20261129-cacti-4http2root-vulnerabilidade-1909.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "cacti", "rce", "monitoramento", "patch"]
---

**In one line:** the monitoring server holds credentials for almost the whole network and rarely makes it into the sensitive data inventory.

## What happened
According to The Hacker News, the 4HTTP2ROOT/4HTTP2SHELL chain allows unauthenticated remote code execution on Cacti 1.2.31 when the guest account is enabled (disabled by default since 0.8.7). The attack writes text into a numeric setting, turns it into a second-order SQL injection and makes the poller run a command stored in the database. There is no CVE yet. The Cacti team merged fixes into the 1.2.31, 1.2.x and develop branches, and version 1.2.32 is expected to ship the official fix.

## Why it matters
Cacti stores credentials and connection data for routers, switches and servers. Compromising it gives visibility into the network and lets an attacker suppress alerts.

## Risk reading
| Vector | Public evidence | Severity |
|---|---|---|
| Pre-authentication RCE via guest | Public PoC, The Hacker News | High |
| Network credentials in Cacti | watchTowr advisory | High |
| Precondition: guest enabled | Disabled by default | Medium |

## What to do this week
1. Check whether the guest account is active on any Cacti instance and disable it — network operations.
2. Apply the fix commits, or 1.2.32 once released, and restrict access to the web interface — infrastructure.
3. Sign it worked: no instance with guest enabled or with its interface exposed outside the management network.
