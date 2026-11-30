---
title: "NFS2ROOT: a 12-year-old flaw in Linux nfsd gives remote root"
description: "Unauthenticated CVSS 9.8 in the kernel's NFS server, present since Linux 3.16."
pubDate: 2026-11-30T08:32:00-03:00
sourceName: "DUPIN Noticias"
sourceUrl: "https://noticias.dupin.com.ar/2026/11/nfs2root-falla-critica-en-el-servidor-nfs-de-linux-permite-acceso-root-remoto"
cover: "https://covers.duarte.top/covers/20261129-nfs2root-linux-vulnerabilidade-1909.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "linux", "nfs", "cve", "patch"]
---

**In one line:** a forgotten NFS server can be the root-level way into the most sensitive file shares.

## What happened
CVE-2026-99362 (NFS2ROOT), published on November 19, 2026, is a heap overflow in nfsd, the Linux kernel's NFS server. Before authentication, a client can shrink the NFSv4.1/4.2 reply cache to zero and force the kernel to write past the buffer, leading to execution as root. NVD lists a CVSS 3.1 score of 9.8 (secondary source). According to DUPIN Noticias, the flaw has existed since Linux 3.16 (2014), was discovered by Jérémy Jean of ANSSI, and exploitation requires nfsd running, NFSv4.1 or 4.2 enabled and access to TCP port 2049. It is not in CISA's KEV as of November 29.

## Why it matters
NFS runs on storage appliances and file servers with slow update cycles, exactly where the shares holding sensitive data live.

## Risk reading
| Vector | Public evidence | Severity |
|---|---|---|
| Pre-authentication heap overflow in nfsd | NVD, CVSS 9.8 | Critical |
| Storage appliances with old kernels | Flaw present since 3.16 | High |
| Active exploitation | Not listed in KEV | Medium |

## What to do this week
1. Inventory servers and appliances with nfsd and NFSv4.1/4.2 enabled — infrastructure.
2. Apply the fixed kernel or block port 2049 outside trusted networks — operations.
3. Sign it worked: no vulnerable nfsd reachable from user networks.
