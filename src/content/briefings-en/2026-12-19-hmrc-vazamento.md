---
title: "UK tax agency knew of the flaw months earlier and did not tell 8.5 million taxpayers"
description: "An ICO reprimand shows HMRC accepted the risk of a 2017 flaw in a legacy data center, and intruders copied contact data on 8.5 million people."
pubDate: 2026-12-19T08:50:00-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/british-tax-agency-hacked-and-never-told-victims"
cover: "https://covers.duarte.top/covers/20261218-hmrc-vazamento-1826.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "reino-unido", "ico", "setor-publico", "gestao-de-vulnerabilidades"]
---

**In one line:** the patching policy existed, but the system due to be shut down was left out of it, and 8.5 million records left through a 2017 flaw.

## What happened
On 18/12/2026 the ICO published a formal reprimand against HMRC, the UK tax authority. According to the ICO and HMRC's official response on gov.uk, there was unauthorized access in late 2023 to customer contact records kept in a legacy data center: names, addresses and the dates each person contacted the agency, 8.5 million records in total.

The entry point was CVE-2017-10271, an Oracle WebLogic flaw disclosed in 2017. According to The Record, a third party warned HMRC in March 2023; the agency judged the risk acceptable because it planned to leave that data center. The migration slipped, the intruders extracted data on several occasions until at least 25/10/2023, the NCSC alerted HMRC in January 2024 and the fix ran from February to December 2024. HMRC says no tax account was accessed, there is no evidence of fraud and those affected do not need to get in touch.

## Why it matters
HMRC's internal policy required high-risk flaws to be fixed within 30 days, and Cyber Essentials, cited by the ICO as the minimum, requires 14 days. The legacy system went through neither vulnerability scanning nor penetration testing. The ICO concluded the breach could have been prevented and that data protection law was breached between 2018 and 2024. It is HMRC's second reprimand since January 2022.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Old unpatched flaw in a legacy system | CVE-2017-10271 exploited; warning in March 2023 | High |
| Risk exception with no review date | Risk deemed "acceptable" while the migration slipped | High |
| Data subjects not informed | HMRC says it will not contact those affected | Medium |

## What to do this week
1. List the systems marked for decommissioning and the personal data they still hold — owner: data architecture.
2. Give every open risk exception for a legacy system a deadline and an owner — owner: CISO.
3. Sign it worked: no critical patch exception goes past 30 days without a new recorded approval.
