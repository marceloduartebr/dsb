---
title: "Orlando Health says it contained ARTEX attack but does not say whether data was accessed"
description: "The 28-hospital network has been back on paper since December 20 and is still validating systems before reconnecting its electronic health record."
pubDate: 2026-12-28T17:02:52-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/orlando-health-confirms-ai-powered-artex-cyberattack/"
cover: "https://covers.duarte.top/covers/20261227-orlando-health-ataque-artex-1808.jpg"
tipo: incidente
pais: us
tags: ["incidente", "saude", "inteligencia artificial", "estados unidos"]
---

**In one line:** containing the attack ends the technical emergency; finding out which data was touched is a separate investigation.

## What happened

Orlando Health began shutting down IT systems on the night of December 20, 2026. Days later, it attributed the outage to a cyberattack using ARTEX, a tool that uses AI agents to automate stages of an intrusion. The group operates 28 hospitals and 15 freestanding emergency rooms in Florida, Alabama and Puerto Rico, according to The Next Web.

Staff switched to paper, some surgeries were delayed and some appointments were moved to January. The Florida emergency rooms stayed open. The MyChart portal partially returned on the 24th, still without scheduling, payments or prescription renewals. On the 26th, the network said it believes the incident is contained and that it is validating systems before reconnecting its Epic electronic health record.

The organization did not disclose the entry point or whether patient or employee data was accessed. Nor did it publish technical evidence of the link to ARTEX.

There are three proposed class actions. Two cite an earlier claim: on November 19, the extortion group Vortex listed Orlando Health as a victim and said it had 10.91 GB of files. The network has not confirmed this, and there is no public evidence linking Vortex to this week's attack.

## Why it matters

In November, the FBI warned that several groups are using ARTEX against sectors such as healthcare, government and finance. This month, it recommended automating incident response to keep up with the speed of these attacks.

Response time does not depend on detection alone. Without an inventory of clinical data and of who accesses it, the question about affected patients can take weeks to answer.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Automated attack with ARTEX | Attributed by Orlando Health itself, without technical details | High |
| Continuity of care | Use of paper, delayed surgeries and rescheduled appointments | High |
| Patient and employee data | Access neither confirmed nor ruled out | Under investigation |
| Scams targeting patients | The network warned about fake employees | Medium |

## What to do this week

1. Test paper downtime procedures, including prescriptions and test orders, for one shift — clinical operations and continuity.
2. Map where patient data sits outside the health record: file shares, reports and exports — data governance.
3. Define which containment actions can be automatic, such as isolating a server and revoking a session — SOC.
4. Sign that it worked: the team can list the clinical repositories reachable from a compromised server in less than a day.
