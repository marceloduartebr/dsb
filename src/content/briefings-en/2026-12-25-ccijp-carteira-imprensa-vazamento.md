---
title: "France: breach at the press card commission hits 156,839 accounts"
description: "One compromised profile gave access to data from other accounts, and the addresses of journalists under threat were exposed."
pubDate: 2026-12-25T17:02:29-03:00
sourceName: "CCIJP"
sourceUrl: "https://ccijp.fr/la-commission-de-la-carte-de-presse-victime-dune-cyberattaque-ayant-entraine-le-vol-de-donnees-personnelles/"
cover: "https://covers.duarte.top/covers/20261225-ccijp-carteira-imprensa-vazamento-0755.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "jornalistas", "franca", "dados-pessoais", "controle-de-acesso"]
---

**In one line:** the same home address that is ordinary data for many people becomes a physical risk for a journalist under threat, and protection has to account for that difference.

## What happened
The Commission de la carte d'identité des journalistes professionnels (CCIJP), which issues press cards in France, confirmed on December 22, 2026 the theft of personal data from its application platform. It involves 156,839 accounts, belonging to card holders and non-holders, including retired journalists.

The commission says it learned of the attack on December 21 and suspended the platform. Early findings indicate that, starting from a compromised profile, a security flaw allowed access to information from other accounts. Identity data, personal contact details and photographs were taken, along with identity data and professional contact details from employer accounts. Bank data was not affected, according to the CCIJP.

Have I Been Pwned reports that the material was published on a hacker forum. The service counted about 85,000 unique email addresses and also lists date and place of birth, nationality, phone number and address.

The case was reported to the CNIL, the French data protection authority, and the Paris public prosecutor's office opened an investigation. A 19-year-old suspect was detained in Tours on December 22, according to franceinfo.

## Why it matters
The database brings together people who may be targeted because of their work. The CCIJP itself urged particular caution for those who use a pseudonym, cover sensitive topics or have already received threats. A journalist quoted by franceinfo said they had been protecting themselves for eight years with a PO box.

The commission explains that it keeps historical data to prove time in the profession and grant the honorary card. The purpose exists, but it does not require leaving every field, such as address and phone number, accessible on the online platform.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Access to other people's accounts | Compromised profile and a flaw that opened data from other accounts | Critical |
| Address and identity of people under threat | Personal data published on a forum, according to Have I Been Pwned | Critical |
| Phishing around the 2027 card renewal | Warning from the CCIJP itself | High |
| Historical data on retirees | Included in the 156,839 accounts | High |

## What to do this week
1. Test whether an authenticated user can open another user's record by changing identifiers in the URL or API — owner: application security.
2. Flag in the database the groups for whom address, photo or phone number is a physical risk, and restrict those fields — owner: privacy and the system owner.
3. Remove from the online environment the historical data that only serves for occasional verification — owner: data architecture.
4. Sign that it worked: an account that queries records in sequence is blocked and triggers an alert the same day.
