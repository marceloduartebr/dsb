---
title: "Coinbase: flaw in deposit processing lets attackers take company cash"
description: "The exchange speaks of a small amount; trackers point to US$85.6 million in suspicious withdrawals."
pubDate: 2026-12-28T12:32:49-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/hackers-exploit-coinbase-deposit.html"
cover: "https://covers.duarte.top/covers/20261225-coinbase-falha-depositos-1719.jpg"
tipo: incidente
pais: us
tags: ["coinbase", "criptomoedas", "fraude", "logica-de-negocio"]
---

**In one line:** the company says nobody got into its systems, and the money left anyway.

## What happened
Coinbase said on December 25, 2026 that attackers exploited a flaw in deposit processing to take the exchange's own funds. Jeff Lunglhofer, the company's head of security, spoke of a "small amount" of corporate cash.

According to Coinbase, the flaw has been fixed, there was no access to systems or accounts, and customer funds were not affected. The company says it is looking for those responsible and trying to recover the money. It did not explain how the flaw was used.

Blockchain trackers had flagged unusual withdrawals hours earlier. MLM Onchain counted about US$80 million withdrawn by a single entity. Lookonchain put the figure at US$85.6 million, already converted into ether and DAI. Coinbase did not disclose the size of the loss or confirm that those withdrawals are related to the flaw.

## Why it matters
The deposit service decides when an incoming payment becomes a balance. An error in that rule can cause losses with no stolen password or hijacked account, and controls aimed at detecting intrusions may see nothing wrong.

The public alerts came out before the company's statement. That does not prove it was slow to notice: Coinbase says it detected the flaw on the morning of the 25th, without giving the time or the duration.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Flaw in deposit processing logic | Coinbase statement | Critical |
| Suspicious withdrawals of up to US$85.6 million | Trackers; link not confirmed by the company | High |
| Unknown cause and duration | Coinbase has not published technical details | Medium |

## What to do this week
1. Reconcile the credit granted with the amount actually received before releasing a withdrawal — owner: payments engineering.
2. Set limits and alerts for large or consecutive withdrawals right after deposits, with on-call cover on holidays — owner: anti-fraud and SOC.
3. Sign that it worked: a test deposit with a mismatched amount is blocked before withdrawal and raises an alert.
