---
title: "Azure API Management Classic and PingIDM: three exploited flaws enter the KEV, and Microsoft's fix does not invalidate secrets already exposed"
description: "CVE-2026-139934 allows administrative operations without login; rotating credentials is part of the fix."
pubDate: 2026-12-05T08:35:00-03:00
sourceName: "CISA"
sourceUrl: "https://www.cisa.gov/news-events/alerts/2026/12/04/cisa-adds-three-known-exploited-vulnerabilities-catalog"
cover: "https://covers.duarte.top/covers/20261205-azure-apim-pingidm-kev-0803.jpg"
tipo: vulnerabilidades
pais: global
tags: ["kev", "cve", "apis", "identidade", "segredos"]
---

**In one line:** applying the fix is not enough when the flaw gave access to secrets; you need to know which ones were there and rotate them.

## What happened
On 4 December 2026, CISA added three actively exploited vulnerabilities to the KEV catalog:

- **CVE-2026-139934**, Microsoft Azure API Management (incorrect authorization). According to Atlabyte, CVSS score 9.8: an unauthenticated remote attacker sends forged requests to Classic tier instances and performs administrative operations, including secrets management. The v2 and Consumption tiers are not affected. Microsoft fixed the service on 19 November and warned that the fix does not invalidate credentials exposed before then; it recommends rotating credentials and secrets stored in APIM and the Azure Key Vault secrets it references. Norway's security authority, NSM, reported use of the flaw against energy companies a little over a week before it was added to the KEV.
- **CVE-2026-80325**, Ping Identity PingIDM (incorrect permission for a critical resource): an authenticated user runs arbitrary scripts on the server through policy object validation. Score 9.3 according to Atlabyte.
- **CVE-2026-80326**, Ping Identity PingIDM (improper preservation of permissions): a lower-privileged user bypasses field-level access controls by copying managed objects. Score 9.3 according to Atlabyte (other sources cite 8.8).

The deadline for US federal civilian agencies is 7 December 2026. Neither CISA nor Ping Identity has published indicators of compromise.

## Why it matters
API gateways and identity platforms concentrate credentials for backend and partner systems. When the flaw exposes secrets, the risk surface stays open after the patch until every credential is rotated.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Administrative operations without login in APIM Classic | CISA KEV; NSM report on the energy sector | Critical |
| Script execution in PingIDM by an authenticated user | CISA KEV | High |
| Escalation by bypassing field-level control in PingIDM | CISA KEV | High |

## What to do this week
1. Identify APIM instances on the Classic tier and list all secrets, named values and Key Vault references — owner: platform/cloud team.
2. Rotate those credentials and review administrative operation logs from before 19 November; update PingIDM to Ping Identity's fixed version — owner: security and IAM.
3. Sign it worked: every listed secret has a rotation date after the fix and no use from an unknown origin.
