---
title: "UNC: about 1,500 institutional email accounts broken into, and a student was the one who noticed"
description: "A UTN student is charged with accessing UNC students' accounts; the logs showed thousands of attempts, but no one was watching."
pubDate: 2026-12-11T12:35:00-03:00
sourceName: "Perfil Córdoba"
sourceUrl: "https://www.perfil.com/cordoba/estudiante-de-la-utn-es-investigado-por-un-hackeo-masivo-de-correos-electronicos-de-la-unc-aIvXn1Y2SXDp"
cover: "https://covers.duarte.top/covers/20261210-unc-correos-acesso-indevido-1744.jpg"
tipo: incidente
pais: ar
tags: ["acesso-indevido", "identidade", "argentina", "universidade"]
---

**In one line:** the access logs showed thousands of attempts against UNC accounts, but the alarm was a single complaint.

## What happened
According to Perfil Córdoba (7 and 8/12/2026), Córdoba's Cybercrime Prosecutor's Office (prosecutor Franco Pilnik) charged a 22-year-old Systems Engineering student at UTN's Córdoba Regional Faculty with interception of communications, unauthorized access to a computer system and computer damage. About 1,500 intrusions into institutional @mi.unc.edu.ar accounts were detected, plus attempts against another 12,000; 98% of the people affected are reportedly women. The access reached personal files on Google Drive and images were downloaded. The student has been in custody since 15 October; the defense has asked for his release.

## Why it matters
UNC says its core systems and the Guaraní system were not compromised: users' passwords were cracked. The case only came to light because a student suspected access to her own account and reported it. Reviewing that account's logs, the university's IT office found thousands of attempts against other accounts from the same source.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Weak or reused passwords on institutional email | ~1,500 accounts accessed, 12,000 attempted | High |
| Detection that depends on a user complaint | The case began with a single complaint | High |
| Personal cloud data tied to the account | Access to Google Drive files and image downloads | High |

## What to do this week
1. Turn on an alert for abnormal volumes of failed logins per source on corporate accounts — owner: identity team.
2. Require MFA on accounts that give access to the drive and to password recovery — owner: IT.
3. Sign that it worked: a burst of attempts raises an alert before any user complaint.
