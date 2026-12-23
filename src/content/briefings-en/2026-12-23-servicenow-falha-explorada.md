---
title: "ServiceNow: 9.3 flaw was exploited before the fix and requires no login"
description: "CVE-2026-138442 allows code execution on the instance; self-hosted customers need to apply the update."
pubDate: 2026-12-23T08:32:12-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/critical-servicenow-ai-platform-bug.html"
cover: "https://covers.duarte.top/covers/20261222-servicenow-falha-explorada-0735.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "servicenow", "saas", "itsm"]
---

**In one line:** the hosted instance has already been fixed, but the fix does not say what was accessed before it.

## What happened
On 17 December 2026, ServiceNow published CVE-2026-138442, a flaw in the ServiceNow AI Platform that lets a user with no login escape the script sandbox and execute code on the instance. The company itself, as the CNA, assigns a CVSS 4.0 score of 9.3 (critical).

In the CVE record, ServiceNow says it detected "limited exploitation" before the fix and directly notified the customers identified as affected. It did not say how many there were, when the attacks began or who carried them out. Instances hosted by ServiceNow received the update; partners and customers with self-hosted installations need to apply it. Fixes are available for the Yokohama, Zurich, Australia and Brazil releases, detailed in advisory KB3241765.

In the 18 December version, checked for this report, CISA's KEV catalog did not include the flaw. The EPSS on 21 December was 1.58%, a figure that sits alongside exploitation already acknowledged by the vendor.

## Why it matters
ITSM platforms concentrate tickets with attachments, employee data, asset inventories and integrations with other systems. Much of this comes in as free text, without classification. Updating closes the flaw; sizing the impact requires knowing what sensitive data was on the instance and which integration credentials it stored.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Code execution without login | CVE-2026-138442, CVSS 9.3 (ServiceNow) | Critical |
| Exploitation before the fix | CVE record, ServiceNow text | Critical |
| Self-hosted installations not updated | Fix depends on the customer or partner | High |

## What to do this week
1. Confirm the version of each instance, including test ones, and apply the KB3241765 fix to self-hosted installations. Owner: platform team.
2. Check whether a direct notice from ServiceNow arrived and review logs, new accounts and integration credentials. Owner: SOC.
3. Sign it worked: all instances on a fixed version and a list of the sensitive data present in tickets and attachments.
