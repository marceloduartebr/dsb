---
title: "Sanitas: breach of the MiSanitas app exposes customers' DNI and list of medical reports"
description: "No diagnoses, but name, ID number and specialty: enough for very convincing scams."
pubDate: 2026-11-30T17:02:00-03:00
sourceName: "Xataka"
sourceUrl: "https://www.xataka.com/seguridad/sanitas-confirma-ciberataque-a-su-app-advierte-riesgo-alto-fraude-estafas"
cover: "https://covers.duarte.top/covers/20261129-sanitas-vazamento-app-1909.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "saude", "espanha", "rgpd", "phishing"]
---

**In one line:** exposed health metadata can't be changed like a password: the fraud risk lasts far beyond the incident.

## What happened
On November 24, 2026, Sanitas detected massive unauthorized access attempts against customer profiles in the MiSanitas app, and some succeeded. According to the email sent to customers, seen by Xataka, the exposed data includes first name, surnames, DNI and the list of reports in the "Informes médicos" section. The company says diagnoses and results were not accessed, that it confirmed the exfiltration after an internal investigation, that the situation was contained within hours and that it notified the police and the AEPD. The number of people affected and the entry vector were not disclosed.

## Why it matters
Health data is a special category under the GDPR, and the list of reports reveals the specialty consulted. With name, DNI and that context, scams impersonating the clinic or the insurer become credible. Sanitas itself speaks of a "high risk" of phishing and social engineering.

## Risk reading
| Vector | Public evidence | Severity |
|---|---|---|
| Massive access to app accounts (possible credential stuffing) | Massive attempts reported by the company | High |
| Exposure of immutable identifiers (DNI) | Email to customers | High |
| Health metadata (list of reports) | Email to customers | High |
| Targeted phishing after the incident | Warning from the company itself | Medium |

## What to do this week
1. Include health metadata (report lists, specialties, appointments) in the sensitive data inventory — DPO.
2. Review attempt limits, MFA and mass-access detection in customer apps — application security team.
3. Sign that it worked: being able to list, per customer, which fields an app exposes after login.
