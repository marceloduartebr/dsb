---
title: "Nestlé investigates an attack as two groups claim data on almost 1 million employees"
description: "The company only confirms the investigation and says operations are normal; the criminals demand US$80 million and mention photos of identity documents."
pubDate: 2026-12-09T17:05:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/nestle-investigating-potential-cyberattack-as-hackers-claim-data-theft/"
cover: "https://covers.duarte.top/covers/20261208-nestle-ciberataque-1723.jpg"
tipo: incidente
pais: eu
tags: ["ransomware", "suica", "identidades", "dados-de-funcionarios"]
---

**In one line:** "no impact on operations" says nothing about the data; Nestlé does not yet know, or is not saying, what left.

## What happened
On 7 December 2026, Nestlé said it is investigating signs of a cybersecurity incident, has hired outside experts and has found no impact on operations. According to SecurityWeek, the Emperador group listed the company on its leak site and claims 51 GB in 360,000 files, with about 988,000 employee records, more than 138,000 photos of documents and payment data, demanding US$80 million by 26 December. The Cabal group also listed Nestlé and says it holds more than 987,000 Azure AD/Entra ID user records. The company has not confirmed any data theft.

## Why it matters
The near-identical numbers from the two groups suggest the same source for the data, either a shared access broker or one group republishing the other. If confirmed, the target was the identity directory, which holds who is who in the company and is a starting point for further fraud.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Identity directory (Entra ID) | Claim of 987,000 user records; not confirmed by the company | High |
| Identity documents | Claim of 138,000 document photos; not confirmed | High |
| Extortion with a deadline | US$80 million ransom by 26 December | Medium |

## What to do this week
1. List which personal attributes the identity directory holds beyond what authentication needs — IAM and Privacy.
2. Find where photos of employee and visitor documents are kept, and who can access them — Security and HR.
3. Sign it worked: the company can say, within hours, what data a directory leak would expose.
