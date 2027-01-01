---
title: "CommSec: customers' passports and selfies taken in the Au10tix breach"
description: "The flaw was found on November 25. The Australian broker only learned of it on December 21."
pubDate: 2027-01-01T08:34:51-03:00
sourceName: "ABC News (Austrália)"
sourceUrl: "https://www.abc.net.au/news/2026-12-31/commsec-clients-passport-details-stolen-cyber-attack/107548210"
cover: "https://covers.duarte.top/covers/20261231-commsec-au10tix-passaportes-0853.jpg"
tipo: incidente
pais: global
tags: ["commsec", "au10tix", "kyc", "terceiros", "biometria"]
---

**In one line:** the passport copy was held by the partner's vendor, and the notice traveled the whole chain before reaching the customer.

## What happened
CommSec, Commonwealth Bank's brokerage, is warning customers in Australia that copies of passports or other photo ID were stolen in the breach of Au10tix, an identity verification company. One customer was told by the broker that the passport image and the selfie submitted for the check were taken, according to ABC News. Australian media also mention driver's licenses.

These are customers with accounts for trading abroad. According to The Nightly and the AAP news agency, the affected group opened or verified their accounts during a two-week period in November. CommSec speaks of "a small number" and does not give the total. It also says its own systems were not affected.

Au10tix says it identified the breach on November 25 and fixed the flaw within hours. The incident became public on December 5. CommSec says it only learned on December 21 that its customers were involved, and the notice came from the international partner that helps run the service.

Coinbase, Saxo Bank and Payoneer had already confirmed customers affected by the same breach. The Coinbase case was covered here on December 22.

## Why it matters
Between the discovery at Au10tix and the information reaching CommSec, 26 days went by. A passport can be replaced, with cost and red tape. The face in the selfie cannot. Whoever collected the document answers to the customer, even when the copy sits two contracts away.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Document images and selfies taken from the identity verifier | CommSec message to customers, according to ABC News | Critical |
| Verifier hired by a partner of the broker | CommSec statement to The Nightly | High |
| 26 days between discovery and notice to the broker | Au10tix and CommSec dates, according to ABC News | High |

## What to do this week
1. Map who holds copies of customers' documents and selfies, including partners' vendors — owner: DPO and third-party management.
2. Require by contract a notification deadline that applies to the whole chain, with the list of affected individuals — owner: legal.
3. Sign that it worked: the company can say, within hours, which customers had documents sent to each verifier and on what dates.
