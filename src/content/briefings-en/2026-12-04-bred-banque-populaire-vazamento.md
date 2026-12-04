---
title: "BRED Banque Populaire confirms data leak and says only that fewer than 3% of customers were affected"
description: "The bank suspended online banking and its app after the 1 December attack, but did not say which data was taken."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "ZATAZ"
sourceUrl: "https://www.zataz.com/cyberattaque-a-la-bred-une-fuite-de-donnees-confirmee/"
cover: "https://covers.duarte.top/covers/20261203-bred-banque-populaire-vazamento-0801.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "bancos", "franca", "rgpd"]
---

**In one line:** a percentage of affected customers is not a notification; customers need to know which of their data left.

## What happened
BRED Banque Populaire, a BPCE group bank with about 1.7 million customers, confirmed on 2 December 2026 that it suffered a cyberattack detected the day before, 1 December. The bank triggered its security procedures and temporarily suspended access to online banking and the app, as well as some operations, to prevent fraudulent transactions. To AFP, BRED said the stolen data concerns fewer than 3% of customers, without stating the type of data. It informed the CNIL, filed a complaint and said that early investigations found no financial impact or fraudulent transactions. The French press notes it is the third bank in the country hit in a few weeks.

## Why it matters
After a bank data leak, the immediate risk is usually social engineering: calls and messages from fake agents quoting real customer data. Without knowing whether contacts, IBANs or documents were taken, those affected do not know which scam to guard against. The GDPR requires notifying data subjects when there is a high risk, and that notice is only useful if it says what was exposed for each of them.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Exfiltration of customer data | BRED's confirmation; fewer than 3% of the base, per AFP | High |
| Fake agent scams | Data types not disclosed | High |
| Digital channels unavailable | Online banking and app suspended | Medium |
| Series of attacks on French banks | Third case in a few weeks, per the press | Medium |

## What to do this week
1. Map, for each internet-facing system, which personal and banking data of customers it holds and whose — owner: DPO with security.
2. Prepare notice templates that tell data subjects which categories of their data were affected and which scam to expect — owner: legal with customer service.
3. Sign it worked: in an exercise, the team produces the list of affected data subjects with each one's fields in under 72 hours.
