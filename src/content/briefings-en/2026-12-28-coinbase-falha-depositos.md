---
title: "Coinbase: flaw in deposit processing lets attackers take company cash"
description: "On December 29 the exchange put the loss at US$87.5 million and blamed a flaw in how it verified Solana deposits."
pubDate: 2026-12-28T12:32:49-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/hackers-exploit-coinbase-deposit.html"
cover: "https://covers.duarte.top/covers/20261225-coinbase-falha-depositos-1719.jpg"
tipo: incidente
pais: us
tags: ["coinbase", "criptomoedas", "fraude", "logica-de-negocio"]
---

**In one line:** the company says nobody got into its systems, and the money left anyway.

**Update (Jan 1, 2027):** in a report published on December 29, Coinbase put the loss at about US$87.5 million of its own funds and explained the flaw, [according to Decrypt](https://decrypt.co/385809/coinbase-hack-cost-87-5-million-solana-bug). The system that processed Solana deposits tracked the balance of an address without checking whether the account still belonged to the exchange, and credited amounts it never received. There were 298 fake deposits across 54 accounts, between 7:45 and 8:19 a.m. (UTC) on December 25. The company maintains that customer funds were not affected.

## What happened
Coinbase said on December 25, 2026 that attackers exploited a flaw in deposit processing to take the exchange's own funds. Jeff Lunglhofer, the company's head of security, spoke of a "small amount" of corporate cash.

According to Coinbase, the flaw has been fixed, there was no access to systems or accounts, and customer funds were not affected. The company says it is looking for those responsible and trying to recover the money. It did not explain that day how the flaw was used.

Blockchain trackers had flagged unusual withdrawals hours earlier. MLM Onchain counted about US$80 million withdrawn by a single entity. Lookonchain put the figure at US$85.6 million, already converted into ether and DAI. The figure Coinbase later calculated, US$87.5 million, was close to those estimates.

## Why it matters
The deposit service decides when an incoming payment becomes a balance. An error in that rule can cause losses with no stolen password or hijacked account, and controls aimed at detecting intrusions may see nothing wrong.

The public alerts came out before the company's statement. That does not mean it was slow to notice: according to the report, monitoring flagged the discrepancy eight minutes after the first fake deposit. The last one was credited 34 minutes after the first.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Flaw in deposit processing logic | Coinbase report, December 29 | Critical |
| Loss of about US$87.5 million | Coinbase's own estimate | High |
| Same technique against other exchanges | Tests reported; unknown whether any credited the amounts | Medium |

## What to do this week
1. Reconcile the credit granted with the amount actually received before releasing a withdrawal — owner: payments engineering.
2. Set limits and alerts for large or consecutive withdrawals right after deposits, with on-call cover on holidays — owner: anti-fraud and SOC.
3. Sign that it worked: a test deposit with a mismatched amount is blocked before withdrawal and raises an alert.
