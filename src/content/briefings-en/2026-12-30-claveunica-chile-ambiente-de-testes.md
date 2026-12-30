---
title: "Chile: ClaveÚnica code taken from government test environment"
description: "The government denies any exposure of personal data, but had to renew credentials and certificates for four state platforms."
pubDate: 2026-12-30T17:02:30-03:00
sourceName: "BioBioChile"
sourceUrl: "https://www.biobiochile.cl/noticias/nacional/chile/2026/12/29/gobierno-digital-informa-incidente-de-ciberseguridad-y-descarta-filtracion-de-datos-personales.shtml"
cover: "https://covers.duarte.top/covers/20261230-claveunica-chile-ambiente-de-testes-1417.jpg"
tipo: incidente
pais: cl
tags: ["chile", "governo", "identidade-digital", "codigo-fonte"]
---

**In one line:** a test environment with no citizen data, according to the government, was enough to expose code from four central platforms of the Chilean state.

## What happened

Chile's Digital Government Secretariat confirmed on December 29, 2026 unauthorized access to an environment used only for testing applications of PISEE, the interoperability platform for the state's electronic services. BioBioChile places the incident on Monday, December 28.

Code files and runtime components were taken from PISEE, ClaveÚnica (digital identity), DocDigital and FirmaGob.

The agency says the environment does not store citizen information, that no personal data was exposed and that services were not affected. Access was reviewed and revoked, and the platforms' credentials and certificates were renewed. Users do not need to change their passwords.

The technical review continues. The statement does not say how the intruder got in, how long the access lasted or who is responsible.

## Why it matters

ClaveÚnica is Chileans' gateway to digital public services. Code is not personal data, but it helps whoever has it look for flaws, and it may contain secrets and internal configurations.

The case also shows the effect of putting several platforms in the same test environment: a single intrusion reaches all of them. According to T13, it comes just over a month after Chile's foreign ministry confirmed an attack on its systems. There is no public link between the two cases.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Test environment | Unauthorized access confirmed; method not disclosed | High |
| Code and runtime components | Copying confirmed for four platforms | High |
| Credentials and certificates | Renewed by the government; misuse not disclosed | Medium |
| Personal data | Government denies exposure; technical review under way | Low, until a new statement |

## What to do this week

1. List test and staging environments with external access and require MFA on all of them — Infrastructure.
2. Search for secrets, certificates and real data in repositories and test environments, and replace whatever is found — DevSecOps and Privacy.
3. Sign that it worked: every test environment has an owner, a data inventory and no secret that is valid in production.
