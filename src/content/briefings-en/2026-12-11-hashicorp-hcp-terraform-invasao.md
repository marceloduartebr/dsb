---
title: "HashiCorp suspends HCP Terraform after a breach of its cloud environment"
description: "Two days after the theft of release keys, the company takes down the service that stores customers' state files."
pubDate: 2026-12-11T17:05:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services/"
cover: "https://covers.duarte.top/covers/20261210-hashicorp-hcp-terraform-invasao-0801.jpg"
tipo: incidente
pais: global
tags: ["supply-chain", "hashicorp", "terraform", "nuvem", "segredos"]
---

**In one line:** when the service that holds the infrastructure state is breached, the plaintext secret becomes the most exposed data.

## What happened
On December 9, 2026, HashiCorp, an IBM company, suspended HCP Terraform, the hosted version of Terraform, after identifying unauthorized access to its cloud environment. The news came in an update to security bulletin HCSEC-2026-64, reported by BleepingComputer. The company did not say when the access began, whether customer data was accessed or how many customers were affected, and says it will notify those impacted. Self-managed and on-premises installations were not affected.

The same bulletin covers the incident detected on December 5, in which two GitHub bot accounts were used to extract release keys, signing service credentials and tokens from at least six repositories. HashiCorp has not confirmed whether the two cases are linked. According to the company, the main signing key was not compromised, there was no improper signing between December 4 and 8, and the releases of Vault, Terraform, Packer, Boundary, Consul and Nomad were verified.

## Why it matters
HCP Terraform stores state files and workspace variables. These files describe the infrastructure and often carry passwords, access keys and cloud tokens. The exposure does not stay with the vendor: it reaches each customer's cloud accounts.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Access to the HCP Terraform environment | Bulletin HCSEC-2026-64 (12/9) | High |
| Secrets in state files and variables | Nature of the service; scope not disclosed | High |
| Stolen CI and release credentials | Same bulletin, December 5 case | High |
| Tampered packages | Company says it verified releases and providers | Medium |

## What to do this week
1. List the secrets stored in state files and variables of HCP Terraform workspaces and rotate them, starting with cloud credentials — owner: platform team.
2. Review access logs for the cloud accounts linked to Terraform since early December and pin dependencies with lock files — owner: SOC.
3. Sign it worked: no credential in use today that existed in the states before December 9.
