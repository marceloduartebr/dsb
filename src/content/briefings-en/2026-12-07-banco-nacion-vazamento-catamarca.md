---
title: "Banco Nación reissues cards for a few customers as federal courts search a Catamarca branch over a data leak"
description: "IP tracing pointed to a terminal inside the branch; the bank calls it a preventive measure and does not confirm an attack."
pubDate: 2026-12-07T08:35:00-03:00
sourceName: "El Esquiú"
sourceUrl: "https://elesquiu.com/policiales/2026/12/3/allanaron-la-sucursal-del-banco-nacion-en-catamarca-por-una-filtracion-de-datos-605690.html"
cover: "https://covers.duarte.top/covers/20261205-banco-nacion-vazamento-catamarca-0803.jpg"
tipo: incidente
pais: ar
tags: ["vazamento", "setor-financeiro", "argentina", "ameaca-interna"]
---

**In one line:** when the leak comes from a legitimate terminal inside the branch itself, the missing control is knowing what each session looked up.

## What happened
According to El Esquiú (3 December 2026), the Argentine Federal Police searched the main Banco de la Nación Argentina branch in Catamarca on the afternoon of 2 December, at the request of Federal Court No. 3 of the City of Buenos Aires, led by Judge Daniel Rafecas. The investigation concerns the leak of confidential customer information from the branch; IP tracing pointed to a terminal in the building, which was seized for forensic analysis. Unofficial accounts cited by the newspaper say customer and card data may have been used for fraudulent loans, improper charges and the sale of debtor information. Customers with Mastercard cards received notice of a preventive block on online purchases and automatic reissue.

On 3 December, the bank said on X that the renewal of debit and credit cards for "un número muy acotado de clientes" (a very small number of customers) is "exclusivamente preventiva y focalizada" (purely preventive and targeted). The bank did not confirm an attack, gave no number of affected customers and did not officially link the measure to the search.

## Why it matters
Access that originates from a legitimate terminal and credential is not stopped by perimeter controls. Without a record of what each session looked up, the bank cannot say how many customers had their data exposed, and reissuing cards only addresses part of the risk.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Improper access from an internal terminal | Court-ordered search and seizure of the equipment | High |
| Use of customer data in fraud | Unofficial accounts | High, to be confirmed |
| Card data exposed | Preventive reissue announced by the bank | Medium |

## What to do this week
1. Enable or review per-user and per-terminal query logging in customer service systems — owner: security and branch IT.
2. Set an alert for abnormal query volumes from a single terminal or user — owner: SOC.
3. Sign it worked: you can list, for any terminal, the customer records looked up over a given period.
