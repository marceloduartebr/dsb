---
title: "Caixa Geral de Depósitos: app offline and a question over data that may only have been viewed"
description: "The Portuguese state-owned bank sees no signs of compromise; press reports mention possible viewing of data, with no proof of extraction."
pubDate: 2026-12-23T08:32:12-03:00
sourceName: "Observador"
sourceUrl: "https://observador.pt/especiais/dados-podem-ter-sido-expostos-mas-nucleo-informatico-do-banco-nao-foi-afetado-o-que-se-sabe-sobre-o-ciberataque-a-caixa/"
cover: "https://covers.duarte.top/covers/20261222-caixa-geral-de-depositos-ciberataque-0735.jpg"
tipo: incidente
pais: eu
tags: ["portugal", "banco", "gdpr", "homebanking"]
---

**In one line:** data seen by someone who should not have seen it is also an incident, even without proof that it was copied.

## What happened
Caixa Geral de Depósitos (CGD), Portugal's state-owned bank, confirmed on 21 December 2026 a cyberattack detected by its internal systems on Sunday the 20th. According to Observador, the alert was an improper login. As a precaution, the bank suspended its website, online banking and the Caixadirecta app, and notified the authorities.

The corporate website came back on Monday. Portugal's National Cybersecurity Centre expects the rest to resume gradually within two days. Cards, withdrawals and Multibanco ATMs kept working.

There are two versions regarding the data. CGD says it has not identified "any signs of compromise of the data or accounts" of customers. Observador reports a possible "viewing" of customer data, with no evidence of extraction, and says the bank had not answered its questions by the time of publication. The investigation continues.

## Why it matters
The GDPR also treats unauthorized access as a personal data breach, not only copying or leaking. The difference between "they saw it" and "they took it" changes the severity, but does not remove the obligation to assess the risk to data subjects. That requires a record of lookups: which account opened which customer record, and when.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Improper login to a bank system | Observador report; attack confirmed by CGD | High |
| Possible viewing of customer data | Observador report, not confirmed by the bank | High |
| Scams using the attack as a pretext | CGD warning to customers | Medium |

## What to do this week
1. Check whether systems holding customer data log reads, and not only changes and exports. Owner: security and system owners.
2. Agree with the DPO on how to assess access without proof of copying, including the notification deadline. Owner: DPO and legal.
3. Sign it worked: starting from a test account, the team lists every customer record that account viewed in 24 hours.
