---
title: "W3C: intruder gets in through the HTML validator and roams the internal network for 32 hours"
description: "A flaw in a public validation service opened the way to password hashes, emails and internal databases of the organization that sets the web's standards."
pubDate: 2026-12-23T17:02:39-03:00
sourceName: "W3C"
sourceUrl: "https://www.w3.org/blog/2026/security-incident-of-19-20-december-2026/"
cover: "https://covers.duarte.top/covers/20261222-w3c-validador-html-invasao-1727.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "credenciais", "movimentacao-lateral", "w3c"]
---

**In one line:** a low-profile public service, with far-reaching credentials nearby, was enough to expose W3C passwords, emails and internal databases.

## What happened

On December 19, 2026, an intruder exploited a flaw in Nu HTML Checker, the open source software behind the W3C's HTML validator, and executed commands on the servers hosting the service. Over the following 32 hours or so, they moved to other internal systems using SSH keys and passwords they found, including credentials used by the configuration and backup systems.

The breach was discovered on December 20, following an alert about an access token the W3C had not created. The intruder's last observed activity was at 16:40 UTC that day.

The W3C is treating everything the intruder could read as exposed:

- W3C account credentials, stored as hashes;
- internal databases, with records of members and participants;
- mailboxes of some of the staff and board;
- internal documents and support tickets;
- source code, configurations and server-to-server credentials.

All account passwords were reset. The organization says there is no evidence of misuse of the data so far and that it verified that published specifications and documents were not altered. The intruder's searches for financial terms in the emails suggest a financial motive. The number of affected accounts was not disclosed, and the investigation continues.

The flaw (GHSA-h42g-x9f9-rgvr) has a CVSS score of 9.8, requires no login and was fixed in version 26.12.22. The advisory published on GitHub carries no CVE number.

## Why it matters

The validator is a public support service, but from it the intruder found credentials that led to other systems. The W3C itself attributes the spread to a public service that could reach too much of the internal network and to old credentials with broad access.

There is also a risk for those who use the tool: any organization can install Nu HTML Checker. The advisory recommends treating public instances as possibly compromised.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Remote command execution without login in Nu HTML Checker | Advisory GHSA-h42g-x9f9-rgvr, CVSS 9.8 | Critical |
| Lateral movement with SSH keys and passwords found | W3C report | High |
| Offline attack on the hashes and password reuse | W3C warns that the hashes can be attacked offline | High |
| Phishing with excerpts from real conversations | W3C advises caution with messages quoting genuine conversations | Medium |

## What to do this week

1. Locate instances of Nu HTML Checker (`vnu.jar`, `vnu.war`, Docker image), update them to version 26.12.22 and rotate the credentials the service user could read — AppSec and Infrastructure.
2. Change the W3C account password and that of any other service where it was reused — Identity and development teams.
3. List the credentials present on internet-facing servers and the data each one reaches, starting with backup and configuration management — Security and Data.
4. Sign that it worked: no credential found on a public server gives access to backups, configuration or internal databases.
