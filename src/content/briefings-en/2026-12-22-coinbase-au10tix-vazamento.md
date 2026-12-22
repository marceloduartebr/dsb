---
title: "Coinbase: breach at Au10tix exposes identity verification data"
description: "The crypto exchange ended its contract with the vendor, which still holds customer data."
pubDate: 2026-12-22T17:02:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/coinbase-discloses-vendor-data-breach-exposing-kyc-verification-info/"
cover: "https://covers.duarte.top/covers/20261221-coinbase-au10tix-vazamento-1741.jpg"
tipo: incidente
pais: us
tags: ["coinbase", "au10tix", "kyc", "terceiros", "biometria"]
---

**In one line:** ending the contract with a vendor does not delete the documents it already holds.

## What happened
Coinbase began notifying customers on 18 December 2026 about a breach at Au10tix, which handled identity verification for the exchange. According to the letter, Au10tix discovered on 25 November that an attacker had exploited a vulnerability in one of its systems and accessed records belonging to several corporate clients.

Names, official document data such as number and date of birth, and links to images of documents and photos submitted during verification were exposed. Coinbase says it found no evidence of access to SSNs, cards, bank accounts or passwords, and that it is not aware of any misuse so far.

The total number of people affected has not been disclosed. A filing with the Texas attorney general cites 17,382 state residents. Coinbase ended its relationship with Au10tix, moved verification to another vendor and says it has taken additional measures to protect the data still held by the company, according to Decrypt.

## Why it matters
Document number, date of birth and photo are the set another company asks for to open an account. Coinbase itself warns that the data could be used for that. And the requirement to verify customers creates a copy of these records outside the perimeter of the organization that answers for them.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Exploited vulnerability at the identity verifier | Coinbase letter and Au10tix notice | Critical |
| Document data and links to images exposed | Coinbase letter to customers | Critical |
| Data remaining at the former vendor | Coinbase statement, according to Decrypt | High |

## What to do this week
1. List the identity verification vendors, active and terminated, that still hold customer documents or photos. Owner: DPO.
2. Include deletion of the records in contract termination, with a deadline and proof. Owner: legal and procurement.
3. Sign it worked: for each vendor, the company knows how many records exist, whose they are and when they will be deleted.
