---
title: "BRB suspends Pix after security incident and gives no date for outgoing transfers to resume"
description: "The bank says customer accounts and data were not compromised, but does not explain how the incident began."
pubDate: 2027-01-01T08:34:51-03:00
sourceName: "Money Times"
sourceUrl: "https://www.moneytimes.com.br/pix-do-brb-fica-fora-do-ar-apos-ocorrencia-de-seguranca-laml/"
cover: "https://covers.duarte.top/covers/20261231-brb-pix-suspenso-1212.jpg"
tipo: incidente
pais: br
tags: ["pix", "banco", "brasil"]
---

**In one line:** BRB switched off Pix to contain an incident in its internal environment and entered the last day of the year unable to send transfers.

**Update (Jan 1, 2027):** BRB said on December 31 that receiving Pix transfers is back to normal. Sending was still unavailable, with no return date, according to the bank's latest statement, cited in a report on the morning of January 1 (Brasília time).

## What happened
BRB, the Bank of Brasília, suspended Pix, Brazil's instant payment system, on Wednesday, December 30, 2026, after identifying what it called a "security occurrence restricted to the institution's internal environment", related to that system. On the morning of Thursday the 31st, customers still could not send Pix transfers.

In a statement to the market, the bank says that customers' accounts, funds and personal data were not compromised and that no customer suffered a loss. It says it activated security protocols and specialized teams. TED wire transfers, transfers between BRB accounts, cards and withdrawals remained available. However, under the calendar of Febraban, the banking federation, TED transfers do not settle on December 31 and January 1; settlement resumes on Monday the 4th.

Gazeta do Povo, citing Poder360, reports that intruders reached an intermediate layer of the Pix processing system and tried to divert money from the bank itself. Incoming transfers were back to normal on December 31, according to the bank. BRB's statement does not confirm a hacker attack or say whether the institution lost money.

## Why it matters
The layer between the bank's system and the Pix network moves money using the institution's own credentials and certificates. Whoever reaches it may not need any customer's password, which is why the phrase "customer accounts intact" answers only part of the question.

Switching off the service was the containment available, and the cost showed up on New Year's Eve. The other part is about evidence: saying that personal data was not involved depends on knowing which records pass through that layer and who queried them.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Access to the intermediate Pix layer | Press report, not confirmed by the bank | High |
| Outgoing Pix unavailable | Confirmed by BRB, with no return date | High |
| Customers' personal data | Bank says it was not compromised | Under investigation |

## What to do this week
1. Map the intermediate payment systems, with the credentials, certificates and personal data each one holds — owner: security and payments.
2. Test switching off Pix in isolation, with limits, alerts and a communication plan for holidays — owner: operations and continuity.
3. Sign that it worked: the team cuts off only the affected layer and shows, with logs, which data was queried in it.
