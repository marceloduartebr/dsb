---
title: "DigiCert: card skimmer got into the cart through the translation service"
description: "Sansec found the code on December 22; how long it was active and how many buyers were affected is unknown."
pubDate: 2026-12-24T12:33:00-03:00
sourceName: "Sansec"
sourceUrl: "https://sansec.io/research/quickfetch-supply-chain-attacks"
cover: "https://covers.duarte.top/covers/20261223-digicert-skimmer-onelink-1925.jpg"
tipo: incidente
pais: us
tags: ["skimmer", "supply-chain", "cartoes", "terceiros", "eua"]
---

**In one line:** a vendor's script runs on the payment page with the same reach as the company's own code, and belongs in the inventory of who accesses card data.

## What happened
Sansec, an e-commerce security company, found a card skimmer on December 22, 2026 in the shopping cart of DigiCert, which sells the certificates used in HTTPS. The code came in through OneLink, TransPerfect's translation service. OneLink hosts one configuration file per customer, and the attacker added JavaScript to DigiCert's file in every language version. The files of 77 other OneLink customers were clean.

When the buyer clicks to pay, the skimmer collects card number, expiry date, CVV, name, address, phone and email. Sansec does not say how long the code was active or how many people were affected. The report covers only the cart and does not describe any impact on certificate issuance. As of the afternoon of December 23, we had not found a public statement from DigiCert.

Sansec attributes the attack to the group it calls QuickFetch, active since at least June. On December 21, the group altered two scripts hosted by Clarip, one of them used on the Barnes & Noble site; both were cleaned the same day. In Mexico, Sansec cites ticket seller Boletia, whose file on the Queue-Fair virtual queue was altered on December 10, and park operator Xcaret, with an altered advertising script from Preciso. It also found code prepared for the Colombian retailer Alkosto, with no confirmation of data theft.

## Why it matters
The attack did not require changing the store's server. Changing a file hosted by a vendor was enough. According to Sansec, most of the files altered since October were in storage at Amazon, Microsoft and Google, which points to stolen keys or storage left open to writes.

The skimmer is delivered and sends the data back over WebRTC, the browser's video call technology. The connect-src rule of the Content Security Policy does not block that channel, and tools that only watch HTTP requests do not see the theft.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Third-party script on the payment page | Skimmer in DigiCert's cart via OneLink | Critical |
| Data exfiltration over WebRTC | Channel described by Sansec, outside the reach of connect-src | High |
| Vendor's cloud file open to improper writes | Sansec hypothesis, based on three providers | High |
| Unknown reach | No exposure period or number of people affected | High |

## What to do this week
1. List every third-party script that loads in the cart and checkout, with owner and justification, and remove those not needed for payment — owner: e-commerce and application security.
2. Search DNS logs and payment pages for the domains published by Sansec, such as wxqzav.com and selusogrowh.com — owner: security operations.
3. Ask translation, advertising, accessibility and analytics vendors who can change your account's file and how the change is logged — owner: third-party management.
4. Sign that it worked: any change to a checkout script raises an alert the same day, with an identified owner.
