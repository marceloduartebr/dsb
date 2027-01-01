---
title: "ZeroTier confirms breach and asks customers to recreate their virtual networks"
description: "A suspected zero-day gave access to internal systems; the company cannot confirm whether controller keys were accessed."
pubDate: 2027-01-01T17:03:52-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/zerotier-discloses-breach-linked-to.html"
cover: "https://covers.duarte.top/covers/20261231-zerotier-invasao-chaves-1743.jpg"
tipo: incidente
pais: us
tags: ["terceiros", "redes", "zero-day", "chaves"]
---

**In one line:** unable to confirm whether the keys were accessed, the vendor is asking customers to treat their own network as exposed and recreate it.

## What happened

ZeroTier, a virtual networking vendor, confirmed unauthorized access to its systems between December 18 and 22, 2026. The entry was attributed to a suspected zero-day in the Legacy Central platform. The nature of the flaw was not disclosed.

The attack targeted the internal network, databases and limited billing data, and possibly code repositories. The company says it replaced all credentials and keys, fixed the flaw, deployed new servers and strengthened monitoring.

The most sensitive point is the keys of the controllers hosted by ZeroTier. With them, an attacker could change the configuration of a customer's network and add unauthorized devices. The company says it cannot confirm whether the keys were accessed and that it has no evidence that this occurred.

Controllers run by customers themselves and the ZeroTier One software were not affected, according to the company. It did not say how many customers may have been affected.

## Why it matters

A virtual network usually connects precisely what should not be on the internet: internal servers, remote access, field equipment. One extra device on that network is already on the inside.

The guidance to recreate the networks hands the customer a job that is only feasible for those who know which devices are connected.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Hosted controller keys | Access possible; no confirmation and no evidence | High |
| Internal systems and billing | Unauthorized access confirmed; limited billing data | Medium |
| Devices added without authorization | Scenario described by the company; customers should audit | High |

## What to do this week

1. Find out whether the company or any service provider uses ZeroTier with a hosted controller, recreate the networks and migrate the devices — Networks.
2. Redo MFA enrolment and review unknown administrators, devices and settings — Identity and Security.
3. Sign that it worked: every device on the new network has an identified owner, and the old network has been decommissioned.
