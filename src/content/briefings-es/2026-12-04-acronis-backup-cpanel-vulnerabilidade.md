---
title: "MSP — Acronis Backup para cPanel y WHM: falla sin inicio de sesión entra en el KEV"
description: "La CVE-2026-87887 permite a un atacante sin credenciales leer datos sensibles a través del plugin de copias de seguridad; es la segunda falla explotada en el producto en tres meses."
pubDate: 2026-12-04T08:35:00-03:00
sourceName: "Acronis"
sourceUrl: "https://security-advisory.acronis.com/advisories/SEC-12645"
cover: "https://covers.duarte.top/covers/20261204-acronis-cpanel-kev-0727.jpg"
tipo: vulnerabilidades
pais: global
tags: ["vulnerabilidade", "kev", "backup", "hospedagem"]
---

**En una línea:** la copia de seguridad guarda una copia de todo y, con esta falla, entrega parte de ello sin iniciar sesión.

## Qué ocurrió
La CISA añadió la CVE-2026-87887 al catálogo KEV el 3 de diciembre de 2026, con base en evidencia de explotación activa; el plazo para las agencias federales de EE. UU. es el 17 de diciembre. Según el aviso SEC-12645 de Acronis, es una falla de autorización indebida (CWE-863, CVSS 7,5) en el plugin Acronis Backup para cPanel & WHM y en la extensión para Plesk en Linux, que permite a un atacante remoto y sin privilegios obtener información sensible, sin impacto en la integridad ni en la disponibilidad. Acronis informa de explotación en ataques limitados y dirigidos contra instalaciones cPanel & WHM. Correcciones: plugin build 1.9.3.1031 o posterior (o volver de la 1.9.4 a la 1.9.3) y extensión para Plesk build 1.8.12.659 o posterior. En septiembre, la CVE-2026-87886, en el mismo plugin, se corrigió tras ser explotada.

## Por qué importa
Los paneles de hosting concentran sitios, bases de datos y copias de seguridad de muchos clientes, a menudo bajo la gestión de un proveedor. Una falla de lectura sin inicio de sesión en el componente de copias de seguridad alcanza copias de datos que rara vez aparecen en el inventario de datos personales.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Lectura de información sensible sin autenticación | SEC-12645, CVSS 7,5 | Alta |
| Explotación activa | KEV de la CISA (3/12/2026) y aviso de Acronis | Alta |
| Reincidencia en el mismo producto | CVE-2026-87886, corregida en septiembre | Media |

## Qué hacer esta semana
1. Actualizar el plugin a 1.9.3.1031 o la extensión de Plesk a 1.8.12.659 y exigir lo mismo al proveedor de hosting — responsable: infraestructura.
2. Listar qué hay en las copias de seguridad gestionadas por el panel y cuáles contienen datos personales — responsable: DPO con infraestructura.
3. Señal de que funcionó: cada conjunto de copias de seguridad tiene responsable y clasificación en el inventario de datos.
