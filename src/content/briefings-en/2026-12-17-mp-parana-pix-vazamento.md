---
title: "Paraná prosecutors' office exposes 530 Pix keys and the notice comes 110 days later"
description: "The improper access lasted almost four weeks in August and only became a Central Bank notice in December."
pubDate: 2026-12-17T08:31:00-03:00
sourceName: "BPMoney"
sourceUrl: "https://bpmoney.com.br/politica/banco-central/dados-530-chaves-pix-expostos-parana-agosto/"
cover: "https://covers.duarte.top/covers/20261216-mp-parana-pix-vazamento-1720.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "pix", "banco-central", "setor-publico", "brasil"]
---

**In one line:** whoever gets privileged access to Pix data also needs to know, record by record, what was looked up.

## What happened
Brazil's Central Bank reported on December 16, 2026 the exposure of registration data tied to 530 Pix keys through the improper use of a system of the Paraná State Public Prosecutor's Office (MP-PR). According to BPMoney, the access began on August 3 and was stopped on August 28, when MP-PR's technical team spotted the problem during a routine check. The exposed data included CPF or CNPJ (individual or company tax ID), name, key and key type, registration status, branch, account number and type, institution and account opening date. According to the Central Bank, passwords, balances and transactions were not affected, and the data has not been publicly disclosed so far. It is the sixth incident involving Pix keys in 2026.

## Why it matters
The data was not at a bank, but at a public body with legitimate access for investigations. This kind of third party rarely shows up in the inventory of who owns the data, yet it has broad access. Complete registration data, with account and branch, feeds social engineering scams that quote the victim's real information.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Improper use of a system with access to Pix data | Central Bank notice, MP-PR response | High |
| Long window until detection | Access from August 3 to 28 | Medium |
| Scams using real registration data | Central Bank warning about fake contacts | Medium |

## What to do this week
1. List the third parties and public bodies with access to customer data and the volume each one looks up — owner: DPO.
2. Turn on a per-record audit trail for these accesses, with alerts for out-of-pattern lookups — owner: information security.
3. Sign it worked: being able to answer within hours which records a partner looked up in a given period.
