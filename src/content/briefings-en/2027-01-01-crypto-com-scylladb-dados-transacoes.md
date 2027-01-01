---
title: "Crypto.com notifies customers about transaction data after ScyllaDB breach"
description: "The crypto exchange says funds are safe but does not say how many customers were notified."
pubDate: 2027-01-01T12:34:30-03:00
sourceName: "crypto.news"
sourceUrl: "https://crypto.news/crypto-com-scylladb-transaction-data-security-incident"
cover: "https://covers.duarte.top/covers/20261231-crypto-com-scylladb-dados-transacoes-1743.jpg"
tipo: incidente
pais: global
tags: ["terceiros", "criptoativos", "banco-de-dados", "vazamento"]
---

**In one line:** an incident at a database provider reaches an exchange's end customers, with its extent still without a number.

## What happened

Crypto.com said on December 31, 2026 that transaction data of customers of its Exchange may have been affected by the security incident at ScyllaDB, a database provider.

The company says this is the only category of data possibly affected, that it has already contacted all potentially affected customers, and that funds were never at risk. It did not say how many were notified, which records are involved or whether access was confirmed.

ScyllaDB reported that, between December 16 and 19, an intruder used stolen credentials to read secrets in its cloud accounts and open network access to a limited number of customer clusters. In some of them, the intruder read data. The provider notified 11 customers. Crypto.com did not say whether it is in that group.

## Why it matters

Transaction history does not move money, but it can show who moves funds, how much and when. For a scammer, that helps in choosing a target and writing a convincing message.

The case also shows the notification chain: first the provider talks to the company, then the company has to find out which of its customers were in that database.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Exchange transaction data | May have been affected; access not confirmed | Medium |
| Database provider | Breach confirmed by ScyllaDB; 11 customers notified | High |
| Customer funds | Company says they were never at risk | Low |

## What to do this week

1. List which customer datasets sit in databases managed by third parties and what data each one holds — Data and Architecture.
2. Review alerts for network rule changes and unusual reads in those clusters — Cloud security.
3. Sign that it worked: when the provider sends a notice, the list of affected data subjects is ready in hours, with no manual search.
