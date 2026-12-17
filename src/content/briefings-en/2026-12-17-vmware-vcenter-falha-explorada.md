---
title: "vCenter: no-login flaw enters the KEV and attacker takes the SAML key in 69 seconds"
description: "CVE-2026-123903 (CVSS 9.8) grants SSO administrator without a password; the theft of the signing key survives the patch."
pubDate: 2026-12-17T08:31:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/cisa-flags-critical-vmware-vcenter-and.html"
cover: "https://covers.duarte.top/covers/20261216-vmware-vcenter-falha-explorada-1302.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vmware", "kev", "cve", "sso", "golden-saml"]
---

**In one line:** patching vCenter closes the door, but a stolen SAML key keeps opening all the others.

## What happened
On December 15, 2026, CISA added CVE-2026-123903 (CVSS 9.8) to the KEV catalog, an authentication flaw in the directory service (vmdir) of VMware vCenter Server. A remote attacker with no credentials and network access bypasses authentication and performs privileged operations on the directory, such as creating administrators and reading SSO information. The fix came out in November 2026. US federal civilian agencies have until December 18 to apply it.

According to The Hacker News, with data from Hive Pro, an AI-assisted attacker exploited the flaw five days after disclosure on an internet-exposed vCenter Server 8.0.0 in Japan, using a public proof of concept. In less than a second it gained administration of the SSO directory; in 69 seconds it created a persistent administrator ("Service Monitor") and extracted more than 1,500 entries (users, groups, certificates and license keys), the Kerberos master key, password verifiers for 28 accounts and the SAML signing private key. BleepingComputer reports that CISA also points to use of the flaw by ransomware groups.

## Why it matters
The SAML signing key makes it possible to forge valid authentications (Golden SAML), and the access survives the patch and password resets. Anyone who updated vCenter after it was exposed needs to treat the environment as compromised until proven otherwise.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Internet-exposed vCenter | Exploitation five days after disclosure, public PoC | Critical |
| Theft of the SAML key | Golden SAML persists after patch and password change | Critical |
| Persistent administrator | "Service Monitor" (svcmon) account in the Administrators group | High |
| Ransomware | CISA points to use by ransomware groups | High |

## What to do this week
1. Apply the November fix and take vCenter off direct internet exposure — owner: infrastructure.
2. Look for new accounts in the SSO Administrators group (such as svcmon) and, if there was exposure, rotate the SAML signing key and the Kerberos key — owner: IAM and incident response.
3. Sign it worked: no unknown administrative account in SSO and the list of applications and data that trust vCenter's SSO documented.
