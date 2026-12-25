---
title: "MoneyGram to pay US$5 million over help desk MFA reset failures"
description: "New York's regulator finds that impostors persuaded the outsourced help desk to reset employees' passwords and MFA in 2024."
pubDate: 2026-12-25T08:32:25-03:00
sourceName: "NYDFS"
sourceUrl: "https://www.dfs.ny.gov/reports_and_publications/press_releases/pr20261223"
cover: "https://covers.duarte.top/covers/20261225-moneygram-multa-mfa-0755.jpg"
tipo: noticia
pais: us
tags: ["regulacao", "mfa", "terceiros", "estados-unidos"]
---

**In one line:** MFA was in place, but the process for resetting it accepted information an impostor could find out.

## What happened

The New York State Department of Financial Services (NYDFS) announced on December 23, 2026 that MoneyGram Payment Services will pay a US$5 million penalty for violations of the state's cybersecurity regulation (23 NYCRR Part 500).

In September 2024, an intruder posed as employees and persuaded the IT help desk to reset passwords and MFA credentials for several accounts. The intruder then gained broad access to the systems and internal network, compromised accounts with administrative privileges and extracted information on New York residents, including Social Security numbers.

The regulator pointed to three failures: a deficient MFA reset procedure, an inadequate risk assessment policy and insufficient enforcement of the third-party policy, with no assessment of the risk posed by the vendor that provided IT support.

According to ComplexDiscovery, which analyzed the order, a reset required the username and two of three pieces of data: manager's name, email or contact phone number. The order does not say how many people were affected or whether the company admits the findings. MoneyGram told The Record that it was pleased to have resolved the matter and that it has completed remediation.

## Why it matters

The regulator treated help desk resets as part of the MFA control itself. If recovery accepts information alone, the second factor ceases to exist for anyone who knows the answers.

The decision also reinforces that outsourcing support to a third party does not transfer responsibility: the penalty falls on the regulated company.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Social engineering of the help desk | Confirmed by the NYDFS | High |
| MFA reset without proof of possession | Procedure found deficient | High |
| Support vendor without a risk assessment | Cited by the NYDFS | High |
| Extraction of personal data | Confirmed; total affected not disclosed | High |

## What to do this week

1. Call your own help desk and test the MFA reset of a test account — security.
2. Require proof of possession or verification through an already registered channel, with dual approval for privileged accounts — identity and access.
3. Include the support vendor in the risk assessment, recorded and dated — third-party management.
4. Sign that it worked: no reset is completed with only a name, email, phone number or manager's name.
