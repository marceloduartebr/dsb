---
title: "Argentine Army: seven accounts with valid passwords and about 20 GB of email"
description: "An internal report cited by the press describes VPN access from France; the government has not confirmed it."
pubDate: 2026-12-30T12:33:50-03:00
sourceName: "Los Andes"
sourceUrl: "https://www.losandes.com.ar/politica/hackearon-cuentas-del-ejercito-argentino-habrian-filtrado-19-gb-informacion-y-estaria-siendo-vendida-n6019482"
cover: "https://covers.duarte.top/covers/20261229-post-391-1221.jpg"
tipo: incidente
pais: ar
tags: ["vazamento", "credenciais", "argentina"]
---

**In one line:** the access described used correct credentials, and what was in the mailboxes has not yet been disclosed.

## What happened
An internal Argentine Army report, revealed by Clarín and cited by Los Andes, Perfil and El Sol, describes unauthorized access to institutional email accounts.

- **Dec 16:** first access, to a senior commander's account.
- **Dec 23 and 24:** seven accounts used to enter through the VPN portal, with valid usernames and passwords, from the same connection in France.
- **Volume:** five of those accounts reportedly transferred about 20 GB from the email server.
- **Response:** the seven accounts were disabled and the remote access portal was closed.

The defense minister's account and those of generals are reportedly among the compromised ones. Two social media profiles claim to hold 19 GB, with 144,000 personnel records. That claim has no official verification.

The Ministry of Defense and the Army had not publicly confirmed the case by the time the reports were published.

## Why it matters
A correct password does not prove that the person who logged in owns the account. The useful signals were in the context: several command accounts on the same connection, in another country, with large transfers.

There is also the content problem. Email accumulates attachments and personal data outside any inventory, and blocking the account does not tell you what was copied.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Valid credentials over VPN | Internal report cited by the press; no official confirmation | High |
| Mailbox copying | About 20 GB, according to the same report | High |
| Personnel records | 144,000, claimed by the alleged perpetrators, unverified | Under investigation |

## What to do this week
1. Alert when several accounts log in from the same unusual origin — security operations.
2. Require phishing-resistant MFA on the VPN and limit download volume per account — identity and infrastructure.
3. Sign that it worked: a test with two accounts on the same external connection triggers an alert and a block on the same day.
