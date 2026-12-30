---
title: "H-E-B Mexico halts online sales after unauthorized access to orders"
description: "Cards and passwords were not involved, according to the chain; addresses and purchase history were."
pubDate: 2026-12-30T17:02:27-03:00
sourceName: "MVS Noticias"
sourceUrl: "https://mvsnoticias.com/economia/2026/12/28/h-e-b-mexico-sufre-ciberataque-y-suspende-ventas-en-linea-758287.html"
cover: "https://covers.duarte.top/covers/20261230-heb-mexico-pedidos-expostos-0802.jpg"
tipo: incidente
pais: mx
tags: ["vazamento", "varejo", "mexico"]
---

**In one line:** a supermarket order brings together name, phone number, address and household routine, even without any card data.

## What happened
H-E-B Mexico reported on December 28, 2026 that on the 24th it had identified unauthorized access to some orders on its online shopping platform, which serves the H-E-B and Mi Tienda del Ahorro banners. The chain paused apps and websites as a precaution, opened an investigation with outside specialists and is applying a security update.

According to the company, the name, email, phone number, delivery address and order history of certain customers were involved. Payment data and access credentials were not affected, and the chain says it does not store payment data. Affected customers are being notified by email. Physical stores are operating normally.

The coverage consulted does not give the number of people affected, how the intruder got in or when online sales will return.

## Why it matters
Order history makes for a convincing scam: the caller knows what was bought and where it was delivered. It can also suggest habits, household composition and, depending on the items, health information.

The PCI-DSS certification cited by the company deals with card data. It does not cover the rest of the customer record.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Exposure of contact details, address and history | Confirmed by the company for certain customers | High |
| Scams using real purchase data | The chain warned that it never asks for passwords, cards or payment by message, phone call or email | High |
| Online sales outage | Apps and websites paused, with no return date | Medium |

## What to do this week
1. Find out where order history is stored, for how long and who can query it — owner: data and e-commerce.
2. Reduce retention of addresses and items from old orders, and create an alert for bulk queries — owner: engineering and security.
3. Sign that it worked: the company can say, on the same day, which orders and which customers were accessed.
