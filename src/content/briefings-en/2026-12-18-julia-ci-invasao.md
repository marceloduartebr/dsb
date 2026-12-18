---
title: "Julia: keys exposed in a public log since 2023 open the language's CI to intruders"
description: "CI secrets sat in public build output for more than three years, and the alert came from an outside company."
pubDate: 2026-12-18T08:31:00-03:00
sourceName: "The Hacker News"
sourceUrl: "https://thehackernews.com/2026/12/hackers-breach-julia-programming.html"
cover: "https://covers.duarte.top/covers/20261217-julia-ci-invasao-1923.jpg"
tipo: incidente
pais: global
tags: ["supply chain", "segredos", "ci-cd", "aws", "open source"]
---

**In one line:** a secret forgotten in a public log for more than three years became access to the pipeline that ships an entire language.

## What happened
The maintainers of the Julia language reported that intruders stole live secrets from the continuous integration (CI) systems that build and distribute the language. The case came to light when turbopuffer's security team reported that an IAM user from Julia's AWS account was trying to access its systems. The haul: four AWS access keys (almost all calls failed due to restricted permissions), two PyPI publishing tokens (enzyme-ad and enzyme-jax, with no recorded use), an SSH deploy key, a Cloudflare R2 access key and the key used to hash IPs in the package server logs.

The cause given by the project: a copy of the key that seals the CI secrets was committed to a repository by mistake, and that key was reused for secrets across the whole ecosystem. According to SafeDep, the leak dates back to 4 August 2023, when a failed Conda install in a benchmark printed the job environment, with keys and a Buildkite token, on a public results page. SafeDep dates the intruder's first pushes to 7 December 2026, nine days before disclosure.

## Why it matters
The project found no tampered artifacts or malicious releases and says users need not act, but it does not rule out that package server access logs (IPs and 30 days of usage statistics) were copied. A GPG signing key and an Apple certificate were revoked; the recommendation is to upgrade to 1.13.5 or 1.10.14. According to SafeDep, the intruder also tried to assume roles in the AWS accounts of six organizations unrelated to the project.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Secret in public build output | Job environment printed on a results page since 2023 | High |
| Key reuse across secrets | The same key sealed secrets for the whole ecosystem | High |
| Detection by a third party | The alert came from turbopuffer, not the project | Medium |

## What to do this week
1. Sweep CI logs, results pages and git history for credentials and rotate whatever turns up — platform engineering.
2. Replace long-lived tokens with OIDC wherever the provider allows it — application security.
3. Sign it worked: there is an inventory of where each pipeline secret is stored and where it has already appeared.
