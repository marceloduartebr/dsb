---
title: "HashiCorp: breach through GitHub bots exposes Vault and Terraform signing keys"
description: "With the release keys stolen, a valid signature is no longer enough proof of trust."
pubDate: 2026-12-08T17:05:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software/"
cover: "https://covers.duarte.top/covers/20261207-hashicorp-invasao-github-1815.jpg"
tipo: incidente
pais: global
tags: ["supply-chain", "hashicorp", "terraform", "credenciais"]
---

**In one line:** when the signing key leaks, the software chain of trust has to be revalidated from the outside.

## What happened
On December 5, 2026, two HashiCorp bot accounts on GitHub (hc-github-team-secure-vault-core and hashibot-web) pushed branches to 12 repositories. According to an Aikido report cited by BleepingComputer on December 7, GitHub Actions workflows and Go tests extracted credentials from at least six repositories, including Vault, Packer, the Terraform providers for AWS, Google and Azure, and the developer portal. Production and staging release keys, signing service credentials, and Artifactory, Terraform Registry, GitHub and Vercel tokens were exposed. Some of the secrets came out encoded in Base64 or hexadecimal in the jobs' public logs. Aikido found no malicious code in default branches, published releases or the production site. HashiCorp and IBM had not commented at the time of publication.

## Why it matters
Vault and Terraform sit at the center of the infrastructure of thousands of companies. With the signing keys exposed, automatic updates are no longer safe until the rotation is confirmed.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Release signed with a stolen key | Release keys and signing service exposed | Critical |
| Tampered download links | Portal's Vercel token exposed | High |
| Secrets in public CI logs | Base64/hex in the job logs | High |

## What to do this week
1. Pin Terraform, provider, Vault and Packer versions and suspend automatic upgrades, keeping the lock files — owner: platform/DevOps.
2. Sweep your own CI logs, artifacts and caches for printed secrets, including encoded ones — owner: AppSec.
3. Sign it worked: no new HashiCorp version is installed before the official notice that the keys were rotated.
