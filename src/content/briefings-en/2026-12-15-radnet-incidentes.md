---
title: "RadNet logs three incidents in three months and still doesn't know which patient data got out"
description: "Legacy software, a third-party server and the cloud were hit in sequence; the 8-K neither confirms nor rules out data theft."
pubDate: 2026-12-15T17:01:00-03:00
sourceName: "SecurityWeek"
sourceUrl: "https://www.securityweek.com/medical-imaging-giant-radnet-discloses-multiple-cybersecurity-incidents/"
cover: "https://covers.duarte.top/covers/20261214-radnet-incidentes-1727.jpg"
tipo: incidente
pais: us
tags: ["incidente", "saude", "sec", "terceiros"]
---

**In one line:** when health data runs through legacy software, third parties and the cloud, each new incident reopens the same unanswered question.

## What happened
According to SecurityWeek (14 Dec 2026), RadNet, a diagnostic imaging network with more than 400 centers in 11 US states, reported three incidents to the SEC in a Form 8-K, one in each of the last three months. In October, attackers exploited a vulnerability in older versions of eRAD and accessed data belonging to a customer of DeepHealth, the group's digital unit. In November, a third-party server used to transfer data to on-premises eRAD was involved; services were migrated and potentially exposed credentials were deactivated. In December, DeepHealth's cloud environment was hit, and the response affected customers and patient care at RadNet clinics. As of 11 December, the company was still restoring services and investigating whether customer or patient information was compromised. The filing does not identify the attackers or quantify affected patients.

## Why it matters
Medical images and reports can't be changed like a password. Three different vectors in three months show the same data set moving across very different surfaces, and a response handled system by system, without a view of the data itself.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Flaw in legacy software (eRAD) | 8-K: access to a DeepHealth customer's data | High |
| Third-party data transfer server | 8-K: credentials deactivated, possible exposure | High |
| DeepHealth cloud environment | 8-K: care disrupted, investigation ongoing | High |

## What to do this week
1. List every old version of clinical software still in use and the data it reaches — owner: clinical IT.
2. Review which third-party servers receive or transfer patient data and with which credentials — owner: vendor management and security.
3. Sign it worked: for each system compromised in a drill, the team points out within hours which patients and data types were exposed.
