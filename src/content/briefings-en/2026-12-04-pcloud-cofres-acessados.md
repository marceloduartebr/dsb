---
title: "pCloud admits the attacker saw an encrypted copy of pCloud Pass vaults"
description: "Five days after speaking of a few exposed emails, the company widened the scope of the attack to every vault in the password manager."
pubDate: 2026-12-04T12:35:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/pcloud-confirms-hackers-accessed-encrypted-password-vaults/"
cover: "https://covers.duarte.top/covers/20261203-pcloud-cofres-acessados-0801.jpg"
tipo: incidente
pais: eu
tags: ["gerenciador-de-senhas", "vazamento", "resposta-a-incidentes", "criptografia"]
---

**In one line:** encryption protects the vault today; a scope that changes from one notice to the next changes the decisions of those who trusted the first.

## What happened
pCloud updated its notice on the 27 November attack on pCloud Pass. In the first statement, the company spoke of the emails of a small number of users being exposed and of login attempts that triggered two-factor authentication alerts. In the update, reported by BleepingComputer on 2 December, pCloud says the attacker reached the pCloud Pass systems and could see account emails in readable text and a fully encrypted copy of each user's vault data. According to the company, vaults are encrypted on the device with a master password it never receives, the incident was contained within hours, the flaw was fixed, all sessions were ended and the authorities were notified. The number of affected users was not disclosed.

## Why it matters
A stolen encrypted vault can be attacked offline, with no limit on attempts and no alerts. In the LastPass case, in 2022, stolen vaults were cracked when the master password was weak or reused. And the change in scope between the two notices shows that the first communication went out before the company knew what had been seen.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Offline cracking of encrypted vaults | Confirmed access to copies of the vaults | High for weak or reused master passwords |
| Targeted phishing using the exposed emails | Emails seen in readable text | Medium |
| Scope communicated incompletely | First notice spoke only of a few emails | Medium |

## What to do this week
1. If the company uses pCloud Pass, change the master passwords and the critical passwords stored in the vaults — Security with IT.
2. Review the incident communication plan so the first notice states what has already been measured and what is still under investigation — DPO with Legal.
3. Sign it worked: the inventory of which systems hold secrets and personal data lets you measure the scope before the first communication.
