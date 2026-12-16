---
title: "US Social Security cuts links to state unemployment insurance systems after a wave of attacks"
description: "The SSA suspended the link used to verify the identity of benefit applicants, after attacks on at least 17 states."
pubDate: 2026-12-16T08:38:00-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/social-security-cuts-links-to-state-systems-unemployment"
cover: "https://covers.duarte.top/covers/20261215-ssa-seguro-desemprego-ataque-0759.jpg"
tipo: incidente
pais: us
tags: ["setor-publico", "integracoes", "identidade", "estados-unidos", "ataque"]
---

**In one line:** when a partner is attacked, the integration becomes a risk, and only those who know what flows through it can safely reconnect.

## What happened
On December 12, 2026, the Social Security Administration (SSA) said it had temporarily suspended its connections to state unemployment insurance systems to keep an incident from spreading beyond its point of origin, and that it is working with federal partners to restore the link with states that are unaffected or confirmed safe. States use SSA data to verify the identity of people applying for benefits. The move follows attacks on at least 17 state unemployment insurance systems in one week, with at least 7 portals down. Maryland declared a state of emergency and took its portal offline; Illinois shut down the state accounting system after its maintainer CGI reported suspicious activity, with CGI-linked outages also in Iowa, Colorado and Arizona. The Department of Labor is coordinating the response with the states.

## Why it matters
The link between the SSA and the states exists to validate identity with sensitive data. In a chain attack, every integration is a possible path for the problem to spread, and the decision to reconnect depends on knowing exactly what each connection carries.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Spread through inter-agency integration | SSA suspension of the connections | High |
| Vendor shared by several states | CGI-linked outages in four states | High |
| Benefit fraud with identity data | Attacks on unemployment insurance portals | High |

## What to do this week
1. Inventory the integrations with partners and outside agencies and the personal data each one carries — Architecture / Privacy.
2. Define for each integration a cut-off and reconnection plan with security criteria — Security / Continuity.
3. Sign it worked: the company can shut down a specific integration without bringing down the others and can say which data subjects stop being served.
