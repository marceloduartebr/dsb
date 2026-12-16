---
title: "Vite: a dev-server flaw becomes a door to steal AI agent credentials"
description: "CVE-2026-140097 entered the KEV and is being exploited to take Claude Code, Codex and Gemini CLI tokens from developer machines."
pubDate: 2026-12-16T08:36:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html"
cover: "https://covers.duarte.top/covers/20261214-vite-falha-credenciais-ia-1231.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "supply-chain", "credenciais", "ia", "kev"]
---

**In one line:** the development environment has become a credential vault, and the attacker already knows where each AI agent keeps its own.

## What happened
CVE-2026-140097 (CVSS 9.1), an improper escaping flaw in Vite's development server, allows unauthenticated remote code execution when the server is reachable over the network (the `--host`/`server.host` option, a reverse proxy or port forwarding). Fixes shipped on November 9 (versions 6.4.6, 7.3.8, 8.1.7, 8.2.5 and 8.3.7); the CVE identifier was published on November 30. According to SecurityWeek, exploitation began before the CVE was published, and VulnCheck counted activity from more than 700 IP addresses. CISA added the flaw to the KEV catalog on December 11, with a three-day deadline for federal agencies.

Lupovis found an implant installed on 48 addresses across 39 networks in 20 countries. It opens a hidden endpoint (`/_sw_rpc`) inside the server itself, tries to escalate privileges via passwordless sudo or the Docker socket, plants an SSH key and collects credentials for Claude Code, OpenAI Codex, Gemini CLI and Google Antigravity, as well as `.env`, `~/.aws` and `~/.kube/config` files.

## Why it matters
Credentials for AI coding agents usually reach the repositories, clouds and data the developer can reach. They rarely make it into the company's secrets inventory and almost never have a defined rotation.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Vite server exposed on the network | CVE-2026-140097 in the KEV since 12/11 | Critical |
| Theft of AI agent tokens | List of targeted files published by Lupovis | High |
| Escalation via Docker/sudo | Technique described in the `/_sw_rpc` implant | High |

## What to do this week
1. Update Vite to a fixed version and forbid `--host` outside isolated networks — owner: platform engineering.
2. Rotate AI agent tokens, cloud keys and `.env` files on machines that exposed the server — owner: application security.
3. Sign it worked: an inventory of which AI agent credentials exist, where they live and who revokes them.
