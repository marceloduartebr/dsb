---
title: "NIST brings deadlines forward and gives one year to drop P-256 and Ed25519"
description: "Elliptic curves smaller than 384 bits will be disallowed for new signatures and keys after December 31, 2027."
pubDate: 2027-01-01T08:34:51-03:00
sourceName: "NIST"
sourceUrl: "https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition"
cover: "https://covers.duarte.top/covers/20261231-nist-criptografia-prazo-2027-1212.jpg"
tipo: noticia
pais: us
tags: ["criptografia", "pos-quantica", "regulacao", "estados-unidos"]
---

**In one line:** the deadline to replace some of the most widely used cryptography has dropped to one year, and the first step is knowing where it is.

## What happened
NIST, the US standards agency, published on December 30, 2026 a new timeline for dropping public-key algorithms vulnerable to quantum computing. The dates replace those in SP 800-131A and NIST IR 8547.

- **Now:** elliptic curves smaller than 384 bits, such as P-256 and Ed25519, become deprecated, with a recommendation to migrate right away. Diffie-Hellman with FIPS 186-type parameters is disallowed for new keys.
- **After December 31, 2027:** those curves are disallowed, except to verify old signatures and recover keys for information already protected.
- **After December 31, 2028:** RSA and curves of 384 bits or more become deprecated.
- **After December 31, 2032:** the plan is to disallow the vulnerable algorithms across the board.

On the same day, NSA, CISA, NIST and other agencies released a joint statement. According to The Hacker News, it calls for immediate mitigation of DSA, old Diffie-Hellman groups (IKE groups 22, 23 and 24) and pairing-based cryptography, and attributes the risk to mathematical discoveries by US AI labs. The texts do not identify the labs or mention any attack on systems in use.

The UK's NCSC said the update does not change its position and kept January 1, 2031 as the target for the highest-priority actions.

## Why it matters
P-256 and Ed25519 appear in certificates, SSH keys, tokens and software signing. The timeline serves as a reference for the US government and tends to reach vendors and contracts in other countries.

The order of migration depends on the data. Information that must stay confidential for ten years can be copied today and decrypted later, so it comes before a system with short-lived data.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| DSA, old DH and curve pairing | Joint statement calls for immediate mitigation | High |
| P-256 and Ed25519 in wide use | NIST timeline, disallowed after 2027 | High |
| Practical attack on systems in use | None cited by the agencies | Low today |

## What to do this week
1. Inventory where P-256, Ed25519, DSA and IKE groups 22 to 24 are used: certificates, VPN, SSH, tokens and code signing — owner: security and infrastructure.
2. Cross-check that inventory against the data that needs long-term confidentiality and press vendors for their plan for ML-KEM and ML-DSA — owner: architecture and procurement.
3. Sign that it worked: there is a list of systems ordered by the useful life of the data, with an owner and a replacement date.
