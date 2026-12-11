---
title: "SHIFTS intrusion takes US embassy payments offline and exposes the limits of the 'unclassified' label"
description: "The system that pays diplomats and agents abroad has been down for two weeks, and the State Department will not say whether data left."
pubDate: 2026-12-11T08:34:00-03:00
sourceName: "NBC News"
sourceUrl: "https://www.nbcnews.com/politics/national-security/state-department-payment-tool-shuts-hack-sources-say-rcna613305"
cover: "https://covers.duarte.top/covers/20261211-state-dept-shifts-invasao-0730.jpg"
tipo: incidente
pais: us
tags: ["ataque-hacker", "governo", "estados-unidos", "dados-de-pagamento"]
---

**In one line:** an "unclassified" payment system can reveal, by aggregation, who is where, and the government still will not say what was accessed.

## What happened
NBC News reported on 7 December, citing two sources, that intruders got into SHIFTS about two weeks earlier. SHIFTS is the unclassified platform US embassies use to pay housing, transport, school tuition and salaries for diplomats and staff abroad. According to the report, the system also processes payments for CIA, FBI and Defense Department personnel outside the country.

The State Department confirmed potentially inappropriate activity on an unclassified system. An official said the intrusion was identified quickly and the vulnerability was fixed. The department did not name the attacker or say whether data was taken. SHIFTS remains offline, with a workaround keeping payments going. There is no public evidence linking the case to other intrusions attributed to China.

## Why it matters
Payment, address and bank account data look low-sensitivity when viewed field by field. Aggregated, they can identify staff postings and even intelligence covers. Classifying by system does not capture that inference risk.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unauthorized access to SHIFTS | Confirmed by the State Department | High |
| Exfiltration of payment and account data | Neither confirmed nor ruled out | To be confirmed |
| Inferring postings and covers from payments | Risk raised by a source in the report | High |

## What to do this week
1. Review the classification of payroll, benefits and reimbursement systems based on what the data reveals when combined — owner: data governance.
2. Map who accesses these databases and which integrations export data out of them — owner: IAM with HR.
3. Sign it worked: the company can say which sensitive inferences a payroll leak would allow.
