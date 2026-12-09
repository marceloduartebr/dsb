---
title: "TeamViewer fixes a CVSS 10 flaw chain that allows code execution without login"
description: "A flaw in the Remote, Tensor and ONE clients gives remote execution with no credential and no click; no known exploitation yet, but inventory decides exposure."
pubDate: 2026-12-09T08:35:00-03:00
sourceName: "TeamViewer (boletim TV-2026-1017)"
sourceUrl: "https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/"
cover: "https://covers.duarte.top/covers/20261208-teamviewer-falha-critica-1723.jpg"
tipo: vulnerabilidades
pais: global
tags: ["teamviewer", "acesso-remoto", "cve", "msp", "patch"]
---

**In one line:** the fix has been out since 7 December; the risk now sits in the installations nobody remembers exist.

## What happened
On 7 December 2026, TeamViewer published bulletin TV-2026-1017, rated critical, on a chain of vulnerabilities in the TeamViewer Remote, Tensor and ONE clients, tracked as CVE-2026-125690. The vector given by the company is CVSS 3.1 10.0 (AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H): exploitable over the network, with no privileges and no user interaction, allowing code execution on the device. The flaw came in through the bug bounty program, and technical details will be released once users have had time to update.

Fixed versions include 15.84.7 for Windows, Linux, macOS and Windows ARM (Full Client, Host, Quick Support and Portable), specific builds for Android and iOS, and the legacy lines 15.64.12 (Windows 7 and 8), 14.7.48883 and 13.2. The DEX, Frontline and Engage products are not affected. The company says there was no sign of exploitation at publication.

## Why it matters
Remote access is a classic entry point for ransomware and for service providers with broad access. Once the technical details are published, the window between bulletin and exploitation tends to shrink. The server-side protection, which only accepts connections from partners that have connected to the device before, does not replace updating, according to TeamViewer itself.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Remote execution without login on the clients | Bulletin TV-2026-1017, CVSS 10.0 | Critical |
| Forgotten installations or ones outside patch management | Vendor guidance to stop the service when updating is not possible | High |
| Already-known partners can still connect to vulnerable versions | Description of the server-side mitigation | Medium |

## What to do this week
1. Inventory every TeamViewer installation, including Quick Support and Portable, and update to the fixed version — IT and endpoint.
2. Stop the service wherever it cannot be updated and review which suppliers use TeamViewer to reach the environment — security and third-party management.
3. Sign it worked: no version below the fixed one shows up in the software inventory, and every machine with remote access has an owner and a list of the data it reaches.
