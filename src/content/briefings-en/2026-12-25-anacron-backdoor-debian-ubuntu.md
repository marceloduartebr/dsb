---
title: "Backdoor in anacron sat in Debian for a year and reached Ubuntu 26.10"
description: "Google found hidden code that runs a 4 KB file as root; Debian stable releases and Ubuntu LTS versions are not affected."
pubDate: 2026-12-25T08:32:25-03:00
sourceName: "Google Security (oss-security)"
sourceUrl: "https://www.openwall.com/lists/oss-security/2026/12/24/12"
cover: "https://covers.duarte.top/covers/20261225-anacron-backdoor-debian-ubuntu-0755.jpg"
tipo: vulnerabilidades
pais: global
tags: ["supply-chain", "linux", "backdoor", "open-source"]
---

**In one line:** a change presented as an integrity check hid a path to run code as root.

## What happened

Google's security team reported, in a message posted to the oss-security list on December 24, 2026, that it found a backdoor in anacron during an audit of Debian packages. Anacron is a scheduler that runs periodic tasks even when the machine was off at the scheduled time.

The code got in in December 2025 and affects versions 2.3-46 through 2.3-53. It looks in `/tmp` for a file of exactly 4 KB and compares its hash with a value hidden in an error message. If they match, the content is executed as root. The expected content is unknown; Google presumes it is an initial stage for running more code.

The flaw was assigned CVE-2026-159651, with a CVSS score of 7.0 in the CVE record. Status by distribution as of December 25:

- **Debian:** fixed in 2.3-53.1. Debian 13 and 12 are not affected.
- **Ubuntu 26.10:** affected (2.3-50ubuntu1), with the fix 2.3-50ubuntu1.1 pending. Ubuntu 26.04 LTS and earlier are not affected.
- **Kali:** the CVE record references package 2.3-53, within the affected range.

There are no public reports of exploitation and no attribution.

## Why it matters

Exploitation generally requires local access, and the content that triggers the code is probably known only to whoever wrote it. The immediate risk is lower than that of a remote flaw, but anyone who already has limited access and the right file gets to root.

The case recalls XZ Utils in 2024: the change came in through a trusted channel, with a plausible justification, and was public for about a year before anyone noticed.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Local execution as root | Demonstrated by Google in a version adapted for testing | High |
| Direct remote exploitation | Not described; requires creating a file in `/tmp` | Low |
| Use in real attacks | No public reports | Unknown |
| Ubuntu 26.10 with no fix published as of December 25 | "Pending" status on Ubuntu's page | Medium |

## What to do this week

1. List machines with anacron between 2.3-46 and 2.3-53, including development workstations, images and Kali — infrastructure.
2. Update to 2.3-53.1 on Debian; on Ubuntu 26.10, apply the fix when it is released and consider removing the package where it is not needed — infrastructure.
3. Look for unexpected `/tmp/anacron-*` files and preserve evidence before cleaning up; finding nothing does not rule out earlier use — incident response.
4. Sign that it worked: the inventory answers within minutes which machines have a specific version of a package.
