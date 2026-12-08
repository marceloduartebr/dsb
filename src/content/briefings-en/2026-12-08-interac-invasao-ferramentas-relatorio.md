---
title: "Interac confirms AI-assisted intrusion into reporting tools and says data on fewer than 8,000 people was accessed"
description: "Payments were not affected, but the public statement and the letter to participants classify the same information differently."
pubDate: 2026-12-08T08:35:00-03:00
sourceName: "Interac"
sourceUrl: "https://www.interac.ca/en/content/news/interac-statement-on-data-security-incident-payment-and-verification-services-not-affected/"
cover: "https://covers.duarte.top/covers/20261207-interac-invasao-ferramentas-relatorio-0801.jpg"
tipo: incidente
pais: global
tags: ["incidente", "servicos-financeiros", "ia", "canada"]
---

**In one line:** the intrusion did not touch payments, but it exposed every organization's blind spot: what lives inside its reporting tools.

## What happened
On 5 December 2026, Interac, operator of Canada's debit and transfer network, published a statement about an incident detected on 23 November. According to the company, an unauthorized party using AI-assisted methods accessed non-critical administrative reporting tools used by partner financial institutions for back-office routines. Interac says the incident was contained within 24 hours, which an independent cybersecurity firm confirmed.

The information accessed relates to fewer than 3,600 customers and fewer than 4,300 employees of financial institutions: names and email addresses, plus card numbers that, according to the company, were not linked to names and did not include what is needed to make a purchase. Interac Debit, Interac e-Transfer, Interac Verified, Konek, Interac Direct and the Real-Time Rail were not affected. The company says those affected need to take no specific action and advises caution with unexpected contacts.

According to The Globe and Mail, the letter sent to participants speaks of personal or sensitive information being accessed, while the public statement describes the data as non-sensitive.

## Why it matters
Reporting and export tools are often left out of the sensitive-data inventory because they do not process transactions. In practice, they concentrate data from several sources (employees, customers, card fragments) and grant broad access to partners. The gap between the statement and the letter shows how hard it is to classify, after the fact, what was exposed.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Access to an administrative reporting tool | Interac statement (5 Dec) | Medium |
| Bank employee data (basis for targeted phishing) | Fewer than 4,300 employees affected | Medium |
| Diverging classification of the information | Public statement vs. letter cited by The Globe and Mail | High for trust |
| Twelve days between detection and disclosure | 23 Nov to 5 Dec | Medium |

## What to do this week
1. List the reporting, BI and export tools that hold personal data and which outsiders (partners, suppliers) access each one — owner: CISO with the data team.
2. Classify the fields in those reports (contact, ID document, card) and check that the same classification appears in statements and contracts — owner: DPO.
3. Sign that it worked: in a simulated incident, the team answers in hours, not days, which people and which fields were in each report accessed.
