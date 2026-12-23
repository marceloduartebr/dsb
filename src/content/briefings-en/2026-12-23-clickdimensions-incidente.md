---
title: "Click goes offline after abuse of customers' application secrets"
description: "Huntress saw the abuse in 18 environments; in one of them, the intruder created six new secrets to keep access."
pubDate: 2026-12-23T17:02:40-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/clickdimensions-takes-platform-offline.html"
cover: "https://covers.duarte.top/covers/20261222-clickdimensions-incidente-1226.jpg"
tipo: incidente
pais: us
tags: ["clickdimensions", "entra-id", "terceiros", "crm", "identidade"]
---

**In one line:** the marketing integration held the key to the CRM, and deleting the original secret may not be enough to remove the intruder.

## What happened
Click, formerly ClickDimensions, took its marketing automation platform offline on December 21, 2026, at 15:53 UTC, according to its status page. The company describes it as a precautionary measure while it investigates "unusual activity".

Huntress reported that, since December 18, an intruder has been abusing application secrets belonging to Click customers. The pattern appeared in 18 environments it monitors, a number that does not represent the total affected. The secrets were used to obtain tokens for Dataverse, Azure Resource Manager and Microsoft Graph.

In one of the environments, the intruder took over the identity of the application owner, protected only by a password, and added six secrets across three applications. Huntress revoked the secrets of the customers where it detected the activity.

Click told online customers to remove the secret associated with the application in Microsoft Entra ID and not to register a replacement until further notice. For on-premises installations, it recommends changing the service account password. As of December 22, there was no published root cause and no confirmation from Click that its infrastructure had been breached.

## Why it matters
An application secret authenticates a system, with no person involved and no approval on a phone. The reach of the incident is that of the permissions granted at deployment. According to Rescana, Click's own guide instructs customers to assign the application user the system administrator role in Dynamics 365. Each customer needs to check what it actually granted.

There is also no public confirmation of what data was read. For the customer, that means investigating its own logs without waiting for the vendor's report.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Use of customers' application secrets | Huntress, 18 environments | High |
| Persistence through new secrets | Six secrets in three applications, in one environment | High |
| Reading of CRM data | Dataverse tokens obtained; reading not publicly confirmed | Medium |

## What to do this week
1. Remove the Click secret in Entra ID, without creating a replacement, and look for secrets added since December 18 in every application with the same owner — owner: identity.
2. Review the application's sign-ins and Dataverse access in the period and list the tables with personal data it could read — owner: security and CRM administrator.
3. Sign that it worked: no application has a secret without someone responsible for it, owners use MFA, and there is a list of the records within the integration's reach.
