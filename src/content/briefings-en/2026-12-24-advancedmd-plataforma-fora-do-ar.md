---
title: "AdvancedMD shuts itself down to contain an intrusion, leaving 14,000 practices without a system"
description: "The vendor sees no sign that patient data was affected, but containment halted scheduling, records and prescribing."
pubDate: 2026-12-24T08:32:41-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/cyberattack-disrupts-healthcare-platform-used-by-65000-us-practitioners/"
cover: "https://covers.duarte.top/covers/20261223-advancedmd-invasao-0802.jpg"
tipo: incidente
pais: us
tags: ["saude", "terceiros", "saas", "continuidade", "estados-unidos"]
---

**In one line:** a vendor's containment can be the right call and still halt the operations of those who depend on it.

## What happened
AdvancedMD, a Utah-based healthcare software vendor, shut down its entire cloud platform on December 17, 2026, after identifying unauthorized activity in its systems. According to SecurityWeek, the platform serves more than 65,000 practitioners in more than 14,000 practices, as well as more than 900 medical billing companies. Medical records, scheduling, electronic prescribing, telehealth and billing became unavailable.

The company says the outage resulted from the preventive measure, "not from the intrusion itself", and that, so far, it does not believe personal or health data of customers and patients was involved. The expected return was postponed several times, and the platform was not expected back on December 22. The nature of the attack was not disclosed, and no known group has claimed responsibility. A class action was filed in federal court in Utah on behalf of affected providers.

## Why it matters
A single vendor concentrates the clinical data and the processes of thousands of practices. Those affected include LifeStance Health and smaller clinics such as Northern Neurology, in Alaska, which asked patients for copies of records and test results. Even without a confirmed leak, the unavailability of the data is already affecting care.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unauthorized activity in the vendor's environment | AdvancedMD notice | High |
| Dependence on a single SaaS platform | Outage at more than 14,000 practices | High |
| Exposure of patient data | Company sees no sign so far; investigation under way | Undetermined |

## What to do this week
1. List the critical processes that depend on a single SaaS vendor and the data that exists only there — owner: business continuity.
2. Test the periodic export of that data and reading it outside the platform — owner: IT and the business area.
3. Sign that it worked: the team can operate for a full day with the external copy, without access to the vendor.
