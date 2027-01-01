---
title: "vCenter: new exploited flaw enters the KEV, and the November fix is not enough"
description: "CVE-2026-149566 requires administrator access but allows commands to run on the server; the US federal deadline is January 2."
pubDate: 2027-01-01T12:34:30-03:00
sourceName: "SOCRadar"
sourceUrl: "https://socradar.io/blog/trellix-hx-vmware-vcenter-exploited-flaws-cisa-kev/"
cover: "https://covers.duarte.top/covers/20270101-vmware-vcenter-kev-0804.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vmware", "kev", "cve", "vcenter"]
---

**In one line:** the 7.2 score looks moderate because the flaw requires administrator access, and two earlier flaws in the same product gave access without a password.

## What happened

On December 30, 2026, CISA added to the KEV catalog CVE-2026-149566 (CVSS 7.2), a command injection in the email sending flow (sendmail) of VMware vCenter. US federal civilian agencies have until January 2, 2027 to fix it.

The attacker needs network access and administrator privileges in vCenter. With those, they can run any command on the server. CISA does not detail the attacks or how administrator access was obtained. Broadcom's advisory, updated on December 18, does not mention exploitation.

The fixed versions are 9.1.2.0100, 9.0.2.0400 and 8.0 U3n. Anyone who installed 8.0 U3m or 9.1.2 in November still needs to update. There is no workaround, and the advisory does not list a fix for vCenter 7.0.

Two other vCenter flaws, CVE-2026-123890 and CVE-2026-123903, allow authentication to be bypassed and are also listed as exploited. There is no public evidence that they were used together with the new one.

## Why it matters

Requiring administrator access lowers the flaw's score. In practice, a stolen credential or an account created during exploitation of the November flaws already meets that requirement.

vCenter controls the company's virtual machines. Whoever runs commands on that server is very close to the data of all of them.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| CVE-2026-149566 in vCenter | In the KEV since December 30, with exploitation confirmed by CISA | High |
| Incomplete fix | 8.0 U3m and 9.1.2 from November do not cover the new flaw | High |
| vCenter 7.0 | No fix listed in Broadcom's advisory | High |

## What to do this week

1. Check the exact vCenter version number and update to 8.0 U3n, 9.0.2.0400 or 9.1.2.0100 — Infrastructure.
2. Review vCenter administrator accounts created since November and remove those without an owner — Identity.
3. Sign that it worked: every instance on the fixed version and every administrator with an identified owner.
