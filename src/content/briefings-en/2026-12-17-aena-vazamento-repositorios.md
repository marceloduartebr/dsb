---
title: "Aena confirms a leak from document repositories and still does not know what was taken"
description: "The Spanish airport operator notified five authorities, but has not said which documents were taken or how many people are in them."
pubDate: 2026-12-17T08:31:00-03:00
sourceName: "Infobae"
sourceUrl: "https://www.infobae.com/espana/2026/12/16/aena-investiga-una-filtracion-de-datos-tras-un-acceso-no-autorizado-a-sus-sistemas/"
cover: "https://covers.duarte.top/covers/20261217-aena-vazamento-repositorios-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "infraestrutura critica", "aeroportos", "espanha", "gdpr"]
---

**In one line:** Aena notified quickly, but the scope of the leak depends on knowing what was in document repositories, the least mapped part of any company.

## What happened
Aena, the operator of Spain's airports, reported on December 16, 2026 that an external actor accessed several of the company's document repositories without authorization on December 14, leaking information stored in them. The company says it has taken technical and organizational measures to contain the incident, informed the National Police, the Spanish Data Protection Agency (AEPD), CCN-CERT, the Cybersecurity Coordination Office (OCC) and the National Centre for Critical Infrastructure Protection (CNPIC), and contacted the affected groups, apologizing to customers, users and employees. Airport operations remain normal. The company recommended changing passwords and watching for suspicious communications.

## Why it matters
Aena has not disclosed the type of documents taken, the volume, who is affected or the entry vector, and says the investigation is still determining the final scope. Document repositories mix contracts, ID copies, exported spreadsheets and correspondence, with no schema that lets anyone measure the exposure in one go.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| External access to document repositories | Confirmed by Aena, occurred on 12/14 | High |
| Customer, user and employee data | Apology to all three groups; volume not disclosed | High |
| Phishing and credential use | Recommendation to change passwords and watch for suspicious messages | Medium |

## What to do this week
1. Run personal data discovery on the three largest document repositories and file shares — owner: data team with security.
2. Set retention and remove copies of ID documents that no longer serve a purpose — owner: DPO.
3. Sign it worked: the company can say, per repository, how many files contain personal data and in which categories.
