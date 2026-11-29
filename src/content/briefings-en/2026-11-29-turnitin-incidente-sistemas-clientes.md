---
title: "Turnitin confirms unauthorized activity in customer-facing systems"
description: "The edtech triggered incident response and notified authorities, but has not disclosed the nature or scope of the access."
pubDate: 2026-11-29T08:32:00-03:00
sourceName: "BleepingComputer"
sourceUrl: "https://www.bleepingcomputer.com/news/security/turnitin-discloses-cyberattack-affecting-customer-facing-systems/"
cover: "https://covers.duarte.top/covers/20261125-turnitin-incidente-sistemas-clientes-0813.jpg"
tipo: incidente
pais: us
tags: ["turnitin", "educacao", "resposta-a-incidentes", "terceiros"]
---

In one line: Turnitin confirmed the intrusion and said what was not affected, but not yet what was.

## What happened
In a letter posted on the company's website, CEO Chris Caren said Turnitin identified unauthorized activity in certain customer-facing systems. The company triggered its incident response plan, opened an investigation with outside experts and notified law enforcement and cybersecurity regulators. According to Turnitin, its systems are operational and the affected systems do not collect government ID documents or institutions' financial information. The nature and scope of the incident were not disclosed. The company says it serves more than 16,000 institutions in 185 countries and 71 million students.

## Why it matters
Education platforms hold papers, grades and student and faculty data from thousands of customers. For each institution, the incident is a third-party risk: notification depends on knowing which data it handed to the vendor.

## Risk reading
| Vector | Public evidence | Severity |
|---|---|---|
| Unauthorized access to customer systems | CEO letter confirming the activity | High |
| Unknown scope | Nature and scope not disclosed | Medium |
| Student data held by a third party | Stated base of 71 million students | High |

## What to do this week
1. Map which student and faculty data the institution sends to Turnitin and other edtechs (owner: DPO).
2. Ask the vendor for formal confirmation about your institution's data and the investigation timeline (owner: Vendor Management).
3. Review integrations and API keys with the platform and rotate them as a precaution (owner: IT).
