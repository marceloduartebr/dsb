---
title: "Exchange OWA zero-day is being exploited and only an emergency mitigation is available"
description: "Microsoft confirms exploitation of CVE-2026-145693 through a crafted email, with no patch available, and Exchange 2016 and 2019 will not be fixed."
pubDate: 2026-12-08T08:35:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html"
cover: "https://covers.duarte.top/covers/20261207-microsoft-exchange-zero-day-owa-1815.jpg"
tipo: vulnerabilidades
pais: global
tags: ["exchange", "zero-day", "owa", "microsoft", "e-mail"]
---

**In one line:** opening one email in OWA is enough for the attacker to act inside the victim's mailbox, and the only defense today is a mitigation that has to actually be in place.

## What happened
On Sunday, 6 December 2026, Microsoft published the advisory for CVE-2026-145693 (CVSS 9.3), a cross-site scripting flaw in Outlook Web Access of Exchange Server Subscription Edition, and said exploitation has already been detected. A specially crafted email runs JavaScript in the browser of whoever opens it in OWA, under interaction conditions the company did not detail; the script can read and send the victim's messages, and the attacker needs no account of their own. There is no security update: Microsoft re-enabled the emergency mitigation previously used for CVE-2026-42897, applied automatically by the Exchange Emergency Mitigation Service on servers with the June 2026 update or later, and available through the EOMT script for isolated servers. The mitigation does not protect sessions in Internet Explorer or in Edge's IE mode. According to BleepingComputer, Exchange 2016 and 2019, which are out of support, are also vulnerable and will not receive a fix. Exchange Online is not affected. There is no attribution to any group.

## Why it matters
On-premises Exchange remains common in government, healthcare, industry and financial services in Latin America. The mailbox holds years of attachments with personal data, contracts and regulated documents. With a vector that acts inside the user's session, the server can look intact while mailbox contents are read and forwarded.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Crafted email runs JavaScript in OWA | Microsoft advisory, exploitation detected | Critical |
| No patch, mitigation only | Microsoft: emergency mitigation, no date for a fix | High |
| Exchange 2016 and 2019 with no future fix | BleepingComputer | High |
| Mitigation removed or blocked after July | The Hacker News: it does not come back on its own | Medium |

## What to do this week
1. Confirm on every server that the mitigation is applied (`Get-ExchangeServer | Format-List Name,MitigationsApplied,MitigationsBlocked`) and run EOMT on isolated ones — messaging team.
2. Map which mailboxes hold personal or regulated data and prioritize reviewing OWA access to those mailboxes since 6 Dec — security and privacy.
3. Sign that it worked: every server with the mitigation active, no access through IE mode, and a dated plan to move off Exchange 2016 and 2019.
