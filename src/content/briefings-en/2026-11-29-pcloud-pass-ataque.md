---
title: "pCloud Pass: attack exposes emails, and the alert even reaches an account that asked to be deleted"
description: "pCloud confirms an attack on its password manager and says vaults remain encrypted, but does not say whether they were copied."
pubDate: 2026-11-29T08:32:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/pcloud-confirms-password-manager-hack-after-suspicious-login-alerts/"
cover: "https://covers.duarte.top/covers/20261128-pcloud-pass-ataque-1246.jpg"
tipo: incidente
pais: eu
tags: ["gerenciador-de-senhas", "vazamento", "retencao-de-dados", "europa"]
---

**In one line:** encryption protected the vaults, but the incident shows account records surviving a deletion request.

## What happened
pCloud confirmed a cyberattack on pCloud Pass, its password manager. According to the company, the attack was quickly contained, a small number of user emails were exposed and there were login attempts; the system sent automatic notifications to those addresses. Customers reported alerts about an unknown device connected to their accounts, even with two-factor authentication enabled, and one said they received the alert at the email of an account whose deletion they had requested almost a year earlier. BleepingComputer reported the case on November 27, 2026.

## Why it matters
pCloud says passwords and notes are encrypted on the device and can only be opened with the master password, and that its cloud storage was not affected. The company did not say whether encrypted vaults were accessed or copied, which would allow offline cracking attempts with no attempt limit and no 2FA. It is the third password manager hit in November.

## Risk reading
| Vector | Public evidence | Severity |
|---|---|---|
| Exposed emails | Confirmed by pCloud | Medium |
| Login attempts on 2FA-protected accounts | Customer reports | Medium |
| Copy of encrypted vaults | Not disclosed by the company | High if confirmed |
| Deleted account data still active | Customer report | Medium |

## What to do this week
1. Check that customer deletion requests reach every system and copy, including test environments — DPO and engineering.
2. Review which vendors keep customer and former customer emails, and for how long — privacy and procurement.
3. Sign that it worked: a sample of deleted accounts does not show up in any production, backup or QA database.
