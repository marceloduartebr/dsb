---
title: "Scotland: health board fined after leak of 474,000 people with five-character passwords"
description: "UK regulator fines NHS Dumfries and Galloway £102,900; a backup held patients since 2004, including 78,913 who have died."
pubDate: 2026-12-17T08:31:00-03:00
sourceName: "The Record"
sourceUrl: "https://therecord.media/nhs-cyberattack-scotland-ransomware"
cover: "https://covers.duarte.top/covers/20261216-nhs-dumfries-galloway-multa-1302.jpg"
tipo: noticia
pais: eu
tags: ["multa", "saude", "ransomware", "reino-unido", "gdpr"]
---

**In one line:** the fine is small; the problem is that a backup with two decades of patients was one five-character password away.

## What happened
The UK data protection regulator (the Information Commission, formerly the ICO) announced on December 16, 2026 a £102,900 fine against NHS Dumfries and Galloway, a Scottish health board, over the INC Ransom group's 2024 attack. The initial amount of £490,000 was reduced for cooperation, to protect the public budget and for early settlement; the fine has already been paid.

According to The Record, the intruder got in in February 2024 through the VPN with valid credentials for an account that should not have had remote access. The National Crime Agency warned the organization two days later. On March 14 there was a second intrusion, with a copy of the Active Directory database taken. Around 4.7 TB and more than 8.7 million files were involved; 7.1 million were published after the ransom was refused.

At least 474,741 people were affected, including a backup with up to 459,254 patients registered since 2004 or 2005 (78,913 already deceased), about 12,487 employees and applicants, and occupational health records from 24 outside organizations. The data includes children's mental health records, genetic tests, sexual health information and passport copies.

## Why it matters
The regulator listed basic failures: five-character passwords with no blocking of the most common ones, no MFA on remote access or administrator accounts, accounts with excessive access and no monitoring able to detect large-volume exfiltration. Auditors had warned twice before the attack. The organization first said most patients were probably not affected; in June 2024 it began advising every household in the region to assume their data had been copied.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Valid credential on VPN without MFA | Account with no need for remote access used to get in | High |
| Excessive retention | Backup with patients since 2004, including the deceased | High |
| Sensitive and unchangeable data | Children's mental health, genetic tests | Critical |
| Detection | More than seven days undetected; tool bought and not installed | High |

## What to do this week
1. List accounts with remote access and remove those that do not need it; require MFA on the rest and on every administrator — owner: IAM.
2. Inventory backups and old copies with sensitive personal data, with a count of data subjects and a retention period — owner: DPO with the data team.
3. Sign it worked: the company can say, without a forensic investigation, how many people and which data categories are in each critical repository.
