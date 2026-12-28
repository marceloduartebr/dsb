---
title: "Mapfre: broker logins expose policyholder data in Spain"
description: "The intruder used valid credentials on the broker portal; in some cases, the bank account used for billing was also exposed."
pubDate: 2026-12-28T08:32:59-03:00
sourceName: "Escudo Digital"
sourceUrl: "https://www.escudodigital.com/ciberseguridad/aseguradoras-mapfre-occident-brechas-datos.html"
cover: "https://covers.duarte.top/covers/20261225-mapfre-corretoras-vazamento-1215.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "seguros", "terceiros", "espanha"]
---

**In one line:** the intruder entered Mapfre's portal as if they were a broker, with credentials that worked.

## What happened

Mapfre España told customers that it had detected unauthorized access to its digital intermediary portal, used by insurance brokers. The intruder used valid credentials belonging to users at different brokerages.

According to Escudo Digital, the data obtained includes first name, surname, DNI (the Spanish identity document) and details of policy bills: premiums, amounts, due dates and the bank account used for billing. The Roams portal notes that the set varies from customer to customer and that the bank account was not exposed in every case. Also according to Roams, Mapfre detected the activity in late November.

The insurer blocked the access, preserved evidence and notified the Spanish Data Protection Agency (AEPD), law enforcement and the brokerages involved. It said it has no indication of fraud using the data. It did not say how many customers were affected or when the access began.

In a separate case, the insurer Occident confirmed on December 22 an unauthorized access that exposed the first name, surname and policy type of some customers. The company says that bank details, contact details and passwords were not affected, that it fixed the vulnerability and that it notified the AEPD. There is no public link between the two incidents.

## Why it matters

Brokers need to look up policies, and the portal exists for that. When the credential is valid, what separates the intruder from the partner is behavior: how many records they open, whose they are and how fast.

Billing data makes a scam more convincing. Mapfre itself warned that the combination could support fake requests for payment or for a change of bank account.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Valid brokerage credentials | Confirmed by Mapfre | High |
| DNI and billing bank account | Exposure confirmed; the account varies by customer | High |
| Fraud using real policy data | Warning from Mapfre; no known case | High |
| Name and policy type at Occident | Confirmed by the company | Medium |

## What to do this week

1. Require phishing-resistant MFA on partner portals and review unused accounts — identity.
2. Limit each partner to their own portfolio and mask the bank account on screen — portal owner.
3. Alert when an external user looks up customers outside their usual pattern — security operations.
4. Sign that it worked: you can list which customers a partner login viewed in the last 90 days.
