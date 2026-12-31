---
title: "SonicWall SMA 1000: no-login flaw enters the KEV with a December 31 deadline"
description: "Anyone who can reach the management console can read the remote access configuration and change security settings."
sourceName: "CISA"
pubDate: 2026-12-31T08:32:18-03:00
sourceUrl: "https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog"
cover: "https://covers.duarte.top/covers/20261230-sonicwall-sma1000-kev-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["cve", "kev", "sonicwall", "perimetro"]
---

**In one line:** the appliance that controls remote access can have its configuration read and changed by someone who never logged in.

## What happened
On December 28, 2026, CISA added CVE-2026-152654 to its Known Exploited Vulnerabilities (KEV) catalog, with a December 31 deadline for US federal civilian agencies. The NVD lists a CVSS score of 9.8, assigned by CISA. The December 29 EPSS puts the probability of exploitation within 30 days at 2.7%, a figure that contrasts with the exploitation already recorded in the KEV.

The flaw is in the REST API of the management console on SonicWall SMA 1000 appliances running firmware 12.4.x. An attacker with no login but with access to the management interface can read the configuration and change security settings. If SSH is also reachable, the attacker may gain control of the operating system.

SonicWall's NVD record lists version 12.4.3-03670 and earlier as affected. According to Cyber Security News, the fix is 12.4.3-04052, and the 12.5 branch, the SMA 100 series and the SSL VPN on the brand's firewalls are not covered by the advisory. The vendor's advisory is dated December 17 and, also according to the site, cited suspected exploitation attempts, with no confirmed customer impact.

## Why it matters
Updating closes the flaw. It does not undo an account that was created, an SSH key that was added or a configuration that has already been read. That is why CISA also marked the flaw for forensic triage.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Management API without authentication (CVE-2026-152654) | KEV; CVSS 9.8 | Critical |
| Operating system takeover via SSH | Described in the NVD and the KEV, when SSH is reachable | Critical |
| Changes made before the fix | Forensic triage required by CISA | High |

## What to do this week
1. Confirm the model and version of every SMA 1000 and apply 12.4.3-04052 or later, checking advisory SNWLID-2026-0024 — owner: infrastructure.
2. Restrict ports 8443 and 22 to the administration network on a firewall outside the appliance, and export the logs before updating — owner: networking.
3. Sign that it worked: console unreachable from the internet, accounts and SSH keys checked one by one, and no management call without a matching login in the logs.
