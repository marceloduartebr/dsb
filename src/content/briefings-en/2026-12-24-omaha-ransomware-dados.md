---
title: "Omaha confirms ransomware and data theft on network shared with the county"
description: "The way in is already known. What was taken, nine days later, still is not."
pubDate: 2026-12-24T17:02:38-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/omaha-cyberattack-ransomware-nebraska"
cover: "https://covers.duarte.top/covers/20261224-post-352-0802.jpg"
tipo: incidente
pais: us
tags: ["ransomware", "setor-publico", "nemesiis", "eua"]
---

**In one line:** shared IT cuts costs and also widens the reach of a single attack.

## What happened
On December 22, 2026, Omaha Mayor John Ewing Jr. and Douglas County Board Chair Roger Garcia confirmed in a joint statement that the attack that began on December 13 was ransomware. They confirmed that data was stolen. Forensic analysis continues, and the two governments did not say which data was taken.

The target was DOTComm, which provides technology services to the city and the county. On December 17, the organization's head of IT, Derek Kruse, said the attackers used the critical Microsoft flaw known as NemesIIS to enter the shared network.

According to The Record, the attack took down government internet and phone networks and police systems. Public buildings reopened with limited services, and 911 remains available for emergencies. The INC group claimed responsibility and is threatening to publish the data if the ransom is not paid. The FBI is taking part in the investigation.

## Why it matters
A city of more than 488,000 people and the surrounding county depend on the same infrastructure. When it goes down, health, tax and public-facing services stop together. When data leaves it, the question of scope runs through all of those areas at once.

The cause emerged within four days. The stolen content still has no public description, and that is what determines who needs to be notified.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Exploitation of NemesIIS on the shared network | DOTComm statement of December 17, 2026 | Critical |
| Data theft in the ransomware attack | Joint statement of December 22, 2026 | High |
| Publication of the data by the INC group | Threat by the group, reported by The Record | High |
| Types of data and number of people affected | Not disclosed | Under investigation |

## What to do this week
1. Confirm that every exposed IIS server has received the NemesIIS fix and look for signs of access that predates it — owner: infrastructure and incident response.
2. List the departments, subsidiaries or companies that share the same network and the personal data each one holds — owner: security, with privacy.
3. Sign that it worked: given one compromised server, the team can say within hours which areas and which data it reaches.
