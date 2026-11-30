---
title: "US Air Force won't confirm it, but Reuters reports a breach of the Cloud One cloud"
description: "The platform hosting military operations, personnel and logistics systems was breached, according to Reuters, and no one yet knows what was read."
pubDate: 2026-11-30T17:02:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/us-air-force-cloud-platform-reportedly-hacked-in-latest-federal-breach/"
cover: "https://covers.duarte.top/covers/20261129-forca-aerea-cloud-one-invasao-0754.jpg"
tipo: incidente
pais: us
tags: ["invasao", "nuvem", "governo", "estados-unidos"]
---

**In one line:** the intrusion was found during an update, not by an alert, and that already says a lot about what is still unknown.

## What happened
On November 27, 2026, Reuters reported, citing sources, that hackers breached Cloud One, the US Air Force cloud platform created in 2017 to host military operations, personnel management, logistics and maintenance applications. The story was picked up by BleepingComputer, CNBC and Federal News Network. The intrusion was reportedly discovered within the last month, during a platform update; one source said the attackers exploited an unidentified software vulnerability. Application migration and software updates were halted, and US Cyber Command was brought in to assess the impact.

The Air Force said it does not comment on the security posture or operational status of specific networks and systems. There is no confirmation of who was behind it, how far it reached, or whether data was stolen. The case adds to recent reports of unauthorized access to federal systems, such as FinCEN's, with no known link between them.

## Why it matters
Shared platforms bring together data from many systems and owners in one place. Discovery during an update indicates the detection did not come from monitoring, which leaves open how long the access existed. Without knowing which sensitive data sat on the platform and who could read it, the organization cannot size the incident or respond with facts.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Exploitation of a software flaw in the cloud control plane | Source cited by Reuters; flaw not identified | High |
| Exposure of personnel and logistics data | Platform hosts those systems; theft not confirmed | To be confirmed |
| Late detection | Intrusion found during a platform update | High |
| Disruption of IT operations | Migrations and updates suspended | Medium |

## What to do this week
1. Inventory which sensitive data each shared cloud platform holds and from which areas — Information security with the data owners.
2. Review who has administrative access to the cloud control plane and remove unused permissions — Cloud engineering.
3. Sign that it worked: faced with an intrusion, the company lists the exposed data sets within hours, instead of "we don't comment".
