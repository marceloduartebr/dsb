---
title: "GLPI: dos fallas explotadas entran en el KEV, una de ellas corregida en 2020"
description: "El sistema de tickets e inventario de TI se volvió un blanco, y el plugin afectado ya está en fin de vida."
pubDate: 2026-12-30T08:29:02-03:00
sourceName: "CISA"
sourceUrl: "https://www.cisa.gov/news-events/alerts/2026/12/29/cisa-adds-four-known-exploited-vulnerabilities-catalog"
cover: "https://covers.duarte.top/covers/20261229-glpi-genericobject-kev-1816.jpg"
tipo: vulnerabilidades
pais: global
tags: ["cve", "kev", "glpi", "patch"]
---

**En una línea:** el sistema que registra los activos de la empresa también debe figurar en la lista de activos por corregir.

## Qué ocurrió
El 29 de diciembre de 2026, CISA incluyó dos fallas del ecosistema GLPI en el catálogo de vulnerabilidades explotadas (KEV), con plazo hasta el 1 de enero de 2027 para las agencias federales civiles de EE. UU. GLPI es un software libre de mesa de servicios y gestión de activos de TI.

La CVE-2026-52728 (CVSS 8,9, según el aviso del proyecto en GitHub) está en el plugin GenericObject, versiones 2.12.0 a 2.14.14. Un usuario autenticado, con permiso para modificar tipos de objeto, logra inyectar código PHP y ejecutarlo en el servidor. CISA afirma que la falla se vio en ataques encadenada con una debilidad de autorización separada, lo que permite la ejecución de código sin inicio de sesión.

La CVE-2020-15175 (CVSS 9,1 en el NVD) afecta al propio GLPI antes de la versión 9.5.2, de octubre de 2020. Sin iniciar sesión, el atacante borra el archivo que protege el directorio de archivos del sistema y puede leer registros y sesiones, incluida la de un administrador. El EPSS del 29 de diciembre indica un 69,9% de probabilidad de explotación en 30 días.

## Por qué importa
El aviso del plugin indica la 2.14.15 como versión corregida. La 2.14.16, del 28 de septiembre, agregó comprobaciones de permisos en las acciones sobre tipos de objeto. CISA no dice cuál es la segunda debilidad usada en los ataques, así que la 2.14.16 es el piso más prudente.

El plugin está en fin de vida: la versión 3.0.0 sirve solo para migrar los datos a GLPI 11.

Un sistema de tickets reúne inventario de equipos, nombres de usuarios, adjuntos y, con frecuencia, contraseñas pegadas en texto libre.

## Lectura de riesgo
| Vector | Evidencia pública | Gravedad |
| --- | --- | --- |
| Ejecución de código por GenericObject (CVE-2026-52728) | KEV, con encadenamiento sin inicio de sesión; CVSS 8,9 | Crítica |
| Exposición de archivos y sesiones (CVE-2020-15175) | KEV; CVSS 9,1; EPSS del 69,9% | Crítica |
| Plugin en fin de vida | Página del proyecto en GitHub | Alta |

## Qué hacer esta semana
1. Localizar todas las instancias de GLPI, confirmar la versión y la presencia de GenericObject, y sacar de internet las que no necesitan estar ahí — responsable: infraestructura.
2. Actualizar el plugin a la 2.14.16 o desactivarlo, planificar la migración a GLPI 11, y buscar archivos PHP inesperados y tipos de objeto con nombres extraños — responsable: infraestructura y respuesta a incidentes.
3. Señal de que funcionó: ninguna instancia por debajo de la 9.5.2, ningún GenericObject por debajo de la 2.14.16 y sesiones de administrador renovadas.
