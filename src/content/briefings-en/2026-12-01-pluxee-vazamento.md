---
title: "Pluxee cancels virtual cards after unauthorized access exposed CPF, name and card number"
description: "The incident was detected on 11/25 and announced on 11/29; the company still does not say how many cardholders were affected."
pubDate: 2026-12-01T17:05:00-03:00
sourceName: "Agência Brasil"
sourceUrl: "https://agenciabrasil.ebc.com.br/economia/noticia/2026-11/pluxee-cancela-cartoes-virtuais-apos-incidente-de-seguranca"
cover: "https://covers.duarte.top/covers/20261130-pluxee-vazamento-1236.jpg"
tipo: incidente
pais: br
tags: ["vazamento", "cartoes", "beneficios", "anpd", "brasil"]
---

**In one line:** Pluxee contains the incident by cancelling cards in bulk, but still does not say how far it reached; without that number, the notice to data subjects stays generic.

## What happened
Pluxee, a meal and food benefits operator, identified on Wednesday (11/25/2026) unauthorized access to part of its technology environment in Brazil and announced the case on Sunday (11/29). According to the company, the data accessed includes CPF (Brazil's taxpayer ID), cardholder name and card number. Passwords, biometric data and authentication credentials were reportedly not accessed.

As countermeasures, the company preventively cancelled part of the potentially affected virtual cards, stepped up monitoring and temporarily suspended some operations on partner digital platforms, which have since been restored. Balances, credits and physical cards were not changed. Pluxee said it reported the incident to the ANPD (Brazil's data protection authority) and stated it has not identified unauthorized transactions or fraud attempts. The number of affected cardholders was not disclosed.

## Why it matters
CPF, name and card number together are raw material for social engineering scams and e-commerce fraud. Bulk cancellation shows fast containment, but it also suggests that, at the time of the announcement, the company did not yet have the exact list of exposed records. The LGPD and ANPD regulation require notifying affected data subjects, and that depends on knowing who they are.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unauthorized access to the technology environment | Company statement (11/29) | High |
| Exposure of CPF, name and card number | Confirmed by the company | High |
| Phishing and fake call-center scams using the data | The company's own warning to users | Medium |
| Virtual card fraud | Cards cancelled; no fraud identified so far | Medium |

## What to do this week
1. Map which databases store an ID number (CPF) alongside card or payment data and justify each combination — owner: DPO with the data team.
2. Test whether you can produce, within hours, the list of data subjects in a compromised environment — owner: CISO.
3. Sign it worked: the list of affected data subjects comes out before the decision to cancel "all potentially affected" cards.
