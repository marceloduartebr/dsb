---
title: "Google confirms theft of code from two Gemini 4 models"
description: "The attacker took code from a testing environment through a flaw linked to an employee's credential."
pubDate: 2026-12-30T12:33:50-03:00
sourceName: "Google"
sourceUrl: "https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/"
cover: "https://covers.duarte.top/covers/20261229-google-gemini-codigo-roubado-1816.jpg"
tipo: incidente
pais: us
tags: ["roubo-de-codigo", "credenciais", "ia", "estados-unidos"]
---

**In one line:** a testing environment that holds a production asset needs the same controls as production.

## What happened
Google said on December 29, 2026 that it suffered an intrusion on December 24 and 25 in a standalone cloud testing environment that hosted Gemini models. According to the company, the attacker exploited a vulnerability involving an employee credential and obtained copies of code from versions of two models already available to the public, Gemini 4 Hydrogen and Gemini 4 Carbon.

The access was blocked. Google says there are no signs of model tampering, insider involvement or access to customer, user or training data. It also saw no indication of access to other models, including unreleased ones.

On the same day, Alphabet, Google's parent company, reported the case to the SEC in a Form 8-K, under Item 1.05, used for material cybersecurity incidents. The company is working with authorities to identify the person responsible.

The statement does not explain what the vulnerability was, how the intrusion was detected or whether the model weights were copied. The text refers only to code.

## Why it matters
The environment was for testing, but what it held was intellectual property from products in use. An environment's label says little about the value of what is stored in it.

The case also shows the difference between containing and scoping. Blocking access ends the intrusion. Stating that customer data was not involved requires knowing what was stored there and what each credential could reach.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Flaw involving an employee credential | Google statement, without technical detail | High |
| Copying of code from two models | Confirmed by Google | High |
| Access to customer, user or training data | Google says there are no signs | Under investigation |

## What to do this week
1. List the testing environments that hold code, models or copies of real data, and who is responsible for each one — owner: engineering and security.
2. Review which employee credentials reach those environments, with short validity, MFA and alerts for bulk copying, including on holidays — owner: identity and SOC.
3. Sign that it worked: for any testing environment, the team can answer within minutes what is in it and who accessed it in the last seven days.
