---
title: "Hargreaves Lansdown loses investor data with portfolio balances and does not say how many clients were affected"
description: "The British broker says money is safe, but the stolen data is enough for convincing scams; a report points to the AI chatbot."
pubDate: 2026-12-11T08:33:00-03:00
sourceName: "The Register"
sourceUrl: "https://www.theregister.com/security/2026/12/09/hargreaves-lansdown-breach-exposes-investor-details-and-holdings-balances/5315649"
cover: "https://covers.duarte.top/covers/20261211-hargreaves-lansdown-dados-clientes-0730.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "setor-financeiro", "reino-unido", "ia"]
---

**In one line:** identity data plus a portfolio balance does not move money, but it makes the next scam far more believable.

## What happened
Hargreaves Lansdown, the British retail investment platform, told clients by email that attackers took names, dates of birth, National Insurance numbers, contact details and account information, including holdings balances, according to The Register on 9 December. The company says the incident has been contained and resolved, that there is no ongoing unauthorized access and that it has notified the relevant authorities. It says it found no access to bank details, copies of documents, passwords or the Secure Numbers used for authentication, and it is offering clients credit monitoring.

It did not say how many clients were affected or how the attackers got in. The client base was above 2.2 million in June 2026. Reports cited by The Register indicate that the target was the company's AI chatbot; Hargreaves Lansdown has not confirmed this.

## Why it matters
The portfolio balance and the National Insurance number are what separate a generic scam from a call that seems to come from the broker. And if the vector was an AI assistant, the case shows that automated service channels can read more than they should.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Exfiltration of personal data and balances | Confirmed by the company in an email to clients | High |
| Phishing and vishing with real data | The company's own warning to clients | High |
| AI chatbot as the entry point | Press reports; not confirmed | To be confirmed |

## What to do this week
1. List the databases each customer-service AI assistant can query and with which credential — owner: architecture with security.
2. Limit the assistant's answers to the data of the client authenticated in the conversation and log every query — owner: digital product.
3. Sign it worked: a prompt injection test cannot pull another client's data.
