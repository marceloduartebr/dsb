---
title: "Zoho: two employees deceived and customer records copied"
description: "Data inside the apps was not touched, but invoices and contracts are enough for a convincing scam."
pubDate: 2027-01-01T08:34:51-03:00
sourceName: "Zoho"
sourceUrl: "https://www.zoho.com/blog/general/security-notice.html"
cover: "https://covers.duarte.top/covers/20261231-zoho-engenharia-social-0853.jpg"
tipo: incidente
pais: global
tags: ["zoho", "engenharia-social", "vazamento", "saas", "fraude"]
---

**In one line:** the intruder did not need to reach customers' apps; the vendor's own commercial records were valuable enough.

## What happened
On December 30, 2026, Zoho published a notice, updated on the 31st, about an incident involving information it holds about its customers. Two employees in the United States, both in customer-facing roles, fell for a social engineering scam and handed over their Zoho credentials. The intruder used the access to copy records of the company's dealings with customers.

The material may include name, job title, email, phone number, company name and address, details of subscriptions, renewals, invoices, payments and contracts, as well as the history of interactions with sales and support.

According to Zoho, data stored in the apps, card and bank account numbers, and credentials such as password hashes and tokens were not exposed. Customers of ManageEngine and other Zoho Corp. brands were not affected, because they are on separate systems.

The company says it has secured the two accounts, alerted US law enforcement and is notifying affected customers. The notice does not say how many there are or when the access took place. The investigation continues.

## Why it matters
A fake bill that cites the right invoice and the real renewal date gets past many checks. Zoho itself warns about requests for payment to a different bank account. And support history is usually free text: knowing it was copied does not tell you what each customer wrote there.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Credentials of two employees obtained through social engineering | Zoho notice | High |
| Copying of contacts, invoices, payments and contracts | Zoho notice | High |
| Billing scams using real data | Zoho warning to customers | High |
| Number affected and date of access unknown | Absent from the notice | Medium |

## What to do this week
1. If the company is a Zoho customer, alert finance and confirm any change of account or payment method through an already known contact — owner: finance.
2. Identify which support and sales roles can query or export the entire customer base and reduce that reach — owner: security and CRM.
3. Sign that it worked: for each support account, the company knows how many records it can reach and gets an alert on bulk copying.
