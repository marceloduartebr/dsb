---
title: "Movable Type: installer left on the server allows commands to run without login"
description: "Two flaws in the CMS entered the KEV on December 23; the more serious one affects even unsupported versions going back to 3.3."
pubDate: 2026-12-24T12:33:00-03:00
sourceName: "Six Apart"
sourceUrl: "https://www.sixapart.jp/movabletype/news/2026/12/01-1100.html"
cover: "https://covers.duarte.top/covers/20261223-movable-type-instalador-kev-1925.jpg"
tipo: vulnerabilidades
pais: global
tags: ["cve", "kev", "cms", "movable-type", "edge"]
---

**In one line:** a file that is only useful on installation day became the way in, and the old site nobody has on a list is the most exposed.

## What happened
On December 23, 2026, CISA added two flaws in Movable Type, Six Apart's CMS, to its Known Exploited Vulnerabilities catalog (KEV). The deadline for US federal agencies is December 26.

The more serious one is CVE-2026-125615, with a CVSS 3.0 score of 9.8. An attacker without a login sends a request to mt-wizard.cgi, the installation wizard, and runs commands on the operating system. Six Apart released the fix on December 1 and was already warning that it had observed attacks. The EPSS as of December 23 is 26.4%.

The second is CVE-2026-144980, with a CVSS 3.0 score of 7.5. It allows hidden information to be obtained through the Data API, also without a login. The fix came out on December 22, again with attacks already observed by the vendor. The same update fixes three other flaws, including a remote code execution one (CVE-2026-139968).

The first flaw is fixed in versions 9.3.2, 9.0.12 and 8.8.8. Covering both requires 9.3.3, 9.0.13 or 8.8.9. For Movable Type Premium based on the 8.8 line, the version is 2.21. Unsupported versions are also affected: from 3.3 onward for the first flaw and from 5.1 onward for the December 22 update. Alfasado's PowerCMS is also affected by CVE-2026-125615.

## Why it matters
The installer is not needed once the site goes live, but it often stays on the server. Anyone who updated in early December fixed only the first flaw. And the patch does not show whether someone got in earlier: attacks on CVE-2026-125615 were already being observed on the day of the fix.

## Risk reading
| Vector | Public evidence | Severity |
| --- | --- | --- |
| Commands without login through mt-wizard.cgi | KEV and attacks observed by Six Apart | Critical |
| Hidden data read through the Data API | KEV and attacks observed by Six Apart | High |
| Unsupported versions still online | Affected since 3.3, according to the vendor | High |

## What to do this week
1. Look for mt-wizard.cgi and mt-data-api.cgi on every site, including microsites, old blogs and agency servers — owner: web infrastructure.
2. Delete mt-wizard.cgi and update to 9.3.3, 9.0.13 or 8.8.9; if an immediate update is not possible, disable the Data API and restrict mt.cgi by IP — owner: CMS administration.
3. Review access logs for requests to the two files, including before December 1 — owner: incident response.
4. Sign that it worked: no site responds at the mt-wizard.cgi address, and each installation has its version, owner and log review recorded.
