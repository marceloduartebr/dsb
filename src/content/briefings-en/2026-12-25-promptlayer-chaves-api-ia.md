---
title: "PromptLayer shuts down after theft of customers' API keys"
description: "An intruder read the AI provider credential tables in full; the company says it cannot determine the full extent of the access."
pubDate: 2026-12-25T17:02:29-03:00
sourceName: "PromptLayer"
sourceUrl: "https://www.promptlayer.com/"
cover: "https://covers.duarte.top/covers/20261225-promptlayer-chaves-api-ia-0755.jpg"
tipo: incidente
pais: us
tags: ["chaves-de-api", "ia", "terceiros", "credenciais", "eua"]
---

**In one line:** anyone who hands API keys to an AI tool needs to know which ones they handed over, because revocation is up to the customer even when the vendor ceases to exist.

## What happened
PromptLayer, a US platform for managing prompts and logging calls to AI models, announced on December 22, 2026 that it is shutting down the company. The dashboard and API will not come back online.

According to the company's own report, the intruder entered the production infrastructure on December 18, probably through a flaw in the integration with custom providers. The compromised service account had excessive permissions and gave access to the database credentials and to the encryption key protecting customers' API keys. On December 19, a compromised GitHub token made it possible to create two temporary copies of the production database.

In both copies, the intruder queried the same five tables of credentials and secrets. Decryption is confirmed for OpenAI and Anthropic keys, but PromptLayer considers every provider credential it stored to be compromised. The company also cites reports of unauthorized use at the providers.

One of the copies logged queries that returned 50,000 user records, 50,000 workspace records and 50,000 organization records, with names, emails, password hashes where they existed, and account metadata.

## Why it matters
Encryption did not protect the keys because the same service account could reach both the data and the key to decrypt it.

The company found no evidence of bulk extraction of request logs, and no confirmed extraction of prompts or datasets. But the auditing configured at the time did not record access to each file or who read it, and Google confirmed that this information cannot be recovered. For that reason, PromptLayer does not rule out access to individual records.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| AI provider keys | Tables read in full; decryption confirmed for OpenAI and Anthropic | Critical |
| Service account with excessive permissions | Access to the database and the encryption key | Critical |
| Account and workspace data | Queries with 50,000 records in each of three categories | High |
| Request logs | No evidence of bulk extraction; auditing insufficient to rule out access | Medium |

## What to do this week
1. Revoke at each provider every key that ever passed through PromptLayer, including test keys, and check usage and billing since December 18 — owner: platform engineering.
2. List the AI tools that store company keys, with the owner, scope and spending limit of each key — owner: security and AI teams.
3. Check what kind of personal or confidential data was included in the prompts and logs sent to the platform — owner: privacy.
4. Sign that it worked: no old key responds, and every active key has an identified owner and vendor.
