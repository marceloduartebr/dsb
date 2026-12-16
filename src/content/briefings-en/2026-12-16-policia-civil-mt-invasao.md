---
title: "Operation Ravenloft: intruders got into Mato Grosso Civil Police systems with valid credentials"
description: "No flaw exploited, no data altered, and still no answer on what the APIs handed over in two days."
pubDate: 2026-12-16T17:02:00-03:00
sourceName: "Terra MT Digital"
sourceUrl: "https://terramtdigital.com.br/policia/policia-civil-de-mt-prende-tres-suspeitos-por-invasao-de-sistemas-e-tentativa-de-roubo-de-dados-institucionais"
cover: "https://covers.duarte.top/covers/20261215-operacao-ravenloft-pc-mt-1214.jpg"
tipo: incidente
pais: br
tags: ["invasao", "credenciais", "setor-publico", "brasil"]
---

**In one line:** the legitimate login passed every control; it was the query pattern that gave the attack away.

## What happened
The Mato Grosso Civil Police (PJC-MT) launched Operation Ravenloft on 15 December 2026 against a group suspected of accessing the institution's corporate systems without authorization.

- According to the police, the access began on 21 November 2026 and was identified two days later by the Security Operations Center (SOC), after anomalous traffic from an external IP.
- The suspects allegedly used valid credentials and rented a virtual private server (VPS) from a hosting company in São Paulo, from which automated programs queried PJC-MT domains and APIs to obtain institutional information.
- So far, according to the police, there is no sign of software flaws being exploited or of changes to database integrity.
- Ten court orders were carried out in Jataí (Goiás) and São Paulo: three temporary arrests, four search and seizure warrants and three orders lifting telematic secrecy. A teenager was apprehended in the act in Jataí.
- The suspects face charges of criminal association and aggravated intrusion into a computer device, for obtaining communications content or institutional secrets. The Computer Crimes Unit (DRCI) is leading the investigation.

## Why it matters
An attack carried out only with valid credentials does not show up as a flaw: to the system, it is an authorized user. In a police force, internal APIs can return data on investigations, victims and staff. The police have not said how the credentials were obtained or whether data was extracted.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Valid credential in third-party hands | PJC-MT says the access used valid credentials | High |
| Automated API queries | Scripts on a VPS queried the force's domains and APIs | High |
| Unknown data scope | Police have not said whether data was extracted | Medium |
| Detection | The SOC spotted the anomalous traffic within two days | Low |

## What to do this week
1. Inventory which data each internal API returns and for which credential profiles — owner: architecture and application security.
2. Set volume and origin alerts (hosting IPs, automation) per credential on APIs that expose personal data — owner: SOC.
3. Sign it worked: in a test with a real credential running bulk queries from a VPS, the alert fires within hours and the team can say which records were read.
