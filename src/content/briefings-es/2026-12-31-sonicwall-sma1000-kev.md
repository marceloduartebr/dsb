---
title: "SonicWall SMA 1000: falla sin inicio de sesión entra en el KEV con plazo hasta el 31 de diciembre"
description: "Quien alcanza la consola de gestión puede leer la configuración del acceso remoto y alterar ajustes de seguridad."
sourceName: "CISA"
pubDate: 2026-12-31T08:32:18-03:00
sourceUrl: "https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog"
cover: "https://covers.duarte.top/covers/20261230-sonicwall-sma1000-kev-0802.jpg"
tipo: vulnerabilidades
pais: global
tags: ["cve", "kev", "sonicwall", "perimetro"]
---

**En una línea:** el equipo que controla el acceso remoto puede tener su configuración leída y alterada por quien no inició sesión.

## Qué ocurrió
El 28 de diciembre de 2026, la CISA incluyó la CVE-2026-152654 en el catálogo de vulnerabilidades explotadas (KEV), con plazo hasta el 31 de diciembre para las agencias federales civiles de EE. UU. El NVD registra CVSS 9,8, asignado por la CISA. El EPSS del 29 de diciembre indica un 2,7% de probabilidad de explotación en 30 días, cifra que contrasta con la explotación ya registrada en el KEV.

La falla está en la API REST de la consola de gestión de los equipos SonicWall SMA 1000 con firmware 12.4.x. Un atacante sin inicio de sesión, con acceso a la interfaz de gestión, consigue leer la configuración y alterar ajustes de seguridad. Si el SSH también es accesible, puede llegar al control del sistema operativo.

El registro de SonicWall en el NVD lista como afectadas la versión 12.4.3-03670 y las anteriores. Según Cyber Security News, la corrección es la 12.4.3-04052, y la rama 12.5, la serie SMA 100 y la VPN SSL de los firewalls de la marca no entran en el aviso. El aviso del fabricante es del 17 de diciembre y, también según el sitio, citaba sospechas de intentos de explotación, sin impacto confirmado en clientes.

## Por qué importa
Actualizar cierra la falla. No deshace una cuenta creada, una clave SSH agregada ni la lectura de una configuración que ya ocurrió. Por eso la CISA marcó la falla también para triaje forense.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| API de gestión sin autenticación (CVE-2026-152654) | KEV; CVSS 9,8 | Crítica |
| Toma del sistema operativo vía SSH | Descrita en el NVD y en el KEV, cuando el SSH es accesible | Crítica |
| Alteración anterior a la corrección | Triaje forense exigido por la CISA | Alta |

## Qué hacer esta semana
1. Confirmar modelo y versión de cada SMA 1000 y aplicar la 12.4.3-04052 o posterior, consultando el aviso SNWLID-2026-0024 — responsable: infraestructura.
2. Restringir los puertos 8443 y 22 a la red de administración en un firewall externo al equipo, y exportar los registros antes de actualizar — responsable: redes.
3. Señal de que funcionó: consola inaccesible desde internet, cuentas y claves SSH revisadas una por una, y ninguna llamada de gestión sin inicio de sesión correspondiente en los registros.
