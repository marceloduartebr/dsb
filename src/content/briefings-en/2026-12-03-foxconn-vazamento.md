---
title: "Foxconn confirms breach after group demands US$15 million for 55 GB of data"
description: "Operations continue as normal, but the company has not yet said which employee and supplier data left its servers."
pubDate: 2026-12-03T17:06:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/foxconn-confirms-security-breach-after-hackers-demand-15-million/"
cover: "https://covers.duarte.top/covers/20261203-foxconn-vazamento-0801.jpg"
tipo: incidente
pais: global
tags: ["extorsao", "vazamento", "manufatura", "dados-de-funcionarios"]
---

**In one line:** extortion without encryption does not stop the factory, but it leaves the company unable to say, in public, which personal data it lost.

## What happened
On 29 November, the WhiteArmor group claimed on its leak site to have stolen 55 GB of data from Foxconn (Hon Hai), about 30,120 files, and demanded US$15 million in bitcoin, with a 19 December deadline before publishing the material. According to the group, the files include recruitment and employee records (Chinese ID number, phone, home address), supplier data, factory access logs and bidding information. Foxconn confirmed the incident: it says it detected no malicious encryption, that its IT systems keep running, that it isolated the compromised servers and fixed the vulnerabilities, with no material financial impact. The company did not confirm the type or volume of the data. The same group had already demanded US$5 million from Maersk for 100 GB it says it took.

## Why it matters
Data-theft extortion, without ransomware, keeps operations running and shifts all the risk onto the people whose data sat on those servers: candidates, employees and suppliers. ID documents and home addresses cannot be changed like a password. And bidding and factory access data are of interest to competitors and criminals alike.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Data theft for extortion | WhiteArmor's claim and Foxconn's confirmation of the incident | High |
| Exposure of employee and candidate data | File list claimed by the group (not confirmed by the company) | High |
| Supplier and bidding data | The group's claim | Medium |
| Vulnerability exploited on servers | Foxconn says it fixed the flaws, without details | Medium |

## What to do this week
1. List which servers hold HR, recruitment and physical access data, and who owns each one — CISO with HR.
2. Review the retention period for records of candidates not hired and delete what is past due — DPO.
3. Sign that it worked: faced with an isolated server, the team can answer within hours, not weeks, which categories of personal data were on it.
