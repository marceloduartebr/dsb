---
title: "Vox reports extraction of member data through a supplier and is still working out which fields were hit"
description: "An internal territorial coordination file may reveal each person's role in the party; the AEPD has been notified."
pubDate: 2026-12-07T08:35:00-03:00
sourceName: "El Plural"
sourceUrl: "https://elplural.com/politica/espana/vox-denuncia-haber-sido-victima-hackeo-afecta-datos-personales-afiliados_806387102"
cover: "https://covers.duarte.top/covers/20261205-vox-fornecedor-vazamento-0803.jpg"
tipo: incidente
pais: eu
tags: ["gdpr", "terceiros", "espanha", "dados-sensiveis"]
---

**In one line:** an operational file shared with a supplier held special-category data, and the controller still does not know which fields left.

## What happened
On 4 December 2026, the Spanish party Vox sent a message to its members, reported by El País, about a security incident that occurred through one of its suppliers, involving unauthorized extraction of data from an internal territorial coordination file. The party says it is still identifying the affected fields, that the information may reveal the recipient's role in the organization and be used in fraudulent communications, and that it reported the case to the AEPD and the competent authorities. The supplier was not named and there is no figure for the number of people affected.

## Why it matters
Membership of, or a role in, a political party is special-category data (GDPR Art. 9). Unlike a password, it cannot be changed, and its exposure opens the door to targeted phishing, harassment and pressure. Coordination files, spreadsheets and operational lists often sit outside the sensitive-data inventory.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Supplier with access to an internal file | Party's message to members | High |
| Special-category data (political membership/role) | Nature of the coordination file | High |
| Use of the data in fraudulent communications | Warning from the party itself | Medium |

## What to do this week
1. Map spreadsheets and operational files shared with third parties that hold special-category data — owner: DPO.
2. Review supplier access to those files and the log of who downloaded what — owner: security.
3. Sign it worked: when an incident hits, you can say within hours which fields and how many data subjects the file held.
