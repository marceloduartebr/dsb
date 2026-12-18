---
title: "Spain's Tax Agency confirms mass lookups of taxpayer names using partners' certificates"
description: "Between 4 and 9 December, certificates of authorized intermediaries were used to match tax IDs to names in bulk; the AEAT does not say how many."
pubDate: 2026-12-18T08:31:00-03:00
sourceName: "Agencia Tributaria"
sourceUrl: "https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2026/diciembre/17/consulta-no-autorizada-nombres-apellidos-electronica.html"
cover: "https://covers.duarte.top/covers/20261218-agencia-tributaria-espanha-consultas-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "espanha", "terceiros", "certificado-digital", "setor-publico"]
---

**In one line:** a valid partner certificate was enough to turn a help feature into a bulk lookup service of names by tax ID.

## What happened
On 17 December 2026, Spain's Tax Agency (Agencia Tributaria, AEAT) said on its e-office site that between 4 and 9 December it detected unauthorized mass queries to a help system for filling in form 289. When a tax ID (NIF) was typed in, the assistant filled in the taxpayer's first and last names (or company name), even for people who had never filed that form.

The queries were made with valid electronic certificates of "colaboradores sociales", such as tax agencies and advisory firms, which may have been stolen by the attackers. According to the AEAT, this route gave no access to tax returns, bank accounts or passwords. The agency blocked the detected access and shut down the form. The notice does not give the number of taxpayers looked up, how the incident was discovered or who is behind it.

## Why it matters
The attack did not exploit a technical flaw: it used a legitimate feature, under the identity of an authorized third party, at abnormal volume for six days. A name + tax ID pair is exactly what makes a tax phishing message convincing, and the AEAT itself warns that a message carrying that data does not prove it comes from the agency.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Possibly stolen certificates of authorized intermediaries | AEAT notice, 17/12/2026 | High |
| Assistant that returned the identity for any tax ID | AEAT notice | High |
| Six days of queries before the block | Dates 4 to 9/12 in the notice | Medium |
| Phishing with real names and tax IDs | Warning from the AEAT itself | High |

## What to do this week
1. List the lookup features open to partners that return personal data and set volume limits per certificate or credential — architecture and application security.
2. Create an alert for query spikes per partner and review which third parties hold active certificates and why — information security and third-party management.
3. Sign it worked: a test with abnormal volume from a partner credential raises an alert the same day, and every query is logged with the person looked up.
