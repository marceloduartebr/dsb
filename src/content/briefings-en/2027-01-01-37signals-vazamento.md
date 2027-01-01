---
title: "37signals: key in public code exposes data from 76,000 accounts"
description: "The key was public for more than a year. The logs go back about a month."
pubDate: 2027-01-01T08:34:51-03:00
sourceName: "37signals"
sourceUrl: "https://37signals.com/notice/2026-12-30"
cover: "https://covers.duarte.top/covers/20261231-37signals-chave-exposta-0853.jpg"
tipo: incidente
pais: us
tags: ["37signals", "basecamp", "credenciais", "vazamento", "logs"]
---

**In one line:** the key was exposed for more than a year, and the company can only check the last month.

## What happened
37signals, the company behind Basecamp and HEY, said that on December 30, 2026 someone used one of its internal keys to read data from about 76,000 accounts on Basecamp, HEY, Fizzy and older products. The company itself had published the key by mistake in public code.

For every affected account, the owner's name and email, the account name, the plan and the opening date were read. For some, so were the renewal date, invoice dates and amounts, billing address, last use, card brand, last four digits and expiration date, along with internal notes kept by the team.

According to 37signals, there was no access to passwords, full card numbers or the content customers keep in the products, and no changes to accounts were found.

The key was disabled the same day, but it had been public for more than a year. The logs cover about a month and show no outside use before December 30. As for the earlier period, the company says it cannot rule it out. It replaced the key, restricted where billing system keys can be used from and is notifying data protection authorities.

## Why it matters
The 76,000 figure describes what the logs show for December 30. For the months without logs, there is no way to confirm or deny other access. When a credential outlives the record of its use, part of the investigation starts out with no answer.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Internal key published in public code | 37signals notice | Critical |
| About a month of logs for more than a year of exposure | 37signals notice | High |
| Account and billing data useful for phishing | 37signals notice | High |

## What to do this week
1. Search for keys and tokens in public repositories, including commit history, and revoke whatever turns up — owner: engineering and security.
2. Compare the age of each key that has access to customer data with the retention of the corresponding logs — owner: security.
3. Sign that it worked: no active key is older than the log that records its use.
