---
title: "Spanish tax agency hit by second unauthorized access in December, now with addresses"
description: "The first form was closed. Others still accepted valid certificates and showed more data."
pubDate: 2026-12-30T17:02:28-03:00
sourceName: "Agencia Tributaria"
sourceUrl: "https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2026/diciembre/29/actualizacion-aviso-17-diciembre-sobre-electronica.html"
cover: "https://covers.duarte.top/covers/20261230-agencia-tributaria-espanha-novos-acessos-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "identidade", "governo", "espanha"]
---

**In one line:** closing the abused form fixes that form, and the same kind of access may work on another.

## What happened
The Agencia Tributaria (AEAT), Spain's tax agency, reported on December 29, 2026 that on the 26th it had detected new unauthorized access to personal data in its online portal. Valid qualified electronic certificates were used. The agency blocked access to the affected forms and stepped up monitoring.

This is an update to the December 17 notice. The first episode, between December 4 and 9, involved bulk queries on form 289 and showed the first name and surnames associated with a tax ID (NIF). This time, tax address details and date of birth also appeared.

The notice does not say how many taxpayers were affected, which forms were used or when the new access began.

## Why it matters
The AEAT itself warns of fake letters containing correct data that demand payment of a nonexistent debt or ask for a bank account for a supposed refund. To check a letter, it says to verify on its online portal the secure code (CSV) printed on the document.

A valid certificate confirms the credential presented. It does not say whether the person using it is the holder, or whether that query makes sense.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Valid certificates used without authorization | Confirmed by the AEAT in both notices | High |
| Exposure of tax address and date of birth | Confirmed, with no number of people affected | High |
| Fake letters in the tax agency's name | Risk pointed out by the AEAT itself | High |

## What to do this week
1. List all forms and APIs that return personal data from an identifier, including autofill ones — owner: architecture and privacy.
2. Limit query volume per credential and review the certificates of partners with access — owner: identity and security.
3. Sign that it worked: a test bulk query, made with a valid credential, triggers an alert within minutes.
