---
title: "Funds lose R$ 8 million in three hours through a compromised administrative credential"
description: "São Paulo's Civil Police arrest suspects of diverting money from eight funds using a legitimate administrator login."
pubDate: 2026-12-17T12:31:00-03:00
sourceName: "CNN Brasil"
sourceUrl: "https://www.cnnbrasil.com.br/nacional/sudeste/sp/sp-operacao-mira-grupo-que-desviou-r-8-milhoes-de-fundos-de-investimento/"
cover: "https://covers.duarte.top/covers/20261217-operacao-ciber-noel-fundos-1209.jpg"
tipo: incidente
pais: br
tags: ["credenciais", "fraude", "fundos", "criptoativos", "brasil"]
---

**In one line:** with a valid administrative credential, the intruder looked like a legitimate user until the money left.

## What happened
On December 17, 2026, the 4th DCCiber of Deic, part of the São Paulo Civil Police, launched Operation Ciber Noel against a group suspected of breaking, on August 19, into the infrastructure of an institution that administers investment fund accounts, identified by the press as Kanastra. According to CNN Brasil, the criminals used compromised administrative credentials and made 19 improper transfers in about three hours, withdrawing R$ 8,025,982.73 from eight funds to six recipients. More than R$ 5 million went to an intermediary company, deceived in a video call by criminals posing as managers of one of the funds. The money was converted into crypto assets and spread across several wallets; about R$ 2.4 million was frozen by court order. The operation serves 13 search and seizure warrants and 4 pretrial detention warrants in São Paulo, Goiás and Ceará. The institution did not comment in the report.

## Why it matters
The access was made with a valid credential, and the intruder also altered internal records to make recovery harder. Authentication controls do not tell a legitimate administrator apart from someone who stole their login. What tells them apart is knowing what that account usually does.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Compromised administrative credential | São Paulo Civil Police, via CNN Brasil | Critical |
| Fast movement with no block | 19 transfers in about three hours | High |
| Social engineering with a video call | Intermediary company deceived | High |
| Alteration of internal records | Police account | High |

## What to do this week
1. Inventory the accounts with the power to move funds or change records and review who uses them — owner: information security.
2. Create alerts for volume or destination of operations outside each privileged account's pattern — owner: SOC.
3. Sign that it worked: a test with atypical operations from an administrative account raises an alert within minutes.
