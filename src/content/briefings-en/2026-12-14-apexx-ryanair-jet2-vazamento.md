---
title: "APEXX breach exposes 500,000 Ryanair passengers and 75,000 Jet2 customers"
description: "A payments provider was breached and the airlines inherited the job of notifying hundreds of thousands of customers."
pubDate: 2026-12-14T17:05:00-03:00
sourceName: "The Irish Times"
sourceUrl: "https://irishtimes.com/business/2026/12/11/personal-details-of-half-a-million-ryanair-passengers-compromised-in-data-breach"
cover: "https://covers.duarte.top/covers/20261214-apexx-ryanair-jet2-vazamento-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "terceiros", "pagamentos", "aviacao", "gdpr"]
---

**In one line:** when the payments provider is breached, the brand that hired it is the one that answers to the customer.

## What happened

On 11 December 2026, Ryanair said that APEXX, a UK payment orchestration provider, suffered unauthorized access to its database around 3 December. According to the airline, names, contact details and booking codes of about 500,000 passengers were exposed, with no payment data, and Ryanair's own systems were not affected. Ryanair suspended payment processing through APEXX and notified the data protection authorities.

Jet2, which also uses APEXX, told the BBC that about 75,000 customers had limited personal data exposed and that, in 23 cases, payment data was also accessed. APEXX said independent specialists confirmed the incident is contained.

## Why it matters

Payment orchestrators hold data from several brands at once. A single unauthorized access becomes an incident for every one of the provider's clients, and each of them has to work out which of its records were there in order to notify data subjects and authorities within the GDPR deadline. Name, contact details and booking code together make for very convincing phishing in the airline's name.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unauthorized access to the provider's database | Ryanair's notices cite access around 3/12 | High |
| Booking data used in phishing | Name, contact details and booking code exposed | High |
| Payment data | 23 Jet2 customers, according to the BBC | Medium |

## What to do this week

1. List every payment provider and which personal fields it receives and retains — owner: Privacy/DPO with Procurement.
2. Review contracts for the incident notice deadline and the right to audit the provider — owner: Legal.
3. Sign that it worked: being able to say, within hours, how many customers would be affected if that provider were breached today.
