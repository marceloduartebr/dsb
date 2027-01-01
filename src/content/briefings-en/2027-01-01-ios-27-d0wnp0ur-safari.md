---
title: "d0wnp0ur: iOS 27 attack kit reaches real websites 14 hours after public exploit"
description: "The Safari flaw had been fixed for two weeks; researchers watch the kit being assembled live."
pubDate: 2027-01-01T12:34:30-03:00
sourceName: "iVerify"
sourceUrl: "https://www.iverify.com/blog/attackers-build-d0wnp0ur-ios-27-exploit-kit"
cover: "https://covers.duarte.top/covers/20261231-ios-27-d0wnp0ur-safari-1743.jpg"
tipo: vulnerabilidades
pais: global
tags: ["ios", "safari", "exploit-kit", "dispositivos-moveis"]
---

**In one line:** the fix had existed for two weeks, but the attack kit reached real websites about 14 hours after the exploit became public.

## What happened

Researchers from Report URI and iVerify found on December 28, 2026 an attack kit for iOS 27, named d0wnp0ur, on a small number of websites. Opening the page on a vulnerable iPhone is enough for the code to be delivered.

The kit uses CVE-2026-132519, in Safari, and CVE-2026-113897, to read files outside the browser. The fix for the first was listed by Apple on December 14. A working exploit was published on December 27, and about 14 hours later it was already in use.

The code is still unstable. On iOS 27.0.1, on a virtual iPhone, it read and sent a harmless system file in 3 of 21 attempts. The attackers changed the kit at least 449 times up to the night of December 30.

iVerify says it has not seen the kit take cookies, messages or passwords from any device. In the lab, a version with a small modification managed to read Safari cookies. The number of victims is not known.

## Why it matters

A valid session cookie can open an already authenticated account without asking for a password or second factor. If the iPhone accesses company email and systems, the session open on it is also of interest to the attacker.

The interval is the other warning. A company that allows two or more weeks to update phones was exposed when the exploit came out.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Safari on iOS 27.0 to 27.2.1 | CVE-2026-132519 in use on real websites; unstable exploitation | High |
| Session cookies | Read in the lab with a modified kit; no theft observed | High |
| Websites that load the script | Small number observed; some may be compromised | Medium |

## What to do this week

1. Require iOS and iPadOS 27.3.1 or later, and 26.7.4 on iPads that stay on version 26, including personal devices with access to company data — Device management.
2. Restrict access for devices between 27.0 and 27.2.1 and end the sessions of those that may have been exposed — Identity.
3. Sign that it worked: no device on those versions accesses corporate email or systems.
