---
title: "KFC Japan: up to 17.45 million customer records exposed in a data analytics service"
description: "The access took place at a cloud vendor, and the list of data includes the prepaid card PIN."
pubDate: 2026-12-25T17:02:29-03:00
sourceName: "KFC Japan"
sourceUrl: "https://www.kfc.co.jp/notices/5fVyQ8CSOOJSgO4T7r2qVP"
cover: "https://covers.duarte.top/covers/20261225-kfc-japao-vazamento-app-0755.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "terceiros", "japao", "nuvem", "varejo"]
---

**In one line:** the data analytics environment receives copies of customer records and needs the same controls as the source system, including over which fields reach it.

## What happened
KFC Japan reported on December 23, 2026 that a third party gained unauthorized access to a vendor's cloud data analytics service. The access took place on December 18. On December 19, it was found that extraction operations had been run on customers' personal data.

The figure of up to 17.45 million corresponds to the app registrations under investigation. The company stresses that the number of people affected has not yet been determined.

The data that may have been taken includes member number, name, phone number, date of birth, and the number and PIN of the KFC Card, the chain's prepaid card. For some customers, the list includes email and identifiers for the Ponta and V points programs. Employee data may also have been exposed, with the extent still being determined.

The company states that it does not store credit card numbers or login passwords. The access path was blocked, some KFC Card functions were suspended and the case was reported to Japan's data protection authority. App orders and Christmas pickups continue as normal.

## Why it matters
The notice places the prepaid card PIN among the data that may have left the analytics service. It does not explain why that field was there or whether it was encrypted.

Analytics environments often receive entire tables, because that is simpler than choosing columns. When that happens, a field used to authorize payments comes to exist in a second place, with another vendor and different permissions.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Cloud analytics vendor | Unauthorized access and extraction on December 18 | Critical |
| Prepaid card number and PIN | On the list of possibly exposed data; functions suspended | High |
| Scams using name, phone number and date of birth | Company warning about fake contacts | High |
| Employee data | Possible exposure, extent being determined | Medium |

## What to do this week
1. List the fields each analytics tool receives and remove PINs, passwords and other authorization codes — owner: data engineering.
2. Review who can export in bulk from these services, with MFA and a volume limit — owner: security and the platform owner.
3. Confirm with each vendor how quickly it gives notice of an abnormal extraction — owner: third-party management.
4. Sign that it worked: the company can say on the same day which fields and how many people were in each external service.
