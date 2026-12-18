---
title: "1Password: fake recruiter, GitHub token and an unreviewed release led to customer data"
description: "The root cause report shows the review rule existed, but the attacker tagged a release without going through it; the code was live for 24 minutes."
pubDate: 2026-12-18T17:05:00-03:00
sourceName: "1Password"
sourceUrl: "https://1password.com/blog/security-incident-root-cause-remediation-nov-2026"
cover: "https://covers.duarte.top/covers/20261218-1password-causa-raiz-1400.jpg"
tipo: incidente
pais: global
tags: ["incidente", "supply-chain", "github", "ci-cd", "engenharia-social"]
---

**In one line:** the review policy was written down; the technical control that enforced it at release time was not.

## What happened
On December 17, 2026, 1Password published the root cause and remediation report for the incident disclosed on November 25. According to the company, on November 14 a developer approached by a fake recruiter did a live coding challenge on their personal computer. Between November 14 and 17, the attacker used an SSH connection to move to the developer's corporate Linux device and stole a GitHub CLI OAuth token. On November 17, they downloaded private repositories. On November 19, they tagged for release code that had not been reviewed in a pull request; the pipeline shipped it, and the service downloaded a subset of rows from two database tables in the US-hosted environment. The rollback came 24 minutes after the malicious version went live. Workflows on the unreviewed branch also accessed repository secrets, which were later rotated.

1Password concluded that the encrypted vaults were not taken and did not disclose the number of affected customers. Measures include: a technical block on inbound remote access to corporate devices, Linux only with the full security stack, release tag creation restricted to approved automation, per-job publishing credentials, and 10-character alphanumeric recovery codes.

## Why it matters
The path to customer data started on a personal computer and went through a review rule that did not cover release tagging. Data access policies have the same weakness: without a record of which identity read which tables, the company only learns the scope afterwards, by reconstruction.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Social engineering with a fake recruiter | 1Password root cause report | High |
| GitHub token on a device without the full security stack | 1Password root cause report | High |
| Unreviewed release with access to production data | Code live for 24 minutes and export of rows from two tables | High |

## What to do this week
1. Check whether creating tags and releases requires the same approval as a merge — owner: platform engineering.
2. Log and alert on bulk reads of tables with personal data by pipeline identities — owner: data security.
3. Sign it worked: a test export by an unapproved job raises an alert with tables and fields within minutes.
