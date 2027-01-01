---
title: "UI-TARS: MCP servers for ByteDance's AI agent accept commands without a password and are already under attack"
description: "The CVSS 10 flaw was fixed on GitHub in July, but the npm packages only got a new version on December 30."
pubDate: 2027-01-01T08:34:51-03:00
sourceName: "Cloud Security Alliance"
sourceUrl: "https://labs.cloudsecurityalliance.org/research/csa-research-note-ui-tars-mcp-server-cve-2026-81735-npm-unpa/"
cover: "https://covers.duarte.top/covers/20261231-ui-tars-mcp-vulnerabilidade-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["inteligencia-artificial", "mcp", "cve", "supply-chain", "shadow-ai"]
---

**In one line:** the fix had existed since July, but it was not reaching those who installed the package, and the version number did not give the problem away.

## What happened

CVE-2026-81735 (CVSS 10) affects MCP servers distributed with UI-TARS-desktop, ByteDance's open AI agent project. In HTTP mode, the `mcp-http-server` library listened on all network interfaces and did not require authentication. Anyone who could reach the port could run commands with the privileges of the user who started the server.

Timeline, according to the Cloud Security Alliance (CSA) and the npm registry:

- **June 24, 2025:** the default listening address changes from local to all interfaces; the program's help text keeps saying it is local.
- **July 1, 2026:** the fix lands on GitHub, with no new version on npm.
- **August 27, 2026:** the CVE is published.
- **November 9, 2026:** the repository is archived.
- **December 26, 2026:** VulnCheck adds the flaw to its list of exploited vulnerabilities, after attempts against its decoy servers.
- **December 30, 2026:** npm starts listing `mcp-http-server` 1.2.5 and the `@agent-infra` servers 1.2.30, listening on 127.0.0.1 by default.

The CSA note, also from December 30, still describes the fix as missing from npm. The new versions appear in the registry on the same date.

Affected versions are 1.2.0 to 1.2.4 of `mcp-http-server` and 1.2.0 to 1.2.29 of the command, file and browser servers. The CSA notes that the evidence of exploitation comes from a single source and that no victims have been disclosed. The flaw was not in CISA's KEV catalog as of the December 29 version.

A second weakness, DNS rebinding, was reported in the already fixed code: a web page could send commands to a server that listens only on the local machine.

## Why it matters

MCP servers give the agent access to commands, files and the browser. On a development machine, that usually includes source code, SSH keys and cloud credentials.

The fixed code and the vulnerable package had the same version number, 1.2.4. An inventory based on version alone could not tell one from the other.

Most MCP clients use stdio mode, which does not open a network port and is not affected by this flaw. The risk is concentrated among those who started the servers over HTTP, and that share is not known.

## Risk reading

| Vector | Public evidence | Severity |
| --- | --- | --- |
| Command execution without a password | CVE-2026-81735, CVSS 10; attempts on decoy servers | Critical |
| Fix outside the installation channel | July on GitHub, December 30 on npm | High |
| DNS rebinding | Reported in the fixed code; no public CVE | High |
| Archived project | Repository read-only since November 9 | High |

## What to do this week

1. Look for `mcp-http-server` and `@agent-infra/mcp-server-*` on machines, containers, CI and in the npx cache — Engineering and Security.
2. Move the servers to stdio or remove them; the new version reduces exposure but does not add a password by default — Tool owners.
3. Treat any machine whose server was reachable over the network as compromised and rotate SSH keys, tokens and cloud credentials — Incident response.
4. Create an inventory of AI agents and MCP servers, with the owner and the data they can reach — AI governance.
5. Sign that it worked: no MCP server port answers on the network without authentication.
