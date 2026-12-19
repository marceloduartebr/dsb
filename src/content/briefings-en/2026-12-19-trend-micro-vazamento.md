---
title: "Trend Micro confirms partner portal data breach after NemesIIS attack"
description: "An IIS server exposed customer names, emails and passwords; the company does not say how many or how the passwords were stored."
pubDate: 2026-12-19T08:50:00-03:00
sourceName: "Cybersecurity News"
sourceUrl: "https://cybersecuritynews.com/trend-micro-data-breach/"
cover: "https://covers.duarte.top/covers/20261215-trend-micro-vazamento-1716.jpg"
tipo: incidente
pais: global
tags: ["vazamento", "nemesiis", "credenciais", "aspnet", "fornecedores"]
---

**In one line:** the flaw hit a single server, but the notice does not say how many accounts or how the passwords were stored.

## What happened
On December 15, 2026, Trend Micro disclosed, in a notice in Japanese, that an attack exploiting NemesIIS (CVE-2026-142748) exposed partner portal data of some of its customers. The flaw allows code execution without login on IIS servers running classic ASP.NET on the .NET Framework; Microsoft released the fix on December 8, the same day the flaw became public, and confirms active exploitation. The data came from one server and includes names, company names, emails, usernames and portal passwords. The company reset all affected passwords, contacted customers individually, says it has not confirmed any unauthorized logins and states that products, services and contracts were not affected. It identified more than 50,000 assets in the group potentially exposed to the published attack methods and is notifying the authorities.

## Why it matters
If even a security vendor had a legacy server exploited, the question for everyone else is how many classic ASP.NET servers are still exposed. And the notice leaves open what defines the risk for customers: the number of accounts and the password storage format. Anyone who reused the portal password on another system needs to change it there too, and exposed names and companies make fake password-reset emails more convincing.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Unauthenticated RCE in classic ASP.NET (CVE-2026-142748) | Trend Micro notice and Microsoft guidance on active exploitation | Critical |
| Reuse of portal passwords (credential stuffing) | Trend Micro asks users to change the password wherever it was reused | High |
| Phishing with real names and companies | Trend Micro warning about fake emails | Medium |

## What to do this week
1. Confirm that every classic ASP.NET server has the December 8 .NET Framework update, not only the December 10 IIS update, and look for signs of intrusion before the patch — owner: infrastructure.
2. Map which partner portals store passwords and in what format, and which employee accounts use the same credential on other systems — owner: security and IAM.
3. Sign it worked: an inventory of IIS/ASP.NET servers with the patch version and a list of portals with their password storage type, with no blank entries.
