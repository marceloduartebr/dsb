---
title: "Samsung: the key to the cloud was in the supplier's code"
description: "A certificate stolen from a supplier gave access to chip division documents for three days, and South Korea has opened an investigation."
pubDate: 2026-12-29T17:04:32-03:00
sourceName: "Seoul Economic Daily"
sourceUrl: "https://en.sedaily.com/politics/2026/12/27/samsung-chip-staff-data-leaked-after-supplier-hacking"
cover: "https://covers.duarte.top/covers/20261228-samsung-fornecedor-vazamento-1436.jpg"
tipo: incidente
pais: global
tags: ["terceiros", "supply-chain", "credenciais", "coreia-do-sul"]
---

**In one line:** a valid certificate, stored in a supplier's repository, was enough to open an internal Samsung platform.

## What happened

A supplier to the Device Solutions division, which runs Samsung Electronics' semiconductor business, had its code repository breached. There the attacker obtained a certificate used to access Samsung work systems and downloaded files from an internal document-sharing platform between December 6 and 8, 2026.

The information comes from material that South Korea's data protection authority (PIPC) provided to lawmaker Kim Hyung-yeon. The case was also reported by [Reuters, in Valor Econômico](https://valor.globo.com/empresas/noticia/2026/12/28/ataque-a-fornecedor-da-samsung-viola-nuvem-da-empresa-e-vaza-dados-de-funcionrios.ghtml).

The reported leak totals 1,625 records:

- 975 mobile numbers, 145 of them accompanied by a name;
- 642 corporate phone numbers;
- seven names of service agents;
- one account ID.

The figures count records, and there may be repetition among them, [according to the Korean press](https://www.joongangenews.com/news/articleView.html?idxno=573697). The supplier was not identified in the reports consulted.

| Date | Event |
| --- | --- |
| Dec 6 to 8 | Unauthorized download of files |
| Dec 9 | Samsung detects the leak, replaces and revokes certificates |
| Dec 10 | Logins from external IPs blocked |
| Dec 11 | Report to the authority |
| Dec 23 | PIPC opens an investigation |

The company has also started generating and storing access keys internally. It told Reuters it is awaiting the outcome of the investigation.

## Why it matters

The volume of data is small, but the path is repeated in any supply chain. A valid credential in a third-party environment makes the access look legitimate.

The PIPC will check whether protection obligations were met. South Korean law requires the company to supervise third parties that process personal data on its behalf.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Credential in a third-party repository | Certificate obtained from the supplier's code | High |
| External access with a valid certificate | External IP blocking was only applied on Dec 10 | High |
| Scams against employees | 145 mobile numbers leaked with names | Medium |

## What to do this week

1. List certificates and keys handed to suppliers, with owner, scope and validity — Identity and Procurement.
2. Ask critical suppliers for a secrets scan of their repositories and rotation of whatever is found — Third-Party Management.
3. Restrict the use of certificates on document platforms by origin and device — Cloud Security.
4. Sign that it worked: a supplier certificate used outside its expected origin is blocked and triggers an alert.
