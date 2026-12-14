---
title: "GitHub: the May breach copied 4,300 repositories and corporate customer data"
description: "Seven months later, a forensic review widens the scope and GitHub warns customers whose data sat in copied internal repositories."
pubDate: 2026-12-14T08:35:00-03:00
sourceName: "GitHub Blog"
sourceUrl: "https://blog.github.com/security/update-on-the-may-2026-github-security-incident"
cover: "https://covers.duarte.top/covers/20261211-github-invasao-repositorios-1732.jpg"
tipo: incidente
pais: global
tags: ["cadeia-de-suprimentos", "github", "extensao", "vazamento"]
---

**In one line:** detection took minutes; knowing which customer data was in the copied repositories took almost seven months.

## What happened
On 18 May 2026, a malicious version (v18.95.0) of the Nx Console extension for VS Code was published on the Visual Studio Marketplace, as part of a broader attack on the Nx ecosystem. It auto-updated on a GitHub employee's machine and stole the GitHub CLI OAuth token. With it, the attacker ran workflows that printed secrets in 11 internal repositories and bulk-downloaded private repositories between 16:48 and 17:47 UTC. Automated detection fired at 16:45 UTC and the incident was declared contained on 23 May.

In the 10 December update, signed by CISO Alexis Wales, GitHub raised the total of copied internal repositories from about 3,800 to about 4,300. An outside firm reviewed the content and found customer-provided information, mostly operational and administrative, in some cases with names and business contacts. Affected corporate customers were notified directly the same day. One copied repository held the private key that signs GitHub Enterprise Server update packages, rotated outside the normal cycle. GitHub says it has no evidence of access to customer environments, organizations or repositories.

## Why it matters
Internal repositories accumulate data that should not be there: customer spreadsheets, support dumps, keys. When they are copied, the question "whose data, and which?" can only be answered if someone already knows what each repository holds. The company itself points out that editor extensions run with the same access as the developer.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Malicious editor extension with auto-update | Nx Console v18.95.0, according to GitHub | High |
| CLI token with broad access to internal repositories | Stolen OAuth token used in workflows and bulk download | High |
| Customer data outside data systems | Outside review found customer information in repositories | Medium |
| Signing key in a repository | GHES key rotated outside the cycle | High |

## What to do this week
1. Check whether Nx Console v18.95.0 was installed on any machine and rotate the credentials of those machines — owner: engineering and security.
2. Scan internal repositories for customer personal data and secrets, and move what you find — owner: data security.
3. Sign it worked: answer in hours, not months, which customer data exists in each repository.
