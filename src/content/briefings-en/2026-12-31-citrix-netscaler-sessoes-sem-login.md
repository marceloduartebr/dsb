---
title: "Citrix NetScaler: 94 sessions without a login in eight seconds, using a flaw fixed in August"
description: "A folder left open by an attacker shows a scan across 69 countries; third parties have already downloaded the list of vulnerable appliances."
pubDate: 2026-12-31T17:03:21-03:00
sourceName: "SOCRadar"
sourceUrl: "https://socradar.io/blog/cve-2026-19490-netscaler-mass-exploitation/"
cover: "https://covers.duarte.top/covers/20261230-citrix-netscaler-sessoes-sem-login-1726.jpg"
tipo: vulnerabilidades
pais: global
tags: ["citrix", "netscaler", "perimetro", "kev"]
---

**In one line:** updating NetScaler closes the flaw, but does not end the sessions already opened through it.

## What happened

On December 29, 2026, SOCRadar published its analysis of a working folder that an attacker left exposed on the internet. The files show that, on December 24, the attacker checked 9,337 Citrix NetScaler addresses in 69 countries, found 98 vulnerable to CVE-2026-19490 and, in an eight-second run, obtained a valid session on 94.

The flaw allows authentication to be bypassed and has a CVSS score of 9.3 from the vendor (9.8 in the NVD). Citrix released the fix on August 19, and CISA added the CVE to the KEV catalog on September 9.

The attacker also tried to gain full control of six appliances with another flaw, CVE-2026-88771. The scripts had a syntax error, and there is no record of a response from the targets. SOCRadar recommends forensic analysis anyway.

The numbers come from the attacker's files and were not confirmed by the victims. The material does not show data theft. Who was behind it is unknown, and the company assigns medium confidence to the hypothesis that an AI agent was used for part of the work.

## Why it matters

The folder contained the list of vulnerable appliances, downloaded by at least 34 IP addresses. Anyone without the fix on December 24 should assume that other groups know it.

NetScaler is often the way in to internal applications. A session accepted as legitimate does not trigger a wrong-password alert, and its reach depends on what the appliance authorizes by default.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| NetScaler without the August fix | 94 sessions obtained on 98 vulnerable appliances, according to SOCRadar; in the KEV since September 9 | Critical |
| Sessions opened before the update | The fix does not invalidate them | High |
| Target list in circulation | Downloaded by at least 34 IP addresses | High |
| Full control of the appliance | Attempted on six appliances, with no confirmation of success | To be verified |

## What to do this week

1. Update to 14.1-73.64, 13.1-64.43 or later; versions 12.1 and 13.0 have no fix and need to be replaced — infrastructure.
2. End all active sessions after the update and confirm that default authorization is set to DENY — networking and identity.
3. Look, from December 24 onward, for requests to `/cgi/samlauth` with a RelayState starting with `Y3R4P`, `anonymous` sessions and unexplained restarts — security operations.
4. If there are signs of intrusion, preserve the appliance image before rebuilding it and replace credentials, keys and certificates — incident response.
5. Sign that it worked: each NetScaler has a record of its version, the date its sessions were ended and the result of the search for signs of intrusion.
