---
title: "Mistral AI cannot say what was in the breached Vibe environments"
description: "An intruder accessed assistant sandboxes created on November 3 and 4, and customers were only notified on December 24."
pubDate: 2026-12-28T17:02:52-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html"
cover: "https://covers.duarte.top/covers/20261228-mistral-vibe-invasao-0746.jpg"
tipo: incidente
pais: eu
tags: ["mistral-ai", "agentes-de-ia", "segredos", "codigo-fonte", "franca"]
---

**In one line:** when the AI vendor cannot say which data was in the breached environment, only the customer's own inventory has the answer.

## What happened

France's Mistral AI notified customers that an unidentified intruder accessed a limited number of Vibe sandboxes, the temporary cloud workspaces where the assistant runs coding and office tasks. The email is dated December 24, according to Startup Fortune. On the 27th, the company confirmed the case to AFP.

Only sandboxes created on November 3 and 4 and active during the attack were reached. Depending on the task, they could contain source code from GitHub repositories, files uploaded to Vibe, and session content and history.

Mistral says it contained the access within hours, revoked the stolen system credentials and shut down the affected environments. It also says it cannot confirm precisely which data was in each sandbox or what was copied.

The company did not disclose when it discovered the intrusion, how it happened, how many customers were affected or whether any GitHub token was within the intruder's reach. There is no public record of a token being used or a repository being altered.

## Why it matters

In coding tasks, the sandbox receives a GitHub token that allows it to read selected repositories and push changes on the user's behalf. Reading code already cloned to the sandbox does not create a new record in GitHub, so a clean log does not rule out that it was read.

The delay makes matters worse. Git events stay in GitHub's audit log for seven days. Anyone who was not exporting those records could no longer consult them when the notice arrived.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Secrets left in an AI sandbox | Mistral asked customers to rotate credentials that may have been in the environments | High |
| Source code exposure | Cloned repositories could be in the sandboxes; copying not confirmed | High |
| Loss of evidence | Notice came 50 days later; Git events are kept for seven days | High |

## What to do this week

1. Identify the tasks run in Vibe on November 3 and 4, with the connected repositories, files and services. Owner: engineering lead.
2. Rotate, at the issuing service, every credential those tasks used and review their use after November 4. Owner: security.
3. Review the Mistral app's permissions in GitHub and save the logs that still exist. Owner: GitHub administrator.
4. Sign that it worked: there is a list of which data and secrets each AI agent receives, and it does not depend on the vendor.
