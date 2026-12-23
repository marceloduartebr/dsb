---
title: "Yazio: breach of analytics environment exposes data of 26.5 million"
description: "Weight, height and diet goals were linked to names and email addresses in the German app's analytics environment."
pubDate: 2026-12-23T17:02:41-03:00
sourceName: "CyberInsider"
sourceUrl: "https://cyberinsider.com/yazio-data-breach-26-million-users/"
cover: "https://covers.duarte.top/covers/20261222-yazio-vazamento-1226.jpg"
tipo: incidente
pais: eu
tags: ["yazio", "vazamento", "dados-de-saude", "credenciais", "gdpr"]
---

**In one line:** the intruder did not need the app; a single technical credential for the internal analytics environment, where body data was linked to identifiable people, was enough.

## What happened
Yazio, a German calorie-counting and nutrition app, had user data accessed on November 15 and 16, 2026. The company discovered the breach on November 18 and published its first notice on December 2, according to Malwarebytes and Bitdefender.

According to the notification filed with the California attorney general, cited by CyberInsider, the intruder used compromised technical credentials to enter an internal data analytics environment. The scale only became known with the filing published by the Texas attorney general on December 18: 26.5 million users.

The data varies by account: name, email address, date of birth, weight, height, diet goals, and subscription and billing information. For a smaller group, it also includes city, postal code and data from connected services such as Polar. Yazio says that passwords, full card numbers and bank accounts were not accessed and that there is no evidence of publication or misuse.

The company blocked the access, rotated credentials and keys, revoked the Polar connections and notified the data protection authority. According to Malwarebytes, there was a demand for money, and Yazio says it did not pay.

## Why it matters
Analytics environments often receive broad copies of the production database and have a different set of access rights. When identifiers travel with the data, a single technical credential exposes a person's full profile. Body data and dates of birth cannot be changed after the incident, and they make weight-loss or billing scams more convincing.

Yazio also warns that it may be unable to contact people who deleted their account or used the app without registering. The question left for any company is what still exists about those people outside the main system.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Compromised technical credential | Notification to California, cited by CyberInsider | High |
| Body data linked to name and email in the analytics environment | Data types listed by the company | High |
| Phishing with real subscription data | Warning from Yazio itself | Medium |

## What to do this week
1. List which personal and health fields exist in the analytics environment and remove or pseudonymize those with no defined use — owner: data and DPO.
2. Inventory the technical credentials with access to that environment, rotate old ones and reduce permissions — owner: security and data engineering.
3. Sign that it worked: a query with an analytics credential does not return name, email address or date of birth, and records of deleted accounts do not appear.
