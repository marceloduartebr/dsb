---
title: "Ransomware on one computer forces three days of radiotherapy to be rescheduled at Unicamp"
description: "Caism restored the linear accelerator system from backup, but the origin of the attack is still under investigation."
pubDate: 2026-12-24T17:02:38-03:00
sourceName: "CBN Campinas"
sourceUrl: "https://cbncampinas.com.br/2026/12/ataque-cibernetico-suspende-temporariamente-radioterapia-no-caism-em-campinas/"
cover: "https://covers.duarte.top/covers/20261224-post-356-1218.jpg"
tipo: incidente
pais: br
tags: ["ransomware", "saude", "brasil"]
---

**In one line:** one computer connected to the linear accelerator was enough to suspend treatment for cancer patients.

## What happened
On Sunday, December 20, Unicamp's Women's Hospital (Caism), in Campinas, Brazil, identified ransomware on one of the computers that make up the system of a linear accelerator, a machine used in radiotherapy. Sessions scheduled from December 21 to 23 were suspended and are being rescheduled.

The IT team restored the computer from backups, and the machine is working again. Unicamp says no files were lost or leaked, and that the schedule change does not compromise clinical planning. The number of patients affected was not disclosed. The origin of the attack is under investigation.

## Why it matters
Through SUS, Brazil's public health system, Caism serves a region of 42 municipalities and about 5 million people, with a historical average of 40,000 radiotherapy sessions a year. In that setting, a single computer is part of the treatment.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Linear accelerator computer | Ransomware confirmed by Unicamp | High |
| Continuity of treatment | Sessions from December 21 to 23 rescheduled | High |
| Patient data | Unicamp says there was no leak; origin still being investigated | Under investigation |

## What to do this week
1. List the computers that control clinical or industrial equipment, with owner and operating system — Clinical engineering and IT.
2. Separate that equipment from the administrative network and review vendors' remote access — Networking and Security.
3. Test the full restoration of one of them, measuring the time until it is back in use — IT.
4. Sign that it worked: the measured restoration time fits within the delay the clinical area accepts.
