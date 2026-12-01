---
title: "Jagex confirms exposure of RuneScape players' emails and resets all authentication tokens"
description: "The breach took login offline on Saturday; password hashes and authenticator data may have been accessed, and the company still won't say how many accounts."
pubDate: 2026-12-01T08:35:00-03:00
sourceName: "Jagex"
sourceUrl: "https://secure.runescape.com/m=news/november-28-downtime"
cover: "https://covers.duarte.top/covers/20261130-jagex-runescape-invasao-0802.jpg"
tipo: incidente
pais: eu
tags: ["vazamento", "mfa", "reino-unido", "games"]
---

**In one line:** when authenticator data sits inside the same perimeter as the user base, one breach takes the password and the second factor at once.

## What happened
On November 28, 2026, Jagex, the British developer of RuneScape and Old School RuneScape, detected unauthorized access to part of its systems. As a precaution, it took the login servers for both games offline, reset all authentication tokens and then restored access.

According to the official notice, email addresses, password hashes and authenticator token information may have been accessed. In a later update, the company confirmed that the emails were exposed and warned about phishing. The initial investigation found no exposure of payment data, game data or other sensitive information. Jagex has not said how many accounts were affected or how the attacker got in.

Players need to change their password (and any reused password) and set up the authenticator again, since the apps stopped working after the reset. Eleven days earlier, on November 17, the company had made the Jagex Account mandatory, which groups up to 50 characters under a single login.

## Why it matters
MFA is often treated as the control that makes up for weak or reused passwords. When the material that generates the codes (the authenticator seed) is reachable in the same environment as emails and hashes, the control falls along with everything else. The mass reset solves the immediate risk, but shows there was no way to isolate who was hit.

Exposed emails feed targeted phishing, and the company itself warned players not to trust anything "at face value". Password hashes, depending on the algorithm, can be cracked offline and tried on other services.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Email exposure | Confirmed by Jagex in the update | High (targeted phishing) |
| Password hashes | "May have been accessed", per the notice | High if the algorithm is weak; reuse risk |
| Authenticator data (2FA) | "May have been accessed"; all tokens reset | High |
| Payment data | Not found in the initial investigation | Low, per the company |
| Scope | Number of accounts not disclosed | Undetermined |

## What to do this week
1. Map where MFA (TOTP) seeds are stored and who can read them, separating them from the user base — owner: identity architecture.
2. Rehearse a mass factor reset with communication ready for users and support — owner: IAM and customer service.
3. Sign it worked: in an incident, the team can tell within hours which accounts had email, hash and seed in the affected environment.
