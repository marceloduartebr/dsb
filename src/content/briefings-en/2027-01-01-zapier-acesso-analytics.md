---
title: "Zapier: intruder queried customer data for almost four months in an analytics tool"
description: "Keys typed directly into automations should be replaced, including those in paused or deleted workflows."
pubDate: 2027-01-01T17:03:52-03:00
sourceName: "Zapier"
sourceUrl: "https://help.zapier.com/hc/en-us/articles/51564498263181-Security-Bulletin-December-31-2026-Unauthorized-access-to-internal-analytics-tool"
cover: "https://covers.duarte.top/covers/20270101-zapier-acesso-interno-0804.jpg"
tipo: incidente
pais: us
tags: ["vazamento", "credenciais", "saas", "terceiros"]
---

**In one line:** the copy of the data used for internal analytics held customer keys, and deleting the automation did not delete the risk.

## What happened

In a bulletin published on December 31, 2026, Zapier said that an unauthorized third party used a team member's account to enter Looker, its internal analytics tool. With that account's permissions, it queried customer records and automation (Zap) configurations between March 30 and July 27, 2026.

The queries involved names, email addresses, password hashes and part of the content of support tickets. The exact scope is still being investigated.

The most sensitive point is the credentials typed directly into automation steps, such as API keys, tokens and passwords in Webhooks, Code by Zapier or URLs. The company cannot confirm which values were retained or used and advises treating all of them as exposed. Paused and deleted Zaps were also in the data queried.

Zapier says it has no evidence of impact on credentials stored in standard connections (App Connections) or on data processed while Zaps run, nor of direct access to customer accounts.

The company suspended the account, revoked its sessions, began requiring SSO and MFA without exceptions on analytics tools and launched a feature to locate plaintext credentials.

## Why it matters

Analytics tools receive copies of production data and rarely have the same level of control. Here, a single account with legitimate permission was enough.

For the customer, the risk extends beyond Zapier: an exposed key opens the destination system, whether CRM, ERP or database.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Credentials in automation steps | Zapier advises treating them as exposed; includes deleted Zaps | Critical |
| Internal account with broad access | Existing permissions used for almost four months | High |
| Support tickets | Part of the content was queried | Medium |

## What to do this week

1. Run Zapier's credential cleanup tool and replace every key ever typed into steps, including in old Zaps — Automation and IT.
2. Review the logs of the services linked to those keys, going back to March 30, 2026 — Security.
3. Sign that it worked: no plaintext credentials in the automations, and the old keys revoked at the source.
