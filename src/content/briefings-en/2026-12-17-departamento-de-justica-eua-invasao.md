---
title: "US Justice Department has legacy alert system breached via NemesIIS"
description: "The system was being decommissioned, but still held phone numbers and messages of federal employees."
pubDate: 2026-12-17T08:31:00-03:00
sourceName: "Politico"
sourceUrl: "https://www.politico.com/news/2026/12/16/doj-cyberattack-legacy-system-ai-microsoft-01216051"
cover: "https://covers.duarte.top/covers/20261217-departamento-de-justica-eua-invasao-0805.jpg"
tipo: incidente
pais: us
tags: ["invasao", "setor-publico", "ia", "nemesiis", "eua"]
---

**In one line:** a system being decommissioned was still exposed and still held employee data, and that is how an AI-automated campaign got into the US Justice Department.

## What happened
The US Department of Justice (DOJ) confirmed to Politico on December 16 that it suffered a breach of a "legacy system that was being decommissioned." According to Forbes, it is the system used to send emergency notices to federal employees, run by the department's CIO office.

Israeli company Gambit Security found the attackers' logs on a server running Artex, a framework that coordinates AI models in multi-stage attacks. According to the logs, the intruders accessed databases that appear to contain phone numbers and text messages of federal employees. The DOJ has not confirmed data theft, says there was no significant service disruption and is still investigating the scope.

The way in was NemesIIS (CVE-2026-142748, CVSS 9.8), an unauthenticated remote code execution flaw in classic ASP.NET on IIS, patched by Microsoft on December 8. The same wave hit other federal agencies, including NASA, the Department of Energy and the patent office (USPTO), according to Reuters (12/14).

## Why it matters
Systems being decommissioned drop out of the patch queue and off teams' radar, but they do not leave the internet or lose the data they accumulated. A campaign that uses AI to scan targets and chain stages turns that neglect into access within hours. The data exposed here (phone numbers and messages of people working in public safety) is useful for social engineering and cannot be changed like a password.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unauthenticated RCE in IIS (NemesIIS) | CVE-2026-142748, CVSS 9.8, patch on 12/8, active exploitation | Critical |
| Legacy system still exposed | DOJ: "legacy system that was being decommissioned" | High |
| Employee contact data and messages | Attackers' logs analyzed by Gambit Security | High |
| AI automation | Artex coordinating AI models in the campaign | High |

## What to do this week
1. List the systems being decommissioned that are still on the internet and confirm they received the NemesIIS patch — infrastructure.
2. Map which personal data each of these systems still holds and decide whether to migrate, delete or isolate it — privacy and the system owner.
3. Sign it worked: no system flagged as "being decommissioned" holds personal data with a port open to the internet.
