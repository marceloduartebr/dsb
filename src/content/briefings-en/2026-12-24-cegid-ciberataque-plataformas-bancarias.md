---
title: "Cegid: an attack on the link between accounting and the bank"
description: "Two platforms offline, test attempts on Qonto accounts and none of the digital bank's own systems breached."
pubDate: 2026-12-24T12:33:00-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/hackers-test-bank-accounts-after-cyberattack-on-french-accounting-firm"
cover: "https://covers.duarte.top/covers/20261223-post-347-1252.jpg"
tipo: incidente
pais: eu
tags: ["ciberataque", "terceiros", "financeiro", "pagamentos", "franca"]
---

**In one line:** the account was reached through the connection with the vendor, with no breach of the financial institution's systems.

## What happened
France's Cegid, a maker of accounting and payroll software, confirmed on December 22, 2026 that it is investigating a security problem in its CRB (Cegid Relations Bancaires) and CSB (Cegid Serveur Bancaire) services. They carry statements and payment orders between banks and companies' accounting software. Cegid took both platforms offline as a precaution.

Qonto, which uses this connection, told The Record that Cegid detected the incident on December 20 and that there were "low-value test attempts" on a "very limited" number of accounts, made through the link with Cegid. Qonto says its systems were not compromised, does not say whether any attempt succeeded and has suspended the connection. The outage affects about 3% of its more than 750,000 customers, or 22,000 small businesses and self-employed workers.

Thémis Banque also suspended online access after an incident at a provider it did not name. According to Lyon Mag, both institutions say they have found no data leak so far. Cegid did not disclose the extent of the access or when service will return.

## Why it matters
A financial connector holds two sensitive permissions: reading statements and sending payment orders. Whoever controls it can act within what the customer has already authorized. The cutoff came in the last full week of the year, and the affected companies were left unable to sync transactions or pay through that route.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Security problem in CRB and CSB | Cegid statement | High |
| Test attempts on accounts through the connection | Qonto statement to The Record | High |
| Extent of access and return to service undefined | Cegid and Qonto | Medium |

## What to do this week
1. List the connectors that read statements or initiate payments, with each one's permission — owner: treasury, with security.
2. Separate reading from payment where possible and require approval outside the connector for new payees — owner: treasury.
3. Look for unrecognized low-value transactions since December 20, if CRB or CSB is in use — owner: finance.
4. Sign that it worked: the company can switch off a connector and still run payroll through another channel.
